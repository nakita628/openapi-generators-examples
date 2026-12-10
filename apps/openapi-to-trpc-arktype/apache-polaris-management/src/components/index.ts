import { type } from 'arktype'

export const StorageConfigInfoSchema = type({
  storageType: type("'S3' | 'GCS' | 'AZURE' | 'FILE'").describe(
    'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
  ),
  'allowedLocations?': 'string[]',
  'storageName?': type('string').describe(
    'An optional name referencing a server-side storage configuration',
  ),
}).describe('A storage configuration used by catalogs')

export type StorageConfigInfoSchema = typeof StorageConfigInfoSchema.infer

export const CatalogSchema = type({
  type: type("'INTERNAL' | 'EXTERNAL'").describe('the type of catalog - internal or external'),
  name: type('string')
    .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The name of the catalog'),
  properties: type({ 'default-base-location': 'string' }).narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['default-base-location'].includes(key) || type('string').allows(value),
    ),
  ),
  'createTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation time represented as unix epoch timestamp in milliseconds'),
  'lastUpdateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The last update time represented as unix epoch timestamp in milliseconds'),
  'entityVersion?': type('number.integer').describe(
    'The version of the catalog object used to determine if the catalog metadata has changed',
  ),
  storageConfigInfo: StorageConfigInfoSchema,
}).describe(
  'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
)

export type CatalogSchema = typeof CatalogSchema.infer

export const CatalogsSchema = type({ catalogs: type(CatalogSchema).array() }).describe(
  'A list of Catalog objects',
)

export type CatalogsSchema = typeof CatalogsSchema.infer

export const CreateCatalogRequestSchema = type({ catalog: CatalogSchema }).describe(
  'Request to create a new catalog',
)

export type CreateCatalogRequestSchema = typeof CreateCatalogRequestSchema.infer

export const PolarisCatalogSchema = CatalogSchema.describe(
  'The base catalog type - this contains all the fields necessary to construct an INTERNAL catalog',
)

export type PolarisCatalogSchema = typeof PolarisCatalogSchema.infer

export const AuthenticationParametersSchema = type({
  authenticationType: type("'OAUTH' | 'BEARER' | 'SIGV4' | 'IMPLICIT' | 'GCP'").describe(
    'The type of authentication to use when connecting to the remote rest service',
  ),
}).describe('Authentication-specific information for a connection')

export type AuthenticationParametersSchema = typeof AuthenticationParametersSchema.infer

export const ServiceIdentityInfoSchema = type({
  identityType: type("'AWS_IAM'").describe(
    'The type of identity used to access external resources',
  ),
}).describe('Identity metadata for the Polaris service used to access external resources.')

export type ServiceIdentityInfoSchema = typeof ServiceIdentityInfoSchema.infer

export const ConnectionConfigInfoSchema = type({
  connectionType: type("'ICEBERG_REST' | 'HADOOP' | 'HIVE' | 'BIGQUERY'").describe(
    'The type of remote catalog service represented by this connection',
  ),
  'uri?': type('string').describe(
    'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
  ),
  'authenticationParameters?': AuthenticationParametersSchema,
  'serviceIdentity?': ServiceIdentityInfoSchema,
  'properties?': type({ '[string]': 'string' }).describe('Additional connection properties'),
}).describe(
  'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
)

export type ConnectionConfigInfoSchema = typeof ConnectionConfigInfoSchema.infer

export const ExternalCatalogSchema = type(CatalogSchema)
  .and(type({ 'connectionConfigInfo?': ConnectionConfigInfoSchema }))
  .describe('An externally managed catalog')

export type ExternalCatalogSchema = typeof ExternalCatalogSchema.infer

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to an Iceberg REST Catalog',
)

export type IcebergRestConnectionConfigInfoSchema =
  typeof IcebergRestConnectionConfigInfoSchema.infer

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a Hadoop Catalog. The catalog is initialized from\n`warehouse`; `uri` is ignored.\n',
)

export type HadoopConnectionConfigInfoSchema = typeof HadoopConnectionConfigInfoSchema.infer

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a Hive Catalog',
)

