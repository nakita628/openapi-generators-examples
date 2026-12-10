import { Type, type Static } from 'typebox'

export const StorageConfigInfoSchema = Type.Object(
  {
    storageType: Type.Union(
      [Type.Literal('S3'), Type.Literal('GCS'), Type.Literal('AZURE'), Type.Literal('FILE')],
      {
        description:
          'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
      },
    ),
    allowedLocations: Type.Optional(
      Type.Array(Type.String(), {
        examples: [
          'For AWS [s3://bucketname/prefix/], for AZURE [abfss://container@storageaccount.blob.core.windows.net/prefix/], for GCP [gs://bucketname/prefix/]',
        ],
      }),
    ),
    storageName: Type.Optional(
      Type.String({
        description: 'An optional name referencing a server-side storage configuration',
      }),
    ),
  },
  { ref: 'StorageConfigInfo', description: 'A storage configuration used by catalogs' },
)

export type StorageConfigInfo = Static<typeof StorageConfigInfoSchema>

export const CatalogSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('INTERNAL'), Type.Literal('EXTERNAL')], {
        description: 'the type of catalog - internal or external',
        default: 'INTERNAL',
      }),
    ),
    name: Type.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the catalog',
    }),
    properties: Type.Object(
      { 'default-base-location': Type.String() },
      { additionalProperties: Type.String() },
    ),
    createTimestamp: Type.Optional(
      Type.Integer({
        description: 'The creation time represented as unix epoch timestamp in milliseconds',
      }),
    ),
    lastUpdateTimestamp: Type.Optional(
      Type.Integer({
        description: 'The last update time represented as unix epoch timestamp in milliseconds',
      }),
    ),
    entityVersion: Type.Optional(
      Type.Integer({
        description:
          'The version of the catalog object used to determine if the catalog metadata has changed',
      }),
    ),
    storageConfigInfo: StorageConfigInfoSchema,
  },
  {
    ref: 'Catalog',
    description:
      'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
  },
)

export type Catalog = Static<typeof CatalogSchema>

export const CatalogsSchema = Type.Object(
  { catalogs: Type.Array(CatalogSchema) },
  { ref: 'Catalogs', description: 'A list of Catalog objects' },
)

export type Catalogs = Static<typeof CatalogsSchema>

export const CreateCatalogRequestSchema = Type.Object(
  { catalog: CatalogSchema },
  { ref: 'CreateCatalogRequest', description: 'Request to create a new catalog' },
)

export type CreateCatalogRequest = Static<typeof CreateCatalogRequestSchema>

export const PolarisCatalogSchema = CatalogSchema

export type PolarisCatalog = Static<typeof PolarisCatalogSchema>

export const AuthenticationParametersSchema = Type.Object(
  {
    authenticationType: Type.Union(
      [
        Type.Literal('OAUTH'),
        Type.Literal('BEARER'),
        Type.Literal('SIGV4'),
        Type.Literal('IMPLICIT'),
        Type.Literal('GCP'),
      ],
      {
        description: 'The type of authentication to use when connecting to the remote rest service',
      },
    ),
  },
  {
    ref: 'AuthenticationParameters',
    description: 'Authentication-specific information for a connection',
  },
)

export type AuthenticationParameters = Static<typeof AuthenticationParametersSchema>

export const ServiceIdentityInfoSchema = Type.Object(
  {
    identityType: Type.Literal('AWS_IAM', {
      description: 'The type of identity used to access external resources',
    }),
  },
  {
    ref: 'ServiceIdentityInfo',
    description: 'Identity metadata for the Polaris service used to access external resources.',
    readOnly: true,
  },
)

export type ServiceIdentityInfo = Static<typeof ServiceIdentityInfoSchema>

