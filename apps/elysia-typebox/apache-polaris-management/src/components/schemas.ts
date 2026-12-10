import { t } from 'elysia'

export const StorageConfigInfoSchema = t.Object(
  {
    storageType: t.UnionEnum(['S3', 'GCS', 'AZURE', 'FILE'], {
      description:
        'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
      default: undefined,
    }),
    allowedLocations: t.Optional(
      t.Array(t.String(), {
        examples: [
          'For AWS [s3://bucketname/prefix/], for AZURE [abfss://container@storageaccount.blob.core.windows.net/prefix/], for GCP [gs://bucketname/prefix/]',
        ],
      }),
    ),
    storageName: t.Optional(
      t.String({ description: 'An optional name referencing a server-side storage configuration' }),
    ),
  },
  { description: 'A storage configuration used by catalogs' },
)

export const CatalogSchema = t.Object(
  {
    type: t.UnionEnum(['INTERNAL', 'EXTERNAL'], {
      description: 'the type of catalog - internal or external',
      default: 'INTERNAL',
    }),
    name: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the catalog',
    }),
    properties: t.Object(
      { 'default-base-location': t.String() },
      { additionalProperties: t.String() },
    ),
    createTimestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The creation time represented as unix epoch timestamp in milliseconds',
      }),
    ),
    lastUpdateTimestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The last update time represented as unix epoch timestamp in milliseconds',
      }),
    ),
    entityVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The version of the catalog object used to determine if the catalog metadata has changed',
      }),
    ),
    storageConfigInfo: StorageConfigInfoSchema,
  },
  {
    description:
      'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
  },
)

export const CatalogsSchema = t.Object(
  { catalogs: t.Array(CatalogSchema) },
  { description: 'A list of Catalog objects' },
)

export const CreateCatalogRequestSchema = t.Object(
  { catalog: CatalogSchema },
  { description: 'Request to create a new catalog' },
)

export const PolarisCatalogSchema = CatalogSchema

export const AuthenticationParametersSchema = t.Object(
  {
    authenticationType: t.UnionEnum(['OAUTH', 'BEARER', 'SIGV4', 'IMPLICIT', 'GCP'], {
      description: 'The type of authentication to use when connecting to the remote rest service',
      default: undefined,
    }),
  },
  { description: 'Authentication-specific information for a connection' },
)

export const ServiceIdentityInfoSchema = t.Object(
  {
    identityType: t.Literal('AWS_IAM', {
      description: 'The type of identity used to access external resources',
    }),
  },
  {
    description: 'Identity metadata for the Polaris service used to access external resources.',
    readOnly: true,
  },
)

export const ConnectionConfigInfoSchema = t.Object(
  {
    connectionType: t.UnionEnum(['ICEBERG_REST', 'HADOOP', 'HIVE', 'BIGQUERY'], {
      description: 'The type of remote catalog service represented by this connection',
      default: undefined,
    }),
    uri: t.Optional(
      t.String({
        description:
          'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
      }),
    ),
    authenticationParameters: t.Optional(AuthenticationParametersSchema),
    serviceIdentity: t.Optional(ServiceIdentityInfoSchema),
    properties: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Additional connection properties' }),
    ),
  },
  {
    description:
      'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
  },
)

export const ExternalCatalogSchema = t.Intersect(
  [CatalogSchema, t.Object({ connectionConfigInfo: t.Optional(ConnectionConfigInfoSchema) })],
  { description: 'An externally managed catalog' },
)

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema

