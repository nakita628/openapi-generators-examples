import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StorageConfigInfoSchema = Schema.Struct({
  storageType: Schema.Literals(['S3', 'GCS', 'AZURE', 'FILE']).annotate({
    description:
      'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
  }),
  allowedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [
        'For AWS [s3://bucketname/prefix/], for AZURE [abfss://container@storageaccount.blob.core.windows.net/prefix/], for GCP [gs://bucketname/prefix/]',
      ],
    }),
  ),
  storageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name referencing a server-side storage configuration',
    }),
  ),
}).annotate({ description: 'A storage configuration used by catalogs' })

export type StorageConfigInfo = Schema.Schema.Type<typeof StorageConfigInfoSchema>

export const CatalogSchema = Schema.Struct({
  type: Schema.Literals(['INTERNAL', 'EXTERNAL'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('INTERNAL')))
    .annotate({ description: 'the type of catalog - internal or external' }),
  name: Schema.String.check(
    Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'The name of the catalog' }),
  properties: Schema.StructWithRest(Schema.Struct({ 'default-base-location': Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['default-base-location'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  ),
  createTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The creation time represented as unix epoch timestamp in milliseconds',
      }),
  ),
  lastUpdateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The last update time represented as unix epoch timestamp in milliseconds',
      }),
  ),
  entityVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the catalog object used to determine if the catalog metadata has changed',
    }),
  ),
  storageConfigInfo: StorageConfigInfoSchema,
}).annotate({
  description:
    'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
})

export type Catalog = Schema.Schema.Type<typeof CatalogSchema>

export const CatalogsSchema = Schema.Struct({ catalogs: Schema.Array(CatalogSchema) }).annotate({
  description: 'A list of Catalog objects',
})

export type Catalogs = Schema.Schema.Type<typeof CatalogsSchema>

export const CreateCatalogRequestSchema = Schema.Struct({ catalog: CatalogSchema }).annotate({
  description: 'Request to create a new catalog',
})

export type CreateCatalogRequest = Schema.Schema.Type<typeof CreateCatalogRequestSchema>

export const PolarisCatalogSchema = CatalogSchema.annotate({
  description:
    'The base catalog type - this contains all the fields necessary to construct an INTERNAL catalog',
})

export type PolarisCatalog = Schema.Schema.Type<typeof PolarisCatalogSchema>

export const AuthenticationParametersSchema = Schema.Struct({
  authenticationType: Schema.Literals(['OAUTH', 'BEARER', 'SIGV4', 'IMPLICIT', 'GCP']).annotate({
    description: 'The type of authentication to use when connecting to the remote rest service',
  }),
}).annotate({ description: 'Authentication-specific information for a connection' })

export type AuthenticationParameters = Schema.Schema.Type<typeof AuthenticationParametersSchema>

export const ServiceIdentityInfoSchema = Schema.Struct({
  identityType: Schema.Literal('AWS_IAM').annotate({
    description: 'The type of identity used to access external resources',
  }),
}).annotate({
  description: 'Identity metadata for the Polaris service used to access external resources.',
  readOnly: true,
})

export type ServiceIdentityInfo = Schema.Schema.Type<typeof ServiceIdentityInfoSchema>

export const ConnectionConfigInfoSchema = Schema.Struct({
  connectionType: Schema.Literals(['ICEBERG_REST', 'HADOOP', 'HIVE', 'BIGQUERY']).annotate({
    description: 'The type of remote catalog service represented by this connection',
  }),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
    }),
  ),
  authenticationParameters: Schema.optionalKey(AuthenticationParametersSchema),
  serviceIdentity: Schema.optionalKey(ServiceIdentityInfoSchema),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional connection properties',
    }),
  ),
}).annotate({
  description:
    'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
})

export type ConnectionConfigInfo = Schema.Schema.Type<typeof ConnectionConfigInfoSchema>