export type HiveConnectionConfigInfoSchema = typeof HiveConnectionConfigInfoSchema.infer

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a BigQuery Metastore Catalog.\nRequired properties in the properties map:\n- gcp.bigquery.project-id: The GCP project ID\n- warehouse: The warehouse location for the BigQuery Metastore Catalog\n',
)

export type BigQueryMetastoreConnectionConfigInfoSchema =
  typeof BigQueryMetastoreConnectionConfigInfoSchema.infer

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Uses GCP authentication from the Iceberg codebase',
)

export type GcpAuthenticationParametersSchema = typeof GcpAuthenticationParametersSchema.infer

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema.describe(
  'OAuth authentication based on client_id/client_secret',
)

export type OAuthClientCredentialsParametersSchema =
  typeof OAuthClientCredentialsParametersSchema.infer

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Bearer authentication directly embedded in request auth headers',
)

export type BearerAuthenticationParametersSchema = typeof BearerAuthenticationParametersSchema.infer

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'AWS Signature Version 4 authentication',
)

export type SigV4AuthenticationParametersSchema = typeof SigV4AuthenticationParametersSchema.infer

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Polaris does not explicitly accept any authentication parameters for the connection. Authentication parameters found in the environment and/or configuration files will be used for this connection.',
)

export type ImplicitAuthenticationParametersSchema =
  typeof ImplicitAuthenticationParametersSchema.infer

export const AwsStorageConfigInfoSchema = type(StorageConfigInfoSchema)
  .and(
    type({
      'roleArn?': type('string').describe(
        'the aws role arn that grants privileges on the S3 buckets',
      ),
      'externalId?': type('string').describe(
        'an optional external id used to establish a trust relationship with AWS in the trust policy',
      ),
      'userArn?': type('string').describe('the aws user arn used to assume the aws role'),
      'currentKmsKey?': type('string').describe(
        'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
      ),
      'allowedKmsKeys?': type('string[]').describe(
        'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
      ),
      'encryptionKeys?': type('string[]').describe(
        'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
      ),
      'decryptionKeys?': type('string[]').describe(
        'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
      ),
      'region?': type('string').describe('the aws region where data is stored'),
      'endpoint?': type('string').describe(
        'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
      ),
      'stsEndpoint?': type('string').describe(
        "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
      ),
      'stsUnavailable?': type('boolean').describe(
        'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
      ),
      'endpointInternal?': type('string').describe(
        'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
      ),
      'pathStyleAccess?': type('boolean').describe(
        "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
      ),
      'kmsUnavailable?': type('boolean').describe(
        'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
      ),
      'credentialVendingMechanism?': type('string').describe(
        "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
      ),
    }),
  )
  .describe('aws storage configuration info')

export type AwsStorageConfigInfoSchema = typeof AwsStorageConfigInfoSchema.infer

export const AzureStorageConfigInfoSchema = type(StorageConfigInfoSchema)
  .and(
    type({
      tenantId: type('string').describe('the tenant id that the storage accounts belong to'),
      'multiTenantAppName?': type('string').describe('the name of the azure client application'),
      'consentUrl?': type('string').describe('URL to the Azure permissions request page'),
      'hierarchical?': type('boolean').describe(
        "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
      ),
    }),
  )
  .describe('azure storage configuration info')

export type AzureStorageConfigInfoSchema = typeof AzureStorageConfigInfoSchema.infer

export const GcpStorageConfigInfoSchema = type(StorageConfigInfoSchema)
  .and(
    type({
      'gcsServiceAccount?': type('string').describe('a Google cloud storage service account'),
    }),
  )
  .describe('gcp storage configuration info')

export type GcpStorageConfigInfoSchema = typeof GcpStorageConfigInfoSchema.infer

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema.describe(
  'file storage configuration info',
)

export type FileStorageConfigInfoSchema = typeof FileStorageConfigInfoSchema.infer

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfoSchema = typeof AwsIamServiceIdentityInfoSchema.infer

export const UpdateCatalogRequestSchema = type({
  'currentEntityVersion?': type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  'properties?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
    ),
  'storageConfigInfo?': StorageConfigInfoSchema,
}).describe(
  'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
)

