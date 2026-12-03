import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CatalogIdStringSchema = Type.String({
  ref: 'CatalogIdString',
  minLength: 1,
  maxLength: 255,
})

export type CatalogIdString = Static<typeof CatalogIdStringSchema>

export const LFTagKeySchema = Type.String({
  ref: 'LFTagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$',
  minLength: 1,
  maxLength: 128,
})

export type LFTagKey = Static<typeof LFTagKeySchema>

export const LFTagValueSchema = Type.String({
  ref: 'LFTagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\*\\/=+\\-@%]*)$',
  minLength: 0,
  maxLength: 256,
})

export type LFTagValue = Static<typeof LFTagValueSchema>

export const TagValueListSchema = Type.Array(LFTagValueSchema, {
  ref: 'TagValueList',
  minItems: 1,
  maxItems: 50,
})

export type TagValueList = Static<typeof TagValueListSchema>

export const LFTagPairSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag.' }),
    ]),
    TagValues: Type.Intersect([
      TagValueListSchema,
      Type.Any({ description: 'A list of possible values an attribute can take.' }),
    ]),
  },
  { ref: 'LFTagPair', description: 'A structure containing an LF-tag key-value pair.' },
)

export type LFTagPair = Static<typeof LFTagPairSchema>

export const NameStringSchema = Type.String({ ref: 'NameString', minLength: 1, maxLength: 255 })

export type NameString = Static<typeof NameStringSchema>

export const DescriptionStringSchema = Type.String({
  ref: 'DescriptionString',
  minLength: 0,
  maxLength: 2048,
})

export type DescriptionString = Static<typeof DescriptionStringSchema>

export const ErrorDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The code associated with this error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A message describing the error.' }),
      ]),
    ),
  },
  { ref: 'ErrorDetail', description: 'Contains details about an error.' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const LFTagErrorSchema = Type.Object(
  {
    LFTag: Type.Optional(
      Type.Intersect([LFTagPairSchema, Type.Any({ description: 'The key-name of the LF-tag.' })]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({
          description: 'An error that occurred with the attachment or detachment of the LF-tag.',
        }),
      ]),
    ),
  },
  {
    ref: 'LFTagError',
    description:
      'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
  },
)

export type LFTagError = Static<typeof LFTagErrorSchema>

export const LFTagErrorsSchema = Type.Array(LFTagErrorSchema, { ref: 'LFTagErrors' })

export type LFTagErrors = Static<typeof LFTagErrorsSchema>

export const AddLFTagsToResourceResponseSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        LFTagErrorsSchema,
        Type.Any({ description: 'A list of failures to tag the resource.' }),
      ]),
    ),
  },
  { ref: 'AddLFTagsToResourceResponse' },
)

export type AddLFTagsToResourceResponse = Static<typeof AddLFTagsToResourceResponseSchema>

export const CatalogResourceSchema = Type.Object(
  {},
  { ref: 'CatalogResource', description: 'A structure for the catalog object.' },
)

export type CatalogResource = Static<typeof CatalogResourceSchema>

export const DatabaseResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the database resource. Unique to the Data Catalog.' }),
    ]),
  },
  { ref: 'DatabaseResource', description: 'A structure for the database object.' },
)

export type DatabaseResource = Static<typeof DatabaseResourceSchema>

export const TableWildcardSchema = Type.Object(
  {},
  {
    ref: 'TableWildcard',
    description: 'A wildcard object representing every table under a database.',
  },
)

export type TableWildcard = Static<typeof TableWildcardSchema>

export const TableResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    TableWildcard: Type.Optional(
      Type.Intersect([
        TableWildcardSchema,
        Type.Any({
          description:
            '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TableResource',
    description:
      'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
  },
)

export type TableResource = Static<typeof TableResourceSchema>

export const ColumnNamesSchema = Type.Array(NameStringSchema, { ref: 'ColumnNames' })

export type ColumnNames = Static<typeof ColumnNamesSchema>

export const ColumnWildcardSchema = Type.Object(
  {
    ExcludedColumnNames: Type.Optional(
      Type.Intersect([
        ColumnNamesSchema,
        Type.Any({
          description: 'Excludes column names. Any column with this name will be excluded.',
        }),
      ]),
    ),
  },
  {
    ref: 'ColumnWildcard',
    description:
      'A wildcard object, consisting of an optional list of excluded column names or indexes.',
  },
)

export type ColumnWildcard = Static<typeof ColumnWildcardSchema>

export const TableWithColumnsResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the database for the table with columns resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
      }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description:
          'The name of the table resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
      }),
    ]),
    ColumnNames: Type.Optional(
      Type.Intersect([
        ColumnNamesSchema,
        Type.Any({
          description:
            'The list of column names for the table. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
        }),
      ]),
    ),
    ColumnWildcard: Type.Optional(
      Type.Intersect([
        ColumnWildcardSchema,
        Type.Any({
          description:
            'A wildcard specified by a <code>ColumnWildcard</code> object. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
        }),
      ]),
    ),
  },
  {
    ref: 'TableWithColumnsResource',
    description:
      '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
  },
)

export type TableWithColumnsResource = Static<typeof TableWithColumnsResourceSchema>

export const ResourceArnStringSchema = Type.String({ ref: 'ResourceArnString' })

export type ResourceArnString = Static<typeof ResourceArnStringSchema>

export const DataLocationResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog where the location is registered with Lake Formation. By default, it is the account ID of the caller.',
        }),
      ]),
    ),
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that uniquely identifies the data location resource.',
      }),
    ]),
  },
  {
    ref: 'DataLocationResource',
    description:
      'A structure for a data location object where permissions are granted or revoked. ',
  },
)

export type DataLocationResource = Static<typeof DataLocationResourceSchema>

export const DataCellsFilterResourceSchema = Type.Object(
  {
    TableCatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'A database in the Glue Data Catalog.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of the data cells filter. ' }),
      ]),
    ),
  },
  { ref: 'DataCellsFilterResource', description: 'A structure for a data cells filter resource. ' },
)

export type DataCellsFilterResource = Static<typeof DataCellsFilterResourceSchema>

export const LFTagKeyResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The key-name for the LF-tag.' }),
    ]),
    TagValues: Type.Intersect([
      TagValueListSchema,
      Type.Any({ description: 'A list of possible values an attribute can take.' }),
    ]),
  },
  {
    ref: 'LFTagKeyResource',
    description: 'A structure containing an LF-tag key and values for a resource.',
  },
)

export type LFTagKeyResource = Static<typeof LFTagKeyResourceSchema>

export const ResourceTypeSchema = Type.Union([Type.Literal('DATABASE'), Type.Literal('TABLE')], {
  ref: 'ResourceType',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const LFTagSchema = Type.Object(
  {
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag.' }),
    ]),
    TagValues: Type.Intersect([
      TagValueListSchema,
      Type.Any({ description: 'A list of possible values an attribute can take.' }),
    ]),
  },
  {
    ref: 'LFTag',
    description:
      "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
  },
)

export type LFTag = Static<typeof LFTagSchema>

export const ExpressionSchema = Type.Array(LFTagSchema, { ref: 'Expression' })

export type Expression = Static<typeof ExpressionSchema>

export const LFTagPolicyResourceSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    ResourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({ description: 'The resource type for which the LF-tag policy applies.' }),
    ]),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description: "A list of LF-tag conditions that apply to the resource's LF-tag policy.",
      }),
    ]),
  },
  {
    ref: 'LFTagPolicyResource',
    description:
      "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
  },
)

export type LFTagPolicyResource = Static<typeof LFTagPolicyResourceSchema>

export const EntityNotFoundExceptionSchema = Type.Any({ ref: 'EntityNotFoundException' })

export type EntityNotFoundException = Static<typeof EntityNotFoundExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const OperationTimeoutExceptionSchema = Type.Any({ ref: 'OperationTimeoutException' })

export type OperationTimeoutException = Static<typeof OperationTimeoutExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const AccessKeyIdStringSchema = Type.String({ ref: 'AccessKeyIdString' })

export type AccessKeyIdString = Static<typeof AccessKeyIdStringSchema>

export const SecretAccessKeyStringSchema = Type.String({ ref: 'SecretAccessKeyString' })

export type SecretAccessKeyString = Static<typeof SecretAccessKeyStringSchema>

export const SessionTokenStringSchema = Type.String({ ref: 'SessionTokenString' })

export type SessionTokenString = Static<typeof SessionTokenStringSchema>

export const ExpirationTimestampSchema = Type.String({
  ref: 'ExpirationTimestamp',
  format: 'date-time',
})

export type ExpirationTimestamp = Static<typeof ExpirationTimestampSchema>

export const AssumeDecoratedRoleWithSAMLResponseSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyIdStringSchema,
        Type.Any({
          description:
            'The access key ID for the temporary credentials. (The access key consists of an access key ID and a secret key).',
        }),
      ]),
    ),
    SecretAccessKey: Type.Optional(
      Type.Intersect([
        SecretAccessKeyStringSchema,
        Type.Any({
          description:
            'The secret key for the temporary credentials. (The access key consists of an access key ID and a secret key).',
        }),
      ]),
    ),
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenStringSchema,
        Type.Any({ description: 'The session token for the temporary credentials.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ExpirationTimestampSchema,
        Type.Any({ description: 'The date and time when the temporary credentials expire.' }),
      ]),
    ),
  },
  { ref: 'AssumeDecoratedRoleWithSAMLResponse' },
)

export type AssumeDecoratedRoleWithSAMLResponse = Static<
  typeof AssumeDecoratedRoleWithSAMLResponseSchema
>

export const IdentifierSchema = Type.String({ ref: 'Identifier', minLength: 1, maxLength: 255 })

export type Identifier = Static<typeof IdentifierSchema>

export const DataLakePrincipalStringSchema = Type.String({
  ref: 'DataLakePrincipalString',
  minLength: 1,
  maxLength: 255,
})

export type DataLakePrincipalString = Static<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = Type.Object(
  {
    DataLakePrincipalIdentifier: Type.Optional(
      Type.Intersect([
        DataLakePrincipalStringSchema,
        Type.Any({ description: 'An identifier for the Lake Formation principal.' }),
      ]),
    ),
  },
  {
    ref: 'DataLakePrincipal',
    description: 'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
  },
)

export type DataLakePrincipal = Static<typeof DataLakePrincipalSchema>