export const ExternalCatalogSchema = (() => {
  const M0 = CatalogSchema
  const M1 = Schema.Struct({ connectionConfigInfo: Schema.optionalKey(ConnectionConfigInfoSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'An externally managed catalog' })

export type ExternalCatalog = Schema.Schema.Type<typeof ExternalCatalogSchema>

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema.annotate({
  description: 'Configuration necessary for connecting to an Iceberg REST Catalog',
})

export type IcebergRestConnectionConfigInfo = Schema.Schema.Type<
  typeof IcebergRestConnectionConfigInfoSchema
>

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema.annotate({
  description:
    'Configuration necessary for connecting to a Hadoop Catalog. The catalog is initialized from\n`warehouse`; `uri` is ignored.\n',
})

export type HadoopConnectionConfigInfo = Schema.Schema.Type<typeof HadoopConnectionConfigInfoSchema>

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema.annotate({
  description: 'Configuration necessary for connecting to a Hive Catalog',
})

export type HiveConnectionConfigInfo = Schema.Schema.Type<typeof HiveConnectionConfigInfoSchema>

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema.annotate({
  description:
    'Configuration necessary for connecting to a BigQuery Metastore Catalog.\nRequired properties in the properties map:\n- gcp.bigquery.project-id: The GCP project ID\n- warehouse: The warehouse location for the BigQuery Metastore Catalog\n',
})

export type BigQueryMetastoreConnectionConfigInfo = Schema.Schema.Type<
  typeof BigQueryMetastoreConnectionConfigInfoSchema
>

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema.annotate({
  description: 'Uses GCP authentication from the Iceberg codebase',
})

export type GcpAuthenticationParameters = Schema.Schema.Type<
  typeof GcpAuthenticationParametersSchema
>

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema.annotate({
  description: 'OAuth authentication based on client_id/client_secret',
})

export type OAuthClientCredentialsParameters = Schema.Schema.Type<
  typeof OAuthClientCredentialsParametersSchema
>

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema.annotate({
  description: 'Bearer authentication directly embedded in request auth headers',
})

export type BearerAuthenticationParameters = Schema.Schema.Type<
  typeof BearerAuthenticationParametersSchema
>

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema.annotate({
  description: 'AWS Signature Version 4 authentication',
})

export type SigV4AuthenticationParameters = Schema.Schema.Type<
  typeof SigV4AuthenticationParametersSchema
>

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema.annotate({
  description:
    'Polaris does not explicitly accept any authentication parameters for the connection. Authentication parameters found in the environment and/or configuration files will be used for this connection.',
})

export type ImplicitAuthenticationParameters = Schema.Schema.Type<
  typeof ImplicitAuthenticationParametersSchema
>

export const AwsStorageConfigInfoSchema = (() => {
  const M0 = StorageConfigInfoSchema
  const M1 = Schema.Struct({
    roleArn: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the aws role arn that grants privileges on the S3 buckets',
        jsonSchemaExamples: ['arn:aws:iam::123456789001:principal/abc1-b-self1234'],
      }),
    ),
    externalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'an optional external id used to establish a trust relationship with AWS in the trust policy',
      }),
    ),
    userArn: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the aws user arn used to assume the aws role',
        jsonSchemaExamples: ['arn:aws:iam::123456789001:user/abc1-b-self1234'],
      }),
    ),
    currentKmsKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
        jsonSchemaExamples: [
          'arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012',
        ],
        jsonSchemaDeprecated: true,
      }),
    ),
    allowedKmsKeys: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
        jsonSchemaExamples: [
          ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
        ],
        jsonSchemaDeprecated: true,
      }),
    ),
    encryptionKeys: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
        jsonSchemaExamples: [
          ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
        ],
      }),
    ),
    decryptionKeys: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
        jsonSchemaExamples: [
          ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
        ],
      }),
    ),
    region: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the aws region where data is stored',
        jsonSchemaExamples: ['us-east-2'],
      }),
    ),
    endpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
        jsonSchemaExamples: ['https://s3.example.com:1234'],
      }),
    ),
    stsEndpoint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
        jsonSchemaExamples: ['https://sts.example.com:1234'],
      }),
    ),
    stsUnavailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
      }),
    ),
    endpointInternal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
        jsonSchemaExamples: ['https://s3.internal.example.com:1234'],
      }),
    ),
    pathStyleAccess: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
      jsonSchemaExamples: [true],
    }),
    kmsUnavailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
      }),
    ),
    credentialVendingMechanism: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
        jsonSchemaExamples: ['STS'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'aws storage configuration info' })