export const ConnectionConfigInfoSchema = Type.Object(
  {
    connectionType: Type.Union(
      [
        Type.Literal('ICEBERG_REST'),
        Type.Literal('HADOOP'),
        Type.Literal('HIVE'),
        Type.Literal('BIGQUERY'),
      ],
      { description: 'The type of remote catalog service represented by this connection' },
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
      }),
    ),
    authenticationParameters: Type.Optional(AuthenticationParametersSchema),
    serviceIdentity: Type.Optional(ServiceIdentityInfoSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional connection properties',
      }),
    ),
  },
  {
    ref: 'ConnectionConfigInfo',
    description:
      'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
  },
)

export type ConnectionConfigInfo = Static<typeof ConnectionConfigInfoSchema>

export const ExternalCatalogSchema = Type.Intersect(
  [CatalogSchema, Type.Object({ connectionConfigInfo: Type.Optional(ConnectionConfigInfoSchema) })],
  { ref: 'ExternalCatalog', description: 'An externally managed catalog' },
)

export type ExternalCatalog = Static<typeof ExternalCatalogSchema>

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export type IcebergRestConnectionConfigInfo = Static<typeof IcebergRestConnectionConfigInfoSchema>

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export type HadoopConnectionConfigInfo = Static<typeof HadoopConnectionConfigInfoSchema>

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export type HiveConnectionConfigInfo = Static<typeof HiveConnectionConfigInfoSchema>

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export type BigQueryMetastoreConnectionConfigInfo = Static<
  typeof BigQueryMetastoreConnectionConfigInfoSchema
>

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema

export type GcpAuthenticationParameters = Static<typeof GcpAuthenticationParametersSchema>

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema

export type OAuthClientCredentialsParameters = Static<typeof OAuthClientCredentialsParametersSchema>

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema

export type BearerAuthenticationParameters = Static<typeof BearerAuthenticationParametersSchema>

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema

export type SigV4AuthenticationParameters = Static<typeof SigV4AuthenticationParametersSchema>

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema

export type ImplicitAuthenticationParameters = Static<typeof ImplicitAuthenticationParametersSchema>

export const AwsStorageConfigInfoSchema = Type.Intersect(
  [
    StorageConfigInfoSchema,
    Type.Object({
      roleArn: Type.Optional(
        Type.String({
          description: 'the aws role arn that grants privileges on the S3 buckets',
          examples: ['arn:aws:iam::123456789001:principal/abc1-b-self1234'],
        }),
      ),
      externalId: Type.Optional(
        Type.String({
          description:
            'an optional external id used to establish a trust relationship with AWS in the trust policy',
        }),
      ),
      userArn: Type.Optional(
        Type.String({
          description: 'the aws user arn used to assume the aws role',
          examples: ['arn:aws:iam::123456789001:user/abc1-b-self1234'],
        }),
      ),
      currentKmsKey: Type.Optional(
        Type.String({
          description:
            'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
          examples: ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          deprecated: true,
        }),
      ),
      allowedKmsKeys: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
          deprecated: true,
        }),
      ),
      encryptionKeys: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
        }),
      ),
      decryptionKeys: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
        }),
      ),
      region: Type.Optional(
        Type.String({
          description: 'the aws region where data is stored',
          examples: ['us-east-2'],
        }),
      ),
      endpoint: Type.Optional(
        Type.String({
          description:
            'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
          examples: ['https://s3.example.com:1234'],
        }),
      ),
      stsEndpoint: Type.Optional(
        Type.String({
          description:
            "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
          examples: ['https://sts.example.com:1234'],
        }),
      ),
      stsUnavailable: Type.Optional(
        Type.Boolean({
          description:
            'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
        }),
      ),
      endpointInternal: Type.Optional(
        Type.String({
          description:
            'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
          examples: ['https://s3.internal.example.com:1234'],
        }),
      ),
      pathStyleAccess: Type.Optional(
        Type.Boolean({
          description:
            "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
          examples: [true],
          default: false,
        }),
      ),
      kmsUnavailable: Type.Optional(
        Type.Boolean({
          description:
            'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
        }),
      ),
      credentialVendingMechanism: Type.Optional(
        Type.String({
          description:
            "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
          examples: ['STS'],
        }),
      ),
    }),
  ],
  { ref: 'AwsStorageConfigInfo', description: 'aws storage configuration info' },
)

