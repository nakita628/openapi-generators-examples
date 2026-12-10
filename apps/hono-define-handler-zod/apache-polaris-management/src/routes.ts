import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StorageConfigInfoSchema = z
  .object({
    storageType: z
      .enum(['S3', 'GCS', 'AZURE', 'FILE'])
      .meta({
        description:
          'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
      }),
    allowedLocations: z
      .array(z.string())
      .meta({
        examples: [
          'For AWS [s3://bucketname/prefix/], for AZURE [abfss://container@storageaccount.blob.core.windows.net/prefix/], for GCP [gs://bucketname/prefix/]',
        ],
      })
      .exactOptional(),
    storageName: z
      .string()
      .meta({ description: 'An optional name referencing a server-side storage configuration' })
      .exactOptional(),
  })
  .meta({ description: 'A storage configuration used by catalogs' })

export type StorageConfigInfo = z.infer<typeof StorageConfigInfoSchema>

export const CatalogSchema = z
  .object({
    type: z
      .enum(['INTERNAL', 'EXTERNAL'])
      .default('INTERNAL')
      .meta({ description: 'the type of catalog - internal or external' }),
    name: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the catalog' }),
    properties: z
      .looseObject({ 'default-base-location': z.string() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['default-base-location'].includes(key) || z.string().safeParse(value).success,
        ),
      ),
    createTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The creation time represented as unix epoch timestamp in milliseconds',
      })
      .exactOptional(),
    lastUpdateTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The last update time represented as unix epoch timestamp in milliseconds',
      })
      .exactOptional(),
    entityVersion: z
      .int()
      .meta({
        description:
          'The version of the catalog object used to determine if the catalog metadata has changed',
      })
      .exactOptional(),
    storageConfigInfo: StorageConfigInfoSchema,
  })
  .meta({
    description:
      'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
  })

export type Catalog = z.infer<typeof CatalogSchema>

export const CatalogsSchema = z
  .object({ catalogs: z.array(CatalogSchema) })
  .meta({ description: 'A list of Catalog objects' })

export type Catalogs = z.infer<typeof CatalogsSchema>

export const CreateCatalogRequestSchema = z
  .object({ catalog: CatalogSchema })
  .meta({ description: 'Request to create a new catalog' })

export type CreateCatalogRequest = z.infer<typeof CreateCatalogRequestSchema>

export const PolarisCatalogSchema = CatalogSchema.meta({
  description:
    'The base catalog type - this contains all the fields necessary to construct an INTERNAL catalog',
})

export type PolarisCatalog = z.infer<typeof PolarisCatalogSchema>

export const AuthenticationParametersSchema = z
  .object({
    authenticationType: z
      .enum(['OAUTH', 'BEARER', 'SIGV4', 'IMPLICIT', 'GCP'])
      .meta({
        description: 'The type of authentication to use when connecting to the remote rest service',
      }),
  })
  .meta({ description: 'Authentication-specific information for a connection' })

export type AuthenticationParameters = z.infer<typeof AuthenticationParametersSchema>

export const ServiceIdentityInfoSchema = z
  .object({
    identityType: z
      .literal('AWS_IAM')
      .meta({ description: 'The type of identity used to access external resources' }),
  })
  .meta({
    description: 'Identity metadata for the Polaris service used to access external resources.',
    readOnly: true,
  })

export type ServiceIdentityInfo = z.infer<typeof ServiceIdentityInfoSchema>

export const ConnectionConfigInfoSchema = z
  .object({
    connectionType: z
      .enum(['ICEBERG_REST', 'HADOOP', 'HIVE', 'BIGQUERY'])
      .meta({ description: 'The type of remote catalog service represented by this connection' }),
    uri: z
      .string()
      .meta({
        description:
          'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
      })
      .exactOptional(),
    authenticationParameters: AuthenticationParametersSchema.exactOptional(),
    serviceIdentity: ServiceIdentityInfoSchema.exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional connection properties' })
      .exactOptional(),
  })
  .meta({
    description:
      'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
  })