export type AwsStorageConfigInfo = Schema.Schema.Type<typeof AwsStorageConfigInfoSchema>

export const AzureStorageConfigInfoSchema = (() => {
  const M0 = StorageConfigInfoSchema
  const M1 = Schema.Struct({
    tenantId: Schema.String.annotate({
      description: 'the tenant id that the storage accounts belong to',
    }),
    multiTenantAppName: Schema.optionalKey(
      Schema.String.annotate({ description: 'the name of the azure client application' }),
    ),
    consentUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL to the Azure permissions request page' }),
    ),
    hierarchical: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'azure storage configuration info' })

export type AzureStorageConfigInfo = Schema.Schema.Type<typeof AzureStorageConfigInfoSchema>

export const GcpStorageConfigInfoSchema = (() => {
  const M0 = StorageConfigInfoSchema
  const M1 = Schema.Struct({
    gcsServiceAccount: Schema.optionalKey(
      Schema.String.annotate({ description: 'a Google cloud storage service account' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'gcp storage configuration info' })

export type GcpStorageConfigInfo = Schema.Schema.Type<typeof GcpStorageConfigInfoSchema>

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema.annotate({
  description: 'file storage configuration info',
})

export type FileStorageConfigInfo = Schema.Schema.Type<typeof FileStorageConfigInfoSchema>

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfo = Schema.Schema.Type<typeof AwsIamServiceIdentityInfoSchema>

export const UpdateCatalogRequestSchema = Schema.Struct({
  currentEntityVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
    }),
  ),
  storageConfigInfo: Schema.optionalKey(StorageConfigInfoSchema),
}).annotate({
  description:
    'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
})

export type UpdateCatalogRequest = Schema.Schema.Type<typeof UpdateCatalogRequestSchema>

export const PrincipalSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The output-only OAuth clientId associated with this principal if applicable',
    }),
  ),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  createTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastUpdateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  entityVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the principal object used to determine if the principal metadata has changed',
    }),
  ),
}).annotate({ description: 'A Polaris principal.' })

export type Principal = Schema.Schema.Type<typeof PrincipalSchema>

export const PrincipalsSchema = Schema.Struct({
  principals: Schema.Array(PrincipalSchema),
}).annotate({ description: 'A list of Principals' })

export type Principals = Schema.Schema.Type<typeof PrincipalsSchema>

export const PrincipalWithCredentialsSchema = Schema.Struct({
  principal: PrincipalSchema,
  credentials: Schema.Struct({
    clientId: Schema.optionalKey(Schema.String),
    clientSecret: Schema.optionalKey(Schema.String),
  }),
}).annotate({
  description:
    'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
})

export type PrincipalWithCredentials = Schema.Schema.Type<typeof PrincipalWithCredentialsSchema>

export const CreatePrincipalRequestSchema = Schema.Struct({
  principal: PrincipalSchema,
  credentialRotationRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the initial credentials can only be used to call rotateCredentials',
    }),
  ),
})

export type CreatePrincipalRequest = Schema.Schema.Type<typeof CreatePrincipalRequestSchema>

export const UpdatePrincipalRequestSchema = Schema.Struct({
  currentEntityVersion: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  }),
  properties: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
    description:
      'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
  }),
}).annotate({ description: 'Updates to apply to a Principal' })

export type UpdatePrincipalRequest = Schema.Schema.Type<typeof UpdatePrincipalRequestSchema>

export const ResetPrincipalRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
    }),
  ),
})