export const ResourceSchema = Type.Object(
  {
    Catalog: Type.Optional(
      Type.Intersect([
        CatalogResourceSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Database: Type.Optional(
      Type.Intersect([
        DatabaseResourceSchema,
        Type.Any({
          description:
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
        }),
      ]),
    ),
    Table: Type.Optional(
      Type.Intersect([
        TableResourceSchema,
        Type.Any({
          description:
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        }),
      ]),
    ),
    TableWithColumns: Type.Optional(
      Type.Intersect([
        TableWithColumnsResourceSchema,
        Type.Any({
          description:
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
        }),
      ]),
    ),
    DataLocation: Type.Optional(
      Type.Intersect([
        DataLocationResourceSchema,
        Type.Any({
          description:
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
        }),
      ]),
    ),
    DataCellsFilter: Type.Optional(
      Type.Intersect([
        DataCellsFilterResourceSchema,
        Type.Any({ description: 'A data cell filter.' }),
      ]),
    ),
    LFTag: Type.Optional(
      Type.Intersect([
        LFTagKeyResourceSchema,
        Type.Any({ description: 'The LF-tag key and values attached to a resource.' }),
      ]),
    ),
    LFTagPolicy: Type.Optional(
      Type.Intersect([
        LFTagPolicyResourceSchema,
        Type.Any({
          description: "A list of LF-tag conditions that define a resource's LF-tag policy.",
        }),
      ]),
    ),
  },
  { ref: 'Resource', description: 'A structure for the resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const PermissionSchema = Type.Union(
  [
    Type.Literal('ALL'),
    Type.Literal('SELECT'),
    Type.Literal('ALTER'),
    Type.Literal('DROP'),
    Type.Literal('DELETE'),
    Type.Literal('INSERT'),
    Type.Literal('DESCRIBE'),
    Type.Literal('CREATE_DATABASE'),
    Type.Literal('CREATE_TABLE'),
    Type.Literal('DATA_LOCATION_ACCESS'),
    Type.Literal('CREATE_TAG'),
    Type.Literal('ASSOCIATE'),
  ],
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionListSchema = Type.Array(PermissionSchema, { ref: 'PermissionList' })

export type PermissionList = Static<typeof PermissionListSchema>

export const BatchPermissionsRequestEntrySchema = Type.Object(
  {
    Id: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'A unique identifier for the batch permissions request entry.' }),
    ]),
    Principal: Type.Optional(
      Type.Intersect([
        DataLakePrincipalSchema,
        Type.Any({ description: 'The principal to be granted a permission.' }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([
        ResourceSchema,
        Type.Any({
          description: 'The resource to which the principal is to be granted a permission.',
        }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({ description: 'The permissions to be granted.' }),
      ]),
    ),
    PermissionsWithGrantOption: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({ description: 'Indicates if the option to pass permissions is granted.' }),
      ]),
    ),
  },
  {
    ref: 'BatchPermissionsRequestEntry',
    description: 'A permission to a resource granted by batch operation to the principal.',
  },
)

export type BatchPermissionsRequestEntry = Static<typeof BatchPermissionsRequestEntrySchema>

export const BatchPermissionsFailureEntrySchema = Type.Object(
  {
    RequestEntry: Type.Optional(
      Type.Intersect([
        BatchPermissionsRequestEntrySchema,
        Type.Any({ description: 'An identifier for an entry of the batch request.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorDetailSchema,
        Type.Any({ description: 'An error message that applies to the failure of the entry.' }),
      ]),
    ),
  },
  {
    ref: 'BatchPermissionsFailureEntry',
    description: 'A list of failures when performing a batch grant or batch revoke operation.',
  },
)

export type BatchPermissionsFailureEntry = Static<typeof BatchPermissionsFailureEntrySchema>

export const BatchPermissionsFailureListSchema = Type.Array(BatchPermissionsFailureEntrySchema, {
  ref: 'BatchPermissionsFailureList',
})

export type BatchPermissionsFailureList = Static<typeof BatchPermissionsFailureListSchema>

export const BatchGrantPermissionsResponseSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchPermissionsFailureListSchema,
        Type.Any({ description: 'A list of failures to grant permissions to the resources.' }),
      ]),
    ),
  },
  { ref: 'BatchGrantPermissionsResponse' },
)

export type BatchGrantPermissionsResponse = Static<typeof BatchGrantPermissionsResponseSchema>

export const BatchRevokePermissionsResponseSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        BatchPermissionsFailureListSchema,
        Type.Any({ description: 'A list of failures to revoke permissions to the resources.' }),
      ]),
    ),
  },
  { ref: 'BatchRevokePermissionsResponse' },
)

export type BatchRevokePermissionsResponse = Static<typeof BatchRevokePermissionsResponseSchema>

export const CancelTransactionResponseSchema = Type.Object({}, { ref: 'CancelTransactionResponse' })

export type CancelTransactionResponse = Static<typeof CancelTransactionResponseSchema>

export const TransactionCommittedExceptionSchema = Type.Any({
  ref: 'TransactionCommittedException',
})

export type TransactionCommittedException = Static<typeof TransactionCommittedExceptionSchema>

export const TransactionCommitInProgressExceptionSchema = Type.Any({
  ref: 'TransactionCommitInProgressException',
})

export type TransactionCommitInProgressException = Static<
  typeof TransactionCommitInProgressExceptionSchema
>

export const TransactionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('COMMITTED'),
    Type.Literal('ABORTED'),
    Type.Literal('COMMIT_IN_PROGRESS'),
  ],
  { ref: 'TransactionStatus' },
)

export type TransactionStatus = Static<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = Type.Object(
  {
    TransactionStatus: Type.Optional(
      Type.Intersect([
        TransactionStatusSchema,
        Type.Any({ description: 'The status of the transaction.' }),
      ]),
    ),
  },
  { ref: 'CommitTransactionResponse' },
)

export type CommitTransactionResponse = Static<typeof CommitTransactionResponseSchema>

export const TransactionCanceledExceptionSchema = Type.Any({ ref: 'TransactionCanceledException' })

export type TransactionCanceledException = Static<typeof TransactionCanceledExceptionSchema>

export const CreateDataCellsFilterResponseSchema = Type.Object(
  {},
  { ref: 'CreateDataCellsFilterResponse' },
)

export type CreateDataCellsFilterResponse = Static<typeof CreateDataCellsFilterResponseSchema>

export const PredicateStringSchema = Type.String({
  ref: 'PredicateString',
  minLength: 0,
  maxLength: 2048,
})

export type PredicateString = Static<typeof PredicateStringSchema>

export const AllRowsWildcardSchema = Type.Object(
  {},
  {
    ref: 'AllRowsWildcard',
    description: 'A structure that you pass to indicate you want all rows in a filter. ',
  },
)

export type AllRowsWildcard = Static<typeof AllRowsWildcardSchema>

export const RowFilterSchema = Type.Object(
  {
    FilterExpression: Type.Optional(
      Type.Intersect([PredicateStringSchema, Type.Any({ description: 'A filter expression.' })]),
    ),
    AllRowsWildcard: Type.Optional(
      Type.Intersect([
        AllRowsWildcardSchema,
        Type.Any({ description: 'A wildcard for all rows.' }),
      ]),
    ),
  },
  { ref: 'RowFilter', description: 'A PartiQL predicate.' },
)

export type RowFilter = Static<typeof RowFilterSchema>

export const VersionStringSchema = Type.String({
  ref: 'VersionString',
  minLength: 1,
  maxLength: 255,
})

export type VersionString = Static<typeof VersionStringSchema>

export const AlreadyExistsExceptionSchema = Type.Any({ ref: 'AlreadyExistsException' })

export type AlreadyExistsException = Static<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceNumberLimitExceededException',
})

export type ResourceNumberLimitExceededException = Static<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const CreateLFTagResponseSchema = Type.Object({}, { ref: 'CreateLFTagResponse' })

export type CreateLFTagResponse = Static<typeof CreateLFTagResponseSchema>

export const DeleteDataCellsFilterResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDataCellsFilterResponse' },
)

export type DeleteDataCellsFilterResponse = Static<typeof DeleteDataCellsFilterResponseSchema>

export const DeleteLFTagResponseSchema = Type.Object({}, { ref: 'DeleteLFTagResponse' })

export type DeleteLFTagResponse = Static<typeof DeleteLFTagResponseSchema>

export const DeleteObjectsOnCancelResponseSchema = Type.Object(
  {},
  { ref: 'DeleteObjectsOnCancelResponse' },
)

export type DeleteObjectsOnCancelResponse = Static<typeof DeleteObjectsOnCancelResponseSchema>

export const URISchema = Type.String({ ref: 'URI', minLength: 1, maxLength: 1024 })

export type URI = Static<typeof URISchema>

export const ETagStringSchema = Type.String({
  ref: 'ETagString',
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export type ETagString = Static<typeof ETagStringSchema>

export const VirtualObjectSchema = Type.Object(
  {
    Uri: Type.Intersect([
      URISchema,
      Type.Any({ description: 'The path to the Amazon S3 object. Must start with s3://' }),
    ]),
    ETag: Type.Optional(
      Type.Intersect([
        ETagStringSchema,
        Type.Any({ description: 'The ETag of the Amazon S3 object.' }),
      ]),
    ),
  },
  {
    ref: 'VirtualObject',
    description:
      'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
  },
)

export type VirtualObject = Static<typeof VirtualObjectSchema>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const DeregisterResourceResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterResourceResponse' },
)

export type DeregisterResourceResponse = Static<typeof DeregisterResourceResponseSchema>

export const IAMRoleArnSchema = Type.String({
  ref: 'IAMRoleArn',
  pattern: 'arn:aws:iam::[0-9]*:role/.*',
})

export type IAMRoleArn = Static<typeof IAMRoleArnSchema>

export const LastModifiedTimestampSchema = Type.String({
  ref: 'LastModifiedTimestamp',
  format: 'date-time',
})

export type LastModifiedTimestamp = Static<typeof LastModifiedTimestampSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const ResourceInfoSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({ description: 'The IAM role that registered a resource.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedTimestampSchema,
        Type.Any({ description: 'The date and time the resource was last modified.' }),
      ]),
    ),
    WithFederation: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Whether or not the resource is a federated resource.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceInfo',
    description: 'A structure containing information about an Lake Formation resource.',
  },
)

export type ResourceInfo = Static<typeof ResourceInfoSchema>

export const DescribeResourceResponseSchema = Type.Object(
  {
    ResourceInfo: Type.Optional(
      Type.Intersect([
        ResourceInfoSchema,
        Type.Any({
          description: 'A structure containing information about an Lake Formation resource.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourceResponse' },
)

export type DescribeResourceResponse = Static<typeof DescribeResourceResponseSchema>

export const TransactionIdStringSchema = Type.String({
  ref: 'TransactionIdString',
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export type TransactionIdString = Static<typeof TransactionIdStringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TransactionDescriptionSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The ID of the transaction.' }),
      ]),
    ),
    TransactionStatus: Type.Optional(
      Type.Intersect([
        TransactionStatusSchema,
        Type.Any({ description: 'A status of ACTIVE, COMMITTED, or ABORTED.' }),
      ]),
    ),
    TransactionStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the transaction started.' }),
      ]),
    ),
    TransactionEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the transaction committed or aborted, if it is not currently active.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransactionDescription',
    description: 'A structure that contains information about a transaction.',
  },
)

export type TransactionDescription = Static<typeof TransactionDescriptionSchema>