export type AwsStorageConfigInfo = Static<typeof AwsStorageConfigInfoSchema>

export const AzureStorageConfigInfoSchema = Type.Intersect(
  [
    StorageConfigInfoSchema,
    Type.Object({
      tenantId: Type.String({ description: 'the tenant id that the storage accounts belong to' }),
      multiTenantAppName: Type.Optional(
        Type.String({ description: 'the name of the azure client application' }),
      ),
      consentUrl: Type.Optional(
        Type.String({ description: 'URL to the Azure permissions request page' }),
      ),
      hierarchical: Type.Optional(
        Type.Boolean({
          description:
            "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
        }),
      ),
    }),
  ],
  { ref: 'AzureStorageConfigInfo', description: 'azure storage configuration info' },
)

export type AzureStorageConfigInfo = Static<typeof AzureStorageConfigInfoSchema>

export const GcpStorageConfigInfoSchema = Type.Intersect(
  [
    StorageConfigInfoSchema,
    Type.Object({
      gcsServiceAccount: Type.Optional(
        Type.String({ description: 'a Google cloud storage service account' }),
      ),
    }),
  ],
  { ref: 'GcpStorageConfigInfo', description: 'gcp storage configuration info' },
)

export type GcpStorageConfigInfo = Static<typeof GcpStorageConfigInfoSchema>

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema

export type FileStorageConfigInfo = Static<typeof FileStorageConfigInfoSchema>

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfo = Static<typeof AwsIamServiceIdentityInfoSchema>

export const UpdateCatalogRequestSchema = Type.Object(
  {
    currentEntityVersion: Type.Optional(
      Type.Integer({
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      }),
    ),
    properties: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
        }),
        Type.Null(),
      ]),
    ),
    storageConfigInfo: Type.Optional(StorageConfigInfoSchema),
  },
  {
    ref: 'UpdateCatalogRequest',
    description:
      'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
  },
)

export type UpdateCatalogRequest = Static<typeof UpdateCatalogRequestSchema>

export const PrincipalSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    clientId: Type.Optional(
      Type.String({
        description: 'The output-only OAuth clientId associated with this principal if applicable',
      }),
    ),
    properties: Type.Optional(Type.Record(Type.String(), Type.String())),
    createTimestamp: Type.Optional(Type.Integer()),
    lastUpdateTimestamp: Type.Optional(Type.Integer()),
    entityVersion: Type.Optional(
      Type.Integer({
        description:
          'The version of the principal object used to determine if the principal metadata has changed',
      }),
    ),
  },
  { ref: 'Principal', description: 'A Polaris principal.' },
)

export type Principal = Static<typeof PrincipalSchema>

export const PrincipalsSchema = Type.Object(
  { principals: Type.Array(PrincipalSchema) },
  { ref: 'Principals', description: 'A list of Principals' },
)

export type Principals = Static<typeof PrincipalsSchema>

export const PrincipalWithCredentialsSchema = Type.Object(
  {
    principal: PrincipalSchema,
    credentials: Type.Object({
      clientId: Type.Optional(Type.String()),
      clientSecret: Type.Optional(Type.String()),
    }),
  },
  {
    ref: 'PrincipalWithCredentials',
    description:
      'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
  },
)

export type PrincipalWithCredentials = Static<typeof PrincipalWithCredentialsSchema>

export const CreatePrincipalRequestSchema = Type.Object(
  {
    principal: PrincipalSchema,
    credentialRotationRequired: Type.Optional(
      Type.Boolean({
        description: 'If true, the initial credentials can only be used to call rotateCredentials',
      }),
    ),
  },
  { ref: 'CreatePrincipalRequest' },
)

export type CreatePrincipalRequest = Static<typeof CreatePrincipalRequestSchema>