export type ResetPrincipalRequest = Schema.Schema.Type<typeof ResetPrincipalRequestSchema>

export const PrincipalRoleSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'The name of the role' }),
  federated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the principal role is a federated role (that is, managed by an external identity provider)',
  }),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  createTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastUpdateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  entityVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the principal role object used to determine if the principal role metadata has changed',
    }),
  ),
})

export type PrincipalRole = Schema.Schema.Type<typeof PrincipalRoleSchema>

export const PrincipalRolesSchema = Schema.Struct({ roles: Schema.Array(PrincipalRoleSchema) })

export type PrincipalRoles = Schema.Schema.Type<typeof PrincipalRolesSchema>

export const GrantPrincipalRoleRequestSchema = Schema.Struct({ principalRole: PrincipalRoleSchema })

export type GrantPrincipalRoleRequest = Schema.Schema.Type<typeof GrantPrincipalRoleRequestSchema>

export const CreatePrincipalRoleRequestSchema = Schema.Struct({
  principalRole: PrincipalRoleSchema,
})

export type CreatePrincipalRoleRequest = Schema.Schema.Type<typeof CreatePrincipalRoleRequestSchema>

export const UpdatePrincipalRoleRequestSchema = Schema.Struct({
  currentEntityVersion: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  }),
  properties: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
    description:
      'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
  }),
}).annotate({ description: 'Updates to apply to a Principal Role' })

export type UpdatePrincipalRoleRequest = Schema.Schema.Type<typeof UpdatePrincipalRoleRequestSchema>

export const CatalogRoleSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'The name of the role' }),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  createTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastUpdateTimestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  entityVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The version of the catalog role object used to determine if the catalog role metadata has changed',
    }),
  ),
})

export type CatalogRole = Schema.Schema.Type<typeof CatalogRoleSchema>

export const CatalogRolesSchema = Schema.Struct({
  roles: Schema.Array(CatalogRoleSchema).annotate({ description: 'The list of catalog roles' }),
})

export type CatalogRoles = Schema.Schema.Type<typeof CatalogRolesSchema>

export const GrantCatalogRoleRequestSchema = Schema.Struct({ catalogRole: CatalogRoleSchema })

export type GrantCatalogRoleRequest = Schema.Schema.Type<typeof GrantCatalogRoleRequestSchema>

export const CreateCatalogRoleRequestSchema = Schema.Struct({ catalogRole: CatalogRoleSchema })

export type CreateCatalogRoleRequest = Schema.Schema.Type<typeof CreateCatalogRoleRequestSchema>

export const UpdateCatalogRoleRequestSchema = Schema.Struct({
  currentEntityVersion: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  }),
  properties: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
    description:
      'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
  }),
}).annotate({ description: 'Updates to apply to a Catalog Role' })

export type UpdateCatalogRoleRequest = Schema.Schema.Type<typeof UpdateCatalogRoleRequestSchema>

