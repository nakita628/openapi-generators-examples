import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CatalogIdStringSchema = z.string().min(1).max(255).meta({ ref: 'CatalogIdString' })

export type CatalogIdString = z.infer<typeof CatalogIdStringSchema>

export const LFTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'LFTagKey' })

export type LFTagKey = z.infer<typeof LFTagKeySchema>

export const LFTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\*\/=+\-@%]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'LFTagValue' })

export type LFTagValue = z.infer<typeof LFTagValueSchema>

export const TagValueListSchema = z
  .array(LFTagValueSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'TagValueList' })

export type TagValueList = z.infer<typeof TagValueListSchema>

export const LFTagPairSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({ description: 'A structure containing an LF-tag key-value pair.' })
  .meta({ ref: 'LFTagPair' })

export type LFTagPair = z.infer<typeof LFTagPairSchema>

export const NameStringSchema = z.string().min(1).max(255).meta({ ref: 'NameString' })

export type NameString = z.infer<typeof NameStringSchema>

export const DescriptionStringSchema = z
  .string()
  .min(0)
  .max(2048)
  .meta({ ref: 'DescriptionString' })

export type DescriptionString = z.infer<typeof DescriptionStringSchema>

export const ErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The code associated with this error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A message describing the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an error.' })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const LFTagErrorSchema = z
  .object({
    LFTag: z
      .intersection(LFTagPairSchema, z.any().meta({ description: 'The key-name of the LF-tag.' }))
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z
          .any()
          .meta({
            description: 'An error that occurred with the attachment or detachment of the LF-tag.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
  })
  .meta({ ref: 'LFTagError' })

export type LFTagError = z.infer<typeof LFTagErrorSchema>

export const LFTagErrorsSchema = z.array(LFTagErrorSchema).meta({ ref: 'LFTagErrors' })

export type LFTagErrors = z.infer<typeof LFTagErrorsSchema>

export const AddLFTagsToResourceResponseSchema = z
  .object({
    Failures: z
      .intersection(
        LFTagErrorsSchema,
        z.any().meta({ description: 'A list of failures to tag the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddLFTagsToResourceResponse' })

export type AddLFTagsToResourceResponse = z.infer<typeof AddLFTagsToResourceResponseSchema>

export const CatalogResourceSchema = z
  .object({})
  .meta({ description: 'A structure for the catalog object.' })
  .meta({ ref: 'CatalogResource' })

export type CatalogResource = z.infer<typeof CatalogResourceSchema>

export const DatabaseResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({ description: 'The name of the database resource. Unique to the Data Catalog.' }),
    ),
  })
  .meta({ description: 'A structure for the database object.' })
  .meta({ ref: 'DatabaseResource' })

export type DatabaseResource = z.infer<typeof DatabaseResourceSchema>

export const TableWildcardSchema = z
  .object({})
  .meta({ description: 'A wildcard object representing every table under a database.' })
  .meta({ ref: 'TableWildcard' })

export type TableWildcard = z.infer<typeof TableWildcardSchema>

export const TableResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
        }),
    ),
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    TableWildcard: z
      .intersection(
        TableWildcardSchema,
        z
          .any()
          .meta({
            description:
              '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
  })
  .meta({ ref: 'TableResource' })

export type TableResource = z.infer<typeof TableResourceSchema>

export const ColumnNamesSchema = z.array(NameStringSchema).meta({ ref: 'ColumnNames' })

export type ColumnNames = z.infer<typeof ColumnNamesSchema>

export const ColumnWildcardSchema = z
  .object({
    ExcludedColumnNames: z
      .intersection(
        ColumnNamesSchema,
        z
          .any()
          .meta({
            description: 'Excludes column names. Any column with this name will be excluded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A wildcard object, consisting of an optional list of excluded column names or indexes.',
  })
  .meta({ ref: 'ColumnWildcard' })

export type ColumnWildcard = z.infer<typeof ColumnWildcardSchema>

export const TableWithColumnsResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database for the table with columns resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
        }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the table resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        }),
    ),
    ColumnNames: z
      .intersection(
        ColumnNamesSchema,
        z
          .any()
          .meta({
            description:
              'The list of column names for the table. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
          }),
      )
      .exactOptional(),
    ColumnWildcard: z
      .intersection(
        ColumnWildcardSchema,
        z
          .any()
          .meta({
            description:
              'A wildcard specified by a <code>ColumnWildcard</code> object. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
  })
  .meta({ ref: 'TableWithColumnsResource' })

export type TableWithColumnsResource = z.infer<typeof TableWithColumnsResourceSchema>

export const ResourceArnStringSchema = z.string().meta({ ref: 'ResourceArnString' })

export type ResourceArnString = z.infer<typeof ResourceArnStringSchema>

export const DataLocationResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog where the location is registered with Lake Formation. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that uniquely identifies the data location resource.',
        }),
    ),
  })
  .meta({
    description:
      'A structure for a data location object where permissions are granted or revoked. ',
  })
  .meta({ ref: 'DataLocationResource' })

export type DataLocationResource = z.infer<typeof DataLocationResourceSchema>

export const DataCellsFilterResourceSchema = z
  .object({
    TableCatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the data cells filter. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for a data cells filter resource. ' })
  .meta({ ref: 'DataCellsFilterResource' })

export type DataCellsFilterResource = z.infer<typeof DataCellsFilterResourceSchema>

export const LFTagKeyResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({ description: 'A structure containing an LF-tag key and values for a resource.' })
  .meta({ ref: 'LFTagKeyResource' })

export type LFTagKeyResource = z.infer<typeof LFTagKeyResourceSchema>

export const ResourceTypeSchema = z.enum(['DATABASE', 'TABLE']).meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const LFTagSchema = z
  .object({
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({
    description:
      "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
  })
  .meta({ ref: 'LFTag' })

export type LFTag = z.infer<typeof LFTagSchema>

export const ExpressionSchema = z.array(LFTagSchema).meta({ ref: 'Expression' })

export type Expression = z.infer<typeof ExpressionSchema>

export const LFTagPolicyResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The resource type for which the LF-tag policy applies.' }),
    ),
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description: "A list of LF-tag conditions that apply to the resource's LF-tag policy.",
        }),
    ),
  })
  .meta({
    description:
      "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
  })
  .meta({ ref: 'LFTagPolicyResource' })

export type LFTagPolicyResource = z.infer<typeof LFTagPolicyResourceSchema>

export const EntityNotFoundExceptionSchema = z.any().meta({ ref: 'EntityNotFoundException' })

export type EntityNotFoundException = z.infer<typeof EntityNotFoundExceptionSchema>

export const InvalidInputExceptionSchema = z.any().meta({ ref: 'InvalidInputException' })

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const InternalServiceExceptionSchema = z.any().meta({ ref: 'InternalServiceException' })

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const OperationTimeoutExceptionSchema = z.any().meta({ ref: 'OperationTimeoutException' })

export type OperationTimeoutException = z.infer<typeof OperationTimeoutExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const AccessKeyIdStringSchema = z.string().meta({ ref: 'AccessKeyIdString' })

export type AccessKeyIdString = z.infer<typeof AccessKeyIdStringSchema>

export const SecretAccessKeyStringSchema = z.string().meta({ ref: 'SecretAccessKeyString' })

export type SecretAccessKeyString = z.infer<typeof SecretAccessKeyStringSchema>

export const SessionTokenStringSchema = z.string().meta({ ref: 'SessionTokenString' })

export type SessionTokenString = z.infer<typeof SessionTokenStringSchema>

export const ExpirationTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExpirationTimestamp' })

export type ExpirationTimestamp = z.infer<typeof ExpirationTimestampSchema>