export const AwsStorageConfigInfoSchema = t.Intersect(
  [
    StorageConfigInfoSchema,
    t.Object({
      roleArn: t.Optional(
        t.String({
          examples: ['arn:aws:iam::123456789001:principal/abc1-b-self1234'],
          description: 'the aws role arn that grants privileges on the S3 buckets',
        }),
      ),
      externalId: t.Optional(
        t.String({
          description:
            'an optional external id used to establish a trust relationship with AWS in the trust policy',
        }),
      ),
      userArn: t.Optional(
        t.String({
          examples: ['arn:aws:iam::123456789001:user/abc1-b-self1234'],
          description: 'the aws user arn used to assume the aws role',
        }),
      ),
      currentKmsKey: t.Optional(
        t.String({
          examples: ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          description:
            'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
          deprecated: true,
        }),
      ),
      allowedKmsKeys: t.Optional(
        t.Array(t.String(), {
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
          description:
            'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
          deprecated: true,
        }),
      ),
      encryptionKeys: t.Optional(
        t.Array(t.String(), {
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
          description:
            'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
        }),
      ),
      decryptionKeys: t.Optional(
        t.Array(t.String(), {
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
          description:
            'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
        }),
      ),
      region: t.Optional(
        t.String({ examples: ['us-east-2'], description: 'the aws region where data is stored' }),
      ),
      endpoint: t.Optional(
        t.String({
          examples: ['https://s3.example.com:1234'],
          description:
            'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
        }),
      ),
      stsEndpoint: t.Optional(
        t.String({
          examples: ['https://sts.example.com:1234'],
          description:
            "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
        }),
      ),
      stsUnavailable: t.Optional(
        t.Boolean({
          description:
            'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
        }),
      ),
      endpointInternal: t.Optional(
        t.String({
          examples: ['https://s3.internal.example.com:1234'],
          description:
            'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
        }),
      ),
      pathStyleAccess: t.Optional(
        t.Boolean({
          examples: [true],
          description:
            "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
          default: false,
        }),
      ),
      kmsUnavailable: t.Optional(
        t.Boolean({
          description:
            'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
        }),
      ),
      credentialVendingMechanism: t.Optional(
        t.String({
          examples: ['STS'],
          description:
            "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
        }),
      ),
    }),
  ],
  { description: 'aws storage configuration info' },
)

export const AzureStorageConfigInfoSchema = t.Intersect(
  [
    StorageConfigInfoSchema,
    t.Object({
      tenantId: t.String({ description: 'the tenant id that the storage accounts belong to' }),
      multiTenantAppName: t.Optional(
        t.String({ description: 'the name of the azure client application' }),
      ),
      consentUrl: t.Optional(
        t.String({ description: 'URL to the Azure permissions request page' }),
      ),
      hierarchical: t.Optional(
        t.Boolean({
          description:
            "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
        }),
      ),
    }),
  ],
  { description: 'azure storage configuration info' },
)

export const GcpStorageConfigInfoSchema = t.Intersect(
  [
    StorageConfigInfoSchema,
    t.Object({
      gcsServiceAccount: t.Optional(
        t.String({ description: 'a Google cloud storage service account' }),
      ),
    }),
  ],
  { description: 'gcp storage configuration info' },
)

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export const UpdateCatalogRequestSchema = t.Object(
  {
    currentEntityVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      }),
    ),
    properties: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
        }),
        t.Null(),
      ]),
    ),
    storageConfigInfo: t.Optional(StorageConfigInfoSchema),
  },
  {
    description:
      'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
  },
)

export const PrincipalSchema = t.Object(
  {
    name: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    clientId: t.Optional(
      t.String({
        description: 'The output-only OAuth clientId associated with this principal if applicable',
      }),
    ),
    properties: t.Optional(t.Record(t.String(), t.String())),
    createTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastUpdateTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    entityVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The version of the principal object used to determine if the principal metadata has changed',
      }),
    ),
  },
  { description: 'A Polaris principal.' },
)

export const PrincipalsSchema = t.Object(
  { principals: t.Array(PrincipalSchema) },
  { description: 'A list of Principals' },
)

export const PrincipalWithCredentialsSchema = t.Object(
  {
    principal: PrincipalSchema,
    credentials: t.Object({
      clientId: t.Optional(t.String()),
      clientSecret: t.Optional(t.String()),
    }),
  },
  {
    description:
      'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
  },
)

export const CreatePrincipalRequestSchema = t.Object({
  principal: PrincipalSchema,
  credentialRotationRequired: t.Optional(
    t.Boolean({
      description: 'If true, the initial credentials can only be used to call rotateCredentials',
    }),
  ),
})

export const UpdatePrincipalRequestSchema = t.Object(
  {
    currentEntityVersion: t.Integer({
      maximum: 9007199254740991,
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Updates to apply to a Principal' },
)

export const ResetPrincipalRequestSchema = t.Object({
  clientId: t.Optional(
    t.String({
      description:
        'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
    }),
  ),
  clientSecret: t.Optional(
    t.String({
      description:
        'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
    }),
  ),
})

export const PrincipalRoleSchema = t.Object({
  name: t.String({
    pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
    minLength: 1,
    maxLength: 256,
    description: 'The name of the role',
  }),
  federated: t.Optional(
    t.Boolean({
      description:
        'Whether the principal role is a federated role (that is, managed by an external identity provider)',
      default: false,
    }),
  ),
  properties: t.Optional(t.Record(t.String(), t.String())),
  createTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdateTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  entityVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The version of the principal role object used to determine if the principal role metadata has changed',
    }),
  ),
})