export const DescribeTransactionResponseSchema = Type.Object(
  {
    TransactionDescription: Type.Optional(
      Type.Intersect([
        TransactionDescriptionSchema,
        Type.Any({
          description:
            'Returns a <code>TransactionDescription</code> object containing information about the transaction.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTransactionResponse' },
)

export type DescribeTransactionResponse = Static<typeof DescribeTransactionResponseSchema>

export const ExtendTransactionResponseSchema = Type.Object({}, { ref: 'ExtendTransactionResponse' })

export type ExtendTransactionResponse = Static<typeof ExtendTransactionResponseSchema>

export const DataCellsFilterSchema = Type.Object(
  {
    TableCatalogId: Type.Intersect([
      CatalogIdStringSchema,
      Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A database in the Glue Data Catalog.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A table in the database.' }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name given by the user to the data filter cell.' }),
    ]),
    RowFilter: Type.Optional(
      Type.Intersect([RowFilterSchema, Type.Any({ description: 'A PartiQL predicate.' })]),
    ),
    ColumnNames: Type.Optional(
      Type.Intersect([ColumnNamesSchema, Type.Any({ description: 'A list of column names.' })]),
    ),
    ColumnWildcard: Type.Optional(
      Type.Intersect([
        ColumnWildcardSchema,
        Type.Any({
          description:
            '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        VersionStringSchema,
        Type.Any({ description: 'The ID of the data cells filter version.' }),
      ]),
    ),
  },
  {
    ref: 'DataCellsFilter',
    description: 'A structure that describes certain columns on certain rows.',
  },
)

export type DataCellsFilter = Static<typeof DataCellsFilterSchema>

export const GetDataCellsFilterResponseSchema = Type.Object(
  {
    DataCellsFilter: Type.Optional(
      Type.Intersect([
        DataCellsFilterSchema,
        Type.Any({ description: 'A structure that describes certain columns on certain rows.' }),
      ]),
    ),
  },
  { ref: 'GetDataCellsFilterResponse' },
)

export type GetDataCellsFilterResponse = Static<typeof GetDataCellsFilterResponseSchema>

export const DataLakePrincipalListSchema = Type.Array(DataLakePrincipalSchema, {
  ref: 'DataLakePrincipalList',
  minItems: 0,
  maxItems: 30,
})

export type DataLakePrincipalList = Static<typeof DataLakePrincipalListSchema>

export const PrincipalPermissionsSchema = Type.Object(
  {
    Principal: Type.Optional(
      Type.Intersect([
        DataLakePrincipalSchema,
        Type.Any({ description: 'The principal who is granted permissions.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({ description: 'The permissions that are granted to the principal.' }),
      ]),
    ),
  },
  { ref: 'PrincipalPermissions', description: 'Permissions granted to a principal.' },
)

export type PrincipalPermissions = Static<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = Type.Array(PrincipalPermissionsSchema, {
  ref: 'PrincipalPermissionsList',
})

export type PrincipalPermissionsList = Static<typeof PrincipalPermissionsListSchema>

export const ParametersMapValueSchema = Type.String({
  ref: 'ParametersMapValue',
  maxLength: 512000,
})

export type ParametersMapValue = Static<typeof ParametersMapValueSchema>

export const ParametersMapSchema = Type.Record(Type.String(), ParametersMapValueSchema, {
  ref: 'ParametersMap',
})

export type ParametersMap = Static<typeof ParametersMapSchema>

export const TrustedResourceOwnersSchema = Type.Array(CatalogIdStringSchema, {
  ref: 'TrustedResourceOwners',
})

export type TrustedResourceOwners = Static<typeof TrustedResourceOwnersSchema>

export const AuthorizedSessionTagValueListSchema = Type.Array(NameStringSchema, {
  ref: 'AuthorizedSessionTagValueList',
})

export type AuthorizedSessionTagValueList = Static<typeof AuthorizedSessionTagValueListSchema>

export const DataLakeSettingsSchema = Type.Object(
  {
    DataLakeAdmins: Type.Optional(
      Type.Intersect([
        DataLakePrincipalListSchema,
        Type.Any({
          description:
            'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
        }),
      ]),
    ),
    CreateDatabaseDefaultPermissions: Type.Optional(
      Type.Intersect([
        PrincipalPermissionsListSchema,
        Type.Any({
          description:
            '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
        }),
      ]),
    ),
    CreateTableDefaultPermissions: Type.Optional(
      Type.Intersect([
        PrincipalPermissionsListSchema,
        Type.Any({
          description:
            '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
        }),
      ]),
    ),
    TrustedResourceOwners: Type.Optional(
      Type.Intersect([
        TrustedResourceOwnersSchema,
        Type.Any({
          description:
            "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
        }),
      ]),
    ),
    AllowExternalDataFiltering: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
        }),
      ]),
    ),
    ExternalDataFilteringAllowList: Type.Optional(
      Type.Intersect([
        DataLakePrincipalListSchema,
        Type.Any({
          description:
            'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
        }),
      ]),
    ),
    AuthorizedSessionTagValueList: Type.Optional(
      Type.Intersect([
        AuthorizedSessionTagValueListSchema,
        Type.Any({
          description:
            'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataLakeSettings',
    description:
      'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
  },
)

export type DataLakeSettings = Static<typeof DataLakeSettingsSchema>

export const GetDataLakeSettingsResponseSchema = Type.Object(
  {
    DataLakeSettings: Type.Optional(
      Type.Intersect([
        DataLakeSettingsSchema,
        Type.Any({
          description:
            'A structure representing a list of Lake Formation principals designated as data lake administrators.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataLakeSettingsResponse' },
)

export type GetDataLakeSettingsResponse = Static<typeof GetDataLakeSettingsResponseSchema>

export const RAMResourceShareArnSchema = Type.String({ ref: 'RAMResourceShareArn' })

export type RAMResourceShareArn = Static<typeof RAMResourceShareArnSchema>

export const ResourceShareListSchema = Type.Array(RAMResourceShareArnSchema, {
  ref: 'ResourceShareList',
})

export type ResourceShareList = Static<typeof ResourceShareListSchema>

export const DetailsMapSchema = Type.Object(
  {
    ResourceShare: Type.Optional(
      Type.Intersect([
        ResourceShareListSchema,
        Type.Any({
          description: 'A resource share ARN for a catalog resource shared through RAM.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetailsMap',
    description:
      '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
  },
)

export type DetailsMap = Static<typeof DetailsMapSchema>

export const PrincipalResourcePermissionsSchema = Type.Object(
  {
    Principal: Type.Optional(
      Type.Intersect([
        DataLakePrincipalSchema,
        Type.Any({ description: 'The Data Lake principal to be granted or revoked permissions.' }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([
        ResourceSchema,
        Type.Any({ description: 'The resource where permissions are to be granted or revoked.' }),
      ]),
    ),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({ description: 'The permissions to be granted or revoked on the resource.' }),
      ]),
    ),
    PermissionsWithGrantOption: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Indicates whether to grant the ability to grant permissions (as a subset of permissions granted).',
        }),
      ]),
    ),
    AdditionalDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            'This attribute can be used to return any additional details of <code>PrincipalResourcePermissions</code>. Currently returns only as a RAM resource share ARN.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrincipalResourcePermissions',
    description: 'The permissions granted or revoked on a resource.',
  },
)

export type PrincipalResourcePermissions = Static<typeof PrincipalResourcePermissionsSchema>

export const PrincipalResourcePermissionsListSchema = Type.Array(
  PrincipalResourcePermissionsSchema,
  { ref: 'PrincipalResourcePermissionsList' },
)

export type PrincipalResourcePermissionsList = Static<typeof PrincipalResourcePermissionsListSchema>

export const TokenSchema = Type.String({ ref: 'Token' })

export type Token = Static<typeof TokenSchema>

export const GetEffectivePermissionsForPathResponseSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        PrincipalResourcePermissionsListSchema,
        Type.Any({
          description:
            'A list of the permissions for the specified table or database resource located at the path in Amazon S3.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
  },
  { ref: 'GetEffectivePermissionsForPathResponse' },
)

export type GetEffectivePermissionsForPathResponse = Static<
  typeof GetEffectivePermissionsForPathResponseSchema
>

export const GetLFTagResponseSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Optional(
      Type.Intersect([LFTagKeySchema, Type.Any({ description: 'The key-name for the LF-tag.' })]),
    ),
    TagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({ description: 'A list of possible values an attribute can take.' }),
      ]),
    ),
  },
  { ref: 'GetLFTagResponse' },
)

export type GetLFTagResponse = Static<typeof GetLFTagResponseSchema>

export const ErrorMessageStringSchema = Type.String({ ref: 'ErrorMessageString' })

export type ErrorMessageString = Static<typeof ErrorMessageStringSchema>

export const QueryStateStringSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('WORKUNITS_AVAILABLE'),
    Type.Literal('ERROR'),
    Type.Literal('FINISHED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'QueryStateString' },
)

export type QueryStateString = Static<typeof QueryStateStringSchema>

export const GetQueryStateResponseSchema = Type.Object(
  {
    Error: Type.Optional(
      Type.Intersect([
        ErrorMessageStringSchema,
        Type.Any({ description: 'An error message when the operation fails.' }),
      ]),
    ),
    State: Type.Intersect([
      QueryStateStringSchema,
      Type.Any({
        description:
          '<p>The state of a query previously submitted. The possible states are:</p> <ul> <li> <p>PENDING: the query is pending.</p> </li> <li> <p>WORKUNITS_AVAILABLE: some work units are ready for retrieval and execution.</p> </li> <li> <p>FINISHED: the query planning finished successfully, and all work units are ready for retrieval and execution.</p> </li> <li> <p>ERROR: an error occurred with the query, such as an invalid query ID or a backend error.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetQueryStateResponse', description: 'A structure for the output.' },
)

export type GetQueryStateResponse = Static<typeof GetQueryStateResponseSchema>

export const NumberOfMillisecondsSchema = Type.Integer({ ref: 'NumberOfMilliseconds' })

export type NumberOfMilliseconds = Static<typeof NumberOfMillisecondsSchema>

export const NumberOfBytesSchema = Type.Integer({ ref: 'NumberOfBytes' })

export type NumberOfBytes = Static<typeof NumberOfBytesSchema>

export const NumberOfItemsSchema = Type.Integer({ ref: 'NumberOfItems' })

export type NumberOfItems = Static<typeof NumberOfItemsSchema>

export const ExecutionStatisticsSchema = Type.Object(
  {
    AverageExecutionTimeMillis: Type.Optional(
      Type.Intersect([
        NumberOfMillisecondsSchema,
        Type.Any({ description: 'The average time the request took to be executed.' }),
      ]),
    ),
    DataScannedBytes: Type.Optional(
      Type.Intersect([
        NumberOfBytesSchema,
        Type.Any({ description: 'The amount of data that was scanned in bytes.' }),
      ]),
    ),
    WorkUnitsExecutedCount: Type.Optional(
      Type.Intersect([
        NumberOfItemsSchema,
        Type.Any({ description: 'The number of work units executed.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionStatistics',
    description: 'Statistics related to the processing of a query statement.',
  },
)

export type ExecutionStatistics = Static<typeof ExecutionStatisticsSchema>

export const PlanningStatisticsSchema = Type.Object(
  {
    EstimatedDataToScanBytes: Type.Optional(
      Type.Intersect([
        NumberOfBytesSchema,
        Type.Any({ description: 'An estimate of the data that was scanned in bytes.' }),
      ]),
    ),
    PlanningTimeMillis: Type.Optional(
      Type.Intersect([
        NumberOfMillisecondsSchema,
        Type.Any({ description: 'The time that it took to process the request.' }),
      ]),
    ),
    QueueTimeMillis: Type.Optional(
      Type.Intersect([
        NumberOfMillisecondsSchema,
        Type.Any({ description: 'The time the request was in queue to be processed.' }),
      ]),
    ),
    WorkUnitsGeneratedCount: Type.Optional(
      Type.Intersect([
        NumberOfItemsSchema,
        Type.Any({ description: 'The number of work units generated.' }),
      ]),
    ),
  },
  {
    ref: 'PlanningStatistics',
    description: 'Statistics related to the processing of a query statement.',
  },
)

export type PlanningStatistics = Static<typeof PlanningStatisticsSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const GetQueryStatisticsResponseSchema = Type.Object(
  {
    ExecutionStatistics: Type.Optional(
      Type.Intersect([
        ExecutionStatisticsSchema,
        Type.Any({
          description:
            'An <code>ExecutionStatistics</code> structure containing execution statistics.',
        }),
      ]),
    ),
    PlanningStatistics: Type.Optional(
      Type.Intersect([
        PlanningStatisticsSchema,
        Type.Any({
          description:
            'A <code>PlanningStatistics</code> structure containing query planning statistics.',
        }),
      ]),
    ),
    QuerySubmissionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the query was submitted.' }),
      ]),
    ),
  },
  { ref: 'GetQueryStatisticsResponse' },
)

export type GetQueryStatisticsResponse = Static<typeof GetQueryStatisticsResponseSchema>

export const StatisticsNotReadyYetExceptionSchema = Type.Any({
  ref: 'StatisticsNotReadyYetException',
})

export type StatisticsNotReadyYetException = Static<typeof StatisticsNotReadyYetExceptionSchema>

export const ExpiredExceptionSchema = Type.Any({ ref: 'ExpiredException' })

export type ExpiredException = Static<typeof ExpiredExceptionSchema>

export const ThrottledExceptionSchema = Type.Any({ ref: 'ThrottledException' })

export type ThrottledException = Static<typeof ThrottledExceptionSchema>

export const LFTagsListSchema = Type.Array(LFTagPairSchema, {
  ref: 'LFTagsList',
  minItems: 1,
  maxItems: 50,
})

export type LFTagsList = Static<typeof LFTagsListSchema>

export const ColumnLFTagSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name of a column resource.' }),
      ]),
    ),
    LFTags: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'The LF-tags attached to a column resource.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnLFTag',
    description:
      'A structure containing the name of a column resource and the LF-tags attached to it.',
  },
)

export type ColumnLFTag = Static<typeof ColumnLFTagSchema>

export const ColumnLFTagsListSchema = Type.Array(ColumnLFTagSchema, { ref: 'ColumnLFTagsList' })

export type ColumnLFTagsList = Static<typeof ColumnLFTagsListSchema>

export const GetResourceLFTagsResponseSchema = Type.Object(
  {
    LFTagOnDatabase: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags applied to a database resource.' }),
      ]),
    ),
    LFTagsOnTable: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags applied to a table resource.' }),
      ]),
    ),
    LFTagsOnColumns: Type.Optional(
      Type.Intersect([
        ColumnLFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags applied to a column resource.' }),
      ]),
    ),
  },
  { ref: 'GetResourceLFTagsResponse' },
)

export type GetResourceLFTagsResponse = Static<typeof GetResourceLFTagsResponseSchema>

export const GlueEncryptionExceptionSchema = Type.Any({ ref: 'GlueEncryptionException' })

export type GlueEncryptionException = Static<typeof GlueEncryptionExceptionSchema>

export const PartitionValueStringSchema = Type.String({
  ref: 'PartitionValueString',
  maxLength: 1024,
})

export type PartitionValueString = Static<typeof PartitionValueStringSchema>

export const PartitionValuesListSchema = Type.Array(PartitionValueStringSchema, {
  ref: 'PartitionValuesList',
  minItems: 1,
  maxItems: 100,
})

export type PartitionValuesList = Static<typeof PartitionValuesListSchema>

export const ObjectSizeSchema = Type.Integer({ ref: 'ObjectSize' })

export type ObjectSize = Static<typeof ObjectSizeSchema>

export const TableObjectSchema = Type.Object(
  {
    Uri: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The Amazon S3 location of the object.' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagStringSchema,
        Type.Any({
          description:
            'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        ObjectSizeSchema,
        Type.Any({ description: 'The size of the Amazon S3 object in bytes.' }),
      ]),
    ),
  },
  { ref: 'TableObject', description: 'Specifies the details of a governed table.' },
)

export type TableObject = Static<typeof TableObjectSchema>

export const TableObjectListSchema = Type.Array(TableObjectSchema, { ref: 'TableObjectList' })

export type TableObjectList = Static<typeof TableObjectListSchema>

export const PartitionObjectsSchema = Type.Object(
  {
    PartitionValues: Type.Optional(
      Type.Intersect([
        PartitionValuesListSchema,
        Type.Any({ description: 'A list of partition values.' }),
      ]),
    ),
    Objects: Type.Optional(
      Type.Intersect([TableObjectListSchema, Type.Any({ description: 'A list of table objects' })]),
    ),
  },
  {
    ref: 'PartitionObjects',
    description: 'A structure containing a list of partition values and table objects.',
  },
)

export type PartitionObjects = Static<typeof PartitionObjectsSchema>

export const PartitionedTableObjectsListSchema = Type.Array(PartitionObjectsSchema, {
  ref: 'PartitionedTableObjectsList',
})

export type PartitionedTableObjectsList = Static<typeof PartitionedTableObjectsListSchema>

export const TokenStringSchema = Type.String({ ref: 'TokenString', maxLength: 4096 })

export type TokenString = Static<typeof TokenStringSchema>

export const GetTableObjectsResponseSchema = Type.Object(
  {
    Objects: Type.Optional(
      Type.Intersect([
        PartitionedTableObjectsListSchema,
        Type.Any({ description: 'A list of objects organized by partition keys.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenStringSchema,
        Type.Any({
          description: 'A continuation token indicating whether additional data is available.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableObjectsResponse' },
)

export type GetTableObjectsResponse = Static<typeof GetTableObjectsResponseSchema>

export const GetTemporaryGluePartitionCredentialsResponseSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyIdStringSchema,
        Type.Any({ description: 'The access key ID for the temporary credentials.' }),
      ]),
    ),
    SecretAccessKey: Type.Optional(
      Type.Intersect([
        SecretAccessKeyStringSchema,
        Type.Any({ description: 'The secret key for the temporary credentials.' }),
      ]),
    ),
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenStringSchema,
        Type.Any({ description: 'The session token for the temporary credentials.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ExpirationTimestampSchema,
        Type.Any({ description: 'The date and time when the temporary credentials expire.' }),
      ]),
    ),
  },
  { ref: 'GetTemporaryGluePartitionCredentialsResponse' },
)

export type GetTemporaryGluePartitionCredentialsResponse = Static<
  typeof GetTemporaryGluePartitionCredentialsResponseSchema
>

export const ValueStringSchema = Type.String({ ref: 'ValueString' })

export type ValueString = Static<typeof ValueStringSchema>

export const ValueStringListSchema = Type.Array(ValueStringSchema, {
  ref: 'ValueStringList',
  minItems: 1,
})

export type ValueStringList = Static<typeof ValueStringListSchema>

export const AuditContextStringSchema = Type.String({
  ref: 'AuditContextString',
  minLength: 0,
  maxLength: 2048,
})

export type AuditContextString = Static<typeof AuditContextStringSchema>

export const PermissionTypeSchema = Type.Union(
  [Type.Literal('COLUMN_PERMISSION'), Type.Literal('CELL_FILTER_PERMISSION')],
  { ref: 'PermissionType' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const PermissionTypeMismatchExceptionSchema = Type.Any({
  ref: 'PermissionTypeMismatchException',
})

export type PermissionTypeMismatchException = Static<typeof PermissionTypeMismatchExceptionSchema>

export const GetTemporaryGlueTableCredentialsResponseSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyIdStringSchema,
        Type.Any({ description: 'The access key ID for the temporary credentials.' }),
      ]),
    ),
    SecretAccessKey: Type.Optional(
      Type.Intersect([
        SecretAccessKeyStringSchema,
        Type.Any({ description: 'The secret key for the temporary credentials.' }),
      ]),
    ),
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenStringSchema,
        Type.Any({ description: 'The session token for the temporary credentials.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ExpirationTimestampSchema,
        Type.Any({ description: 'The date and time when the temporary credentials expire.' }),
      ]),
    ),
  },
  { ref: 'GetTemporaryGlueTableCredentialsResponse' },
)