export type UpdateCatalogRequestSchema = typeof UpdateCatalogRequestSchema.infer

export const PrincipalSchema = type({
  name: type('string')
    .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'clientId?': type('string').describe(
    'The output-only OAuth clientId associated with this principal if applicable',
  ),
  'properties?': type({ '[string]': 'string' }),
  'createTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastUpdateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'entityVersion?': type('number.integer').describe(
    'The version of the principal object used to determine if the principal metadata has changed',
  ),
}).describe('A Polaris principal.')

export type PrincipalSchema = typeof PrincipalSchema.infer

export const PrincipalsSchema = type({ principals: type(PrincipalSchema).array() }).describe(
  'A list of Principals',
)

export type PrincipalsSchema = typeof PrincipalsSchema.infer

export const PrincipalWithCredentialsSchema = type({
  principal: PrincipalSchema,
  credentials: type({ 'clientId?': 'string', 'clientSecret?': 'string' }),
}).describe(
  'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
)

export type PrincipalWithCredentialsSchema = typeof PrincipalWithCredentialsSchema.infer

export const CreatePrincipalRequestSchema = type({
  principal: PrincipalSchema,
  'credentialRotationRequired?': type('boolean').describe(
    'If true, the initial credentials can only be used to call rotateCredentials',
  ),
})

export type CreatePrincipalRequestSchema = typeof CreatePrincipalRequestSchema.infer

export const UpdatePrincipalRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
    ),
}).describe('Updates to apply to a Principal')

export type UpdatePrincipalRequestSchema = typeof UpdatePrincipalRequestSchema.infer

export const ResetPrincipalRequestSchema = type({
  'clientId?': type('string').describe(
    'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
  ),
  'clientSecret?': type('string').describe(
    'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
  ),
})

export type ResetPrincipalRequestSchema = typeof ResetPrincipalRequestSchema.infer

export const PrincipalRoleSchema = type({
  name: type('string')
    .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The name of the role'),
  'federated?': type('boolean').describe(
    'Whether the principal role is a federated role (that is, managed by an external identity provider)',
  ),
  'properties?': type({ '[string]': 'string' }),
  'createTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastUpdateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'entityVersion?': type('number.integer').describe(
    'The version of the principal role object used to determine if the principal role metadata has changed',
  ),
})

export type PrincipalRoleSchema = typeof PrincipalRoleSchema.infer

export const PrincipalRolesSchema = type({ roles: type(PrincipalRoleSchema).array() })

export type PrincipalRolesSchema = typeof PrincipalRolesSchema.infer

export const GrantPrincipalRoleRequestSchema = type({ principalRole: PrincipalRoleSchema })

export type GrantPrincipalRoleRequestSchema = typeof GrantPrincipalRoleRequestSchema.infer

export const CreatePrincipalRoleRequestSchema = type({ principalRole: PrincipalRoleSchema })

export type CreatePrincipalRoleRequestSchema = typeof CreatePrincipalRoleRequestSchema.infer

export const UpdatePrincipalRoleRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
    ),
}).describe('Updates to apply to a Principal Role')

export type UpdatePrincipalRoleRequestSchema = typeof UpdatePrincipalRoleRequestSchema.infer

export const CatalogRoleSchema = type({
  name: type('string')
    .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The name of the role'),
  'properties?': type({ '[string]': 'string' }),
  'createTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastUpdateTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'entityVersion?': type('number.integer').describe(
    'The version of the catalog role object used to determine if the catalog role metadata has changed',
  ),
})

export type CatalogRoleSchema = typeof CatalogRoleSchema.infer

export const CatalogRolesSchema = type({
  roles: type(CatalogRoleSchema).array().describe('The list of catalog roles'),
})

export type CatalogRolesSchema = typeof CatalogRolesSchema.infer

export const GrantCatalogRoleRequestSchema = type({ catalogRole: CatalogRoleSchema })

export type GrantCatalogRoleRequestSchema = typeof GrantCatalogRoleRequestSchema.infer

export const CreateCatalogRoleRequestSchema = type({ catalogRole: CatalogRoleSchema })