export type ConnectionConfigInfo = z.infer<typeof ConnectionConfigInfoSchema>

export const ExternalCatalogSchema = z
  .intersection(
    CatalogSchema,
    z.object({ connectionConfigInfo: ConnectionConfigInfoSchema.exactOptional() }),
  )
  .meta({ description: 'An externally managed catalog' })

export type ExternalCatalog = z.infer<typeof ExternalCatalogSchema>

export const IcebergRestConnectionConfigInfoSchema = ConnectionConfigInfoSchema.meta({
  description: 'Configuration necessary for connecting to an Iceberg REST Catalog',
})

export type IcebergRestConnectionConfigInfo = z.infer<typeof IcebergRestConnectionConfigInfoSchema>

export const HadoopConnectionConfigInfoSchema = ConnectionConfigInfoSchema.meta({
  description:
    'Configuration necessary for connecting to a Hadoop Catalog. The catalog is initialized from\n`warehouse`; `uri` is ignored.\n',
})

export type HadoopConnectionConfigInfo = z.infer<typeof HadoopConnectionConfigInfoSchema>

export const HiveConnectionConfigInfoSchema = ConnectionConfigInfoSchema.meta({
  description: 'Configuration necessary for connecting to a Hive Catalog',
})

export type HiveConnectionConfigInfo = z.infer<typeof HiveConnectionConfigInfoSchema>

export const BigQueryMetastoreConnectionConfigInfoSchema = ConnectionConfigInfoSchema.meta({
  description:
    'Configuration necessary for connecting to a BigQuery Metastore Catalog.\nRequired properties in the properties map:\n- gcp.bigquery.project-id: The GCP project ID\n- warehouse: The warehouse location for the BigQuery Metastore Catalog\n',
})

export type BigQueryMetastoreConnectionConfigInfo = z.infer<
  typeof BigQueryMetastoreConnectionConfigInfoSchema
>

export const GcpAuthenticationParametersSchema = AuthenticationParametersSchema.meta({
  description: 'Uses GCP authentication from the Iceberg codebase',
})

export type GcpAuthenticationParameters = z.infer<typeof GcpAuthenticationParametersSchema>

export const OAuthClientCredentialsParametersSchema = AuthenticationParametersSchema.meta({
  description: 'OAuth authentication based on client_id/client_secret',
})

export type OAuthClientCredentialsParameters = z.infer<
  typeof OAuthClientCredentialsParametersSchema
>

export const BearerAuthenticationParametersSchema = AuthenticationParametersSchema.meta({
  description: 'Bearer authentication directly embedded in request auth headers',
})

export type BearerAuthenticationParameters = z.infer<typeof BearerAuthenticationParametersSchema>

export const SigV4AuthenticationParametersSchema = AuthenticationParametersSchema.meta({
  description: 'AWS Signature Version 4 authentication',
})

export type SigV4AuthenticationParameters = z.infer<typeof SigV4AuthenticationParametersSchema>

export const ImplicitAuthenticationParametersSchema = AuthenticationParametersSchema.meta({
  description:
    'Polaris does not explicitly accept any authentication parameters for the connection. Authentication parameters found in the environment and/or configuration files will be used for this connection.',
})

export type ImplicitAuthenticationParameters = z.infer<
  typeof ImplicitAuthenticationParametersSchema
>