export const AssumeDecoratedRoleWithSAMLResponseSchema = z
  .object({
    AccessKeyId: z
      .intersection(
        AccessKeyIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The access key ID for the temporary credentials. (The access key consists of an access key ID and a secret key).',
          }),
      )
      .exactOptional(),
    SecretAccessKey: z
      .intersection(
        SecretAccessKeyStringSchema,
        z
          .any()
          .meta({
            description:
              'The secret key for the temporary credentials. (The access key consists of an access key ID and a secret key).',
          }),
      )
      .exactOptional(),
    SessionToken: z
      .intersection(
        SessionTokenStringSchema,
        z.any().meta({ description: 'The session token for the temporary credentials.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        ExpirationTimestampSchema,
        z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssumeDecoratedRoleWithSAMLResponse' })

export type AssumeDecoratedRoleWithSAMLResponse = z.infer<
  typeof AssumeDecoratedRoleWithSAMLResponseSchema
>

export const IdentifierSchema = z.string().min(1).max(255).meta({ ref: 'Identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const DataLakePrincipalStringSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'DataLakePrincipalString' })

export type DataLakePrincipalString = z.infer<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = z
  .object({
    DataLakePrincipalIdentifier: z
      .intersection(
        DataLakePrincipalStringSchema,
        z.any().meta({ description: 'An identifier for the Lake Formation principal.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
  })
  .meta({ ref: 'DataLakePrincipal' })

export type DataLakePrincipal = z.infer<typeof DataLakePrincipalSchema>

export const ResourceSchema = z
  .object({
    Catalog: z
      .intersection(
        CatalogResourceSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Database: z
      .intersection(
        DatabaseResourceSchema,
        z
          .any()
          .meta({
            description:
              'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        TableResourceSchema,
        z
          .any()
          .meta({
            description:
              'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          }),
      )
      .exactOptional(),
    TableWithColumns: z
      .intersection(
        TableWithColumnsResourceSchema,
        z
          .any()
          .meta({
            description:
              'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          }),
      )
      .exactOptional(),
    DataLocation: z
      .intersection(
        DataLocationResourceSchema,
        z
          .any()
          .meta({
            description:
              'The location of an Amazon S3 path where permissions are granted or revoked. ',
          }),
      )
      .exactOptional(),
    DataCellsFilter: z
      .intersection(
        DataCellsFilterResourceSchema,
        z.any().meta({ description: 'A data cell filter.' }),
      )
      .exactOptional(),
    LFTag: z
      .intersection(
        LFTagKeyResourceSchema,
        z.any().meta({ description: 'The LF-tag key and values attached to a resource.' }),
      )
      .exactOptional(),
    LFTagPolicy: z
      .intersection(
        LFTagPolicyResourceSchema,
        z
          .any()
          .meta({
            description: "A list of LF-tag conditions that define a resource's LF-tag policy.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for the resource.' })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const PermissionSchema = z
  .enum([
    'ALL',
    'SELECT',
    'ALTER',
    'DROP',
    'DELETE',
    'INSERT',
    'DESCRIBE',
    'CREATE_DATABASE',
    'CREATE_TABLE',
    'DATA_LOCATION_ACCESS',
    'CREATE_TAG',
    'ASSOCIATE',
  ])
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionListSchema = z.array(PermissionSchema).meta({ ref: 'PermissionList' })

export type PermissionList = z.infer<typeof PermissionListSchema>

export const BatchPermissionsRequestEntrySchema = z
  .object({
    Id: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'A unique identifier for the batch permissions request entry.' }),
    ),
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'The principal to be granted a permission.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        ResourceSchema,
        z
          .any()
          .meta({
            description: 'The resource to which the principal is to be granted a permission.',
          }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions to be granted.' }),
      )
      .exactOptional(),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'Indicates if the option to pass permissions is granted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A permission to a resource granted by batch operation to the principal.' })
  .meta({ ref: 'BatchPermissionsRequestEntry' })

export type BatchPermissionsRequestEntry = z.infer<typeof BatchPermissionsRequestEntrySchema>

export const BatchPermissionsFailureEntrySchema = z
  .object({
    RequestEntry: z
      .intersection(
        BatchPermissionsRequestEntrySchema,
        z.any().meta({ description: 'An identifier for an entry of the batch request.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'An error message that applies to the failure of the entry.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A list of failures when performing a batch grant or batch revoke operation.',
  })
  .meta({ ref: 'BatchPermissionsFailureEntry' })

export type BatchPermissionsFailureEntry = z.infer<typeof BatchPermissionsFailureEntrySchema>

export const BatchPermissionsFailureListSchema = z
  .array(BatchPermissionsFailureEntrySchema)
  .meta({ ref: 'BatchPermissionsFailureList' })

export type BatchPermissionsFailureList = z.infer<typeof BatchPermissionsFailureListSchema>

export const BatchGrantPermissionsResponseSchema = z
  .object({
    Failures: z
      .intersection(
        BatchPermissionsFailureListSchema,
        z.any().meta({ description: 'A list of failures to grant permissions to the resources.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchGrantPermissionsResponse' })

export type BatchGrantPermissionsResponse = z.infer<typeof BatchGrantPermissionsResponseSchema>

export const BatchRevokePermissionsResponseSchema = z
  .object({
    Failures: z
      .intersection(
        BatchPermissionsFailureListSchema,
        z.any().meta({ description: 'A list of failures to revoke permissions to the resources.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchRevokePermissionsResponse' })

export type BatchRevokePermissionsResponse = z.infer<typeof BatchRevokePermissionsResponseSchema>

export const CancelTransactionResponseSchema = z
  .object({})
  .meta({ ref: 'CancelTransactionResponse' })

export type CancelTransactionResponse = z.infer<typeof CancelTransactionResponseSchema>

export const TransactionCommittedExceptionSchema = z
  .any()
  .meta({ ref: 'TransactionCommittedException' })

export type TransactionCommittedException = z.infer<typeof TransactionCommittedExceptionSchema>

export const TransactionCommitInProgressExceptionSchema = z
  .any()
  .meta({ ref: 'TransactionCommitInProgressException' })

export type TransactionCommitInProgressException = z.infer<
  typeof TransactionCommitInProgressExceptionSchema
>

export const TransactionStatusSchema = z
  .enum(['ACTIVE', 'COMMITTED', 'ABORTED', 'COMMIT_IN_PROGRESS'])
  .meta({ ref: 'TransactionStatus' })

export type TransactionStatus = z.infer<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = z
  .object({
    TransactionStatus: z
      .intersection(
        TransactionStatusSchema,
        z.any().meta({ description: 'The status of the transaction.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CommitTransactionResponse' })

export type CommitTransactionResponse = z.infer<typeof CommitTransactionResponseSchema>

export const TransactionCanceledExceptionSchema = z
  .any()
  .meta({ ref: 'TransactionCanceledException' })

export type TransactionCanceledException = z.infer<typeof TransactionCanceledExceptionSchema>

export const CreateDataCellsFilterResponseSchema = z
  .object({})
  .meta({ ref: 'CreateDataCellsFilterResponse' })

export type CreateDataCellsFilterResponse = z.infer<typeof CreateDataCellsFilterResponseSchema>

export const PredicateStringSchema = z.string().min(0).max(2048).meta({ ref: 'PredicateString' })

export type PredicateString = z.infer<typeof PredicateStringSchema>

export const AllRowsWildcardSchema = z
  .object({})
  .meta({ description: 'A structure that you pass to indicate you want all rows in a filter. ' })
  .meta({ ref: 'AllRowsWildcard' })

export type AllRowsWildcard = z.infer<typeof AllRowsWildcardSchema>

export const RowFilterSchema = z
  .object({
    FilterExpression: z
      .intersection(PredicateStringSchema, z.any().meta({ description: 'A filter expression.' }))
      .exactOptional(),
    AllRowsWildcard: z
      .intersection(
        AllRowsWildcardSchema,
        z.any().meta({ description: 'A wildcard for all rows.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A PartiQL predicate.' })
  .meta({ ref: 'RowFilter' })

export type RowFilter = z.infer<typeof RowFilterSchema>

export const VersionStringSchema = z.string().min(1).max(255).meta({ ref: 'VersionString' })

export type VersionString = z.infer<typeof VersionStringSchema>

export const AlreadyExistsExceptionSchema = z.any().meta({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = z.infer<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceNumberLimitExceededException' })

export type ResourceNumberLimitExceededException = z.infer<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const CreateLFTagResponseSchema = z.object({}).meta({ ref: 'CreateLFTagResponse' })

export type CreateLFTagResponse = z.infer<typeof CreateLFTagResponseSchema>

export const DeleteDataCellsFilterResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDataCellsFilterResponse' })

export type DeleteDataCellsFilterResponse = z.infer<typeof DeleteDataCellsFilterResponseSchema>

export const DeleteLFTagResponseSchema = z.object({}).meta({ ref: 'DeleteLFTagResponse' })

export type DeleteLFTagResponse = z.infer<typeof DeleteLFTagResponseSchema>

export const DeleteObjectsOnCancelResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteObjectsOnCancelResponse' })

export type DeleteObjectsOnCancelResponse = z.infer<typeof DeleteObjectsOnCancelResponseSchema>

export const URISchema = z.string().min(1).max(1024).meta({ ref: 'URI' })

export type URI = z.infer<typeof URISchema>

export const ETagStringSchema = z
  .string()
  .regex(/[\p{L}\p{N}\p{P}]*/u)
  .min(1)
  .max(255)
  .meta({ ref: 'ETagString' })

export type ETagString = z.infer<typeof ETagStringSchema>

export const VirtualObjectSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The path to the Amazon S3 object. Must start with s3://' }),
    ),
    ETag: z
      .intersection(
        ETagStringSchema,
        z.any().meta({ description: 'The ETag of the Amazon S3 object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
  })
  .meta({ ref: 'VirtualObject' })

export type VirtualObject = z.infer<typeof VirtualObjectSchema>

export const ResourceNotReadyExceptionSchema = z.any().meta({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = z.infer<typeof ResourceNotReadyExceptionSchema>

export const DeregisterResourceResponseSchema = z
  .object({})
  .meta({ ref: 'DeregisterResourceResponse' })

export type DeregisterResourceResponse = z.infer<typeof DeregisterResourceResponseSchema>

export const IAMRoleArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]*:role\/.*/)
  .meta({ ref: 'IAMRoleArn' })

export type IAMRoleArn = z.infer<typeof IAMRoleArnSchema>

export const LastModifiedTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastModifiedTimestamp' })

export type LastModifiedTimestamp = z.infer<typeof LastModifiedTimestampSchema>

export const NullableBooleanSchema = z.boolean().meta({ ref: 'NullableBoolean' })

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const ResourceInfoSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z.any().meta({ description: 'The IAM role that registered a resource.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedTimestampSchema,
        z.any().meta({ description: 'The date and time the resource was last modified.' }),
      )
      .exactOptional(),
    WithFederation: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing information about an Lake Formation resource.' })
  .meta({ ref: 'ResourceInfo' })

export type ResourceInfo = z.infer<typeof ResourceInfoSchema>

export const DescribeResourceResponseSchema = z
  .object({
    ResourceInfo: z
      .intersection(
        ResourceInfoSchema,
        z
          .any()
          .meta({
            description: 'A structure containing information about an Lake Formation resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeResourceResponse' })

export type DescribeResourceResponse = z.infer<typeof DescribeResourceResponseSchema>

export const TransactionIdStringSchema = z
  .string()
  .regex(/[\p{L}\p{N}\p{P}]*/u)
  .min(1)
  .max(255)
  .meta({ ref: 'TransactionIdString' })

export type TransactionIdString = z.infer<typeof TransactionIdStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TransactionDescriptionSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z.any().meta({ description: 'The ID of the transaction.' }),
      )
      .exactOptional(),
    TransactionStatus: z
      .intersection(
        TransactionStatusSchema,
        z.any().meta({ description: 'A status of ACTIVE, COMMITTED, or ABORTED.' }),
      )
      .exactOptional(),
    TransactionStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the transaction started.' }),
      )
      .exactOptional(),
    TransactionEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the transaction committed or aborted, if it is not currently active.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains information about a transaction.' })
  .meta({ ref: 'TransactionDescription' })

export type TransactionDescription = z.infer<typeof TransactionDescriptionSchema>

export const DescribeTransactionResponseSchema = z
  .object({
    TransactionDescription: z
      .intersection(
        TransactionDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Returns a <code>TransactionDescription</code> object containing information about the transaction.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTransactionResponse' })

export type DescribeTransactionResponse = z.infer<typeof DescribeTransactionResponseSchema>

export const ExtendTransactionResponseSchema = z
  .object({})
  .meta({ ref: 'ExtendTransactionResponse' })

export type ExtendTransactionResponse = z.infer<typeof ExtendTransactionResponseSchema>

export const DataCellsFilterSchema = z
  .object({
    TableCatalogId: z.intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
    ),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A table in the database.' }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
    ),
    RowFilter: z
      .intersection(RowFilterSchema, z.any().meta({ description: 'A PartiQL predicate.' }))
      .exactOptional(),
    ColumnNames: z
      .intersection(ColumnNamesSchema, z.any().meta({ description: 'A list of column names.' }))
      .exactOptional(),
    ColumnWildcard: z
      .intersection(
        ColumnWildcardSchema,
        z
          .any()
          .meta({
            description:
              '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        VersionStringSchema,
        z.any().meta({ description: 'The ID of the data cells filter version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that describes certain columns on certain rows.' })
  .meta({ ref: 'DataCellsFilter' })

export type DataCellsFilter = z.infer<typeof DataCellsFilterSchema>

export const GetDataCellsFilterResponseSchema = z
  .object({
    DataCellsFilter: z
      .intersection(
        DataCellsFilterSchema,
        z
          .any()
          .meta({ description: 'A structure that describes certain columns on certain rows.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDataCellsFilterResponse' })

export type GetDataCellsFilterResponse = z.infer<typeof GetDataCellsFilterResponseSchema>

export const DataLakePrincipalListSchema = z
  .array(DataLakePrincipalSchema)
  .min(0)
  .max(30)
  .meta({ ref: 'DataLakePrincipalList' })

export type DataLakePrincipalList = z.infer<typeof DataLakePrincipalListSchema>

export const PrincipalPermissionsSchema = z
  .object({
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'The principal who is granted permissions.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions that are granted to the principal.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Permissions granted to a principal.' })
  .meta({ ref: 'PrincipalPermissions' })

export type PrincipalPermissions = z.infer<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = z
  .array(PrincipalPermissionsSchema)
  .meta({ ref: 'PrincipalPermissionsList' })

export type PrincipalPermissionsList = z.infer<typeof PrincipalPermissionsListSchema>

export const ParametersMapValueSchema = z.string().max(512000).meta({ ref: 'ParametersMapValue' })

export type ParametersMapValue = z.infer<typeof ParametersMapValueSchema>

export const ParametersMapSchema = z
  .record(z.string(), ParametersMapValueSchema)
  .meta({ ref: 'ParametersMap' })

export type ParametersMap = z.infer<typeof ParametersMapSchema>

export const TrustedResourceOwnersSchema = z
  .array(CatalogIdStringSchema)
  .meta({ ref: 'TrustedResourceOwners' })

export type TrustedResourceOwners = z.infer<typeof TrustedResourceOwnersSchema>

export const AuthorizedSessionTagValueListSchema = z
  .array(NameStringSchema)
  .meta({ ref: 'AuthorizedSessionTagValueList' })

export type AuthorizedSessionTagValueList = z.infer<typeof AuthorizedSessionTagValueListSchema>

export const DataLakeSettingsSchema = z
  .object({
    DataLakeAdmins: z
      .intersection(
        DataLakePrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
          }),
      )
      .exactOptional(),
    CreateDatabaseDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          }),
      )
      .exactOptional(),
    CreateTableDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
          }),
      )
      .exactOptional(),
    TrustedResourceOwners: z
      .intersection(
        TrustedResourceOwnersSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
          }),
      )
      .exactOptional(),
    AllowExternalDataFiltering: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
          }),
      )
      .exactOptional(),
    ExternalDataFilteringAllowList: z
      .intersection(
        DataLakePrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
          }),
      )
      .exactOptional(),
    AuthorizedSessionTagValueList: z
      .intersection(
        AuthorizedSessionTagValueListSchema,
        z
          .any()
          .meta({
            description:
              'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
  })
  .meta({ ref: 'DataLakeSettings' })

export type DataLakeSettings = z.infer<typeof DataLakeSettingsSchema>

export const GetDataLakeSettingsResponseSchema = z
  .object({
    DataLakeSettings: z
      .intersection(
        DataLakeSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A structure representing a list of Lake Formation principals designated as data lake administrators.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDataLakeSettingsResponse' })

export type GetDataLakeSettingsResponse = z.infer<typeof GetDataLakeSettingsResponseSchema>

export const RAMResourceShareArnSchema = z.string().meta({ ref: 'RAMResourceShareArn' })

export type RAMResourceShareArn = z.infer<typeof RAMResourceShareArnSchema>

export const ResourceShareListSchema = z
  .array(RAMResourceShareArnSchema)
  .meta({ ref: 'ResourceShareList' })

export type ResourceShareList = z.infer<typeof ResourceShareListSchema>

export const DetailsMapSchema = z
  .object({
    ResourceShare: z
      .intersection(
        ResourceShareListSchema,
        z
          .any()
          .meta({ description: 'A resource share ARN for a catalog resource shared through RAM.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
  })
  .meta({ ref: 'DetailsMap' })

export type DetailsMap = z.infer<typeof DetailsMapSchema>

export const PrincipalResourcePermissionsSchema = z
  .object({
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z
          .any()
          .meta({ description: 'The Data Lake principal to be granted or revoked permissions.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        ResourceSchema,
        z
          .any()
          .meta({ description: 'The resource where permissions are to be granted or revoked.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions to be granted or revoked on the resource.' }),
      )
      .exactOptional(),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to grant the ability to grant permissions (as a subset of permissions granted).',
          }),
      )
      .exactOptional(),
    AdditionalDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              'This attribute can be used to return any additional details of <code>PrincipalResourcePermissions</code>. Currently returns only as a RAM resource share ARN.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The permissions granted or revoked on a resource.' })
  .meta({ ref: 'PrincipalResourcePermissions' })

export type PrincipalResourcePermissions = z.infer<typeof PrincipalResourcePermissionsSchema>

export const PrincipalResourcePermissionsListSchema = z
  .array(PrincipalResourcePermissionsSchema)
  .meta({ ref: 'PrincipalResourcePermissionsList' })

export type PrincipalResourcePermissionsList = z.infer<
  typeof PrincipalResourcePermissionsListSchema
>

export const TokenSchema = z.string().meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const GetEffectivePermissionsForPathResponseSchema = z
  .object({
    Permissions: z
      .intersection(
        PrincipalResourcePermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the permissions for the specified table or database resource located at the path in Amazon S3.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetEffectivePermissionsForPathResponse' })

export type GetEffectivePermissionsForPathResponse = z.infer<
  typeof GetEffectivePermissionsForPathResponseSchema
>

export const GetLFTagResponseSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z
      .intersection(LFTagKeySchema, z.any().meta({ description: 'The key-name for the LF-tag.' }))
      .exactOptional(),
    TagValues: z
      .intersection(
        TagValueListSchema,
        z.any().meta({ description: 'A list of possible values an attribute can take.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLFTagResponse' })

export type GetLFTagResponse = z.infer<typeof GetLFTagResponseSchema>

export const ErrorMessageStringSchema = z.string().meta({ ref: 'ErrorMessageString' })

export type ErrorMessageString = z.infer<typeof ErrorMessageStringSchema>

export const QueryStateStringSchema = z
  .enum(['PENDING', 'WORKUNITS_AVAILABLE', 'ERROR', 'FINISHED', 'EXPIRED'])
  .meta({ ref: 'QueryStateString' })

export type QueryStateString = z.infer<typeof QueryStateStringSchema>

export const GetQueryStateResponseSchema = z
  .object({
    Error: z
      .intersection(
        ErrorMessageStringSchema,
        z.any().meta({ description: 'An error message when the operation fails.' }),
      )
      .exactOptional(),
    State: z.intersection(
      QueryStateStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of a query previously submitted. The possible states are:</p> <ul> <li> <p>PENDING: the query is pending.</p> </li> <li> <p>WORKUNITS_AVAILABLE: some work units are ready for retrieval and execution.</p> </li> <li> <p>FINISHED: the query planning finished successfully, and all work units are ready for retrieval and execution.</p> </li> <li> <p>ERROR: an error occurred with the query, such as an invalid query ID or a backend error.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })
  .meta({ ref: 'GetQueryStateResponse' })

export type GetQueryStateResponse = z.infer<typeof GetQueryStateResponseSchema>

export const NumberOfMillisecondsSchema = z.int().meta({ ref: 'NumberOfMilliseconds' })

export type NumberOfMilliseconds = z.infer<typeof NumberOfMillisecondsSchema>

export const NumberOfBytesSchema = z.int().meta({ ref: 'NumberOfBytes' })

export type NumberOfBytes = z.infer<typeof NumberOfBytesSchema>

export const NumberOfItemsSchema = z.int().meta({ ref: 'NumberOfItems' })

export type NumberOfItems = z.infer<typeof NumberOfItemsSchema>

export const ExecutionStatisticsSchema = z
  .object({
    AverageExecutionTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The average time the request took to be executed.' }),
      )
      .exactOptional(),
    DataScannedBytes: z
      .intersection(
        NumberOfBytesSchema,
        z.any().meta({ description: 'The amount of data that was scanned in bytes.' }),
      )
      .exactOptional(),
    WorkUnitsExecutedCount: z
      .intersection(
        NumberOfItemsSchema,
        z.any().meta({ description: 'The number of work units executed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics related to the processing of a query statement.' })
  .meta({ ref: 'ExecutionStatistics' })

export type ExecutionStatistics = z.infer<typeof ExecutionStatisticsSchema>

export const PlanningStatisticsSchema = z
  .object({
    EstimatedDataToScanBytes: z
      .intersection(
        NumberOfBytesSchema,
        z.any().meta({ description: 'An estimate of the data that was scanned in bytes.' }),
      )
      .exactOptional(),
    PlanningTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The time that it took to process the request.' }),
      )
      .exactOptional(),
    QueueTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The time the request was in queue to be processed.' }),
      )
      .exactOptional(),
    WorkUnitsGeneratedCount: z
      .intersection(
        NumberOfItemsSchema,
        z.any().meta({ description: 'The number of work units generated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics related to the processing of a query statement.' })
  .meta({ ref: 'PlanningStatistics' })

export type PlanningStatistics = z.infer<typeof PlanningStatisticsSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const GetQueryStatisticsResponseSchema = z
  .object({
    ExecutionStatistics: z
      .intersection(
        ExecutionStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>ExecutionStatistics</code> structure containing execution statistics.',
          }),
      )
      .exactOptional(),
    PlanningStatistics: z
      .intersection(
        PlanningStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>PlanningStatistics</code> structure containing query planning statistics.',
          }),
      )
      .exactOptional(),
    QuerySubmissionTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the query was submitted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetQueryStatisticsResponse' })

export type GetQueryStatisticsResponse = z.infer<typeof GetQueryStatisticsResponseSchema>

export const StatisticsNotReadyYetExceptionSchema = z
  .any()
  .meta({ ref: 'StatisticsNotReadyYetException' })

export type StatisticsNotReadyYetException = z.infer<typeof StatisticsNotReadyYetExceptionSchema>

export const ExpiredExceptionSchema = z.any().meta({ ref: 'ExpiredException' })

export type ExpiredException = z.infer<typeof ExpiredExceptionSchema>

export const ThrottledExceptionSchema = z.any().meta({ ref: 'ThrottledException' })

export type ThrottledException = z.infer<typeof ThrottledExceptionSchema>

export const LFTagsListSchema = z.array(LFTagPairSchema).min(1).max(50).meta({ ref: 'LFTagsList' })

export type LFTagsList = z.infer<typeof LFTagsListSchema>

export const ColumnLFTagSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of a column resource.' }),
      )
      .exactOptional(),
    LFTags: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'The LF-tags attached to a column resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing the name of a column resource and the LF-tags attached to it.',
  })
  .meta({ ref: 'ColumnLFTag' })

export type ColumnLFTag = z.infer<typeof ColumnLFTagSchema>

export const ColumnLFTagsListSchema = z.array(ColumnLFTagSchema).meta({ ref: 'ColumnLFTagsList' })

export type ColumnLFTagsList = z.infer<typeof ColumnLFTagsListSchema>

export const GetResourceLFTagsResponseSchema = z
  .object({
    LFTagOnDatabase: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags applied to a database resource.' }),
      )
      .exactOptional(),
    LFTagsOnTable: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags applied to a table resource.' }),
      )
      .exactOptional(),
    LFTagsOnColumns: z
      .intersection(
        ColumnLFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags applied to a column resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetResourceLFTagsResponse' })

export type GetResourceLFTagsResponse = z.infer<typeof GetResourceLFTagsResponseSchema>

export const GlueEncryptionExceptionSchema = z.any().meta({ ref: 'GlueEncryptionException' })

export type GlueEncryptionException = z.infer<typeof GlueEncryptionExceptionSchema>

export const PartitionValueStringSchema = z.string().max(1024).meta({ ref: 'PartitionValueString' })

export type PartitionValueString = z.infer<typeof PartitionValueStringSchema>

export const PartitionValuesListSchema = z
  .array(PartitionValueStringSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'PartitionValuesList' })

export type PartitionValuesList = z.infer<typeof PartitionValuesListSchema>

export const ObjectSizeSchema = z.int().meta({ ref: 'ObjectSize' })

export type ObjectSize = z.infer<typeof ObjectSizeSchema>

export const TableObjectSchema = z
  .object({
    Uri: z
      .intersection(
        URISchema,
        z.any().meta({ description: 'The Amazon S3 location of the object.' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        ObjectSizeSchema,
        z.any().meta({ description: 'The size of the Amazon S3 object in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the details of a governed table.' })
  .meta({ ref: 'TableObject' })

export type TableObject = z.infer<typeof TableObjectSchema>

export const TableObjectListSchema = z.array(TableObjectSchema).meta({ ref: 'TableObjectList' })

export type TableObjectList = z.infer<typeof TableObjectListSchema>

export const PartitionObjectsSchema = z
  .object({
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z.any().meta({ description: 'A list of partition values.' }),
      )
      .exactOptional(),
    Objects: z
      .intersection(TableObjectListSchema, z.any().meta({ description: 'A list of table objects' }))
      .exactOptional(),
  })
  .meta({ description: 'A structure containing a list of partition values and table objects.' })
  .meta({ ref: 'PartitionObjects' })

export type PartitionObjects = z.infer<typeof PartitionObjectsSchema>

export const PartitionedTableObjectsListSchema = z
  .array(PartitionObjectsSchema)
  .meta({ ref: 'PartitionedTableObjectsList' })

export type PartitionedTableObjectsList = z.infer<typeof PartitionedTableObjectsListSchema>

export const TokenStringSchema = z.string().max(4096).meta({ ref: 'TokenString' })

export type TokenString = z.infer<typeof TokenStringSchema>

export const GetTableObjectsResponseSchema = z
  .object({
    Objects: z
      .intersection(
        PartitionedTableObjectsListSchema,
        z.any().meta({ description: 'A list of objects organized by partition keys.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenStringSchema,
        z
          .any()
          .meta({
            description: 'A continuation token indicating whether additional data is available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTableObjectsResponse' })

export type GetTableObjectsResponse = z.infer<typeof GetTableObjectsResponseSchema>

export const GetTemporaryGluePartitionCredentialsResponseSchema = z
  .object({
    AccessKeyId: z
      .intersection(
        AccessKeyIdStringSchema,
        z.any().meta({ description: 'The access key ID for the temporary credentials.' }),
      )
      .exactOptional(),
    SecretAccessKey: z
      .intersection(
        SecretAccessKeyStringSchema,
        z.any().meta({ description: 'The secret key for the temporary credentials.' }),
      )
      .exactOptional(),
    SessionToken: z
      .intersection(
        SessionTokenStringSchema,
        z.any().meta({ description: 'The session token for the temporary credentials.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        ExpirationTimestampSchema,
        z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTemporaryGluePartitionCredentialsResponse' })

export type GetTemporaryGluePartitionCredentialsResponse = z.infer<
  typeof GetTemporaryGluePartitionCredentialsResponseSchema
>

export const ValueStringSchema = z.string().meta({ ref: 'ValueString' })

export type ValueString = z.infer<typeof ValueStringSchema>

export const ValueStringListSchema = z
  .array(ValueStringSchema)
  .min(1)
  .meta({ ref: 'ValueStringList' })

export type ValueStringList = z.infer<typeof ValueStringListSchema>

export const AuditContextStringSchema = z
  .string()
  .min(0)
  .max(2048)
  .meta({ ref: 'AuditContextString' })

export type AuditContextString = z.infer<typeof AuditContextStringSchema>

export const PermissionTypeSchema = z
  .enum(['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION'])
  .meta({ ref: 'PermissionType' })

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const PermissionTypeMismatchExceptionSchema = z
  .any()
  .meta({ ref: 'PermissionTypeMismatchException' })

export type PermissionTypeMismatchException = z.infer<typeof PermissionTypeMismatchExceptionSchema>

export const GetTemporaryGlueTableCredentialsResponseSchema = z
  .object({
    AccessKeyId: z
      .intersection(
        AccessKeyIdStringSchema,
        z.any().meta({ description: 'The access key ID for the temporary credentials.' }),
      )
      .exactOptional(),
    SecretAccessKey: z
      .intersection(
        SecretAccessKeyStringSchema,
        z.any().meta({ description: 'The secret key for the temporary credentials.' }),
      )
      .exactOptional(),
    SessionToken: z
      .intersection(
        SessionTokenStringSchema,
        z.any().meta({ description: 'The session token for the temporary credentials.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        ExpirationTimestampSchema,
        z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTemporaryGlueTableCredentialsResponse' })

export type GetTemporaryGlueTableCredentialsResponse = z.infer<
  typeof GetTemporaryGlueTableCredentialsResponseSchema
>

export const ResultStreamSchema = z.string().meta({ ref: 'ResultStream' })

export type ResultStream = z.infer<typeof ResultStreamSchema>

export const GetWorkUnitResultsResponseSchema = z
  .object({
    ResultStream: z
      .intersection(
        ResultStreamSchema,
        z
          .any()
          .meta({
            description:
              'Rows returned from the <code>GetWorkUnitResults</code> operation as a stream of Apache Arrow v1.0 messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for the output.' })
  .meta({ ref: 'GetWorkUnitResultsResponse' })

export type GetWorkUnitResultsResponse = z.infer<typeof GetWorkUnitResultsResponseSchema>

export const QueryIdStringSchema = z.string().meta({ ref: 'QueryIdString' })

export type QueryIdString = z.infer<typeof QueryIdStringSchema>

export const WorkUnitIdLongSchema = z.int().meta({ ref: 'WorkUnitIdLong' })

export type WorkUnitIdLong = z.infer<typeof WorkUnitIdLongSchema>

export const WorkUnitTokenStringSchema = z.string().meta({ ref: 'WorkUnitTokenString' })

export type WorkUnitTokenString = z.infer<typeof WorkUnitTokenStringSchema>

export const WorkUnitRangeSchema = z
  .object({
    WorkUnitIdMax: z.intersection(
      WorkUnitIdLongSchema,
      z
        .any()
        .meta({
          description:
            'Defines the maximum work unit ID in the range. The maximum value is inclusive.',
        }),
    ),
    WorkUnitIdMin: z.intersection(
      WorkUnitIdLongSchema,
      z.any().meta({ description: 'Defines the minimum work unit ID in the range.' }),
    ),
    WorkUnitToken: z.intersection(
      WorkUnitTokenStringSchema,
      z.any().meta({ description: 'A work token used to query the execution service.' }),
    ),
  })
  .meta({
    description: 'Defines the valid range of work unit IDs for querying the execution service.',
  })
  .meta({ ref: 'WorkUnitRange' })

export type WorkUnitRange = z.infer<typeof WorkUnitRangeSchema>

export const WorkUnitRangeListSchema = z
  .array(WorkUnitRangeSchema)
  .meta({ ref: 'WorkUnitRangeList' })

export type WorkUnitRangeList = z.infer<typeof WorkUnitRangeListSchema>

export const GetWorkUnitsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          }),
      )
      .exactOptional(),
    QueryId: z.intersection(
      QueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation.' }),
    ),
    WorkUnitRanges: z.intersection(
      WorkUnitRangeListSchema,
      z
        .any()
        .meta({
          description:
            'A <code>WorkUnitRangeList</code> object that specifies the valid range of work unit IDs for querying the execution service.',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })
  .meta({ ref: 'GetWorkUnitsResponse' })

export type GetWorkUnitsResponse = z.infer<typeof GetWorkUnitsResponseSchema>

export const WorkUnitsNotReadyYetExceptionSchema = z
  .any()
  .meta({ ref: 'WorkUnitsNotReadyYetException' })

export type WorkUnitsNotReadyYetException = z.infer<typeof WorkUnitsNotReadyYetExceptionSchema>

export const GrantPermissionsResponseSchema = z.object({}).meta({ ref: 'GrantPermissionsResponse' })

export type GrantPermissionsResponse = z.infer<typeof GrantPermissionsResponseSchema>

export const DataCellsFilterListSchema = z
  .array(DataCellsFilterSchema)
  .meta({ ref: 'DataCellsFilterList' })

export type DataCellsFilterList = z.infer<typeof DataCellsFilterListSchema>

export const ListDataCellsFilterResponseSchema = z
  .object({
    DataCellsFilters: z
      .intersection(
        DataCellsFilterListSchema,
        z.any().meta({ description: 'A list of <code>DataCellFilter</code> structures.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if not all requested data cell filters have been returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDataCellsFilterResponse' })

export type ListDataCellsFilterResponse = z.infer<typeof ListDataCellsFilterResponseSchema>

export const ListLFTagsResponseSchema = z
  .object({
    LFTags: z
      .intersection(
        LFTagsListSchema,
        z
          .any()
          .meta({ description: 'A list of LF-tags that the requested has permission to view.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, present if the current list segment is not the last.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLFTagsResponse' })

export type ListLFTagsResponse = z.infer<typeof ListLFTagsResponseSchema>

export const ListPermissionsResponseSchema = z
  .object({
    PrincipalResourcePermissions: z
      .intersection(
        PrincipalResourcePermissionsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of principals and their permissions on the resource for the specified principal and resource types.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPermissionsResponse' })

export type ListPermissionsResponse = z.infer<typeof ListPermissionsResponseSchema>

export const ResourceInfoListSchema = z.array(ResourceInfoSchema).meta({ ref: 'ResourceInfoList' })

export type ResourceInfoList = z.infer<typeof ResourceInfoListSchema>

export const ListResourcesResponseSchema = z
  .object({
    ResourceInfoList: z
      .intersection(
        ResourceInfoListSchema,
        z.any().meta({ description: 'A summary of the data lake resources.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve these resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesResponse' })

export type ListResourcesResponse = z.infer<typeof ListResourcesResponseSchema>

export const FieldNameStringSchema = z
  .enum(['RESOURCE_ARN', 'ROLE_ARN', 'LAST_MODIFIED'])
  .meta({ ref: 'FieldNameString' })

export type FieldNameString = z.infer<typeof FieldNameStringSchema>

export const ComparisonOperatorSchema = z
  .enum([
    'EQ',
    'NE',
    'LE',
    'LT',
    'GE',
    'GT',
    'CONTAINS',
    'NOT_CONTAINS',
    'BEGINS_WITH',
    'IN',
    'BETWEEN',
  ])
  .meta({ ref: 'ComparisonOperator' })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const StringValueSchema = z.string().meta({ ref: 'StringValue' })

export type StringValue = z.infer<typeof StringValueSchema>

export const StringValueListSchema = z.array(StringValueSchema).meta({ ref: 'StringValueList' })

export type StringValueList = z.infer<typeof StringValueListSchema>

export const FilterConditionSchema = z
  .object({
    Field: z
      .intersection(
        FieldNameStringSchema,
        z.any().meta({ description: 'The field to filter in the filter condition.' }),
      )
      .exactOptional(),
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z.any().meta({ description: 'The comparison operator used in the filter condition.' }),
      )
      .exactOptional(),
    StringValueList: z
      .intersection(
        StringValueListSchema,
        z
          .any()
          .meta({ description: 'A string with values used in evaluating the filter condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure describes the filtering of columns in a table based on a filter condition.',
  })
  .meta({ ref: 'FilterCondition' })

export type FilterCondition = z.infer<typeof FilterConditionSchema>

export const OptimizerTypeSchema = z
  .enum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'])
  .meta({ ref: 'OptimizerType' })

export type OptimizerType = z.infer<typeof OptimizerTypeSchema>

export const StorageOptimizerConfigValueSchema = z
  .string()
  .meta({ ref: 'StorageOptimizerConfigValue' })

export type StorageOptimizerConfigValue = z.infer<typeof StorageOptimizerConfigValueSchema>

export const StorageOptimizerConfigSchema = z
  .record(z.string(), StorageOptimizerConfigValueSchema)
  .meta({ ref: 'StorageOptimizerConfig' })

export type StorageOptimizerConfig = z.infer<typeof StorageOptimizerConfigSchema>

export const MessageStringSchema = z.string().meta({ ref: 'MessageString' })

export type MessageString = z.infer<typeof MessageStringSchema>

export const StorageOptimizerSchema = z
  .object({
    StorageOptimizerType: z
      .intersection(
        OptimizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The specific type of storage optimizer. The supported value is <code>compaction</code>.',
          }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        StorageOptimizerConfigSchema,
        z
          .any()
          .meta({
            description:
              'A map of the storage optimizer configuration. Currently contains only one key-value pair: <code>is_enabled</code> indicates true or false for acceleration.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A message that contains information about any error (if present).</p> <p>When an acceleration result has an enabled status, the error message is empty.</p> <p>When an acceleration result has a disabled status, the message describes an error or simply indicates "disabled by the user".</p>',
          }),
      )
      .exactOptional(),
    Warnings: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description: 'A message that contains information about any warnings (if present).',
          }),
      )
      .exactOptional(),
    LastRunDetails: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description:
              'When an acceleration result has an enabled status, contains the details of the last job run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure describing the configuration and details of a storage optimizer.',
  })
  .meta({ ref: 'StorageOptimizer' })

export type StorageOptimizer = z.infer<typeof StorageOptimizerSchema>

export const StorageOptimizerListSchema = z
  .array(StorageOptimizerSchema)
  .meta({ ref: 'StorageOptimizerList' })

export type StorageOptimizerList = z.infer<typeof StorageOptimizerListSchema>

export const ListTableStorageOptimizersResponseSchema = z
  .object({
    StorageOptimizerList: z
      .intersection(
        StorageOptimizerListSchema,
        z.any().meta({ description: 'A list of the storage optimizers associated with a table.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTableStorageOptimizersResponse' })

export type ListTableStorageOptimizersResponse = z.infer<
  typeof ListTableStorageOptimizersResponseSchema
>

export const TransactionDescriptionListSchema = z
  .array(TransactionDescriptionSchema)
  .meta({ ref: 'TransactionDescriptionList' })

export type TransactionDescriptionList = z.infer<typeof TransactionDescriptionListSchema>

export const ListTransactionsResponseSchema = z
  .object({
    Transactions: z
      .intersection(
        TransactionDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of transactions. The record for each transaction is a <code>TransactionDescription</code> object.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenStringSchema,
        z
          .any()
          .meta({
            description: 'A continuation token indicating whether additional data is available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTransactionsResponse' })

export type ListTransactionsResponse = z.infer<typeof ListTransactionsResponseSchema>

export const PutDataLakeSettingsResponseSchema = z
  .object({})
  .meta({ ref: 'PutDataLakeSettingsResponse' })

export type PutDataLakeSettingsResponse = z.infer<typeof PutDataLakeSettingsResponseSchema>

export const RegisterResourceResponseSchema = z.object({}).meta({ ref: 'RegisterResourceResponse' })

export type RegisterResourceResponse = z.infer<typeof RegisterResourceResponseSchema>

export const RemoveLFTagsFromResourceResponseSchema = z
  .object({
    Failures: z
      .intersection(
        LFTagErrorsSchema,
        z.any().meta({ description: 'A list of failures to untag a resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveLFTagsFromResourceResponse' })

export type RemoveLFTagsFromResourceResponse = z.infer<
  typeof RemoveLFTagsFromResourceResponseSchema
>

export const RevokePermissionsResponseSchema = z
  .object({})
  .meta({ ref: 'RevokePermissionsResponse' })

export type RevokePermissionsResponse = z.infer<typeof RevokePermissionsResponseSchema>

export const TaggedDatabaseSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseResourceSchema,
        z.any().meta({ description: 'A database that has LF-tags attached to it.' }),
      )
      .exactOptional(),
    LFTags: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure describing a database resource with LF-tags.' })
  .meta({ ref: 'TaggedDatabase' })

export type TaggedDatabase = z.infer<typeof TaggedDatabaseSchema>

export const DatabaseLFTagsListSchema = z
  .array(TaggedDatabaseSchema)
  .meta({ ref: 'DatabaseLFTagsList' })

export type DatabaseLFTagsList = z.infer<typeof DatabaseLFTagsListSchema>

export const SearchDatabasesByLFTagsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, present if the current list segment is not the last.',
          }),
      )
      .exactOptional(),
    DatabaseList: z
      .intersection(
        DatabaseLFTagsListSchema,
        z.any().meta({ description: 'A list of databases that meet the LF-tag conditions.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchDatabasesByLFTagsResponse' })

export type SearchDatabasesByLFTagsResponse = z.infer<typeof SearchDatabasesByLFTagsResponseSchema>

export const TaggedTableSchema = z
  .object({
    Table: z
      .intersection(
        TableResourceSchema,
        z.any().meta({ description: 'A table that has LF-tags attached to it.' }),
      )
      .exactOptional(),
    LFTagOnDatabase: z
      .intersection(
        LFTagsListSchema,
        z
          .any()
          .meta({
            description: 'A list of LF-tags attached to the database where the table resides.',
          }),
      )
      .exactOptional(),
    LFTagsOnTable: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to the table.' }),
      )
      .exactOptional(),
    LFTagsOnColumns: z
      .intersection(
        ColumnLFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to columns in the table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure describing a table resource with LF-tags.' })
  .meta({ ref: 'TaggedTable' })

export type TaggedTable = z.infer<typeof TaggedTableSchema>

export const TableLFTagsListSchema = z.array(TaggedTableSchema).meta({ ref: 'TableLFTagsList' })

export type TableLFTagsList = z.infer<typeof TableLFTagsListSchema>

export const SearchTablesByLFTagsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, present if the current list segment is not the last.',
          }),
      )
      .exactOptional(),
    TableList: z
      .intersection(
        TableLFTagsListSchema,
        z.any().meta({ description: 'A list of tables that meet the LF-tag conditions.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchTablesByLFTagsResponse' })

export type SearchTablesByLFTagsResponse = z.infer<typeof SearchTablesByLFTagsResponseSchema>

export const StartQueryPlanningResponseSchema = z
  .object({
    QueryId: z.intersection(
      QueryIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the plan query operation can be used to fetch the actual work unit descriptors that are produced as the result of the operation. The ID is also used to get the query state and as an input to the <code>Execute</code> operation.',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })
  .meta({ ref: 'StartQueryPlanningResponse' })

export type StartQueryPlanningResponse = z.infer<typeof StartQueryPlanningResponseSchema>

export const QueryPlanningContextDatabaseNameStringSchema = z
  .string()
  .min(1)
  .meta({ ref: 'QueryPlanningContextDatabaseNameString' })

export type QueryPlanningContextDatabaseNameString = z.infer<
  typeof QueryPlanningContextDatabaseNameStringSchema
>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const QueryParameterMapSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'QueryParameterMap' })

export type QueryParameterMap = z.infer<typeof QueryParameterMapSchema>

export const StartTransactionResponseSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z.any().meta({ description: 'An opaque identifier for the transaction.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTransactionResponse' })

export type StartTransactionResponse = z.infer<typeof StartTransactionResponseSchema>

export const UpdateDataCellsFilterResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDataCellsFilterResponse' })

export type UpdateDataCellsFilterResponse = z.infer<typeof UpdateDataCellsFilterResponseSchema>

export const UpdateLFTagResponseSchema = z.object({}).meta({ ref: 'UpdateLFTagResponse' })

export type UpdateLFTagResponse = z.infer<typeof UpdateLFTagResponseSchema>

export const UpdateResourceResponseSchema = z.object({}).meta({ ref: 'UpdateResourceResponse' })

export type UpdateResourceResponse = z.infer<typeof UpdateResourceResponseSchema>

export const UpdateTableObjectsResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateTableObjectsResponse' })

export type UpdateTableObjectsResponse = z.infer<typeof UpdateTableObjectsResponseSchema>

export const AddObjectInputSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The Amazon S3 location of the object.' }),
    ),
    ETag: z.intersection(
      ETagStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
        }),
    ),
    Size: z.intersection(
      ObjectSizeSchema,
      z.any().meta({ description: 'The size of the Amazon S3 object in bytes.' }),
    ),
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of partition values for the object. A value must be specified for each partition key associated with the table.</p> <p>The supported data types are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A new object to add to the governed table.' })
  .meta({ ref: 'AddObjectInput' })

export type AddObjectInput = z.infer<typeof AddObjectInputSchema>

export const DeleteObjectInputSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The Amazon S3 location of the object to delete.' }),
    ),
    ETag: z
      .intersection(
        ETagStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
          }),
      )
      .exactOptional(),
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of partition values for the object. A value must be specified for each partition key associated with the governed table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object to delete from the governed table.' })
  .meta({ ref: 'DeleteObjectInput' })

export type DeleteObjectInput = z.infer<typeof DeleteObjectInputSchema>

export const WriteOperationSchema = z
  .object({
    AddObject: z
      .intersection(
        AddObjectInputSchema,
        z.any().meta({ description: 'A new object to add to the governed table.' }),
      )
      .exactOptional(),
    DeleteObject: z
      .intersection(
        DeleteObjectInputSchema,
        z.any().meta({ description: 'An object to delete from the governed table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines an object to add to or delete from a governed table.' })
  .meta({ ref: 'WriteOperation' })

export type WriteOperation = z.infer<typeof WriteOperationSchema>

export const ResultSchema = z.string().meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const UpdateTableStorageOptimizerResponseSchema = z
  .object({
    Result: z
      .intersection(
        ResultSchema,
        z
          .any()
          .meta({ description: 'A response indicating the success of failure of the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTableStorageOptimizerResponse' })

export type UpdateTableStorageOptimizerResponse = z.infer<
  typeof UpdateTableStorageOptimizerResponseSchema
>

export const AddLFTagsToResourceRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Resource: z.intersection(
      ResourceSchema,
      z
        .any()
        .meta({
          description: 'The database, table, or column resource to which to attach an LF-tag.',
        }),
    ),
    LFTags: z.intersection(
      LFTagsListSchema,
      z.any().meta({ description: 'The LF-tags to attach to the resource.' }),
    ),
  })
  .meta({ ref: 'AddLFTagsToResourceRequest' })

export type AddLFTagsToResourceRequest = z.infer<typeof AddLFTagsToResourceRequestSchema>

export const SAMLAssertionStringSchema = z
  .string()
  .min(4)
  .max(100000)
  .meta({ ref: 'SAMLAssertionString' })

export type SAMLAssertionString = z.infer<typeof SAMLAssertionStringSchema>

export const IAMSAMLProviderArnSchema = z
  .string()
  .regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)
  .meta({ ref: 'IAMSAMLProviderArn' })

export type IAMSAMLProviderArn = z.infer<typeof IAMSAMLProviderArnSchema>

export const CredentialTimeoutDurationSecondIntegerSchema = z
  .int()
  .min(900)
  .max(43200)
  .meta({ ref: 'CredentialTimeoutDurationSecondInteger' })

export type CredentialTimeoutDurationSecondInteger = z.infer<
  typeof CredentialTimeoutDurationSecondIntegerSchema
>

export const AssumeDecoratedRoleWithSAMLRequestSchema = z
  .object({
    SAMLAssertion: z.intersection(
      SAMLAssertionStringSchema,
      z
        .any()
        .meta({
          description:
            'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
        }),
    ),
    RoleArn: z.intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
        }),
    ),
    PrincipalArn: z.intersection(
      IAMSAMLProviderArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
        }),
    ),
    DurationSeconds: z
      .intersection(
        CredentialTimeoutDurationSecondIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssumeDecoratedRoleWithSAMLRequest' })

export type AssumeDecoratedRoleWithSAMLRequest = z.infer<
  typeof AssumeDecoratedRoleWithSAMLRequestSchema
>

export const AuditContextSchema = z
  .object({
    AdditionalAuditContext: z
      .intersection(
        AuditContextStringSchema,
        z
          .any()
          .meta({
            description:
              "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure used to include auditing information on the privileged API. ' })
  .meta({ ref: 'AuditContext' })

export type AuditContext = z.infer<typeof AuditContextSchema>

export const BatchPermissionsRequestEntryListSchema = z
  .array(BatchPermissionsRequestEntrySchema)
  .meta({ ref: 'BatchPermissionsRequestEntryList' })

export type BatchPermissionsRequestEntryList = z.infer<
  typeof BatchPermissionsRequestEntryListSchema
>

export const BatchGrantPermissionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Entries: z.intersection(
      BatchPermissionsRequestEntryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
        }),
    ),
  })
  .meta({ ref: 'BatchGrantPermissionsRequest' })

export type BatchGrantPermissionsRequest = z.infer<typeof BatchGrantPermissionsRequestSchema>

export const BatchRevokePermissionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Entries: z.intersection(
      BatchPermissionsRequestEntryListSchema,
      z
        .any()
        .meta({
          description:
            'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        }),
    ),
  })
  .meta({ ref: 'BatchRevokePermissionsRequest' })

export type BatchRevokePermissionsRequest = z.infer<typeof BatchRevokePermissionsRequestSchema>

export const BooleanNullableSchema = z.boolean().meta({ ref: 'BooleanNullable' })

export type BooleanNullable = z.infer<typeof BooleanNullableSchema>

export const CancelTransactionRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction to cancel.' }),
    ),
  })
  .meta({ ref: 'CancelTransactionRequest' })

export type CancelTransactionRequest = z.infer<typeof CancelTransactionRequestSchema>

export const CommitTransactionRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction to commit.' }),
    ),
  })
  .meta({ ref: 'CommitTransactionRequest' })

export type CommitTransactionRequest = z.infer<typeof CommitTransactionRequestSchema>

export const CreateDataCellsFilterRequestSchema = z
  .object({
    TableData: z.intersection(
      DataCellsFilterSchema,
      z
        .any()
        .meta({
          description:
            'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
        }),
    ),
  })
  .meta({ ref: 'CreateDataCellsFilterRequest' })

export type CreateDataCellsFilterRequest = z.infer<typeof CreateDataCellsFilterRequestSchema>

export const CreateLFTagRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({ ref: 'CreateLFTagRequest' })

export type CreateLFTagRequest = z.infer<typeof CreateLFTagRequestSchema>

export const DataLakeResourceTypeSchema = z
  .enum([
    'CATALOG',
    'DATABASE',
    'TABLE',
    'DATA_LOCATION',
    'LF_TAG',
    'LF_TAG_POLICY',
    'LF_TAG_POLICY_DATABASE',
    'LF_TAG_POLICY_TABLE',
  ])
  .meta({ ref: 'DataLakeResourceType' })

export type DataLakeResourceType = z.infer<typeof DataLakeResourceTypeSchema>

export const DeleteDataCellsFilterRequestSchema = z
  .object({
    TableCatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'A table in the database.' }))
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDataCellsFilterRequest' })

export type DeleteDataCellsFilterRequest = z.infer<typeof DeleteDataCellsFilterRequestSchema>

export const DeleteLFTagRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteLFTagRequest' })

export type DeleteLFTagRequest = z.infer<typeof DeleteLFTagRequestSchema>

export const VirtualObjectListSchema = z
  .array(VirtualObjectSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'VirtualObjectList' })

export type VirtualObjectList = z.infer<typeof VirtualObjectListSchema>

export const DeleteObjectsOnCancelRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The database that contains the governed table.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the governed table.' }),
    ),
    TransactionId: z.intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'ID of the transaction that the writes occur in.' }),
    ),
    Objects: z.intersection(
      VirtualObjectListSchema,
      z
        .any()
        .meta({
          description:
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        }),
    ),
  })
  .meta({ ref: 'DeleteObjectsOnCancelRequest' })

export type DeleteObjectsOnCancelRequest = z.infer<typeof DeleteObjectsOnCancelRequestSchema>

export const DeregisterResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
        }),
    ),
  })
  .meta({ ref: 'DeregisterResourceRequest' })

export type DeregisterResourceRequest = z.infer<typeof DeregisterResourceRequestSchema>

export const DescribeResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
  })
  .meta({ ref: 'DescribeResourceRequest' })

export type DescribeResourceRequest = z.infer<typeof DescribeResourceRequestSchema>

export const DescribeTransactionRequestSchema = z
  .object({
    TransactionId: z.intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction for which to return status.' }),
    ),
  })
  .meta({ ref: 'DescribeTransactionRequest' })

export type DescribeTransactionRequest = z.infer<typeof DescribeTransactionRequestSchema>

export const ExtendTransactionRequestSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z.any().meta({ description: 'The transaction to extend.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExtendTransactionRequest' })

export type ExtendTransactionRequest = z.infer<typeof ExtendTransactionRequestSchema>

export const FilterConditionListSchema = z
  .array(FilterConditionSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'FilterConditionList' })

export type FilterConditionList = z.infer<typeof FilterConditionListSchema>

export const GetDataCellsFilterRequestSchema = z
  .object({
    TableCatalogId: z.intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
    ),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A table in the database.' }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
    ),
  })
  .meta({ ref: 'GetDataCellsFilterRequest' })

export type GetDataCellsFilterRequest = z.infer<typeof GetDataCellsFilterRequestSchema>

export const GetDataLakeSettingsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDataLakeSettingsRequest' })

export type GetDataLakeSettingsRequest = z.infer<typeof GetDataLakeSettingsRequestSchema>

export const PageSizeSchema = z.int().min(1).max(1000).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const GetEffectivePermissionsForPathRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        }),
    ),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetEffectivePermissionsForPathRequest' })

export type GetEffectivePermissionsForPathRequest = z.infer<
  typeof GetEffectivePermissionsForPathRequestSchema
>

export const GetLFTagRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
  })
  .meta({ ref: 'GetLFTagRequest' })

export type GetLFTagRequest = z.infer<typeof GetLFTagRequestSchema>

export const GetQueryStateRequestQueryIdStringSchema = z
  .string()
  .length(36)
  .meta({ ref: 'GetQueryStateRequestQueryIdString' })

export type GetQueryStateRequestQueryIdString = z.infer<
  typeof GetQueryStateRequestQueryIdStringSchema
>

export const GetQueryStateRequestSchema = z
  .object({
    QueryId: z.intersection(
      GetQueryStateRequestQueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation.' }),
    ),
  })
  .meta({ ref: 'GetQueryStateRequest' })

export type GetQueryStateRequest = z.infer<typeof GetQueryStateRequestSchema>

export const GetQueryStatisticsRequestQueryIdStringSchema = z
  .string()
  .length(36)
  .meta({ ref: 'GetQueryStatisticsRequestQueryIdString' })

export type GetQueryStatisticsRequestQueryIdString = z.infer<
  typeof GetQueryStatisticsRequestQueryIdStringSchema
>

export const GetQueryStatisticsRequestSchema = z
  .object({
    QueryId: z.intersection(
      GetQueryStatisticsRequestQueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation.' }),
    ),
  })
  .meta({ ref: 'GetQueryStatisticsRequest' })

export type GetQueryStatisticsRequest = z.infer<typeof GetQueryStatisticsRequestSchema>

export const GetResourceLFTagsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Resource: z.intersection(
      ResourceSchema,
      z
        .any()
        .meta({
          description:
            'The database, table, or column resource for which you want to return LF-tags.',
        }),
    ),
    ShowAssignedLFTags: z
      .intersection(
        BooleanNullableSchema,
        z.any().meta({ description: 'Indicates whether to show the assigned LF-tags.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetResourceLFTagsRequest' })

export type GetResourceLFTagsRequest = z.infer<typeof GetResourceLFTagsRequestSchema>

export const GetTableObjectsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The catalog containing the governed table. Defaults to the caller’s account.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The database containing the governed table.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The governed table for which to retrieve objects.' }),
    ),
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          }),
      )
      .exactOptional(),
    QueryAsOfTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
          }),
      )
      .exactOptional(),
    PartitionPredicate: z
      .intersection(
        PredicateStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'Specifies how many values to return in a page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenStringSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token if this is not the first call to retrieve these objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTableObjectsRequest' })

export type GetTableObjectsRequest = z.infer<typeof GetTableObjectsRequestSchema>

export const PartitionValueListSchema = z
  .object({
    Values: z.intersection(
      ValueStringListSchema,
      z.any().meta({ description: 'The list of partition values.' }),
    ),
  })
  .meta({ description: 'Contains a list of values defining partitions.' })
  .meta({ ref: 'PartitionValueList' })

export type PartitionValueList = z.infer<typeof PartitionValueListSchema>

export const PermissionTypeListSchema = z
  .array(PermissionTypeSchema)
  .min(1)
  .max(255)
  .meta({ ref: 'PermissionTypeList' })

export type PermissionTypeList = z.infer<typeof PermissionTypeListSchema>

export const GetTemporaryGluePartitionCredentialsRequestSchema = z
  .object({
    TableArn: z.intersection(
      ResourceArnStringSchema,
      z.any().meta({ description: "The ARN of the partitions' table." }),
    ),
    Partition: z.intersection(
      PartitionValueListSchema,
      z.any().meta({ description: 'A list of partition values identifying a single partition.' }),
    ),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          }),
      )
      .exactOptional(),
    DurationSeconds: z
      .intersection(
        CredentialTimeoutDurationSecondIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          }),
      )
      .exactOptional(),
    AuditContext: z
      .intersection(
        AuditContextSchema,
        z
          .any()
          .meta({
            description:
              'A structure representing context to access a resource (column names, query ID, etc).',
          }),
      )
      .exactOptional(),
    SupportedPermissionTypes: z.intersection(
      PermissionTypeListSchema,
      z
        .any()
        .meta({
          description:
            'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetTemporaryGluePartitionCredentialsRequest' })

export type GetTemporaryGluePartitionCredentialsRequest = z.infer<
  typeof GetTemporaryGluePartitionCredentialsRequestSchema
>

export const GetTemporaryGlueTableCredentialsRequestSchema = z
  .object({
    TableArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
        }),
    ),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
          }),
      )
      .exactOptional(),
    DurationSeconds: z
      .intersection(
        CredentialTimeoutDurationSecondIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
          }),
      )
      .exactOptional(),
    AuditContext: z
      .intersection(
        AuditContextSchema,
        z
          .any()
          .meta({
            description:
              'A structure representing context to access a resource (column names, query ID, etc).',
          }),
      )
      .exactOptional(),
    SupportedPermissionTypes: z.intersection(
      PermissionTypeListSchema,
      z
        .any()
        .meta({
          description:
            'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetTemporaryGlueTableCredentialsRequest' })

export type GetTemporaryGlueTableCredentialsRequest = z.infer<
  typeof GetTemporaryGlueTableCredentialsRequestSchema
>

export const GetWorkUnitResultsRequestQueryIdStringSchema = z
  .string()
  .length(36)
  .meta({ ref: 'GetWorkUnitResultsRequestQueryIdString' })

export type GetWorkUnitResultsRequestQueryIdString = z.infer<
  typeof GetWorkUnitResultsRequestQueryIdStringSchema
>

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = z
  .int()
  .min(0)
  .meta({ ref: 'GetWorkUnitResultsRequestWorkUnitIdLong' })

export type GetWorkUnitResultsRequestWorkUnitIdLong = z.infer<
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema
>

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = z
  .string()
  .min(1)
  .meta({ ref: 'SyntheticGetWorkUnitResultsRequestWorkUnitTokenString' })

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenString = z.infer<
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema
>

export const GetWorkUnitResultsRequestSchema = z
  .object({
    QueryId: z.intersection(
      GetWorkUnitResultsRequestQueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation for which to get results.' }),
    ),
    WorkUnitId: z.intersection(
      GetWorkUnitResultsRequestWorkUnitIdLongSchema,
      z
        .any()
        .meta({
          description:
            'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
        }),
    ),
    WorkUnitToken: z.intersection(
      SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetWorkUnitResultsRequest' })

export type GetWorkUnitResultsRequest = z.infer<typeof GetWorkUnitResultsRequestSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const GetWorkUnitsRequestQueryIdStringSchema = z
  .string()
  .length(36)
  .meta({ ref: 'GetWorkUnitsRequestQueryIdString' })

export type GetWorkUnitsRequestQueryIdString = z.infer<
  typeof GetWorkUnitsRequestQueryIdStringSchema
>

export const GetWorkUnitsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
          }),
      )
      .exactOptional(),
    QueryId: z.intersection(
      GetWorkUnitsRequestQueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation.' }),
    ),
  })
  .meta({ ref: 'GetWorkUnitsRequest' })

export type GetWorkUnitsRequest = z.infer<typeof GetWorkUnitsRequestSchema>

export const GrantPermissionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Principal: z.intersection(
      DataLakePrincipalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The principal to be granted the permissions on the resource. Supported principals are IAM users or IAM roles, and they are defined by their principal type and their ARN.</p> <p>Note that if you define a resource with a particular ARN, then later delete, and recreate a resource with that same ARN, the resource maintains the permissions already granted. </p>',
        }),
    ),
    Resource: z.intersection(
      ResourceSchema,
      z
        .any()
        .meta({
          description:
            'The resource to which permissions are to be granted. Resources in Lake Formation are the Data Catalog, databases, and tables.',
        }),
    ),
    Permissions: z.intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        }),
    ),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GrantPermissionsRequest' })

export type GrantPermissionsRequest = z.infer<typeof GrantPermissionsRequestSchema>

export const KeyStringSchema = z.string().min(1).max(255).meta({ ref: 'KeyString' })

export type KeyString = z.infer<typeof KeyStringSchema>

export const ListDataCellsFilterRequestSchema = z
  .object({
    Table: z
      .intersection(
        TableResourceSchema,
        z.any().meta({ description: 'A table in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum size of the response.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDataCellsFilterRequest' })

export type ListDataCellsFilterRequest = z.infer<typeof ListDataCellsFilterRequestSchema>

export const ResourceShareTypeSchema = z.enum(['FOREIGN', 'ALL']).meta({ ref: 'ResourceShareType' })

export type ResourceShareType = z.infer<typeof ResourceShareTypeSchema>

export const ListLFTagsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    ResourceShareType: z
      .intersection(
        ResourceShareTypeSchema,
        z
          .any()
          .meta({
            description:
              'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLFTagsRequest' })

export type ListLFTagsRequest = z.infer<typeof ListLFTagsRequestSchema>

export const TrueFalseStringSchema = z.string().min(1).max(5).meta({ ref: 'TrueFalseString' })

export type TrueFalseString = z.infer<typeof TrueFalseStringSchema>

export const ListPermissionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'Specifies a principal to filter the permissions returned.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        DataLakeResourceTypeSchema,
        z
          .any()
          .meta({ description: 'Specifies a resource type to filter the permissions returned.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        ResourceSchema,
        z
          .any()
          .meta({
            description:
              '<p>A resource where you will get a list of the principal permissions.</p> <p>This operation does not support getting privileges on a table with columns. Instead, call this operation on the table, and the operation returns the table and the table w columns.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
    IncludeRelated: z
      .intersection(
        TrueFalseStringSchema,
        z
          .any()
          .meta({
            description: 'Indicates that related permissions should be included in the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPermissionsRequest' })

export type ListPermissionsRequest = z.infer<typeof ListPermissionsRequestSchema>

export const ListResourcesRequestSchema = z
  .object({
    FilterConditionList: z
      .intersection(
        FilterConditionListSchema,
        z
          .any()
          .meta({
            description:
              'Any applicable row-level and/or column-level filtering conditions for the resources.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of resource results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve these resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesRequest' })

export type ListResourcesRequest = z.infer<typeof ListResourcesRequestSchema>

export const ListTableStorageOptimizersRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The Catalog ID of the table.' }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of the database where the table is present.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of the table.' }),
    ),
    StorageOptimizerType: z
      .intersection(
        OptimizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The number of storage optimizers to return on each call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTableStorageOptimizersRequest' })

export type ListTableStorageOptimizersRequest = z.infer<
  typeof ListTableStorageOptimizersRequestSchema
>

export const TransactionStatusFilterSchema = z
  .enum(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED'])
  .meta({ ref: 'TransactionStatusFilter' })

export type TransactionStatusFilter = z.infer<typeof TransactionStatusFilterSchema>

export const ListTransactionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The catalog for which to list transactions. Defaults to the account ID of the caller.',
          }),
      )
      .exactOptional(),
    StatusFilter: z
      .intersection(
        TransactionStatusFilterSchema,
        z
          .any()
          .meta({
            description:
              ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        PageSizeSchema,
        z
          .any()
          .meta({ description: 'The maximum number of transactions to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenStringSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token if this is not the first call to retrieve transactions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTransactionsRequest' })

export type ListTransactionsRequest = z.infer<typeof ListTransactionsRequestSchema>

export const PutDataLakeSettingsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    DataLakeSettings: z.intersection(
      DataLakeSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A structure representing a list of Lake Formation principals designated as data lake administrators.',
        }),
    ),
  })
  .meta({ ref: 'PutDataLakeSettingsRequest' })

export type PutDataLakeSettingsRequest = z.infer<typeof PutDataLakeSettingsRequestSchema>

export const QueryPlanningContextSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      QueryPlanningContextDatabaseNameStringSchema,
      z.any().meta({ description: 'The database containing the table.' }),
    ),
    QueryAsOfTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          }),
      )
      .exactOptional(),
    QueryParameters: z
      .intersection(
        QueryParameterMapSchema,
        z.any().meta({ description: 'A map consisting of key-value pairs.' }),
      )
      .exactOptional(),
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing information about the query plan.' })
  .meta({ ref: 'QueryPlanningContext' })

export type QueryPlanningContext = z.infer<typeof QueryPlanningContextSchema>

export const RegisterResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
        }),
    ),
    UseServiceLinkedRole: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z.any().meta({ description: 'The identifier for the role that registers the resource.' }),
      )
      .exactOptional(),
    WithFederation: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RegisterResourceRequest' })

export type RegisterResourceRequest = z.infer<typeof RegisterResourceRequestSchema>

export const RemoveLFTagsFromResourceRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Resource: z.intersection(
      ResourceSchema,
      z
        .any()
        .meta({
          description:
            'The database, table, or column resource where you want to remove an LF-tag.',
        }),
    ),
    LFTags: z.intersection(
      LFTagsListSchema,
      z.any().meta({ description: 'The LF-tags to be removed from the resource.' }),
    ),
  })
  .meta({ ref: 'RemoveLFTagsFromResourceRequest' })

export type RemoveLFTagsFromResourceRequest = z.infer<typeof RemoveLFTagsFromResourceRequestSchema>

export const RevokePermissionsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Principal: z.intersection(
      DataLakePrincipalSchema,
      z.any().meta({ description: 'The principal to be revoked permissions on the resource.' }),
    ),
    Resource: z.intersection(
      ResourceSchema,
      z.any().meta({ description: 'The resource to which permissions are to be revoked.' }),
    ),
    Permissions: z.intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
        }),
    ),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RevokePermissionsRequest' })

export type RevokePermissionsRequest = z.infer<typeof RevokePermissionsRequestSchema>

export const SearchPageSizeSchema = z.int().min(1).max(100).meta({ ref: 'SearchPageSize' })

export type SearchPageSize = z.infer<typeof SearchPageSizeSchema>

export const SearchDatabasesByLFTagsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        SearchPageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
        }),
    ),
  })
  .meta({ ref: 'SearchDatabasesByLFTagsRequest' })

export type SearchDatabasesByLFTagsRequest = z.infer<typeof SearchDatabasesByLFTagsRequestSchema>

export const SearchTablesByLFTagsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token, if this is not the first call to retrieve this list.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        SearchPageSizeSchema,
        z.any().meta({ description: 'The maximum number of results to return.' }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
        }),
    ),
  })
  .meta({ ref: 'SearchTablesByLFTagsRequest' })

export type SearchTablesByLFTagsRequest = z.infer<typeof SearchTablesByLFTagsRequestSchema>

export const SyntheticStartQueryPlanningRequestQueryStringSchema = z
  .string()
  .min(1)
  .meta({ ref: 'SyntheticStartQueryPlanningRequestQueryString' })

export type SyntheticStartQueryPlanningRequestQueryString = z.infer<
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema
>

export const StartQueryPlanningRequestSchema = z
  .object({
    QueryPlanningContext: z.intersection(
      QueryPlanningContextSchema,
      z.any().meta({ description: 'A structure containing information about the query plan.' }),
    ),
    QueryString: z.intersection(
      SyntheticStartQueryPlanningRequestQueryStringSchema,
      z
        .any()
        .meta({
          description: 'A PartiQL query statement used as an input to the planner service.',
        }),
    ),
  })
  .meta({ ref: 'StartQueryPlanningRequest' })

export type StartQueryPlanningRequest = z.infer<typeof StartQueryPlanningRequestSchema>

export const TransactionTypeSchema = z
  .enum(['READ_AND_WRITE', 'READ_ONLY'])
  .meta({ ref: 'TransactionType' })

export type TransactionType = z.infer<typeof TransactionTypeSchema>

export const StartTransactionRequestSchema = z
  .object({
    TransactionType: z
      .intersection(
        TransactionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTransactionRequest' })

export type StartTransactionRequest = z.infer<typeof StartTransactionRequestSchema>

export const StorageOptimizerConfigKeySchema = z.string().meta({ ref: 'StorageOptimizerConfigKey' })

export type StorageOptimizerConfigKey = z.infer<typeof StorageOptimizerConfigKeySchema>

export const StorageOptimizerConfigMapSchema = z
  .record(z.string(), StorageOptimizerConfigSchema)
  .meta({ ref: 'StorageOptimizerConfigMap' })

export type StorageOptimizerConfigMap = z.infer<typeof StorageOptimizerConfigMapSchema>

export const UpdateDataCellsFilterRequestSchema = z
  .object({
    TableData: z.intersection(
      DataCellsFilterSchema,
      z
        .any()
        .meta({
          description:
            'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
        }),
    ),
  })
  .meta({ ref: 'UpdateDataCellsFilterRequest' })

export type UpdateDataCellsFilterRequest = z.infer<typeof UpdateDataCellsFilterRequestSchema>

export const UpdateLFTagRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z
        .any()
        .meta({ description: 'The key-name for the LF-tag for which to add or delete values.' }),
    ),
    TagValuesToDelete: z
      .intersection(
        TagValueListSchema,
        z.any().meta({ description: 'A list of LF-tag values to delete from the LF-tag.' }),
      )
      .exactOptional(),
    TagValuesToAdd: z
      .intersection(
        TagValueListSchema,
        z.any().meta({ description: 'A list of LF-tag values to add from the LF-tag.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLFTagRequest' })

export type UpdateLFTagRequest = z.infer<typeof UpdateLFTagRequestSchema>

export const UpdateResourceRequestSchema = z
  .object({
    RoleArn: z.intersection(
      IAMRoleArnSchema,
      z
        .any()
        .meta({
          description: 'The new role to use for the given resource registered in Lake Formation.',
        }),
    ),
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
    WithFederation: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateResourceRequest' })

export type UpdateResourceRequest = z.infer<typeof UpdateResourceRequestSchema>

export const WriteOperationListSchema = z
  .array(WriteOperationSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'WriteOperationList' })

export type WriteOperationList = z.infer<typeof WriteOperationListSchema>

export const UpdateTableObjectsRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The database containing the governed table to update.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The governed table to update.' }),
    ),
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z.any().meta({ description: 'The transaction at which to do the write.' }),
      )
      .exactOptional(),
    WriteOperations: z.intersection(
      WriteOperationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        }),
    ),
  })
  .meta({ ref: 'UpdateTableObjectsRequest' })

export type UpdateTableObjectsRequest = z.infer<typeof UpdateTableObjectsRequestSchema>

export const UpdateTableStorageOptimizerRequestSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The Catalog ID of the table.' }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of the database where the table is present.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
    ),
    StorageOptimizerConfig: z.intersection(
      StorageOptimizerConfigMapSchema,
      z.any().meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
    ),
  })
  .meta({ ref: 'UpdateTableStorageOptimizerRequest' })

export type UpdateTableStorageOptimizerRequest = z.infer<
  typeof UpdateTableStorageOptimizerRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