export const UpdatePrincipalRequestSchema = Type.Object(
  {
    currentEntityVersion: Type.Integer({
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description:
          'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'UpdatePrincipalRequest', description: 'Updates to apply to a Principal' },
)

export type UpdatePrincipalRequest = Static<typeof UpdatePrincipalRequestSchema>

export const ResetPrincipalRequestSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description:
          'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
      }),
    ),
  },
  { ref: 'ResetPrincipalRequest' },
)

export type ResetPrincipalRequest = Static<typeof ResetPrincipalRequestSchema>

export const PrincipalRoleSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the role',
    }),
    federated: Type.Optional(
      Type.Boolean({
        description:
          'Whether the principal role is a federated role (that is, managed by an external identity provider)',
        default: false,
      }),
    ),
    properties: Type.Optional(Type.Record(Type.String(), Type.String())),
    createTimestamp: Type.Optional(Type.Integer()),
    lastUpdateTimestamp: Type.Optional(Type.Integer()),
    entityVersion: Type.Optional(
      Type.Integer({
        description:
          'The version of the principal role object used to determine if the principal role metadata has changed',
      }),
    ),
  },
  { ref: 'PrincipalRole' },
)

export type PrincipalRole = Static<typeof PrincipalRoleSchema>

export const PrincipalRolesSchema = Type.Object(
  { roles: Type.Array(PrincipalRoleSchema) },
  { ref: 'PrincipalRoles' },
)

export type PrincipalRoles = Static<typeof PrincipalRolesSchema>

export const GrantPrincipalRoleRequestSchema = Type.Object(
  { principalRole: PrincipalRoleSchema },
  { ref: 'GrantPrincipalRoleRequest' },
)

export type GrantPrincipalRoleRequest = Static<typeof GrantPrincipalRoleRequestSchema>

export const CreatePrincipalRoleRequestSchema = Type.Object(
  { principalRole: PrincipalRoleSchema },
  { ref: 'CreatePrincipalRoleRequest' },
)

export type CreatePrincipalRoleRequest = Static<typeof CreatePrincipalRoleRequestSchema>

export const UpdatePrincipalRoleRequestSchema = Type.Object(
  {
    currentEntityVersion: Type.Integer({
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description:
          'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'UpdatePrincipalRoleRequest', description: 'Updates to apply to a Principal Role' },
)

export type UpdatePrincipalRoleRequest = Static<typeof UpdatePrincipalRoleRequestSchema>

export const CatalogRoleSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the role',
    }),
    properties: Type.Optional(Type.Record(Type.String(), Type.String())),
    createTimestamp: Type.Optional(Type.Integer()),
    lastUpdateTimestamp: Type.Optional(Type.Integer()),
    entityVersion: Type.Optional(
      Type.Integer({
        description:
          'The version of the catalog role object used to determine if the catalog role metadata has changed',
      }),
    ),
  },
  { ref: 'CatalogRole' },
)

export type CatalogRole = Static<typeof CatalogRoleSchema>

export const CatalogRolesSchema = Type.Object(
  { roles: Type.Array(CatalogRoleSchema, { description: 'The list of catalog roles' }) },
  { ref: 'CatalogRoles' },
)

export type CatalogRoles = Static<typeof CatalogRolesSchema>

export const GrantCatalogRoleRequestSchema = Type.Object(
  { catalogRole: CatalogRoleSchema },
  { ref: 'GrantCatalogRoleRequest' },
)

export type GrantCatalogRoleRequest = Static<typeof GrantCatalogRoleRequestSchema>

export const CreateCatalogRoleRequestSchema = Type.Object(
  { catalogRole: CatalogRoleSchema },
  { ref: 'CreateCatalogRoleRequest' },
)

export type CreateCatalogRoleRequest = Static<typeof CreateCatalogRoleRequestSchema>