export type GetTemporaryGlueTableCredentialsResponse = Static<
  typeof GetTemporaryGlueTableCredentialsResponseSchema
>

export const ResultStreamSchema = Type.String({ ref: 'ResultStream' })

export type ResultStream = Static<typeof ResultStreamSchema>

export const GetWorkUnitResultsResponseSchema = Type.Object(
  {
    ResultStream: Type.Optional(
      Type.Intersect([
        ResultStreamSchema,
        Type.Any({
          description:
            'Rows returned from the <code>GetWorkUnitResults</code> operation as a stream of Apache Arrow v1.0 messages.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkUnitResultsResponse', description: 'A structure for the output.' },
)

export type GetWorkUnitResultsResponse = Static<typeof GetWorkUnitResultsResponseSchema>

export const QueryIdStringSchema = Type.String({ ref: 'QueryIdString' })

export type QueryIdString = Static<typeof QueryIdStringSchema>

export const WorkUnitIdLongSchema = Type.Integer({ ref: 'WorkUnitIdLong' })

export type WorkUnitIdLong = Static<typeof WorkUnitIdLongSchema>

export const WorkUnitTokenStringSchema = Type.String({ ref: 'WorkUnitTokenString' })

export type WorkUnitTokenString = Static<typeof WorkUnitTokenStringSchema>

export const WorkUnitRangeSchema = Type.Object(
  {
    WorkUnitIdMax: Type.Intersect([
      WorkUnitIdLongSchema,
      Type.Any({
        description:
          'Defines the maximum work unit ID in the range. The maximum value is inclusive.',
      }),
    ]),
    WorkUnitIdMin: Type.Intersect([
      WorkUnitIdLongSchema,
      Type.Any({ description: 'Defines the minimum work unit ID in the range.' }),
    ]),
    WorkUnitToken: Type.Intersect([
      WorkUnitTokenStringSchema,
      Type.Any({ description: 'A work token used to query the execution service.' }),
    ]),
  },
  {
    ref: 'WorkUnitRange',
    description: 'Defines the valid range of work unit IDs for querying the execution service.',
  },
)

export type WorkUnitRange = Static<typeof WorkUnitRangeSchema>

export const WorkUnitRangeListSchema = Type.Array(WorkUnitRangeSchema, { ref: 'WorkUnitRangeList' })

export type WorkUnitRangeList = Static<typeof WorkUnitRangeListSchema>

export const GetWorkUnitsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
    QueryId: Type.Intersect([
      QueryIdStringSchema,
      Type.Any({ description: 'The ID of the plan query operation.' }),
    ]),
    WorkUnitRanges: Type.Intersect([
      WorkUnitRangeListSchema,
      Type.Any({
        description:
          'A <code>WorkUnitRangeList</code> object that specifies the valid range of work unit IDs for querying the execution service.',
      }),
    ]),
  },
  { ref: 'GetWorkUnitsResponse', description: 'A structure for the output.' },
)

export type GetWorkUnitsResponse = Static<typeof GetWorkUnitsResponseSchema>

export const WorkUnitsNotReadyYetExceptionSchema = Type.Any({
  ref: 'WorkUnitsNotReadyYetException',
})

export type WorkUnitsNotReadyYetException = Static<typeof WorkUnitsNotReadyYetExceptionSchema>

export const GrantPermissionsResponseSchema = Type.Object({}, { ref: 'GrantPermissionsResponse' })

export type GrantPermissionsResponse = Static<typeof GrantPermissionsResponseSchema>

export const DataCellsFilterListSchema = Type.Array(DataCellsFilterSchema, {
  ref: 'DataCellsFilterList',
})

export type DataCellsFilterList = Static<typeof DataCellsFilterListSchema>

export const ListDataCellsFilterResponseSchema = Type.Object(
  {
    DataCellsFilters: Type.Optional(
      Type.Intersect([
        DataCellsFilterListSchema,
        Type.Any({ description: 'A list of <code>DataCellFilter</code> structures.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if not all requested data cell filters have been returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataCellsFilterResponse' },
)

export type ListDataCellsFilterResponse = Static<typeof ListDataCellsFilterResponseSchema>

export const ListLFTagsResponseSchema = Type.Object(
  {
    LFTags: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags that the requested has permission to view.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListLFTagsResponse' },
)

export type ListLFTagsResponse = Static<typeof ListLFTagsResponseSchema>

export const ListPermissionsResponseSchema = Type.Object(
  {
    PrincipalResourcePermissions: Type.Optional(
      Type.Intersect([
        PrincipalResourcePermissionsListSchema,
        Type.Any({
          description:
            'A list of principals and their permissions on the resource for the specified principal and resource types.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsResponse' },
)

export type ListPermissionsResponse = Static<typeof ListPermissionsResponseSchema>

export const ResourceInfoListSchema = Type.Array(ResourceInfoSchema, { ref: 'ResourceInfoList' })

export type ResourceInfoList = Static<typeof ResourceInfoListSchema>

export const ListResourcesResponseSchema = Type.Object(
  {
    ResourceInfoList: Type.Optional(
      Type.Intersect([
        ResourceInfoListSchema,
        Type.Any({ description: 'A summary of the data lake resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if this is not the first call to retrieve these resources.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesResponse' },
)

export type ListResourcesResponse = Static<typeof ListResourcesResponseSchema>

export const FieldNameStringSchema = Type.Union(
  [Type.Literal('RESOURCE_ARN'), Type.Literal('ROLE_ARN'), Type.Literal('LAST_MODIFIED')],
  { ref: 'FieldNameString' },
)

export type FieldNameString = Static<typeof FieldNameStringSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('NE'),
    Type.Literal('LE'),
    Type.Literal('LT'),
    Type.Literal('GE'),
    Type.Literal('GT'),
    Type.Literal('CONTAINS'),
    Type.Literal('NOT_CONTAINS'),
    Type.Literal('BEGINS_WITH'),
    Type.Literal('IN'),
    Type.Literal('BETWEEN'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const StringValueSchema = Type.String({ ref: 'StringValue' })

export type StringValue = Static<typeof StringValueSchema>

export const StringValueListSchema = Type.Array(StringValueSchema, { ref: 'StringValueList' })

export type StringValueList = Static<typeof StringValueListSchema>

export const FilterConditionSchema = Type.Object(
  {
    Field: Type.Optional(
      Type.Intersect([
        FieldNameStringSchema,
        Type.Any({ description: 'The field to filter in the filter condition.' }),
      ]),
    ),
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({ description: 'The comparison operator used in the filter condition.' }),
      ]),
    ),
    StringValueList: Type.Optional(
      Type.Intersect([
        StringValueListSchema,
        Type.Any({ description: 'A string with values used in evaluating the filter condition.' }),
      ]),
    ),
  },
  {
    ref: 'FilterCondition',
    description:
      'This structure describes the filtering of columns in a table based on a filter condition.',
  },
)

export type FilterCondition = Static<typeof FilterConditionSchema>

export const OptimizerTypeSchema = Type.Union(
  [Type.Literal('COMPACTION'), Type.Literal('GARBAGE_COLLECTION'), Type.Literal('ALL')],
  { ref: 'OptimizerType' },
)

export type OptimizerType = Static<typeof OptimizerTypeSchema>

export const StorageOptimizerConfigValueSchema = Type.String({ ref: 'StorageOptimizerConfigValue' })

export type StorageOptimizerConfigValue = Static<typeof StorageOptimizerConfigValueSchema>

export const StorageOptimizerConfigSchema = Type.Record(
  Type.String(),
  StorageOptimizerConfigValueSchema,
  { ref: 'StorageOptimizerConfig' },
)

export type StorageOptimizerConfig = Static<typeof StorageOptimizerConfigSchema>

export const MessageStringSchema = Type.String({ ref: 'MessageString' })

export type MessageString = Static<typeof MessageStringSchema>

export const StorageOptimizerSchema = Type.Object(
  {
    StorageOptimizerType: Type.Optional(
      Type.Intersect([
        OptimizerTypeSchema,
        Type.Any({
          description:
            'The specific type of storage optimizer. The supported value is <code>compaction</code>.',
        }),
      ]),
    ),
    Config: Type.Optional(
      Type.Intersect([
        StorageOptimizerConfigSchema,
        Type.Any({
          description:
            'A map of the storage optimizer configuration. Currently contains only one key-value pair: <code>is_enabled</code> indicates true or false for acceleration.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        MessageStringSchema,
        Type.Any({
          description:
            '<p>A message that contains information about any error (if present).</p> <p>When an acceleration result has an enabled status, the error message is empty.</p> <p>When an acceleration result has a disabled status, the message describes an error or simply indicates "disabled by the user".</p>',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        MessageStringSchema,
        Type.Any({
          description: 'A message that contains information about any warnings (if present).',
        }),
      ]),
    ),
    LastRunDetails: Type.Optional(
      Type.Intersect([
        MessageStringSchema,
        Type.Any({
          description:
            'When an acceleration result has an enabled status, contains the details of the last job run.',
        }),
      ]),
    ),
  },
  {
    ref: 'StorageOptimizer',
    description: 'A structure describing the configuration and details of a storage optimizer.',
  },
)

export type StorageOptimizer = Static<typeof StorageOptimizerSchema>

export const StorageOptimizerListSchema = Type.Array(StorageOptimizerSchema, {
  ref: 'StorageOptimizerList',
})

export type StorageOptimizerList = Static<typeof StorageOptimizerListSchema>

export const ListTableStorageOptimizersResponseSchema = Type.Object(
  {
    StorageOptimizerList: Type.Optional(
      Type.Intersect([
        StorageOptimizerListSchema,
        Type.Any({ description: 'A list of the storage optimizers associated with a table.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
      ]),
    ),
  },
  { ref: 'ListTableStorageOptimizersResponse' },
)

export type ListTableStorageOptimizersResponse = Static<
  typeof ListTableStorageOptimizersResponseSchema
>

export const TransactionDescriptionListSchema = Type.Array(TransactionDescriptionSchema, {
  ref: 'TransactionDescriptionList',
})

export type TransactionDescriptionList = Static<typeof TransactionDescriptionListSchema>

export const ListTransactionsResponseSchema = Type.Object(
  {
    Transactions: Type.Optional(
      Type.Intersect([
        TransactionDescriptionListSchema,
        Type.Any({
          description:
            'A list of transactions. The record for each transaction is a <code>TransactionDescription</code> object.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenStringSchema,
        Type.Any({
          description: 'A continuation token indicating whether additional data is available.',
        }),
      ]),
    ),
  },
  { ref: 'ListTransactionsResponse' },
)

export type ListTransactionsResponse = Static<typeof ListTransactionsResponseSchema>

export const PutDataLakeSettingsResponseSchema = Type.Object(
  {},
  { ref: 'PutDataLakeSettingsResponse' },
)

export type PutDataLakeSettingsResponse = Static<typeof PutDataLakeSettingsResponseSchema>

export const RegisterResourceResponseSchema = Type.Object({}, { ref: 'RegisterResourceResponse' })

export type RegisterResourceResponse = Static<typeof RegisterResourceResponseSchema>

export const RemoveLFTagsFromResourceResponseSchema = Type.Object(
  {
    Failures: Type.Optional(
      Type.Intersect([
        LFTagErrorsSchema,
        Type.Any({ description: 'A list of failures to untag a resource.' }),
      ]),
    ),
  },
  { ref: 'RemoveLFTagsFromResourceResponse' },
)

export type RemoveLFTagsFromResourceResponse = Static<typeof RemoveLFTagsFromResourceResponseSchema>

export const RevokePermissionsResponseSchema = Type.Object({}, { ref: 'RevokePermissionsResponse' })

export type RevokePermissionsResponse = Static<typeof RevokePermissionsResponseSchema>

export const TaggedDatabaseSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseResourceSchema,
        Type.Any({ description: 'A database that has LF-tags attached to it.' }),
      ]),
    ),
    LFTags: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags attached to the database.' }),
      ]),
    ),
  },
  {
    ref: 'TaggedDatabase',
    description: 'A structure describing a database resource with LF-tags.',
  },
)

export type TaggedDatabase = Static<typeof TaggedDatabaseSchema>

export const DatabaseLFTagsListSchema = Type.Array(TaggedDatabaseSchema, {
  ref: 'DatabaseLFTagsList',
})

export type DatabaseLFTagsList = Static<typeof DatabaseLFTagsListSchema>

export const SearchDatabasesByLFTagsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
    DatabaseList: Type.Optional(
      Type.Intersect([
        DatabaseLFTagsListSchema,
        Type.Any({ description: 'A list of databases that meet the LF-tag conditions.' }),
      ]),
    ),
  },
  { ref: 'SearchDatabasesByLFTagsResponse' },
)

export type SearchDatabasesByLFTagsResponse = Static<typeof SearchDatabasesByLFTagsResponseSchema>

export const TaggedTableSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableResourceSchema,
        Type.Any({ description: 'A table that has LF-tags attached to it.' }),
      ]),
    ),
    LFTagOnDatabase: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({
          description: 'A list of LF-tags attached to the database where the table resides.',
        }),
      ]),
    ),
    LFTagsOnTable: Type.Optional(
      Type.Intersect([
        LFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags attached to the table.' }),
      ]),
    ),
    LFTagsOnColumns: Type.Optional(
      Type.Intersect([
        ColumnLFTagsListSchema,
        Type.Any({ description: 'A list of LF-tags attached to columns in the table.' }),
      ]),
    ),
  },
  { ref: 'TaggedTable', description: 'A structure describing a table resource with LF-tags.' },
)

export type TaggedTable = Static<typeof TaggedTableSchema>

export const TableLFTagsListSchema = Type.Array(TaggedTableSchema, { ref: 'TableLFTagsList' })

export type TableLFTagsList = Static<typeof TableLFTagsListSchema>

export const SearchTablesByLFTagsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
      ]),
    ),
    TableList: Type.Optional(
      Type.Intersect([
        TableLFTagsListSchema,
        Type.Any({ description: 'A list of tables that meet the LF-tag conditions.' }),
      ]),
    ),
  },
  { ref: 'SearchTablesByLFTagsResponse' },
)

export type SearchTablesByLFTagsResponse = Static<typeof SearchTablesByLFTagsResponseSchema>

export const StartQueryPlanningResponseSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      QueryIdStringSchema,
      Type.Any({
        description:
          'The ID of the plan query operation can be used to fetch the actual work unit descriptors that are produced as the result of the operation. The ID is also used to get the query state and as an input to the <code>Execute</code> operation.',
      }),
    ]),
  },
  { ref: 'StartQueryPlanningResponse', description: 'A structure for the output.' },
)

