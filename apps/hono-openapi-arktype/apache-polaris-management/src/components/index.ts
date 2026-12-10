import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StorageConfigInfoSchema = type({
  storageType: type("'S3' | 'GCS' | 'AZURE' | 'FILE'").describe(
    'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
  ),
  'allowedLocations?': 'string[]',
  'storageName?': type('string').describe(
    'An optional name referencing a server-side storage configuration',
  ),
})
  .describe('A storage configuration used by catalogs')
  .configure({ ref: 'StorageConfigInfo' })

export type StorageConfigInfo = typeof StorageConfigInfoSchema.infer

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
})
  .describe(
    'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
  )
  .configure({ ref: 'Catalog' })

export type Catalog = typeof CatalogSchema.infer

export const CatalogsSchema = type({ catalogs: type(CatalogSchema).array() })
  .describe('A list of Catalog objects')
  .configure({ ref: 'Catalogs' })

export type Catalogs = typeof CatalogsSchema.infer

export const CreateCatalogRequestSchema = type({ catalog: CatalogSchema })
  .describe('Request to create a new catalog')
  .configure({ ref: 'CreateCatalogRequest' })

export type CreateCatalogRequest = typeof CreateCatalogRequestSchema.infer

export const PolarisCatalogSchema = CatalogSchema.describe(
  'The base catalog type - this contains all the fields necessary to construct an INTERNAL catalog',
).configure({ ref: 'PolarisCatalog' })

export type PolarisCatalog = typeof PolarisCatalogSchema.infer

export const AuthenticationParametersSchema = type({
  authenticationType: type("'OAUTH' | 'BEARER' | 'SIGV4' | 'IMPLICIT' | 'GCP'").describe(
    'The type of authentication to use when connecting to the remote rest service',
  ),
})
  .describe('Authentication-specific information for a connection')
  .configure({ ref: 'AuthenticationParameters' })

export type AuthenticationParameters = typeof AuthenticationParametersSchema.infer

export const ServiceIdentityInfoSchema = type({
  identityType: type("'AWS_IAM'").describe(
    'The type of identity used to access external resources',
  ),
})
  .describe('Identity metadata for the Polaris service used to access external resources.')
  .configure({ ref: 'ServiceIdentityInfo' })

export type ServiceIdentityInfo = typeof ServiceIdentityInfoSchema.infer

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
})
  .describe(
    'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
  )
  .configure({ ref: 'ConnectionConfigInfo' })

export type ConnectionConfigInfo = typeof ConnectionConfigInfoSchema.infer

export const ExternalCatalogSchema = type(CatalogSchema)
  .and(type({ 'connectionConfigInfo?': ConnectionConfigInfoSchema }))
  .describe('An externally managed catalog')
  .configure({ ref: 'ExternalCatalog' })

export type ExternalCatalog = typeof ExternalCatalogSchema.infer

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to an Iceberg REST Catalog',
).configure({ ref: 'IcebergRestConnectionConfigInfo' })

export type IcebergRestConnectionConfigInfo = typeof IcebergRestConnectionConfigInfoSchema.infer

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a Hadoop Catalog. The catalog is initialized from\n`warehouse`; `uri` is ignored.\n',
).configure({ ref: 'HadoopConnectionConfigInfo' })

export type HadoopConnectionConfigInfo = typeof HadoopConnectionConfigInfoSchema.infer

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a Hive Catalog',
).configure({ ref: 'HiveConnectionConfigInfo' })

export type HiveConnectionConfigInfo = typeof HiveConnectionConfigInfoSchema.infer

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema.describe(
  'Configuration necessary for connecting to a BigQuery Metastore Catalog.\nRequired properties in the properties map:\n- gcp.bigquery.project-id: The GCP project ID\n- warehouse: The warehouse location for the BigQuery Metastore Catalog\n',
).configure({ ref: 'BigQueryMetastoreConnectionConfigInfo' })

export type BigQueryMetastoreConnectionConfigInfo =
  typeof BigQueryMetastoreConnectionConfigInfoSchema.infer

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Uses GCP authentication from the Iceberg codebase',
).configure({ ref: 'GcpAuthenticationParameters' })

export type GcpAuthenticationParameters = typeof GcpAuthenticationParametersSchema.infer

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema.describe(
  'OAuth authentication based on client_id/client_secret',
).configure({ ref: 'OAuthClientCredentialsParameters' })

export type OAuthClientCredentialsParameters = typeof OAuthClientCredentialsParametersSchema.infer

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Bearer authentication directly embedded in request auth headers',
).configure({ ref: 'BearerAuthenticationParameters' })

export type BearerAuthenticationParameters = typeof BearerAuthenticationParametersSchema.infer

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'AWS Signature Version 4 authentication',
).configure({ ref: 'SigV4AuthenticationParameters' })

export type SigV4AuthenticationParameters = typeof SigV4AuthenticationParametersSchema.infer

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema.describe(
  'Polaris does not explicitly accept any authentication parameters for the connection. Authentication parameters found in the environment and/or configuration files will be used for this connection.',
).configure({ ref: 'ImplicitAuthenticationParameters' })