export const UpdateCatalogRoleRequestSchema = Type.Object(
  {
    currentEntityVersion: Type.Integer({
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description:
          'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'UpdateCatalogRoleRequest', description: 'Updates to apply to a Catalog Role' },
)

export type UpdateCatalogRoleRequest = Static<typeof UpdateCatalogRoleRequestSchema>

export const ViewPrivilegeSchema = Type.Union(
  [
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('VIEW_DROP'),
    Type.Literal('VIEW_LIST'),
    Type.Literal('VIEW_READ_PROPERTIES'),
    Type.Literal('VIEW_WRITE_PROPERTIES'),
    Type.Literal('VIEW_FULL_METADATA'),
    Type.Literal('VIEW_READ_LINEAGE'),
    Type.Literal('VIEW_INGEST_LINEAGE'),
  ],
  { ref: 'ViewPrivilege' },
)

export type ViewPrivilege = Static<typeof ViewPrivilegeSchema>

export const TablePrivilegeSchema = Type.Union(
  [
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('TABLE_DROP'),
    Type.Literal('TABLE_LIST'),
    Type.Literal('TABLE_READ_PROPERTIES'),
    Type.Literal('TABLE_WRITE_PROPERTIES'),
    Type.Literal('TABLE_READ_DATA'),
    Type.Literal('TABLE_WRITE_DATA'),
    Type.Literal('TABLE_READ_METRICS'),
    Type.Literal('TABLE_FULL_METADATA'),
    Type.Literal('TABLE_ATTACH_POLICY'),
    Type.Literal('TABLE_DETACH_POLICY'),
    Type.Literal('TABLE_ASSIGN_UUID'),
    Type.Literal('TABLE_UPGRADE_FORMAT_VERSION'),
    Type.Literal('TABLE_ADD_SCHEMA'),
    Type.Literal('TABLE_SET_CURRENT_SCHEMA'),
    Type.Literal('TABLE_ADD_PARTITION_SPEC'),
    Type.Literal('TABLE_ADD_SORT_ORDER'),
    Type.Literal('TABLE_SET_DEFAULT_SORT_ORDER'),
    Type.Literal('TABLE_ADD_SNAPSHOT'),
    Type.Literal('TABLE_SET_SNAPSHOT_REF'),
    Type.Literal('TABLE_REMOVE_SNAPSHOTS'),
    Type.Literal('TABLE_REMOVE_SNAPSHOT_REF'),
    Type.Literal('TABLE_SET_LOCATION'),
    Type.Literal('TABLE_SET_PROPERTIES'),
    Type.Literal('TABLE_REMOVE_PROPERTIES'),
    Type.Literal('TABLE_SET_STATISTICS'),
    Type.Literal('TABLE_REMOVE_STATISTICS'),
    Type.Literal('TABLE_REMOVE_PARTITION_SPECS'),
    Type.Literal('TABLE_MANAGE_STRUCTURE'),
    Type.Literal('TABLE_READ_LINEAGE'),
    Type.Literal('TABLE_INGEST_LINEAGE'),
  ],
  { ref: 'TablePrivilege' },
)

export type TablePrivilege = Static<typeof TablePrivilegeSchema>

export const SemanticModelPrivilegeSchema = Type.Union(
  [
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('SEMANTIC_MODEL_READ'),
    Type.Literal('SEMANTIC_MODEL_WRITE'),
    Type.Literal('SEMANTIC_MODEL_DROP'),
    Type.Literal('SEMANTIC_MODEL_FULL_METADATA'),
    Type.Literal('SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE'),
  ],
  { ref: 'SemanticModelPrivilege' },
)

export type SemanticModelPrivilege = Static<typeof SemanticModelPrivilegeSchema>

export const PolicyPrivilegeSchema = Type.Union(
  [
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('POLICY_READ'),
    Type.Literal('POLICY_DROP'),
    Type.Literal('POLICY_WRITE'),
    Type.Literal('POLICY_LIST'),
    Type.Literal('POLICY_FULL_METADATA'),
    Type.Literal('POLICY_ATTACH'),
    Type.Literal('POLICY_DETACH'),
  ],
  { ref: 'PolicyPrivilege' },
)

export type PolicyPrivilege = Static<typeof PolicyPrivilegeSchema>

export const NamespacePrivilegeSchema = Type.Union(
  [
    Type.Literal('SEMANTIC_MODEL_LIST'),
    Type.Literal('SEMANTIC_MODEL_CREATE'),
    Type.Literal('SEMANTIC_MODEL_READ'),
    Type.Literal('SEMANTIC_MODEL_WRITE'),
    Type.Literal('SEMANTIC_MODEL_DROP'),
    Type.Literal('SEMANTIC_MODEL_FULL_METADATA'),
    Type.Literal('SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE'),
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('CATALOG_MANAGE_CONTENT'),
    Type.Literal('CATALOG_MANAGE_METADATA'),
    Type.Literal('NAMESPACE_CREATE'),
    Type.Literal('TABLE_CREATE'),
    Type.Literal('VIEW_CREATE'),
    Type.Literal('NAMESPACE_DROP'),
    Type.Literal('TABLE_DROP'),
    Type.Literal('VIEW_DROP'),
    Type.Literal('NAMESPACE_LIST'),
    Type.Literal('TABLE_LIST'),
    Type.Literal('VIEW_LIST'),
    Type.Literal('NAMESPACE_READ_PROPERTIES'),
    Type.Literal('TABLE_READ_PROPERTIES'),
    Type.Literal('VIEW_READ_PROPERTIES'),
    Type.Literal('NAMESPACE_WRITE_PROPERTIES'),
    Type.Literal('TABLE_WRITE_PROPERTIES'),
    Type.Literal('VIEW_WRITE_PROPERTIES'),
    Type.Literal('TABLE_READ_DATA'),
    Type.Literal('TABLE_WRITE_DATA'),
    Type.Literal('TABLE_READ_METRICS'),
    Type.Literal('NAMESPACE_FULL_METADATA'),
    Type.Literal('TABLE_FULL_METADATA'),
    Type.Literal('VIEW_FULL_METADATA'),
    Type.Literal('POLICY_CREATE'),
    Type.Literal('POLICY_WRITE'),
    Type.Literal('POLICY_READ'),
    Type.Literal('POLICY_DROP'),
    Type.Literal('POLICY_LIST'),
    Type.Literal('POLICY_FULL_METADATA'),
    Type.Literal('NAMESPACE_ATTACH_POLICY'),
    Type.Literal('NAMESPACE_DETACH_POLICY'),
    Type.Literal('TABLE_ASSIGN_UUID'),
    Type.Literal('TABLE_UPGRADE_FORMAT_VERSION'),
    Type.Literal('TABLE_ADD_SCHEMA'),
    Type.Literal('TABLE_SET_CURRENT_SCHEMA'),
    Type.Literal('TABLE_ADD_PARTITION_SPEC'),
    Type.Literal('TABLE_ADD_SORT_ORDER'),
    Type.Literal('TABLE_SET_DEFAULT_SORT_ORDER'),
    Type.Literal('TABLE_ADD_SNAPSHOT'),
    Type.Literal('TABLE_SET_SNAPSHOT_REF'),
    Type.Literal('TABLE_REMOVE_SNAPSHOTS'),
    Type.Literal('TABLE_REMOVE_SNAPSHOT_REF'),
    Type.Literal('TABLE_SET_LOCATION'),
    Type.Literal('TABLE_SET_PROPERTIES'),
    Type.Literal('TABLE_REMOVE_PROPERTIES'),
    Type.Literal('TABLE_SET_STATISTICS'),
    Type.Literal('TABLE_REMOVE_STATISTICS'),
    Type.Literal('TABLE_REMOVE_PARTITION_SPECS'),
    Type.Literal('TABLE_MANAGE_STRUCTURE'),
    Type.Literal('TABLE_READ_LINEAGE'),
    Type.Literal('TABLE_INGEST_LINEAGE'),
    Type.Literal('VIEW_READ_LINEAGE'),
    Type.Literal('VIEW_INGEST_LINEAGE'),
  ],
  { ref: 'NamespacePrivilege' },
)

export type NamespacePrivilege = Static<typeof NamespacePrivilegeSchema>

export const CatalogPrivilegeSchema = Type.Union(
  [
    Type.Literal('SEMANTIC_MODEL_LIST'),
    Type.Literal('SEMANTIC_MODEL_CREATE'),
    Type.Literal('SEMANTIC_MODEL_READ'),
    Type.Literal('SEMANTIC_MODEL_WRITE'),
    Type.Literal('SEMANTIC_MODEL_DROP'),
    Type.Literal('SEMANTIC_MODEL_FULL_METADATA'),
    Type.Literal('SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE'),
    Type.Literal('CATALOG_MANAGE_ACCESS'),
    Type.Literal('CATALOG_MANAGE_CONTENT'),
    Type.Literal('CATALOG_MANAGE_METADATA'),
    Type.Literal('CATALOG_READ_PROPERTIES'),
    Type.Literal('CATALOG_READ_CONFIG'),
    Type.Literal('CATALOG_WRITE_PROPERTIES'),
    Type.Literal('NAMESPACE_CREATE'),
    Type.Literal('TABLE_CREATE'),
    Type.Literal('VIEW_CREATE'),
    Type.Literal('NAMESPACE_DROP'),
    Type.Literal('TABLE_DROP'),
    Type.Literal('VIEW_DROP'),
    Type.Literal('NAMESPACE_LIST'),
    Type.Literal('TABLE_LIST'),
    Type.Literal('VIEW_LIST'),
    Type.Literal('NAMESPACE_READ_PROPERTIES'),
    Type.Literal('TABLE_READ_PROPERTIES'),
    Type.Literal('VIEW_READ_PROPERTIES'),
    Type.Literal('NAMESPACE_WRITE_PROPERTIES'),
    Type.Literal('TABLE_WRITE_PROPERTIES'),
    Type.Literal('VIEW_WRITE_PROPERTIES'),
    Type.Literal('TABLE_READ_DATA'),
    Type.Literal('TABLE_WRITE_DATA'),
    Type.Literal('TABLE_READ_METRICS'),
    Type.Literal('NAMESPACE_FULL_METADATA'),
    Type.Literal('TABLE_FULL_METADATA'),
    Type.Literal('VIEW_FULL_METADATA'),
    Type.Literal('POLICY_CREATE'),
    Type.Literal('POLICY_WRITE'),
    Type.Literal('POLICY_READ'),
    Type.Literal('POLICY_DROP'),
    Type.Literal('POLICY_LIST'),
    Type.Literal('POLICY_FULL_METADATA'),
    Type.Literal('CATALOG_ATTACH_POLICY'),
    Type.Literal('CATALOG_DETACH_POLICY'),
    Type.Literal('TABLE_ASSIGN_UUID'),
    Type.Literal('TABLE_UPGRADE_FORMAT_VERSION'),
    Type.Literal('TABLE_ADD_SCHEMA'),
    Type.Literal('TABLE_SET_CURRENT_SCHEMA'),
    Type.Literal('TABLE_ADD_PARTITION_SPEC'),
    Type.Literal('TABLE_ADD_SORT_ORDER'),
    Type.Literal('TABLE_SET_DEFAULT_SORT_ORDER'),
    Type.Literal('TABLE_ADD_SNAPSHOT'),
    Type.Literal('TABLE_SET_SNAPSHOT_REF'),
    Type.Literal('TABLE_REMOVE_SNAPSHOTS'),
    Type.Literal('TABLE_REMOVE_SNAPSHOT_REF'),
    Type.Literal('TABLE_SET_LOCATION'),
    Type.Literal('TABLE_SET_PROPERTIES'),
    Type.Literal('TABLE_REMOVE_PROPERTIES'),
    Type.Literal('TABLE_SET_STATISTICS'),
    Type.Literal('TABLE_REMOVE_STATISTICS'),
    Type.Literal('TABLE_REMOVE_PARTITION_SPECS'),
    Type.Literal('TABLE_MANAGE_STRUCTURE'),
    Type.Literal('TABLE_READ_LINEAGE'),
    Type.Literal('TABLE_INGEST_LINEAGE'),
    Type.Literal('VIEW_READ_LINEAGE'),
    Type.Literal('VIEW_INGEST_LINEAGE'),
  ],
  { ref: 'CatalogPrivilege' },
)

export type CatalogPrivilege = Static<typeof CatalogPrivilegeSchema>

export const GrantResourceSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('catalog'),
      Type.Literal('namespace'),
      Type.Literal('table'),
      Type.Literal('view'),
      Type.Literal('policy'),
      Type.Literal('semantic-model'),
    ]),
  },
  { ref: 'GrantResource' },
)