export type StartQueryPlanningResponse = Static<typeof StartQueryPlanningResponseSchema>

export const QueryPlanningContextDatabaseNameStringSchema = Type.String({
  ref: 'QueryPlanningContextDatabaseNameString',
  minLength: 1,
})

export type QueryPlanningContextDatabaseNameString = Static<
  typeof QueryPlanningContextDatabaseNameStringSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const QueryParameterMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'QueryParameterMap',
})

export type QueryParameterMap = Static<typeof QueryParameterMapSchema>

export const StartTransactionResponseSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'An opaque identifier for the transaction.' }),
      ]),
    ),
  },
  { ref: 'StartTransactionResponse' },
)

export type StartTransactionResponse = Static<typeof StartTransactionResponseSchema>

export const UpdateDataCellsFilterResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDataCellsFilterResponse' },
)

export type UpdateDataCellsFilterResponse = Static<typeof UpdateDataCellsFilterResponseSchema>

export const UpdateLFTagResponseSchema = Type.Object({}, { ref: 'UpdateLFTagResponse' })

export type UpdateLFTagResponse = Static<typeof UpdateLFTagResponseSchema>

export const UpdateResourceResponseSchema = Type.Object({}, { ref: 'UpdateResourceResponse' })

export type UpdateResourceResponse = Static<typeof UpdateResourceResponseSchema>