export const ViewPrivilegeSchema = Schema.Literals([
  'CATALOG_MANAGE_ACCESS',
  'VIEW_DROP',
  'VIEW_LIST',
  'VIEW_READ_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'VIEW_FULL_METADATA',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type ViewPrivilege = Schema.Schema.Type<typeof ViewPrivilegeSchema>

export const TablePrivilegeSchema = Schema.Literals([
  'CATALOG_MANAGE_ACCESS',
  'TABLE_DROP',
  'TABLE_LIST',
  'TABLE_READ_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'TABLE_FULL_METADATA',
  'TABLE_ATTACH_POLICY',
  'TABLE_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
])

export type TablePrivilege = Schema.Schema.Type<typeof TablePrivilegeSchema>

export const SemanticModelPrivilegeSchema = Schema.Literals([
  'CATALOG_MANAGE_ACCESS',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
])

export type SemanticModelPrivilege = Schema.Schema.Type<typeof SemanticModelPrivilegeSchema>

export const PolicyPrivilegeSchema = Schema.Literals([
  'CATALOG_MANAGE_ACCESS',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_WRITE',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'POLICY_ATTACH',
  'POLICY_DETACH',
])

export type PolicyPrivilege = Schema.Schema.Type<typeof PolicyPrivilegeSchema>

export const NamespacePrivilegeSchema = Schema.Literals([
  'SEMANTIC_MODEL_LIST',
  'SEMANTIC_MODEL_CREATE',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
  'CATALOG_MANAGE_ACCESS',
  'CATALOG_MANAGE_CONTENT',
  'CATALOG_MANAGE_METADATA',
  'NAMESPACE_CREATE',
  'TABLE_CREATE',
  'VIEW_CREATE',
  'NAMESPACE_DROP',
  'TABLE_DROP',
  'VIEW_DROP',
  'NAMESPACE_LIST',
  'TABLE_LIST',
  'VIEW_LIST',
  'NAMESPACE_READ_PROPERTIES',
  'TABLE_READ_PROPERTIES',
  'VIEW_READ_PROPERTIES',
  'NAMESPACE_WRITE_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'NAMESPACE_FULL_METADATA',
  'TABLE_FULL_METADATA',
  'VIEW_FULL_METADATA',
  'POLICY_CREATE',
  'POLICY_WRITE',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'NAMESPACE_ATTACH_POLICY',
  'NAMESPACE_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type NamespacePrivilege = Schema.Schema.Type<typeof NamespacePrivilegeSchema>

export const CatalogPrivilegeSchema = Schema.Literals([
  'SEMANTIC_MODEL_LIST',
  'SEMANTIC_MODEL_CREATE',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
  'CATALOG_MANAGE_ACCESS',
  'CATALOG_MANAGE_CONTENT',
  'CATALOG_MANAGE_METADATA',
  'CATALOG_READ_PROPERTIES',
  'CATALOG_READ_CONFIG',
  'CATALOG_WRITE_PROPERTIES',
  'NAMESPACE_CREATE',
  'TABLE_CREATE',
  'VIEW_CREATE',
  'NAMESPACE_DROP',
  'TABLE_DROP',
  'VIEW_DROP',
  'NAMESPACE_LIST',
  'TABLE_LIST',
  'VIEW_LIST',
  'NAMESPACE_READ_PROPERTIES',
  'TABLE_READ_PROPERTIES',
  'VIEW_READ_PROPERTIES',
  'NAMESPACE_WRITE_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'NAMESPACE_FULL_METADATA',
  'TABLE_FULL_METADATA',
  'VIEW_FULL_METADATA',
  'POLICY_CREATE',
  'POLICY_WRITE',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'CATALOG_ATTACH_POLICY',
  'CATALOG_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type CatalogPrivilege = Schema.Schema.Type<typeof CatalogPrivilegeSchema>

export const GrantResourceSchema = Schema.Struct({
  type: Schema.Literals(['catalog', 'namespace', 'table', 'view', 'policy', 'semantic-model']),
})

export type GrantResource = Schema.Schema.Type<typeof GrantResourceSchema>

export const AddGrantRequestSchema = Schema.Struct({ grant: GrantResourceSchema })

export type AddGrantRequest = Schema.Schema.Type<typeof AddGrantRequestSchema>

export const RevokeGrantRequestSchema = Schema.Struct({ grant: GrantResourceSchema })

export type RevokeGrantRequest = Schema.Schema.Type<typeof RevokeGrantRequestSchema>

export const ViewGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({
    namespace: Schema.Array(Schema.String),
    viewName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    privilege: ViewPrivilegeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ViewGrant = Schema.Schema.Type<typeof ViewGrantSchema>

export const TableGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({
    namespace: Schema.Array(Schema.String),
    tableName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    privilege: TablePrivilegeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TableGrant = Schema.Schema.Type<typeof TableGrantSchema>

export const SemanticModelGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({
    namespace: Schema.Array(Schema.String),
    semanticModelName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    privilege: SemanticModelPrivilegeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SemanticModelGrant = Schema.Schema.Type<typeof SemanticModelGrantSchema>

export const PolicyGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({
    namespace: Schema.Array(Schema.String),
    policyName: Schema.String,
    privilege: PolicyPrivilegeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PolicyGrant = Schema.Schema.Type<typeof PolicyGrantSchema>

export const NamespaceGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({
    namespace: Schema.Array(Schema.String),
    privilege: NamespacePrivilegeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NamespaceGrant = Schema.Schema.Type<typeof NamespaceGrantSchema>

export const CatalogGrantSchema = (() => {
  const M0 = GrantResourceSchema
  const M1 = Schema.Struct({ privilege: CatalogPrivilegeSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CatalogGrant = Schema.Schema.Type<typeof CatalogGrantSchema>

export const GrantResourcesSchema = Schema.Struct({ grants: Schema.Array(GrantResourceSchema) })

export type GrantResources = Schema.Schema.Type<typeof GrantResourcesSchema>

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'The OAuth 2 client credentials flow below uses the Polaris token endpoint. When authenticating with an external identity provider, use its token URL.',
  flows: { clientCredentials: { tokenUrl: '/api/catalog/v1/oauth/tokens', scopes: {} } },
}

export const getCatalogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CatalogsSchema),
})

export const postCatalogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCatalogRequestSchema),
  response: Schema.toStandardSchemaV1(CatalogSchema),
})

export const getCatalogsCatalogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogSchema),
})

export const putCatalogsCatalogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCatalogRequestSchema),
  response: Schema.toStandardSchemaV1(CatalogSchema),
})

export const deleteCatalogsCatalogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
})

export const getCatalogsCatalogNameCatalogRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogRolesSchema),
})

export const postCatalogsCatalogNameCatalogRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCatalogRoleRequestSchema),
  response: Schema.toStandardSchemaV1(CatalogRoleSchema),
})

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogRoleSchema),
})