export type GrantResource = Static<typeof GrantResourceSchema>

export const AddGrantRequestSchema = Type.Object(
  { grant: GrantResourceSchema },
  { ref: 'AddGrantRequest' },
)

export type AddGrantRequest = Static<typeof AddGrantRequestSchema>

export const RevokeGrantRequestSchema = Type.Object(
  { grant: GrantResourceSchema },
  { ref: 'RevokeGrantRequest' },
)

export type RevokeGrantRequest = Static<typeof RevokeGrantRequestSchema>

export const ViewGrantSchema = Type.Intersect(
  [
    GrantResourceSchema,
    Type.Object({
      namespace: Type.Array(Type.String()),
      viewName: Type.String({ minLength: 1, maxLength: 256 }),
      privilege: ViewPrivilegeSchema,
    }),
  ],
  { ref: 'ViewGrant' },
)

export type ViewGrant = Static<typeof ViewGrantSchema>

export const TableGrantSchema = Type.Intersect(
  [
    GrantResourceSchema,
    Type.Object({
      namespace: Type.Array(Type.String()),
      tableName: Type.String({ minLength: 1, maxLength: 256 }),
      privilege: TablePrivilegeSchema,
    }),
  ],
  { ref: 'TableGrant' },
)

export type TableGrant = Static<typeof TableGrantSchema>