export const PrincipalRolesSchema = t.Object({ roles: t.Array(PrincipalRoleSchema) })

export const GrantPrincipalRoleRequestSchema = t.Object({ principalRole: PrincipalRoleSchema })

export const CreatePrincipalRoleRequestSchema = t.Object({ principalRole: PrincipalRoleSchema })

export const UpdatePrincipalRoleRequestSchema = t.Object(
  {
    currentEntityVersion: t.Integer({
      maximum: 9007199254740991,
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Updates to apply to a Principal Role' },
)

export const CatalogRoleSchema = t.Object({
  name: t.String({
    pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
    minLength: 1,
    maxLength: 256,
    description: 'The name of the role',
  }),
  properties: t.Optional(t.Record(t.String(), t.String())),
  createTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdateTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  entityVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The version of the catalog role object used to determine if the catalog role metadata has changed',
    }),
  ),
})

export const CatalogRolesSchema = t.Object({
  roles: t.Array(CatalogRoleSchema, { description: 'The list of catalog roles' }),
})

export const GrantCatalogRoleRequestSchema = t.Object({ catalogRole: CatalogRoleSchema })

export const CreateCatalogRoleRequestSchema = t.Object({ catalogRole: CatalogRoleSchema })

export const UpdateCatalogRoleRequestSchema = t.Object(
  {
    currentEntityVersion: t.Integer({
      maximum: 9007199254740991,
      description:
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
    }),
    properties: t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Updates to apply to a Catalog Role' },
)

export const ViewPrivilegeSchema = t.UnionEnum(
  [
    'CATALOG_MANAGE_ACCESS',
    'VIEW_DROP',
    'VIEW_LIST',
    'VIEW_READ_PROPERTIES',
    'VIEW_WRITE_PROPERTIES',
    'VIEW_FULL_METADATA',
    'VIEW_READ_LINEAGE',
    'VIEW_INGEST_LINEAGE',
  ],
  { default: undefined },
)

export const TablePrivilegeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SemanticModelPrivilegeSchema = t.UnionEnum(
  [
    'CATALOG_MANAGE_ACCESS',
    'SEMANTIC_MODEL_READ',
    'SEMANTIC_MODEL_WRITE',
    'SEMANTIC_MODEL_DROP',
    'SEMANTIC_MODEL_FULL_METADATA',
    'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
  ],
  { default: undefined },
)

export const PolicyPrivilegeSchema = t.UnionEnum(
  [
    'CATALOG_MANAGE_ACCESS',
    'POLICY_READ',
    'POLICY_DROP',
    'POLICY_WRITE',
    'POLICY_LIST',
    'POLICY_FULL_METADATA',
    'POLICY_ATTACH',
    'POLICY_DETACH',
  ],
  { default: undefined },
)

export const NamespacePrivilegeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CatalogPrivilegeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GrantResourceSchema = t.Object({
  type: t.UnionEnum(['catalog', 'namespace', 'table', 'view', 'policy', 'semantic-model'], {
    default: undefined,
  }),
})

export const AddGrantRequestSchema = t.Object({ grant: GrantResourceSchema })

export const RevokeGrantRequestSchema = t.Object({ grant: GrantResourceSchema })

export const ViewGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({
    namespace: t.Array(t.String()),
    viewName: t.String({ minLength: 1, maxLength: 256 }),
    privilege: ViewPrivilegeSchema,
  }),
])

export const TableGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({
    namespace: t.Array(t.String()),
    tableName: t.String({ minLength: 1, maxLength: 256 }),
    privilege: TablePrivilegeSchema,
  }),
])

export const SemanticModelGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({
    namespace: t.Array(t.String()),
    semanticModelName: t.String({ minLength: 1, maxLength: 256 }),
    privilege: SemanticModelPrivilegeSchema,
  }),
])

export const PolicyGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({
    namespace: t.Array(t.String()),
    policyName: t.String(),
    privilege: PolicyPrivilegeSchema,
  }),
])

export const NamespaceGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({ namespace: t.Array(t.String()), privilege: NamespacePrivilegeSchema }),
])

export const CatalogGrantSchema = t.Intersect([
  GrantResourceSchema,
  t.Object({ privilege: CatalogPrivilegeSchema }),
])

export const GrantResourcesSchema = t.Object({ grants: t.Array(GrantResourceSchema) })