export type ImplicitAuthenticationParameters = typeof ImplicitAuthenticationParametersSchema.infer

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
  .configure({ ref: 'AwsStorageConfigInfo' })

export type AwsStorageConfigInfo = typeof AwsStorageConfigInfoSchema.infer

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
  .configure({ ref: 'AzureStorageConfigInfo' })

export type AzureStorageConfigInfo = typeof AzureStorageConfigInfoSchema.infer

export const GcpStorageConfigInfoSchema = type(StorageConfigInfoSchema)
  .and(
    type({
      'gcsServiceAccount?': type('string').describe('a Google cloud storage service account'),
    }),
  )
  .describe('gcp storage configuration info')
  .configure({ ref: 'GcpStorageConfigInfo' })

export type GcpStorageConfigInfo = typeof GcpStorageConfigInfoSchema.infer

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema.describe(
  'file storage configuration info',
).configure({ ref: 'FileStorageConfigInfo' })

export type FileStorageConfigInfo = typeof FileStorageConfigInfoSchema.infer

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfo = typeof AwsIamServiceIdentityInfoSchema.infer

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
})
  .describe(
    'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
  )
  .configure({ ref: 'UpdateCatalogRequest' })

export type UpdateCatalogRequest = typeof UpdateCatalogRequestSchema.infer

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
})
  .describe('A Polaris principal.')
  .configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const PrincipalsSchema = type({ principals: type(PrincipalSchema).array() })
  .describe('A list of Principals')
  .configure({ ref: 'Principals' })

export type Principals = typeof PrincipalsSchema.infer

export const PrincipalWithCredentialsSchema = type({
  principal: PrincipalSchema,
  credentials: type({ 'clientId?': 'string', 'clientSecret?': 'string' }),
})
  .describe(
    'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
  )
  .configure({ ref: 'PrincipalWithCredentials' })

export type PrincipalWithCredentials = typeof PrincipalWithCredentialsSchema.infer

export const CreatePrincipalRequestSchema = type({
  principal: PrincipalSchema,
  'credentialRotationRequired?': type('boolean').describe(
    'If true, the initial credentials can only be used to call rotateCredentials',
  ),
}).configure({ ref: 'CreatePrincipalRequest' })

export type CreatePrincipalRequest = typeof CreatePrincipalRequestSchema.infer

export const UpdatePrincipalRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
    ),
})
  .describe('Updates to apply to a Principal')
  .configure({ ref: 'UpdatePrincipalRequest' })

export type UpdatePrincipalRequest = typeof UpdatePrincipalRequestSchema.infer

export const ResetPrincipalRequestSchema = type({
  'clientId?': type('string').describe(
    'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
  ),
  'clientSecret?': type('string').describe(
    'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
  ),
}).configure({ ref: 'ResetPrincipalRequest' })

export type ResetPrincipalRequest = typeof ResetPrincipalRequestSchema.infer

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
}).configure({ ref: 'PrincipalRole' })

export type PrincipalRole = typeof PrincipalRoleSchema.infer

export const PrincipalRolesSchema = type({ roles: type(PrincipalRoleSchema).array() }).configure({
  ref: 'PrincipalRoles',
})

export type PrincipalRoles = typeof PrincipalRolesSchema.infer

export const GrantPrincipalRoleRequestSchema = type({
  principalRole: PrincipalRoleSchema,
}).configure({ ref: 'GrantPrincipalRoleRequest' })

export type GrantPrincipalRoleRequest = typeof GrantPrincipalRoleRequestSchema.infer

export const CreatePrincipalRoleRequestSchema = type({
  principalRole: PrincipalRoleSchema,
}).configure({ ref: 'CreatePrincipalRoleRequest' })

export type CreatePrincipalRoleRequest = typeof CreatePrincipalRoleRequestSchema.infer

export const UpdatePrincipalRoleRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
    ),
})
  .describe('Updates to apply to a Principal Role')
  .configure({ ref: 'UpdatePrincipalRoleRequest' })

export type UpdatePrincipalRoleRequest = typeof UpdatePrincipalRoleRequestSchema.infer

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
}).configure({ ref: 'CatalogRole' })

export type CatalogRole = typeof CatalogRoleSchema.infer

export const CatalogRolesSchema = type({
  roles: type(CatalogRoleSchema).array().describe('The list of catalog roles'),
}).configure({ ref: 'CatalogRoles' })

export type CatalogRoles = typeof CatalogRolesSchema.infer

export const GrantCatalogRoleRequestSchema = type({ catalogRole: CatalogRoleSchema }).configure({
  ref: 'GrantCatalogRoleRequest',
})

export type GrantCatalogRoleRequest = typeof GrantCatalogRoleRequestSchema.infer

export const CreateCatalogRoleRequestSchema = type({ catalogRole: CatalogRoleSchema }).configure({
  ref: 'CreateCatalogRoleRequest',
})

export type CreateCatalogRoleRequest = typeof CreateCatalogRoleRequestSchema.infer