export const UpdateTableObjectsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTableObjectsResponse' },
)

export type UpdateTableObjectsResponse = Static<typeof UpdateTableObjectsResponseSchema>

export const AddObjectInputSchema = Type.Object(
  {
    Uri: Type.Intersect([
      URISchema,
      Type.Any({ description: 'The Amazon S3 location of the object.' }),
    ]),
    ETag: Type.Intersect([
      ETagStringSchema,
      Type.Any({
        description:
          'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
      }),
    ]),
    Size: Type.Intersect([
      ObjectSizeSchema,
      Type.Any({ description: 'The size of the Amazon S3 object in bytes.' }),
    ]),
    PartitionValues: Type.Optional(
      Type.Intersect([
        PartitionValuesListSchema,
        Type.Any({
          description:
            '<p>A list of partition values for the object. A value must be specified for each partition key associated with the table.</p> <p>The supported data types are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AddObjectInput', description: 'A new object to add to the governed table.' },
)

export type AddObjectInput = Static<typeof AddObjectInputSchema>

export const DeleteObjectInputSchema = Type.Object(
  {
    Uri: Type.Intersect([
      URISchema,
      Type.Any({ description: 'The Amazon S3 location of the object to delete.' }),
    ]),
    ETag: Type.Optional(
      Type.Intersect([
        ETagStringSchema,
        Type.Any({
          description:
            'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
        }),
      ]),
    ),
    PartitionValues: Type.Optional(
      Type.Intersect([
        PartitionValuesListSchema,
        Type.Any({
          description:
            'A list of partition values for the object. A value must be specified for each partition key associated with the governed table.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteObjectInput', description: 'An object to delete from the governed table.' },
)

export type DeleteObjectInput = Static<typeof DeleteObjectInputSchema>

export const WriteOperationSchema = Type.Object(
  {
    AddObject: Type.Optional(
      Type.Intersect([
        AddObjectInputSchema,
        Type.Any({ description: 'A new object to add to the governed table.' }),
      ]),
    ),
    DeleteObject: Type.Optional(
      Type.Intersect([
        DeleteObjectInputSchema,
        Type.Any({ description: 'An object to delete from the governed table.' }),
      ]),
    ),
  },
  {
    ref: 'WriteOperation',
    description: 'Defines an object to add to or delete from a governed table.',
  },
)

export type WriteOperation = Static<typeof WriteOperationSchema>

export const ResultSchema = Type.String({ ref: 'Result' })

export type Result = Static<typeof ResultSchema>

export const UpdateTableStorageOptimizerResponseSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([
        ResultSchema,
        Type.Any({ description: 'A response indicating the success of failure of the operation.' }),
      ]),
    ),
  },
  { ref: 'UpdateTableStorageOptimizerResponse' },
)

export type UpdateTableStorageOptimizerResponse = Static<
  typeof UpdateTableStorageOptimizerResponseSchema
>

export const AddLFTagsToResourceRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Resource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description: 'The database, table, or column resource to which to attach an LF-tag.',
      }),
    ]),
    LFTags: Type.Intersect([
      LFTagsListSchema,
      Type.Any({ description: 'The LF-tags to attach to the resource.' }),
    ]),
  },
  { ref: 'AddLFTagsToResourceRequest' },
)

export type AddLFTagsToResourceRequest = Static<typeof AddLFTagsToResourceRequestSchema>

export const SAMLAssertionStringSchema = Type.String({
  ref: 'SAMLAssertionString',
  minLength: 4,
  maxLength: 100000,
})

export type SAMLAssertionString = Static<typeof SAMLAssertionStringSchema>

export const IAMSAMLProviderArnSchema = Type.String({
  ref: 'IAMSAMLProviderArn',
  pattern: 'arn:aws:iam::[0-9]*:saml-provider/.*',
})

export type IAMSAMLProviderArn = Static<typeof IAMSAMLProviderArnSchema>

export const CredentialTimeoutDurationSecondIntegerSchema = Type.Integer({
  ref: 'CredentialTimeoutDurationSecondInteger',
  minimum: 900,
  maximum: 43200,
})

export type CredentialTimeoutDurationSecondInteger = Static<
  typeof CredentialTimeoutDurationSecondIntegerSchema
>

export const AssumeDecoratedRoleWithSAMLRequestSchema = Type.Object(
  {
    SAMLAssertion: Type.Intersect([
      SAMLAssertionStringSchema,
      Type.Any({
        description:
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
      }),
    ]),
    RoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description:
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
      }),
    ]),
    PrincipalArn: Type.Intersect([
      IAMSAMLProviderArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
      }),
    ]),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        Type.Any({
          description:
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
        }),
      ]),
    ),
  },
  { ref: 'AssumeDecoratedRoleWithSAMLRequest' },
)

export type AssumeDecoratedRoleWithSAMLRequest = Static<
  typeof AssumeDecoratedRoleWithSAMLRequestSchema
>

export const AuditContextSchema = Type.Object(
  {
    AdditionalAuditContext: Type.Optional(
      Type.Intersect([
        AuditContextStringSchema,
        Type.Any({
          description:
            "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
        }),
      ]),
    ),
  },
  {
    ref: 'AuditContext',
    description: 'A structure used to include auditing information on the privileged API. ',
  },
)

export type AuditContext = Static<typeof AuditContextSchema>

export const BatchPermissionsRequestEntryListSchema = Type.Array(
  BatchPermissionsRequestEntrySchema,
  { ref: 'BatchPermissionsRequestEntryList' },
)

export type BatchPermissionsRequestEntryList = Static<typeof BatchPermissionsRequestEntryListSchema>

export const BatchGrantPermissionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Entries: Type.Intersect([
      BatchPermissionsRequestEntryListSchema,
      Type.Any({
        description:
          'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
      }),
    ]),
  },
  { ref: 'BatchGrantPermissionsRequest' },
)

export type BatchGrantPermissionsRequest = Static<typeof BatchGrantPermissionsRequestSchema>

export const BatchRevokePermissionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Entries: Type.Intersect([
      BatchPermissionsRequestEntryListSchema,
      Type.Any({
        description:
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
      }),
    ]),
  },
  { ref: 'BatchRevokePermissionsRequest' },
)

export type BatchRevokePermissionsRequest = Static<typeof BatchRevokePermissionsRequestSchema>

export const BooleanNullableSchema = Type.Boolean({ ref: 'BooleanNullable' })

export type BooleanNullable = Static<typeof BooleanNullableSchema>

export const CancelTransactionRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdStringSchema,
      Type.Any({ description: 'The transaction to cancel.' }),
    ]),
  },
  { ref: 'CancelTransactionRequest' },
)

export type CancelTransactionRequest = Static<typeof CancelTransactionRequestSchema>

export const CommitTransactionRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdStringSchema,
      Type.Any({ description: 'The transaction to commit.' }),
    ]),
  },
  { ref: 'CommitTransactionRequest' },
)

export type CommitTransactionRequest = Static<typeof CommitTransactionRequestSchema>

export const CreateDataCellsFilterRequestSchema = Type.Object(
  {
    TableData: Type.Intersect([
      DataCellsFilterSchema,
      Type.Any({
        description:
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      }),
    ]),
  },
  { ref: 'CreateDataCellsFilterRequest' },
)

export type CreateDataCellsFilterRequest = Static<typeof CreateDataCellsFilterRequestSchema>

export const CreateLFTagRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag.' }),
    ]),
    TagValues: Type.Intersect([
      TagValueListSchema,
      Type.Any({ description: 'A list of possible values an attribute can take.' }),
    ]),
  },
  { ref: 'CreateLFTagRequest' },
)

export type CreateLFTagRequest = Static<typeof CreateLFTagRequestSchema>

export const DataLakeResourceTypeSchema = Type.Union(
  [
    Type.Literal('CATALOG'),
    Type.Literal('DATABASE'),
    Type.Literal('TABLE'),
    Type.Literal('DATA_LOCATION'),
    Type.Literal('LF_TAG'),
    Type.Literal('LF_TAG_POLICY'),
    Type.Literal('LF_TAG_POLICY_DATABASE'),
    Type.Literal('LF_TAG_POLICY_TABLE'),
  ],
  { ref: 'DataLakeResourceType' },
)

export type DataLakeResourceType = Static<typeof DataLakeResourceTypeSchema>

export const DeleteDataCellsFilterRequestSchema = Type.Object(
  {
    TableCatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'A database in the Glue Data Catalog.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'A table in the database.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({ description: 'The name given by the user to the data filter cell.' }),
      ]),
    ),
  },
  { ref: 'DeleteDataCellsFilterRequest' },
)

export type DeleteDataCellsFilterRequest = Static<typeof DeleteDataCellsFilterRequestSchema>

export const DeleteLFTagRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag to delete.' }),
    ]),
  },
  { ref: 'DeleteLFTagRequest' },
)

export type DeleteLFTagRequest = Static<typeof DeleteLFTagRequestSchema>

export const VirtualObjectListSchema = Type.Array(VirtualObjectSchema, {
  ref: 'VirtualObjectList',
  minItems: 1,
  maxItems: 100,
})

export type VirtualObjectList = Static<typeof VirtualObjectListSchema>

export const DeleteObjectsOnCancelRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The database that contains the governed table.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the governed table.' }),
    ]),
    TransactionId: Type.Intersect([
      TransactionIdStringSchema,
      Type.Any({ description: 'ID of the transaction that the writes occur in.' }),
    ]),
    Objects: Type.Intersect([
      VirtualObjectListSchema,
      Type.Any({
        description:
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
      }),
    ]),
  },
  { ref: 'DeleteObjectsOnCancelRequest' },
)

export type DeleteObjectsOnCancelRequest = Static<typeof DeleteObjectsOnCancelRequestSchema>

export const DeregisterResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
      }),
    ]),
  },
  { ref: 'DeregisterResourceRequest' },
)

export type DeregisterResourceRequest = Static<typeof DeregisterResourceRequestSchema>