export const AwsStorageConfigInfoSchema = z
  .intersection(
    StorageConfigInfoSchema,
    z.object({
      roleArn: z
        .string()
        .meta({
          description: 'the aws role arn that grants privileges on the S3 buckets',
          examples: ['arn:aws:iam::123456789001:principal/abc1-b-self1234'],
        })
        .exactOptional(),
      externalId: z
        .string()
        .meta({
          description:
            'an optional external id used to establish a trust relationship with AWS in the trust policy',
        })
        .exactOptional(),
      userArn: z
        .string()
        .meta({
          description: 'the aws user arn used to assume the aws role',
          examples: ['arn:aws:iam::123456789001:user/abc1-b-self1234'],
        })
        .exactOptional(),
      currentKmsKey: z
        .string()
        .meta({
          description:
            'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
          examples: ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          deprecated: true,
        })
        .exactOptional(),
      allowedKmsKeys: z
        .array(z.string())
        .meta({
          description:
            'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
          deprecated: true,
        })
        .exactOptional(),
      encryptionKeys: z
        .array(z.string())
        .meta({
          description:
            'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
        })
        .exactOptional(),
      decryptionKeys: z
        .array(z.string())
        .meta({
          description:
            'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
          examples: [
            ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
          ],
        })
        .exactOptional(),
      region: z
        .string()
        .meta({ description: 'the aws region where data is stored', examples: ['us-east-2'] })
        .exactOptional(),
      endpoint: z
        .string()
        .meta({
          description:
            'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
          examples: ['https://s3.example.com:1234'],
        })
        .exactOptional(),
      stsEndpoint: z
        .string()
        .meta({
          description:
            "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
          examples: ['https://sts.example.com:1234'],
        })
        .exactOptional(),
      stsUnavailable: z
        .boolean()
        .meta({
          description:
            'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
        })
        .exactOptional(),
      endpointInternal: z
        .string()
        .meta({
          description:
            'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
          examples: ['https://s3.internal.example.com:1234'],
        })
        .exactOptional(),
      pathStyleAccess: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
          examples: [true],
        })
        .exactOptional(),
      kmsUnavailable: z
        .boolean()
        .meta({
          description:
            'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
        })
        .exactOptional(),
      credentialVendingMechanism: z
        .string()
        .meta({
          description:
            "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
          examples: ['STS'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'aws storage configuration info' })

export type AwsStorageConfigInfo = z.infer<typeof AwsStorageConfigInfoSchema>

export const AzureStorageConfigInfoSchema = z
  .intersection(
    StorageConfigInfoSchema,
    z.object({
      tenantId: z
        .string()
        .meta({ description: 'the tenant id that the storage accounts belong to' }),
      multiTenantAppName: z
        .string()
        .meta({ description: 'the name of the azure client application' })
        .exactOptional(),
      consentUrl: z
        .string()
        .meta({ description: 'URL to the Azure permissions request page' })
        .exactOptional(),
      hierarchical: z
        .boolean()
        .meta({
          description:
            "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'azure storage configuration info' })

export type AzureStorageConfigInfo = z.infer<typeof AzureStorageConfigInfoSchema>

export const GcpStorageConfigInfoSchema = z
  .intersection(
    StorageConfigInfoSchema,
    z.object({
      gcsServiceAccount: z
        .string()
        .meta({ description: 'a Google cloud storage service account' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'gcp storage configuration info' })

export type GcpStorageConfigInfo = z.infer<typeof GcpStorageConfigInfoSchema>

export const FileStorageConfigInfoSchema = StorageConfigInfoSchema.meta({
  description: 'file storage configuration info',
})

export type FileStorageConfigInfo = z.infer<typeof FileStorageConfigInfoSchema>

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfo = z.infer<typeof AwsIamServiceIdentityInfoSchema>

export const UpdateCatalogRequestSchema = z
  .object({
    currentEntityVersion: z
      .int()
      .meta({
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
      })
      .exactOptional(),
    storageConfigInfo: StorageConfigInfoSchema.exactOptional(),
  })
  .meta({
    description:
      'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
  })

export type UpdateCatalogRequest = z.infer<typeof UpdateCatalogRequestSchema>

export const PrincipalSchema = z
  .object({
    name: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    clientId: z
      .string()
      .meta({
        description: 'The output-only OAuth clientId associated with this principal if applicable',
      })
      .exactOptional(),
    properties: z.record(z.string(), z.string()).exactOptional(),
    createTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastUpdateTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    entityVersion: z
      .int()
      .meta({
        description:
          'The version of the principal object used to determine if the principal metadata has changed',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Polaris principal.' })

export type Principal = z.infer<typeof PrincipalSchema>

export const PrincipalsSchema = z
  .object({ principals: z.array(PrincipalSchema) })
  .meta({ description: 'A list of Principals' })

export type Principals = z.infer<typeof PrincipalsSchema>

export const PrincipalWithCredentialsSchema = z
  .object({
    principal: PrincipalSchema,
    credentials: z.object({
      clientId: z.string().exactOptional(),
      clientSecret: z.string().exactOptional(),
    }),
  })
  .meta({
    description:
      'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
  })

export type PrincipalWithCredentials = z.infer<typeof PrincipalWithCredentialsSchema>

export const CreatePrincipalRequestSchema = z.object({
  principal: PrincipalSchema,
  credentialRotationRequired: z
    .boolean()
    .meta({
      description: 'If true, the initial credentials can only be used to call rotateCredentials',
    })
    .exactOptional(),
})

export type CreatePrincipalRequest = z.infer<typeof CreatePrincipalRequestSchema>

export const UpdatePrincipalRequestSchema = z
  .object({
    currentEntityVersion: z
      .int()
      .meta({
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      }),
    properties: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
      }),
  })
  .meta({ description: 'Updates to apply to a Principal' })

export type UpdatePrincipalRequest = z.infer<typeof UpdatePrincipalRequestSchema>

export const ResetPrincipalRequestSchema = z.object({
  clientId: z
    .string()
    .meta({
      description:
        'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
    })
    .exactOptional(),
  clientSecret: z
    .string()
    .meta({
      description:
        'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
    })
    .exactOptional(),
})

export type ResetPrincipalRequest = z.infer<typeof ResetPrincipalRequestSchema>

export const PrincipalRoleSchema = z.object({
  name: z
    .string()
    .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .min(1)
    .max(256)
    .meta({ description: 'The name of the role' }),
  federated: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether the principal role is a federated role (that is, managed by an external identity provider)',
    })
    .exactOptional(),
  properties: z.record(z.string(), z.string()).exactOptional(),
  createTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  entityVersion: z
    .int()
    .meta({
      description:
        'The version of the principal role object used to determine if the principal role metadata has changed',
    })
    .exactOptional(),
})

export type PrincipalRole = z.infer<typeof PrincipalRoleSchema>

export const PrincipalRolesSchema = z.object({ roles: z.array(PrincipalRoleSchema) })

export type PrincipalRoles = z.infer<typeof PrincipalRolesSchema>

export const GrantPrincipalRoleRequestSchema = z.object({ principalRole: PrincipalRoleSchema })

export type GrantPrincipalRoleRequest = z.infer<typeof GrantPrincipalRoleRequestSchema>

export const CreatePrincipalRoleRequestSchema = z.object({ principalRole: PrincipalRoleSchema })

export type CreatePrincipalRoleRequest = z.infer<typeof CreatePrincipalRoleRequestSchema>

export const UpdatePrincipalRoleRequestSchema = z
  .object({
    currentEntityVersion: z
      .int()
      .meta({
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      }),
    properties: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
      }),
  })
  .meta({ description: 'Updates to apply to a Principal Role' })

export type UpdatePrincipalRoleRequest = z.infer<typeof UpdatePrincipalRoleRequestSchema>

export const CatalogRoleSchema = z.object({
  name: z
    .string()
    .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
    .min(1)
    .max(256)
    .meta({ description: 'The name of the role' }),
  properties: z.record(z.string(), z.string()).exactOptional(),
  createTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdateTimestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  entityVersion: z
    .int()
    .meta({
      description:
        'The version of the catalog role object used to determine if the catalog role metadata has changed',
    })
    .exactOptional(),
})

export type CatalogRole = z.infer<typeof CatalogRoleSchema>

export const CatalogRolesSchema = z.object({
  roles: z.array(CatalogRoleSchema).meta({ description: 'The list of catalog roles' }),
})

export type CatalogRoles = z.infer<typeof CatalogRolesSchema>

export const GrantCatalogRoleRequestSchema = z.object({ catalogRole: CatalogRoleSchema })

export type GrantCatalogRoleRequest = z.infer<typeof GrantCatalogRoleRequestSchema>

export const CreateCatalogRoleRequestSchema = z.object({ catalogRole: CatalogRoleSchema })

export type CreateCatalogRoleRequest = z.infer<typeof CreateCatalogRoleRequestSchema>

export const UpdateCatalogRoleRequestSchema = z
  .object({
    currentEntityVersion: z
      .int()
      .meta({
        description:
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      }),
    properties: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
      }),
  })
  .meta({ description: 'Updates to apply to a Catalog Role' })

export type UpdateCatalogRoleRequest = z.infer<typeof UpdateCatalogRoleRequestSchema>

export const ViewPrivilegeSchema = z.enum([
  'CATALOG_MANAGE_ACCESS',
  'VIEW_DROP',
  'VIEW_LIST',
  'VIEW_READ_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'VIEW_FULL_METADATA',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type ViewPrivilege = z.infer<typeof ViewPrivilegeSchema>

export const TablePrivilegeSchema = z.enum([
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

export type TablePrivilege = z.infer<typeof TablePrivilegeSchema>

export const SemanticModelPrivilegeSchema = z.enum([
  'CATALOG_MANAGE_ACCESS',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
])

export type SemanticModelPrivilege = z.infer<typeof SemanticModelPrivilegeSchema>

export const PolicyPrivilegeSchema = z.enum([
  'CATALOG_MANAGE_ACCESS',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_WRITE',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'POLICY_ATTACH',
  'POLICY_DETACH',
])

export type PolicyPrivilege = z.infer<typeof PolicyPrivilegeSchema>

export const NamespacePrivilegeSchema = z.enum([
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

export type NamespacePrivilege = z.infer<typeof NamespacePrivilegeSchema>

export const CatalogPrivilegeSchema = z.enum([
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

export type CatalogPrivilege = z.infer<typeof CatalogPrivilegeSchema>

export const GrantResourceSchema = z.object({
  type: z.enum(['catalog', 'namespace', 'table', 'view', 'policy', 'semantic-model']),
})

export type GrantResource = z.infer<typeof GrantResourceSchema>

export const AddGrantRequestSchema = z.object({ grant: GrantResourceSchema })

export type AddGrantRequest = z.infer<typeof AddGrantRequestSchema>

export const RevokeGrantRequestSchema = z.object({ grant: GrantResourceSchema })

export type RevokeGrantRequest = z.infer<typeof RevokeGrantRequestSchema>

export const ViewGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({
    namespace: z.array(z.string()),
    viewName: z.string().min(1).max(256),
    privilege: ViewPrivilegeSchema,
  }),
)

export type ViewGrant = z.infer<typeof ViewGrantSchema>

export const TableGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({
    namespace: z.array(z.string()),
    tableName: z.string().min(1).max(256),
    privilege: TablePrivilegeSchema,
  }),
)

export type TableGrant = z.infer<typeof TableGrantSchema>

export const SemanticModelGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({
    namespace: z.array(z.string()),
    semanticModelName: z.string().min(1).max(256),
    privilege: SemanticModelPrivilegeSchema,
  }),
)

export type SemanticModelGrant = z.infer<typeof SemanticModelGrantSchema>

export const PolicyGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({
    namespace: z.array(z.string()),
    policyName: z.string(),
    privilege: PolicyPrivilegeSchema,
  }),
)

export type PolicyGrant = z.infer<typeof PolicyGrantSchema>

export const NamespaceGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({ namespace: z.array(z.string()), privilege: NamespacePrivilegeSchema }),
)

export type NamespaceGrant = z.infer<typeof NamespaceGrantSchema>

export const CatalogGrantSchema = z.intersection(
  GrantResourceSchema,
  z.object({ privilege: CatalogPrivilegeSchema }),
)

export type CatalogGrant = z.infer<typeof CatalogGrantSchema>

export const GrantResourcesSchema = z.object({ grants: z.array(GrantResourceSchema) })

export type GrantResources = z.infer<typeof GrantResourcesSchema>

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'The OAuth 2 client credentials flow below uses the Polaris token endpoint. When authenticating with an external identity provider, use its token URL.',
  flows: { clientCredentials: { tokenUrl: '/api/catalog/v1/oauth/tokens', scopes: {} } },
}

export const getCatalogsHandler = defineHandler({ response: CatalogsSchema })

export const postCatalogsHandler = defineHandler({
  json: CreateCatalogRequestSchema,
  response: CatalogSchema,
})

export const getCatalogsCatalogNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: CatalogSchema,
})

export const putCatalogsCatalogNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: UpdateCatalogRequestSchema,
  response: CatalogSchema,
})

export const deleteCatalogsCatalogNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
})

export const getCatalogsCatalogNameCatalogRolesHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: CatalogRolesSchema,
})