export type CreateCatalogRoleRequestSchema = typeof CreateCatalogRoleRequestSchema.infer

export const UpdateCatalogRoleRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
    ),
}).describe('Updates to apply to a Catalog Role')

export type UpdateCatalogRoleRequestSchema = typeof UpdateCatalogRoleRequestSchema.infer

export const ViewPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'VIEW_DROP' | 'VIEW_LIST' | 'VIEW_READ_PROPERTIES' | 'VIEW_WRITE_PROPERTIES' | 'VIEW_FULL_METADATA' | 'VIEW_READ_LINEAGE' | 'VIEW_INGEST_LINEAGE'",
)

export type ViewPrivilegeSchema = typeof ViewPrivilegeSchema.infer

export const TablePrivilegeSchema = type.enumerated(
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
)

export type TablePrivilegeSchema = typeof TablePrivilegeSchema.infer

export const SemanticModelPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'SEMANTIC_MODEL_READ' | 'SEMANTIC_MODEL_WRITE' | 'SEMANTIC_MODEL_DROP' | 'SEMANTIC_MODEL_FULL_METADATA' | 'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE'",
)

export type SemanticModelPrivilegeSchema = typeof SemanticModelPrivilegeSchema.infer

export const PolicyPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'POLICY_READ' | 'POLICY_DROP' | 'POLICY_WRITE' | 'POLICY_LIST' | 'POLICY_FULL_METADATA' | 'POLICY_ATTACH' | 'POLICY_DETACH'",
)

export type PolicyPrivilegeSchema = typeof PolicyPrivilegeSchema.infer

export const NamespacePrivilegeSchema = type.enumerated(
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
)

export type NamespacePrivilegeSchema = typeof NamespacePrivilegeSchema.infer

export const CatalogPrivilegeSchema = type.enumerated(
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
)

export type CatalogPrivilegeSchema = typeof CatalogPrivilegeSchema.infer

export const GrantResourceSchema = type({
  type: "'catalog' | 'namespace' | 'table' | 'view' | 'policy' | 'semantic-model'",
})

export type GrantResourceSchema = typeof GrantResourceSchema.infer

export const AddGrantRequestSchema = type({ grant: GrantResourceSchema })

export type AddGrantRequestSchema = typeof AddGrantRequestSchema.infer

export const RevokeGrantRequestSchema = type({ grant: GrantResourceSchema })

export type RevokeGrantRequestSchema = typeof RevokeGrantRequestSchema.infer

export const ViewGrantSchema = type(GrantResourceSchema).and(
  type({
    namespace: 'string[]',
    viewName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    privilege: ViewPrivilegeSchema,
  }),
)

export type ViewGrantSchema = typeof ViewGrantSchema.infer

export const TableGrantSchema = type(GrantResourceSchema).and(
  type({
    namespace: 'string[]',
    tableName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    privilege: TablePrivilegeSchema,
  }),
)

export type TableGrantSchema = typeof TableGrantSchema.infer

export const SemanticModelGrantSchema = type(GrantResourceSchema).and(
  type({
    namespace: 'string[]',
    semanticModelName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    privilege: SemanticModelPrivilegeSchema,
  }),
)

export type SemanticModelGrantSchema = typeof SemanticModelGrantSchema.infer

export const PolicyGrantSchema = type(GrantResourceSchema).and(
  type({ namespace: 'string[]', policyName: 'string', privilege: PolicyPrivilegeSchema }),
)

export type PolicyGrantSchema = typeof PolicyGrantSchema.infer

export const NamespaceGrantSchema = type(GrantResourceSchema).and(
  type({ namespace: 'string[]', privilege: NamespacePrivilegeSchema }),
)

export type NamespaceGrantSchema = typeof NamespaceGrantSchema.infer

export const CatalogGrantSchema = type(GrantResourceSchema).and(
  type({ privilege: CatalogPrivilegeSchema }),
)

export type CatalogGrantSchema = typeof CatalogGrantSchema.infer

export const GrantResourcesSchema = type({ grants: type(GrantResourceSchema).array() })

export type GrantResourcesSchema = typeof GrantResourcesSchema.infer