export const DescribeResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
  },
  { ref: 'DescribeResourceRequest' },
)

export type DescribeResourceRequest = Static<typeof DescribeResourceRequestSchema>

export const DescribeTransactionRequestSchema = Type.Object(
  {
    TransactionId: Type.Intersect([
      TransactionIdStringSchema,
      Type.Any({ description: 'The transaction for which to return status.' }),
    ]),
  },
  { ref: 'DescribeTransactionRequest' },
)

export type DescribeTransactionRequest = Static<typeof DescribeTransactionRequestSchema>

export const ExtendTransactionRequestSchema = Type.Object(
  {
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction to extend.' }),
      ]),
    ),
  },
  { ref: 'ExtendTransactionRequest' },
)

export type ExtendTransactionRequest = Static<typeof ExtendTransactionRequestSchema>

export const FilterConditionListSchema = Type.Array(FilterConditionSchema, {
  ref: 'FilterConditionList',
  minItems: 1,
  maxItems: 20,
})

export type FilterConditionList = Static<typeof FilterConditionListSchema>

export const GetDataCellsFilterRequestSchema = Type.Object(
  {
    TableCatalogId: Type.Intersect([
      CatalogIdStringSchema,
      Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A database in the Glue Data Catalog.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'A table in the database.' }),
    ]),
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name given by the user to the data filter cell.' }),
    ]),
  },
  { ref: 'GetDataCellsFilterRequest' },
)

export type GetDataCellsFilterRequest = Static<typeof GetDataCellsFilterRequestSchema>

export const GetDataLakeSettingsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
  },
  { ref: 'GetDataLakeSettingsRequest' },
)

export type GetDataLakeSettingsRequest = Static<typeof GetDataLakeSettingsRequestSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const GetEffectivePermissionsForPathRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'GetEffectivePermissionsForPathRequest' },
)

export type GetEffectivePermissionsForPathRequest = Static<
  typeof GetEffectivePermissionsForPathRequestSchema
>

export const GetLFTagRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag.' }),
    ]),
  },
  { ref: 'GetLFTagRequest' },
)

export type GetLFTagRequest = Static<typeof GetLFTagRequestSchema>

export const GetQueryStateRequestQueryIdStringSchema = Type.String({
  ref: 'GetQueryStateRequestQueryIdString',
  minLength: 36,
  maxLength: 36,
})

export type GetQueryStateRequestQueryIdString = Static<
  typeof GetQueryStateRequestQueryIdStringSchema
>

export const GetQueryStateRequestSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      GetQueryStateRequestQueryIdStringSchema,
      Type.Any({ description: 'The ID of the plan query operation.' }),
    ]),
  },
  { ref: 'GetQueryStateRequest' },
)

export type GetQueryStateRequest = Static<typeof GetQueryStateRequestSchema>

export const GetQueryStatisticsRequestQueryIdStringSchema = Type.String({
  ref: 'GetQueryStatisticsRequestQueryIdString',
  minLength: 36,
  maxLength: 36,
})

export type GetQueryStatisticsRequestQueryIdString = Static<
  typeof GetQueryStatisticsRequestQueryIdStringSchema
>

export const GetQueryStatisticsRequestSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      GetQueryStatisticsRequestQueryIdStringSchema,
      Type.Any({ description: 'The ID of the plan query operation.' }),
    ]),
  },
  { ref: 'GetQueryStatisticsRequest' },
)

export type GetQueryStatisticsRequest = Static<typeof GetQueryStatisticsRequestSchema>

export const GetResourceLFTagsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Resource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description:
          'The database, table, or column resource for which you want to return LF-tags.',
      }),
    ]),
    ShowAssignedLFTags: Type.Optional(
      Type.Intersect([
        BooleanNullableSchema,
        Type.Any({ description: 'Indicates whether to show the assigned LF-tags.' }),
      ]),
    ),
  },
  { ref: 'GetResourceLFTagsRequest' },
)

export type GetResourceLFTagsRequest = Static<typeof GetResourceLFTagsRequestSchema>

export const GetTableObjectsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The catalog containing the governed table. Defaults to the caller’s account.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The database containing the governed table.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The governed table for which to retrieve objects.' }),
    ]),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({
          description:
            'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        }),
      ]),
    ),
    QueryAsOfTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ]),
    ),
    PartitionPredicate: Type.Optional(
      Type.Intersect([
        PredicateStringSchema,
        Type.Any({
          description:
            '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'Specifies how many values to return in a page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenStringSchema,
        Type.Any({
          description:
            'A continuation token if this is not the first call to retrieve these objects.',
        }),
      ]),
    ),
  },
  { ref: 'GetTableObjectsRequest' },
)

export type GetTableObjectsRequest = Static<typeof GetTableObjectsRequestSchema>

export const PartitionValueListSchema = Type.Object(
  {
    Values: Type.Intersect([
      ValueStringListSchema,
      Type.Any({ description: 'The list of partition values.' }),
    ]),
  },
  { ref: 'PartitionValueList', description: 'Contains a list of values defining partitions.' },
)

export type PartitionValueList = Static<typeof PartitionValueListSchema>

export const PermissionTypeListSchema = Type.Array(PermissionTypeSchema, {
  ref: 'PermissionTypeList',
  minItems: 1,
  maxItems: 255,
})

export type PermissionTypeList = Static<typeof PermissionTypeListSchema>

export const GetTemporaryGluePartitionCredentialsRequestSchema = Type.Object(
  {
    TableArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({ description: "The ARN of the partitions' table." }),
    ]),
    Partition: Type.Intersect([
      PartitionValueListSchema,
      Type.Any({ description: 'A list of partition values identifying a single partition.' }),
    ]),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        }),
      ]),
    ),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        Type.Any({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        }),
      ]),
    ),
    AuditContext: Type.Optional(
      Type.Intersect([
        AuditContextSchema,
        Type.Any({
          description:
            'A structure representing context to access a resource (column names, query ID, etc).',
        }),
      ]),
    ),
    SupportedPermissionTypes: Type.Intersect([
      PermissionTypeListSchema,
      Type.Any({
        description:
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      }),
    ]),
  },
  { ref: 'GetTemporaryGluePartitionCredentialsRequest' },
)

export type GetTemporaryGluePartitionCredentialsRequest = Static<
  typeof GetTemporaryGluePartitionCredentialsRequestSchema
>

export const GetTemporaryGlueTableCredentialsRequestSchema = Type.Object(
  {
    TableArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description:
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
      }),
    ]),
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        }),
      ]),
    ),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialTimeoutDurationSecondIntegerSchema,
        Type.Any({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        }),
      ]),
    ),
    AuditContext: Type.Optional(
      Type.Intersect([
        AuditContextSchema,
        Type.Any({
          description:
            'A structure representing context to access a resource (column names, query ID, etc).',
        }),
      ]),
    ),
    SupportedPermissionTypes: Type.Intersect([
      PermissionTypeListSchema,
      Type.Any({
        description:
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      }),
    ]),
  },
  { ref: 'GetTemporaryGlueTableCredentialsRequest' },
)

export type GetTemporaryGlueTableCredentialsRequest = Static<
  typeof GetTemporaryGlueTableCredentialsRequestSchema
>

export const GetWorkUnitResultsRequestQueryIdStringSchema = Type.String({
  ref: 'GetWorkUnitResultsRequestQueryIdString',
  minLength: 36,
  maxLength: 36,
})

export type GetWorkUnitResultsRequestQueryIdString = Static<
  typeof GetWorkUnitResultsRequestQueryIdStringSchema
>

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = Type.Integer({
  ref: 'GetWorkUnitResultsRequestWorkUnitIdLong',
  minimum: 0,
})

export type GetWorkUnitResultsRequestWorkUnitIdLong = Static<
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema
>

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = Type.String({
  ref: 'SyntheticGetWorkUnitResultsRequestWorkUnitTokenString',
  minLength: 1,
})

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenString = Static<
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema
>

export const GetWorkUnitResultsRequestSchema = Type.Object(
  {
    QueryId: Type.Intersect([
      GetWorkUnitResultsRequestQueryIdStringSchema,
      Type.Any({ description: 'The ID of the plan query operation for which to get results.' }),
    ]),
    WorkUnitId: Type.Intersect([
      GetWorkUnitResultsRequestWorkUnitIdLongSchema,
      Type.Any({
        description:
          'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
      }),
    ]),
    WorkUnitToken: Type.Intersect([
      SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema,
      Type.Any({
        description:
          'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
      }),
    ]),
  },
  { ref: 'GetWorkUnitResultsRequest' },
)

export type GetWorkUnitResultsRequest = Static<typeof GetWorkUnitResultsRequestSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const GetWorkUnitsRequestQueryIdStringSchema = Type.String({
  ref: 'GetWorkUnitsRequestQueryIdString',
  minLength: 36,
  maxLength: 36,
})

export type GetWorkUnitsRequestQueryIdString = Static<typeof GetWorkUnitsRequestQueryIdStringSchema>

export const GetWorkUnitsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
        }),
      ]),
    ),
    QueryId: Type.Intersect([
      GetWorkUnitsRequestQueryIdStringSchema,
      Type.Any({ description: 'The ID of the plan query operation.' }),
    ]),
  },
  { ref: 'GetWorkUnitsRequest' },
)

export type GetWorkUnitsRequest = Static<typeof GetWorkUnitsRequestSchema>

export const GrantPermissionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Principal: Type.Intersect([
      DataLakePrincipalSchema,
      Type.Any({
        description:
          '<p>The principal to be granted the permissions on the resource. Supported principals are IAM users or IAM roles, and they are defined by their principal type and their ARN.</p> <p>Note that if you define a resource with a particular ARN, then later delete, and recreate a resource with that same ARN, the resource maintains the permissions already granted. </p>',
      }),
    ]),
    Resource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description:
          'The resource to which permissions are to be granted. Resources in Lake Formation are the Data Catalog, databases, and tables.',
      }),
    ]),
    Permissions: Type.Intersect([
      PermissionListSchema,
      Type.Any({
        description:
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
      }),
    ]),
    PermissionsWithGrantOption: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GrantPermissionsRequest' },
)

export type GrantPermissionsRequest = Static<typeof GrantPermissionsRequestSchema>

export const KeyStringSchema = Type.String({ ref: 'KeyString', minLength: 1, maxLength: 255 })

export type KeyString = Static<typeof KeyStringSchema>

export const ListDataCellsFilterRequestSchema = Type.Object(
  {
    Table: Type.Optional(
      Type.Intersect([
        TableResourceSchema,
        Type.Any({ description: 'A table in the Glue Data Catalog.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum size of the response.' }),
      ]),
    ),
  },
  { ref: 'ListDataCellsFilterRequest' },
)

export type ListDataCellsFilterRequest = Static<typeof ListDataCellsFilterRequestSchema>

export const ResourceShareTypeSchema = Type.Union([Type.Literal('FOREIGN'), Type.Literal('ALL')], {
  ref: 'ResourceShareType',
})

export type ResourceShareType = Static<typeof ResourceShareTypeSchema>