export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCatalogRoleRequestSchema),
  response: Schema.toStandardSchemaV1(CatalogRoleSchema),
})

export const deleteCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
})

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        catalogName: Schema.String.check(
          Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
        catalogRoleName: Schema.String.check(
          Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PrincipalRolesSchema),
  },
)

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GrantResourcesSchema),
})

export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddGrantRequestSchema),
})

export const postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cascade: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(RevokeGrantRequestSchema),
})

export const getPrincipalsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrincipalsSchema),
})

export const postPrincipalsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePrincipalRequestSchema),
  response: Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema),
})

export const getPrincipalsPrincipalNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrincipalSchema),
})

export const putPrincipalsPrincipalNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePrincipalRequestSchema),
  response: Schema.toStandardSchemaV1(PrincipalSchema),
})

export const deletePrincipalsPrincipalNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
})

export const postPrincipalsPrincipalNameRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema),
})

export const postPrincipalsPrincipalNameResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResetPrincipalRequestSchema),
  response: Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema),
})

export const getPrincipalsPrincipalNamePrincipalRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrincipalRolesSchema),
})

export const putPrincipalsPrincipalNamePrincipalRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GrantPrincipalRoleRequestSchema),
})

export const deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
})

export const getPrincipalRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrincipalRolesSchema),
})

export const postPrincipalRolesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePrincipalRoleRequestSchema),
  response: Schema.toStandardSchemaV1(PrincipalRoleSchema),
})

export const getPrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrincipalRoleSchema),
})

export const putPrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePrincipalRoleRequestSchema),
  response: Schema.toStandardSchemaV1(PrincipalRoleSchema),
})

export const deletePrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
})

export const getPrincipalRolesPrincipalRoleNamePrincipalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrincipalsSchema),
})

export const getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogRolesSchema),
})

export const putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      principalRoleName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
      catalogName: Schema.String.check(
        Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GrantCatalogRoleRequestSchema),
})

export const deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        principalRoleName: Schema.String.check(
          Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
        catalogName: Schema.String.check(
          Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
        catalogRoleName: Schema.String.check(
          Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      }),
    ),
  })