export const postCatalogsCatalogNameCatalogRolesHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: CreateCatalogRoleRequestSchema,
  response: CatalogRoleSchema,
})

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: CatalogRoleSchema,
})

export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: UpdateCatalogRoleRequestSchema,
  response: CatalogRoleSchema,
})

export const deleteCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
})

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesHandler = defineHandler(
  {
    param: z.object({
      catalogName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
    }),
    response: PrincipalRolesSchema,
  },
)

export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: GrantResourcesSchema,
})

export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: AddGrantRequestSchema,
})

export const postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler = defineHandler({
  param: z.object({
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  query: z.object({ cascade: z.stringbool().default(false).exactOptional() }),
  json: RevokeGrantRequestSchema,
})

export const getPrincipalsHandler = defineHandler({ response: PrincipalsSchema })

export const postPrincipalsHandler = defineHandler({
  json: CreatePrincipalRequestSchema,
  response: PrincipalWithCredentialsSchema,
})

export const getPrincipalsPrincipalNameHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: PrincipalSchema,
})

export const putPrincipalsPrincipalNameHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: UpdatePrincipalRequestSchema,
  response: PrincipalSchema,
})

export const deletePrincipalsPrincipalNameHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
})

export const postPrincipalsPrincipalNameRotateHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: PrincipalWithCredentialsSchema,
})

export const postPrincipalsPrincipalNameResetHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: ResetPrincipalRequestSchema,
  response: PrincipalWithCredentialsSchema,
})

export const getPrincipalsPrincipalNamePrincipalRolesHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: PrincipalRolesSchema,
})

export const putPrincipalsPrincipalNamePrincipalRolesHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: GrantPrincipalRoleRequestSchema,
})

export const deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: z.object({
    principalName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
})

export const getPrincipalRolesHandler = defineHandler({ response: PrincipalRolesSchema })

export const postPrincipalRolesHandler = defineHandler({
  json: CreatePrincipalRoleRequestSchema,
  response: PrincipalRoleSchema,
})

export const getPrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: PrincipalRoleSchema,
})

export const putPrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: UpdatePrincipalRoleRequestSchema,
  response: PrincipalRoleSchema,
})

export const deletePrincipalRolesPrincipalRoleNameHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
})

export const getPrincipalRolesPrincipalRoleNamePrincipalsHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: PrincipalsSchema,
})

export const getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  response: CatalogRolesSchema,
})

export const putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler = defineHandler({
  param: z.object({
    principalRoleName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
    catalogName: z
      .string()
      .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
      .min(1)
      .max(256),
  }),
  json: GrantCatalogRoleRequestSchema,
})

export const deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameHandler =
  defineHandler({
    param: z.object({
      principalRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
      catalogRoleName: z
        .string()
        .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
        .min(1)
        .max(256),
    }),
  })