export const SemanticModelGrantSchema = Type.Intersect(
  [
    GrantResourceSchema,
    Type.Object({
      namespace: Type.Array(Type.String()),
      semanticModelName: Type.String({ minLength: 1, maxLength: 256 }),
      privilege: SemanticModelPrivilegeSchema,
    }),
  ],
  { ref: 'SemanticModelGrant' },
)

export type SemanticModelGrant = Static<typeof SemanticModelGrantSchema>

export const PolicyGrantSchema = Type.Intersect(
  [
    GrantResourceSchema,
    Type.Object({
      namespace: Type.Array(Type.String()),
      policyName: Type.String(),
      privilege: PolicyPrivilegeSchema,
    }),
  ],
  { ref: 'PolicyGrant' },
)

export type PolicyGrant = Static<typeof PolicyGrantSchema>

export const NamespaceGrantSchema = Type.Intersect(
  [
    GrantResourceSchema,
    Type.Object({ namespace: Type.Array(Type.String()), privilege: NamespacePrivilegeSchema }),
  ],
  { ref: 'NamespaceGrant' },
)

export type NamespaceGrant = Static<typeof NamespaceGrantSchema>

export const CatalogGrantSchema = Type.Intersect(
  [GrantResourceSchema, Type.Object({ privilege: CatalogPrivilegeSchema })],
  { ref: 'CatalogGrant' },
)

export type CatalogGrant = Static<typeof CatalogGrantSchema>

export const GrantResourcesSchema = Type.Object(
  { grants: Type.Array(GrantResourceSchema) },
  { ref: 'GrantResources' },
)

export type GrantResources = Static<typeof GrantResourcesSchema>

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'The OAuth 2 client credentials flow below uses the Polaris token endpoint. When authenticating with an external identity provider, use its token URL.',
  flows: { clientCredentials: { tokenUrl: '/api/catalog/v1/oauth/tokens', scopes: {} } },
}