export const ListLFTagsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    ResourceShareType: Type.Optional(
      Type.Intersect([
        ResourceShareTypeSchema,
        Type.Any({
          description:
            'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
  },
  { ref: 'ListLFTagsRequest' },
)

export type ListLFTagsRequest = Static<typeof ListLFTagsRequestSchema>

export const TrueFalseStringSchema = Type.String({
  ref: 'TrueFalseString',
  minLength: 1,
  maxLength: 5,
})

export type TrueFalseString = Static<typeof TrueFalseStringSchema>

export const ListPermissionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Principal: Type.Optional(
      Type.Intersect([
        DataLakePrincipalSchema,
        Type.Any({ description: 'Specifies a principal to filter the permissions returned.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        DataLakeResourceTypeSchema,
        Type.Any({ description: 'Specifies a resource type to filter the permissions returned.' }),
      ]),
    ),
    Resource: Type.Optional(
      Type.Intersect([
        ResourceSchema,
        Type.Any({
          description:
            '<p>A resource where you will get a list of the principal permissions.</p> <p>This operation does not support getting privileges on a table with columns. Instead, call this operation on the table, and the operation returns the table and the table w columns.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    IncludeRelated: Type.Optional(
      Type.Intersect([
        TrueFalseStringSchema,
        Type.Any({
          description: 'Indicates that related permissions should be included in the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsRequest' },
)

export type ListPermissionsRequest = Static<typeof ListPermissionsRequestSchema>

export const ListResourcesRequestSchema = Type.Object(
  {
    FilterConditionList: Type.Optional(
      Type.Intersect([
        FilterConditionListSchema,
        Type.Any({
          description:
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of resource results.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A continuation token, if this is not the first call to retrieve these resources.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesRequest' },
)

export type ListResourcesRequest = Static<typeof ListResourcesRequestSchema>

export const ListTableStorageOptimizersRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The Catalog ID of the table.' }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the database where the table is present.' }),
    ]),
    TableName: Type.Intersect([NameStringSchema, Type.Any({ description: 'Name of the table.' })]),
    StorageOptimizerType: Type.Optional(
      Type.Intersect([
        OptimizerTypeSchema,
        Type.Any({
          description:
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The number of storage optimizers to return on each call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'A continuation token, if this is a continuation call.' }),
      ]),
    ),
  },
  { ref: 'ListTableStorageOptimizersRequest' },
)

export type ListTableStorageOptimizersRequest = Static<
  typeof ListTableStorageOptimizersRequestSchema
>

export const TransactionStatusFilterSchema = Type.Union(
  [
    Type.Literal('ALL'),
    Type.Literal('COMPLETED'),
    Type.Literal('ACTIVE'),
    Type.Literal('COMMITTED'),
    Type.Literal('ABORTED'),
  ],
  { ref: 'TransactionStatusFilter' },
)

export type TransactionStatusFilter = Static<typeof TransactionStatusFilterSchema>

export const ListTransactionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        }),
      ]),
    ),
    StatusFilter: Type.Optional(
      Type.Intersect([
        TransactionStatusFilterSchema,
        Type.Any({
          description:
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of transactions to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenStringSchema,
        Type.Any({
          description:
            'A continuation token if this is not the first call to retrieve transactions.',
        }),
      ]),
    ),
  },
  { ref: 'ListTransactionsRequest' },
)

export type ListTransactionsRequest = Static<typeof ListTransactionsRequestSchema>

export const PutDataLakeSettingsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    DataLakeSettings: Type.Intersect([
      DataLakeSettingsSchema,
      Type.Any({
        description:
          'A structure representing a list of Lake Formation principals designated as data lake administrators.',
      }),
    ]),
  },
  { ref: 'PutDataLakeSettingsRequest' },
)

export type PutDataLakeSettingsRequest = Static<typeof PutDataLakeSettingsRequestSchema>

export const QueryPlanningContextSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      QueryPlanningContextDatabaseNameStringSchema,
      Type.Any({ description: 'The database containing the table.' }),
    ]),
    QueryAsOfTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ]),
    ),
    QueryParameters: Type.Optional(
      Type.Intersect([
        QueryParameterMapSchema,
        Type.Any({ description: 'A map consisting of key-value pairs.' }),
      ]),
    ),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({
          description:
            'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryPlanningContext',
    description: 'A structure containing information about the query plan.',
  },
)

export type QueryPlanningContext = Static<typeof QueryPlanningContextSchema>

export const RegisterResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
      }),
    ]),
    UseServiceLinkedRole: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IAMRoleArnSchema,
        Type.Any({ description: 'The identifier for the role that registers the resource.' }),
      ]),
    ),
    WithFederation: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Whether or not the resource is a federated resource.' }),
      ]),
    ),
  },
  { ref: 'RegisterResourceRequest' },
)

export type RegisterResourceRequest = Static<typeof RegisterResourceRequestSchema>

export const RemoveLFTagsFromResourceRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Resource: Type.Intersect([
      ResourceSchema,
      Type.Any({
        description: 'The database, table, or column resource where you want to remove an LF-tag.',
      }),
    ]),
    LFTags: Type.Intersect([
      LFTagsListSchema,
      Type.Any({ description: 'The LF-tags to be removed from the resource.' }),
    ]),
  },
  { ref: 'RemoveLFTagsFromResourceRequest' },
)

export type RemoveLFTagsFromResourceRequest = Static<typeof RemoveLFTagsFromResourceRequestSchema>

export const RevokePermissionsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Principal: Type.Intersect([
      DataLakePrincipalSchema,
      Type.Any({ description: 'The principal to be revoked permissions on the resource.' }),
    ]),
    Resource: Type.Intersect([
      ResourceSchema,
      Type.Any({ description: 'The resource to which permissions are to be revoked.' }),
    ]),
    Permissions: Type.Intersect([
      PermissionListSchema,
      Type.Any({
        description:
          'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
      }),
    ]),
    PermissionsWithGrantOption: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
        }),
      ]),
    ),
  },
  { ref: 'RevokePermissionsRequest' },
)

export type RevokePermissionsRequest = Static<typeof RevokePermissionsRequestSchema>

export const SearchPageSizeSchema = Type.Integer({
  ref: 'SearchPageSize',
  minimum: 1,
  maximum: 100,
})

export type SearchPageSize = Static<typeof SearchPageSizeSchema>

export const SearchDatabasesByLFTagsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        SearchPageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
      }),
    ]),
  },
  { ref: 'SearchDatabasesByLFTagsRequest' },
)

export type SearchDatabasesByLFTagsRequest = Static<typeof SearchDatabasesByLFTagsRequestSchema>

export const SearchTablesByLFTagsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        SearchPageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
      }),
    ]),
  },
  { ref: 'SearchTablesByLFTagsRequest' },
)

export type SearchTablesByLFTagsRequest = Static<typeof SearchTablesByLFTagsRequestSchema>

export const SyntheticStartQueryPlanningRequestQueryStringSchema = Type.String({
  ref: 'SyntheticStartQueryPlanningRequestQueryString',
  minLength: 1,
})

export type SyntheticStartQueryPlanningRequestQueryString = Static<
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema
>

export const StartQueryPlanningRequestSchema = Type.Object(
  {
    QueryPlanningContext: Type.Intersect([
      QueryPlanningContextSchema,
      Type.Any({ description: 'A structure containing information about the query plan.' }),
    ]),
    QueryString: Type.Intersect([
      SyntheticStartQueryPlanningRequestQueryStringSchema,
      Type.Any({
        description: 'A PartiQL query statement used as an input to the planner service.',
      }),
    ]),
  },
  { ref: 'StartQueryPlanningRequest' },
)

export type StartQueryPlanningRequest = Static<typeof StartQueryPlanningRequestSchema>

export const TransactionTypeSchema = Type.Union(
  [Type.Literal('READ_AND_WRITE'), Type.Literal('READ_ONLY')],
  { ref: 'TransactionType' },
)

export type TransactionType = Static<typeof TransactionTypeSchema>

export const StartTransactionRequestSchema = Type.Object(
  {
    TransactionType: Type.Optional(
      Type.Intersect([
        TransactionTypeSchema,
        Type.Any({
          description:
            'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        }),
      ]),
    ),
  },
  { ref: 'StartTransactionRequest' },
)

export type StartTransactionRequest = Static<typeof StartTransactionRequestSchema>

export const StorageOptimizerConfigKeySchema = Type.String({ ref: 'StorageOptimizerConfigKey' })

export type StorageOptimizerConfigKey = Static<typeof StorageOptimizerConfigKeySchema>

export const StorageOptimizerConfigMapSchema = Type.Record(
  Type.String(),
  StorageOptimizerConfigSchema,
  { ref: 'StorageOptimizerConfigMap' },
)

export type StorageOptimizerConfigMap = Static<typeof StorageOptimizerConfigMapSchema>

export const UpdateDataCellsFilterRequestSchema = Type.Object(
  {
    TableData: Type.Intersect([
      DataCellsFilterSchema,
      Type.Any({
        description:
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      }),
    ]),
  },
  { ref: 'UpdateDataCellsFilterRequest' },
)

export type UpdateDataCellsFilterRequest = Static<typeof UpdateDataCellsFilterRequestSchema>

export const UpdateLFTagRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
      ]),
    ),
    TagKey: Type.Intersect([
      LFTagKeySchema,
      Type.Any({ description: 'The key-name for the LF-tag for which to add or delete values.' }),
    ]),
    TagValuesToDelete: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({ description: 'A list of LF-tag values to delete from the LF-tag.' }),
      ]),
    ),
    TagValuesToAdd: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({ description: 'A list of LF-tag values to add from the LF-tag.' }),
      ]),
    ),
  },
  { ref: 'UpdateLFTagRequest' },
)

export type UpdateLFTagRequest = Static<typeof UpdateLFTagRequestSchema>

export const UpdateResourceRequestSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      IAMRoleArnSchema,
      Type.Any({
        description: 'The new role to use for the given resource registered in Lake Formation.',
      }),
    ]),
    ResourceArn: Type.Intersect([
      ResourceArnStringSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
    WithFederation: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Whether or not the resource is a federated resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateResourceRequest' },
)

export type UpdateResourceRequest = Static<typeof UpdateResourceRequestSchema>

export const WriteOperationListSchema = Type.Array(WriteOperationSchema, {
  ref: 'WriteOperationList',
  minItems: 1,
  maxItems: 100,
})

export type WriteOperationList = Static<typeof WriteOperationListSchema>

export const UpdateTableObjectsRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({
          description:
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The database containing the governed table to update.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The governed table to update.' }),
    ]),
    TransactionId: Type.Optional(
      Type.Intersect([
        TransactionIdStringSchema,
        Type.Any({ description: 'The transaction at which to do the write.' }),
      ]),
    ),
    WriteOperations: Type.Intersect([
      WriteOperationListSchema,
      Type.Any({
        description:
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
      }),
    ]),
  },
  { ref: 'UpdateTableObjectsRequest' },
)

export type UpdateTableObjectsRequest = Static<typeof UpdateTableObjectsRequestSchema>

export const UpdateTableStorageOptimizerRequestSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdStringSchema,
        Type.Any({ description: 'The Catalog ID of the table.' }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the database where the table is present.' }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'Name of the table for which to enable the storage optimizer.' }),
    ]),
    StorageOptimizerConfig: Type.Intersect([
      StorageOptimizerConfigMapSchema,
      Type.Any({ description: 'Name of the table for which to enable the storage optimizer.' }),
    ]),
  },
  { ref: 'UpdateTableStorageOptimizerRequest' },
)

export type UpdateTableStorageOptimizerRequest = Static<
  typeof UpdateTableStorageOptimizerRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