export const UpdateCatalogRoleRequestSchema = type({
  currentEntityVersion: type('number.integer').describe(
    'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
  ),
  properties: type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
    ),
})
  .describe('Updates to apply to a Catalog Role')
  .configure({ ref: 'UpdateCatalogRoleRequest' })

export type UpdateCatalogRoleRequest = typeof UpdateCatalogRoleRequestSchema.infer

export const ViewPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'VIEW_DROP' | 'VIEW_LIST' | 'VIEW_READ_PROPERTIES' | 'VIEW_WRITE_PROPERTIES' | 'VIEW_FULL_METADATA' | 'VIEW_READ_LINEAGE' | 'VIEW_INGEST_LINEAGE'",
).configure({ ref: 'ViewPrivilege' })

export type ViewPrivilege = typeof ViewPrivilegeSchema.infer

export const TablePrivilegeSchema = type
  .enumerated(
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
  .configure({ ref: 'TablePrivilege' })

export type TablePrivilege = typeof TablePrivilegeSchema.infer

export const SemanticModelPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'SEMANTIC_MODEL_READ' | 'SEMANTIC_MODEL_WRITE' | 'SEMANTIC_MODEL_DROP' | 'SEMANTIC_MODEL_FULL_METADATA' | 'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE'",
).configure({ ref: 'SemanticModelPrivilege' })

export type SemanticModelPrivilege = typeof SemanticModelPrivilegeSchema.infer

export const PolicyPrivilegeSchema = type(
  "'CATALOG_MANAGE_ACCESS' | 'POLICY_READ' | 'POLICY_DROP' | 'POLICY_WRITE' | 'POLICY_LIST' | 'POLICY_FULL_METADATA' | 'POLICY_ATTACH' | 'POLICY_DETACH'",
).configure({ ref: 'PolicyPrivilege' })

export type PolicyPrivilege = typeof PolicyPrivilegeSchema.infer

export const NamespacePrivilegeSchema = type
  .enumerated(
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
  .configure({ ref: 'NamespacePrivilege' })

export type NamespacePrivilege = typeof NamespacePrivilegeSchema.infer

export const CatalogPrivilegeSchema = type
  .enumerated(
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
  .configure({ ref: 'CatalogPrivilege' })

export type CatalogPrivilege = typeof CatalogPrivilegeSchema.infer

export const GrantResourceSchema = type({
  type: "'catalog' | 'namespace' | 'table' | 'view' | 'policy' | 'semantic-model'",
}).configure({ ref: 'GrantResource' })

export type GrantResource = typeof GrantResourceSchema.infer

export const AddGrantRequestSchema = type({ grant: GrantResourceSchema }).configure({
  ref: 'AddGrantRequest',
})

export type AddGrantRequest = typeof AddGrantRequestSchema.infer

export const RevokeGrantRequestSchema = type({ grant: GrantResourceSchema }).configure({
  ref: 'RevokeGrantRequest',
})

export type RevokeGrantRequest = typeof RevokeGrantRequestSchema.infer

export const ViewGrantSchema = type(GrantResourceSchema)
  .and(
    type({
      namespace: 'string[]',
      viewName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      privilege: ViewPrivilegeSchema,
    }),
  )
  .configure({ ref: 'ViewGrant' })

export type ViewGrant = typeof ViewGrantSchema.infer

export const TableGrantSchema = type(GrantResourceSchema)
  .and(
    type({
      namespace: 'string[]',
      tableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      privilege: TablePrivilegeSchema,
    }),
  )
  .configure({ ref: 'TableGrant' })

export type TableGrant = typeof TableGrantSchema.infer

export const SemanticModelGrantSchema = type(GrantResourceSchema)
  .and(
    type({
      namespace: 'string[]',
      semanticModelName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      privilege: SemanticModelPrivilegeSchema,
    }),
  )
  .configure({ ref: 'SemanticModelGrant' })

export type SemanticModelGrant = typeof SemanticModelGrantSchema.infer

export const PolicyGrantSchema = type(GrantResourceSchema)
  .and(type({ namespace: 'string[]', policyName: 'string', privilege: PolicyPrivilegeSchema }))
  .configure({ ref: 'PolicyGrant' })

export type PolicyGrant = typeof PolicyGrantSchema.infer

export const NamespaceGrantSchema = type(GrantResourceSchema)
  .and(type({ namespace: 'string[]', privilege: NamespacePrivilegeSchema }))
  .configure({ ref: 'NamespaceGrant' })

export type NamespaceGrant = typeof NamespaceGrantSchema.infer

export const CatalogGrantSchema = type(GrantResourceSchema)
  .and(type({ privilege: CatalogPrivilegeSchema }))
  .configure({ ref: 'CatalogGrant' })

export type CatalogGrant = typeof CatalogGrantSchema.infer

export const GrantResourcesSchema = type({ grants: type(GrantResourceSchema).array() }).configure({
  ref: 'GrantResources',
})

export type GrantResources = typeof GrantResourcesSchema.infer

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'The OAuth 2 client credentials flow below uses the Polaris token endpoint. When authenticating with an external identity provider, use its token URL.',
  flows: { clientCredentials: { tokenUrl: '/api/catalog/v1/oauth/tokens', scopes: {} } },
}
