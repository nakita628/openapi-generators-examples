import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CatalogIdStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CatalogIdString = typeof CatalogIdStringSchema.infer

export const LFTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LFTagKey = typeof LFTagKeySchema.infer

export const LFTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\*\/=+\-@%]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LFTagValue = typeof LFTagValueSchema.infer

export const TagValueListSchema = type(type(LFTagValueSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TagValueList = typeof TagValueListSchema.infer

export const LFTagPairSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(LFTagKeySchema).and(type('unknown').describe('The key-name for the LF-tag.')),
  TagValues: type(TagValueListSchema).and(
    type('unknown').describe('A list of possible values an attribute can take.'),
  ),
}).describe('A structure containing an LF-tag key-value pair.')

export type LFTagPair = typeof LFTagPairSchema.infer

export const NameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type NameString = typeof NameStringSchema.infer

export const DescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DescriptionString = typeof DescriptionStringSchema.infer

export const ErrorDetailSchema = type({
  'ErrorCode?': type(NameStringSchema).and(
    type('unknown').describe('The code associated with this error.'),
  ),
  'ErrorMessage?': type(DescriptionStringSchema).and(
    type('unknown').describe('A message describing the error.'),
  ),
}).describe('Contains details about an error.')

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const LFTagErrorSchema = type({
  'LFTag?': type(LFTagPairSchema).and(type('unknown').describe('The key-name of the LF-tag.')),
  'Error?': type(ErrorDetailSchema).and(
    type('unknown').describe(
      'An error that occurred with the attachment or detachment of the LF-tag.',
    ),
  ),
}).describe(
  'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
)

export type LFTagError = typeof LFTagErrorSchema.infer

export const LFTagErrorsSchema = type(LFTagErrorSchema).array()

export type LFTagErrors = typeof LFTagErrorsSchema.infer

export const AddLFTagsToResourceResponseSchema = type({
  'Failures?': type(LFTagErrorsSchema).and(
    type('unknown').describe('A list of failures to tag the resource.'),
  ),
})

export type AddLFTagsToResourceResponse = typeof AddLFTagsToResourceResponseSchema.infer

export const CatalogResourceSchema = type({}).describe('A structure for the catalog object.')

export type CatalogResource = typeof CatalogResourceSchema.infer

export const DatabaseResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name of the database resource. Unique to the Data Catalog.'),
  ),
}).describe('A structure for the database object.')

export type DatabaseResource = typeof DatabaseResourceSchema.infer

export const TableWildcardSchema = type({}).describe(
  'A wildcard object representing every table under a database.',
)

export type TableWildcard = typeof TableWildcardSchema.infer

export const TableResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
    ),
  ),
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
  'TableWildcard?': type(TableWildcardSchema).and(
    type('unknown').describe(
      '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
    ),
  ),
}).describe(
  'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
)

export type TableResource = typeof TableResourceSchema.infer

export const ColumnNamesSchema = type(NameStringSchema).array()

export type ColumnNames = typeof ColumnNamesSchema.infer

export const ColumnWildcardSchema = type({
  'ExcludedColumnNames?': type(ColumnNamesSchema).and(
    type('unknown').describe('Excludes column names. Any column with this name will be excluded.'),
  ),
}).describe(
  'A wildcard object, consisting of an optional list of excluded column names or indexes.',
)

export type ColumnWildcard = typeof ColumnWildcardSchema.infer

export const TableWithColumnsResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database for the table with columns resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
    ),
  ),
  Name: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the table resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
    ),
  ),
  'ColumnNames?': type(ColumnNamesSchema).and(
    type('unknown').describe(
      'The list of column names for the table. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
    ),
  ),
  'ColumnWildcard?': type(ColumnWildcardSchema).and(
    type('unknown').describe(
      'A wildcard specified by a <code>ColumnWildcard</code> object. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
    ),
  ),
}).describe(
  '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
)

export type TableWithColumnsResource = typeof TableWithColumnsResourceSchema.infer

export const ResourceArnStringSchema = type('string')

export type ResourceArnString = typeof ResourceArnStringSchema.infer

export const DataLocationResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog where the location is registered with Lake Formation. By default, it is the account ID of the caller.',
    ),
  ),
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that uniquely identifies the data location resource.',
    ),
  ),
}).describe('A structure for a data location object where permissions are granted or revoked. ')

export type DataLocationResource = typeof DataLocationResourceSchema.infer

export const DataCellsFilterResourceSchema = type({
  'TableCatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the catalog to which the table belongs.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('A database in the Glue Data Catalog.'),
  ),
  'TableName?': type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name of the data cells filter. '),
  ),
}).describe('A structure for a data cells filter resource. ')

export type DataCellsFilterResource = typeof DataCellsFilterResourceSchema.infer

export const LFTagKeyResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(NameStringSchema).and(type('unknown').describe('The key-name for the LF-tag.')),
  TagValues: type(TagValueListSchema).and(
    type('unknown').describe('A list of possible values an attribute can take.'),
  ),
}).describe('A structure containing an LF-tag key and values for a resource.')

export type LFTagKeyResource = typeof LFTagKeyResourceSchema.infer

export const ResourceTypeSchema = type("'DATABASE' | 'TABLE'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const LFTagSchema = type({
  TagKey: type(LFTagKeySchema).and(type('unknown').describe('The key-name for the LF-tag.')),
  TagValues: type(TagValueListSchema).and(
    type('unknown').describe('A list of possible values an attribute can take.'),
  ),
}).describe(
  "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
)

export type LFTag = typeof LFTagSchema.infer

export const ExpressionSchema = type(LFTagSchema).array()

export type Expression = typeof ExpressionSchema.infer

export const LFTagPolicyResourceSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  ResourceType: type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type for which the LF-tag policy applies.'),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      "A list of LF-tag conditions that apply to the resource's LF-tag policy.",
    ),
  ),
}).describe(
  "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
)

export type LFTagPolicyResource = typeof LFTagPolicyResourceSchema.infer

export const EntityNotFoundExceptionSchema = type('unknown')

export type EntityNotFoundException = typeof EntityNotFoundExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const OperationTimeoutExceptionSchema = type('unknown')

export type OperationTimeoutException = typeof OperationTimeoutExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const AccessKeyIdStringSchema = type('string')

export type AccessKeyIdString = typeof AccessKeyIdStringSchema.infer

export const SecretAccessKeyStringSchema = type('string')

export type SecretAccessKeyString = typeof SecretAccessKeyStringSchema.infer

export const SessionTokenStringSchema = type('string')

export type SessionTokenString = typeof SessionTokenStringSchema.infer

export const ExpirationTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExpirationTimestamp = typeof ExpirationTimestampSchema.infer

export const AssumeDecoratedRoleWithSAMLResponseSchema = type({
  'AccessKeyId?': type(AccessKeyIdStringSchema).and(
    type('unknown').describe(
      'The access key ID for the temporary credentials. (The access key consists of an access key ID and a secret key).',
    ),
  ),
  'SecretAccessKey?': type(SecretAccessKeyStringSchema).and(
    type('unknown').describe(
      'The secret key for the temporary credentials. (The access key consists of an access key ID and a secret key).',
    ),
  ),
  'SessionToken?': type(SessionTokenStringSchema).and(
    type('unknown').describe('The session token for the temporary credentials.'),
  ),
  'Expiration?': type(ExpirationTimestampSchema).and(
    type('unknown').describe('The date and time when the temporary credentials expire.'),
  ),
})

export type AssumeDecoratedRoleWithSAMLResponse =
  typeof AssumeDecoratedRoleWithSAMLResponseSchema.infer

export const IdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Identifier = typeof IdentifierSchema.infer

export const DataLakePrincipalStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DataLakePrincipalString = typeof DataLakePrincipalStringSchema.infer

export const DataLakePrincipalSchema = type({
  'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
    type('unknown').describe('An identifier for the Lake Formation principal.'),
  ),
}).describe('The Lake Formation principal. Supported principals are IAM users or IAM roles.')

export type DataLakePrincipal = typeof DataLakePrincipalSchema.infer

export const ResourceSchema = type({
  'Catalog?': type(CatalogResourceSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  'Database?': type(DatabaseResourceSchema).and(
    type('unknown').describe(
      'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
    ),
  ),
  'Table?': type(TableResourceSchema).and(
    type('unknown').describe(
      'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
    ),
  ),
  'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
    type('unknown').describe(
      'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
    ),
  ),
  'DataLocation?': type(DataLocationResourceSchema).and(
    type('unknown').describe(
      'The location of an Amazon S3 path where permissions are granted or revoked. ',
    ),
  ),
  'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
    type('unknown').describe('A data cell filter.'),
  ),
  'LFTag?': type(LFTagKeyResourceSchema).and(
    type('unknown').describe('The LF-tag key and values attached to a resource.'),
  ),
  'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
    type('unknown').describe("A list of LF-tag conditions that define a resource's LF-tag policy."),
  ),
}).describe('A structure for the resource.')

export type Resource = typeof ResourceSchema.infer

export const PermissionSchema = type(
  "'ALL' | 'SELECT' | 'ALTER' | 'DROP' | 'DELETE' | 'INSERT' | 'DESCRIBE' | 'CREATE_DATABASE' | 'CREATE_TABLE' | 'DATA_LOCATION_ACCESS' | 'CREATE_TAG' | 'ASSOCIATE'",
)

export type Permission = typeof PermissionSchema.infer

export const PermissionListSchema = type(PermissionSchema).array()

export type PermissionList = typeof PermissionListSchema.infer

export const BatchPermissionsRequestEntrySchema = type({
  Id: type(IdentifierSchema).and(
    type('unknown').describe('A unique identifier for the batch permissions request entry.'),
  ),
  'Principal?': type(DataLakePrincipalSchema).and(
    type('unknown').describe('The principal to be granted a permission.'),
  ),
  'Resource?': type(ResourceSchema).and(
    type('unknown').describe('The resource to which the principal is to be granted a permission.'),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe('The permissions to be granted.'),
  ),
  'PermissionsWithGrantOption?': type(PermissionListSchema).and(
    type('unknown').describe('Indicates if the option to pass permissions is granted.'),
  ),
}).describe('A permission to a resource granted by batch operation to the principal.')

export type BatchPermissionsRequestEntry = typeof BatchPermissionsRequestEntrySchema.infer

export const BatchPermissionsFailureEntrySchema = type({
  'RequestEntry?': type(BatchPermissionsRequestEntrySchema).and(
    type('unknown').describe('An identifier for an entry of the batch request.'),
  ),
  'Error?': type(ErrorDetailSchema).and(
    type('unknown').describe('An error message that applies to the failure of the entry.'),
  ),
}).describe('A list of failures when performing a batch grant or batch revoke operation.')

export type BatchPermissionsFailureEntry = typeof BatchPermissionsFailureEntrySchema.infer

export const BatchPermissionsFailureListSchema = type(BatchPermissionsFailureEntrySchema).array()

export type BatchPermissionsFailureList = typeof BatchPermissionsFailureListSchema.infer

export const BatchGrantPermissionsResponseSchema = type({
  'Failures?': type(BatchPermissionsFailureListSchema).and(
    type('unknown').describe('A list of failures to grant permissions to the resources.'),
  ),
})

export type BatchGrantPermissionsResponse = typeof BatchGrantPermissionsResponseSchema.infer

export const BatchRevokePermissionsResponseSchema = type({
  'Failures?': type(BatchPermissionsFailureListSchema).and(
    type('unknown').describe('A list of failures to revoke permissions to the resources.'),
  ),
})

export type BatchRevokePermissionsResponse = typeof BatchRevokePermissionsResponseSchema.infer

export const CancelTransactionResponseSchema = type({})

export type CancelTransactionResponse = typeof CancelTransactionResponseSchema.infer

export const TransactionCommittedExceptionSchema = type('unknown')

export type TransactionCommittedException = typeof TransactionCommittedExceptionSchema.infer

export const TransactionCommitInProgressExceptionSchema = type('unknown')

export type TransactionCommitInProgressException =
  typeof TransactionCommitInProgressExceptionSchema.infer

export const TransactionStatusSchema = type(
  "'ACTIVE' | 'COMMITTED' | 'ABORTED' | 'COMMIT_IN_PROGRESS'",
)

export type TransactionStatus = typeof TransactionStatusSchema.infer

export const CommitTransactionResponseSchema = type({
  'TransactionStatus?': type(TransactionStatusSchema).and(
    type('unknown').describe('The status of the transaction.'),
  ),
})

export type CommitTransactionResponse = typeof CommitTransactionResponseSchema.infer

export const TransactionCanceledExceptionSchema = type('unknown')

export type TransactionCanceledException = typeof TransactionCanceledExceptionSchema.infer

export const CreateDataCellsFilterResponseSchema = type({})

export type CreateDataCellsFilterResponse = typeof CreateDataCellsFilterResponseSchema.infer

export const PredicateStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PredicateString = typeof PredicateStringSchema.infer

export const AllRowsWildcardSchema = type({}).describe(
  'A structure that you pass to indicate you want all rows in a filter. ',
)

export type AllRowsWildcard = typeof AllRowsWildcardSchema.infer

export const RowFilterSchema = type({
  'FilterExpression?': type(PredicateStringSchema).and(
    type('unknown').describe('A filter expression.'),
  ),
  'AllRowsWildcard?': type(AllRowsWildcardSchema).and(
    type('unknown').describe('A wildcard for all rows.'),
  ),
}).describe('A PartiQL predicate.')

export type RowFilter = typeof RowFilterSchema.infer

export const VersionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VersionString = typeof VersionStringSchema.infer

export const AlreadyExistsExceptionSchema = type('unknown')

export type AlreadyExistsException = typeof AlreadyExistsExceptionSchema.infer

export const ResourceNumberLimitExceededExceptionSchema = type('unknown')

export type ResourceNumberLimitExceededException =
  typeof ResourceNumberLimitExceededExceptionSchema.infer

export const CreateLFTagResponseSchema = type({})

export type CreateLFTagResponse = typeof CreateLFTagResponseSchema.infer

export const DeleteDataCellsFilterResponseSchema = type({})

export type DeleteDataCellsFilterResponse = typeof DeleteDataCellsFilterResponseSchema.infer

export const DeleteLFTagResponseSchema = type({})

export type DeleteLFTagResponse = typeof DeleteLFTagResponseSchema.infer

export const DeleteObjectsOnCancelResponseSchema = type({})

export type DeleteObjectsOnCancelResponse = typeof DeleteObjectsOnCancelResponseSchema.infer

export const URISchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type URI = typeof URISchema.infer

export const ETagStringSchema = type('string')
  .and(/[\p{L}\p{N}\p{P}]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ETagString = typeof ETagStringSchema.infer

export const VirtualObjectSchema = type({
  Uri: type(URISchema).and(
    type('unknown').describe('The path to the Amazon S3 object. Must start with s3://'),
  ),
  'ETag?': type(ETagStringSchema).and(
    type('unknown').describe('The ETag of the Amazon S3 object.'),
  ),
}).describe(
  'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
)

export type VirtualObject = typeof VirtualObjectSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown')

export type ResourceNotReadyException = typeof ResourceNotReadyExceptionSchema.infer

export const DeregisterResourceResponseSchema = type({})

export type DeregisterResourceResponse = typeof DeregisterResourceResponseSchema.infer

export const IAMRoleArnSchema = type('string').and(/arn:aws:iam::[0-9]*:role\/.*/)

export type IAMRoleArn = typeof IAMRoleArnSchema.infer

export const LastModifiedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastModifiedTimestamp = typeof LastModifiedTimestampSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const ResourceInfoSchema = type({
  'ResourceArn?': type(ResourceArnStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'RoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe('The IAM role that registered a resource.'),
  ),
  'LastModified?': type(LastModifiedTimestampSchema).and(
    type('unknown').describe('The date and time the resource was last modified.'),
  ),
  'WithFederation?': type(NullableBooleanSchema).and(
    type('unknown').describe('Whether or not the resource is a federated resource.'),
  ),
}).describe('A structure containing information about an Lake Formation resource.')

export type ResourceInfo = typeof ResourceInfoSchema.infer

export const DescribeResourceResponseSchema = type({
  'ResourceInfo?': type(ResourceInfoSchema).and(
    type('unknown').describe(
      'A structure containing information about an Lake Formation resource.',
    ),
  ),
})

export type DescribeResourceResponse = typeof DescribeResourceResponseSchema.infer

export const TransactionIdStringSchema = type('string')
  .and(/[\p{L}\p{N}\p{P}]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TransactionIdString = typeof TransactionIdStringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TransactionDescriptionSchema = type({
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The ID of the transaction.'),
  ),
  'TransactionStatus?': type(TransactionStatusSchema).and(
    type('unknown').describe('A status of ACTIVE, COMMITTED, or ABORTED.'),
  ),
  'TransactionStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the transaction started.'),
  ),
  'TransactionEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the transaction committed or aborted, if it is not currently active.',
    ),
  ),
}).describe('A structure that contains information about a transaction.')

export type TransactionDescription = typeof TransactionDescriptionSchema.infer

export const DescribeTransactionResponseSchema = type({
  'TransactionDescription?': type(TransactionDescriptionSchema).and(
    type('unknown').describe(
      'Returns a <code>TransactionDescription</code> object containing information about the transaction.',
    ),
  ),
})

export type DescribeTransactionResponse = typeof DescribeTransactionResponseSchema.infer

export const ExtendTransactionResponseSchema = type({})

export type ExtendTransactionResponse = typeof ExtendTransactionResponseSchema.infer

export const DataCellsFilterSchema = type({
  TableCatalogId: type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the catalog to which the table belongs.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('A database in the Glue Data Catalog.'),
  ),
  TableName: type(NameStringSchema).and(type('unknown').describe('A table in the database.')),
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name given by the user to the data filter cell.'),
  ),
  'RowFilter?': type(RowFilterSchema).and(type('unknown').describe('A PartiQL predicate.')),
  'ColumnNames?': type(ColumnNamesSchema).and(type('unknown').describe('A list of column names.')),
  'ColumnWildcard?': type(ColumnWildcardSchema).and(
    type('unknown').describe(
      '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
    ),
  ),
  'VersionId?': type(VersionStringSchema).and(
    type('unknown').describe('The ID of the data cells filter version.'),
  ),
}).describe('A structure that describes certain columns on certain rows.')

export type DataCellsFilter = typeof DataCellsFilterSchema.infer

export const GetDataCellsFilterResponseSchema = type({
  'DataCellsFilter?': type(DataCellsFilterSchema).and(
    type('unknown').describe('A structure that describes certain columns on certain rows.'),
  ),
})

export type GetDataCellsFilterResponse = typeof GetDataCellsFilterResponseSchema.infer

export const DataLakePrincipalListSchema = type(type(DataLakePrincipalSchema).array()).and(
  type('0 <= unknown[] <= 30'),
)

export type DataLakePrincipalList = typeof DataLakePrincipalListSchema.infer

export const PrincipalPermissionsSchema = type({
  'Principal?': type(DataLakePrincipalSchema).and(
    type('unknown').describe('The principal who is granted permissions.'),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe('The permissions that are granted to the principal.'),
  ),
}).describe('Permissions granted to a principal.')

export type PrincipalPermissions = typeof PrincipalPermissionsSchema.infer

export const PrincipalPermissionsListSchema = type(PrincipalPermissionsSchema).array()

export type PrincipalPermissionsList = typeof PrincipalPermissionsListSchema.infer

export const ParametersMapValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512000 || ctx.mustBe('at most 512000 characters'),
)

export type ParametersMapValue = typeof ParametersMapValueSchema.infer

export const ParametersMapSchema = type({ '[string]': ParametersMapValueSchema })

export type ParametersMap = typeof ParametersMapSchema.infer

export const TrustedResourceOwnersSchema = type(CatalogIdStringSchema).array()

export type TrustedResourceOwners = typeof TrustedResourceOwnersSchema.infer

export const AuthorizedSessionTagValueListSchema = type(NameStringSchema).array()

export type AuthorizedSessionTagValueList = typeof AuthorizedSessionTagValueListSchema.infer

export const DataLakeSettingsSchema = type({
  'DataLakeAdmins?': type(DataLakePrincipalListSchema).and(
    type('unknown').describe(
      'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
    ),
  ),
  'CreateDatabaseDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
    type('unknown').describe(
      '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
    ),
  ),
  'CreateTableDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
    type('unknown').describe(
      '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
    ),
  ),
  'TrustedResourceOwners?': type(TrustedResourceOwnersSchema).and(
    type('unknown').describe(
      "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
    ),
  ),
  'AllowExternalDataFiltering?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
    ),
  ),
  'ExternalDataFilteringAllowList?': type(DataLakePrincipalListSchema).and(
    type('unknown').describe(
      'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
    ),
  ),
  'AuthorizedSessionTagValueList?': type(AuthorizedSessionTagValueListSchema).and(
    type('unknown').describe(
      'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
    ),
  ),
}).describe(
  'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
)

export type DataLakeSettings = typeof DataLakeSettingsSchema.infer

export const GetDataLakeSettingsResponseSchema = type({
  'DataLakeSettings?': type(DataLakeSettingsSchema).and(
    type('unknown').describe(
      'A structure representing a list of Lake Formation principals designated as data lake administrators.',
    ),
  ),
})

export type GetDataLakeSettingsResponse = typeof GetDataLakeSettingsResponseSchema.infer

export const RAMResourceShareArnSchema = type('string')

export type RAMResourceShareArn = typeof RAMResourceShareArnSchema.infer

export const ResourceShareListSchema = type(RAMResourceShareArnSchema).array()

export type ResourceShareList = typeof ResourceShareListSchema.infer

export const DetailsMapSchema = type({
  'ResourceShare?': type(ResourceShareListSchema).and(
    type('unknown').describe('A resource share ARN for a catalog resource shared through RAM.'),
  ),
}).describe(
  '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
)

export type DetailsMap = typeof DetailsMapSchema.infer

export const PrincipalResourcePermissionsSchema = type({
  'Principal?': type(DataLakePrincipalSchema).and(
    type('unknown').describe('The Data Lake principal to be granted or revoked permissions.'),
  ),
  'Resource?': type(ResourceSchema).and(
    type('unknown').describe('The resource where permissions are to be granted or revoked.'),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe('The permissions to be granted or revoked on the resource.'),
  ),
  'PermissionsWithGrantOption?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Indicates whether to grant the ability to grant permissions (as a subset of permissions granted).',
    ),
  ),
  'AdditionalDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      'This attribute can be used to return any additional details of <code>PrincipalResourcePermissions</code>. Currently returns only as a RAM resource share ARN.',
    ),
  ),
}).describe('The permissions granted or revoked on a resource.')

export type PrincipalResourcePermissions = typeof PrincipalResourcePermissionsSchema.infer

export const PrincipalResourcePermissionsListSchema = type(
  PrincipalResourcePermissionsSchema,
).array()

export type PrincipalResourcePermissionsList = typeof PrincipalResourcePermissionsListSchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const GetEffectivePermissionsForPathResponseSchema = type({
  'Permissions?': type(PrincipalResourcePermissionsListSchema).and(
    type('unknown').describe(
      'A list of the permissions for the specified table or database resource located at the path in Amazon S3.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
})

export type GetEffectivePermissionsForPathResponse =
  typeof GetEffectivePermissionsForPathResponseSchema.infer

export const GetLFTagResponseSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  'TagKey?': type(LFTagKeySchema).and(type('unknown').describe('The key-name for the LF-tag.')),
  'TagValues?': type(TagValueListSchema).and(
    type('unknown').describe('A list of possible values an attribute can take.'),
  ),
})

export type GetLFTagResponse = typeof GetLFTagResponseSchema.infer

export const ErrorMessageStringSchema = type('string')

export type ErrorMessageString = typeof ErrorMessageStringSchema.infer

export const QueryStateStringSchema = type(
  "'PENDING' | 'WORKUNITS_AVAILABLE' | 'ERROR' | 'FINISHED' | 'EXPIRED'",
)

export type QueryStateString = typeof QueryStateStringSchema.infer

export const GetQueryStateResponseSchema = type({
  'Error?': type(ErrorMessageStringSchema).and(
    type('unknown').describe('An error message when the operation fails.'),
  ),
  State: type(QueryStateStringSchema).and(
    type('unknown').describe(
      '<p>The state of a query previously submitted. The possible states are:</p> <ul> <li> <p>PENDING: the query is pending.</p> </li> <li> <p>WORKUNITS_AVAILABLE: some work units are ready for retrieval and execution.</p> </li> <li> <p>FINISHED: the query planning finished successfully, and all work units are ready for retrieval and execution.</p> </li> <li> <p>ERROR: an error occurred with the query, such as an invalid query ID or a backend error.</p> </li> </ul>',
    ),
  ),
}).describe('A structure for the output.')

export type GetQueryStateResponse = typeof GetQueryStateResponseSchema.infer

export const NumberOfMillisecondsSchema = type('number.integer')

export type NumberOfMilliseconds = typeof NumberOfMillisecondsSchema.infer

export const NumberOfBytesSchema = type('number.integer')

export type NumberOfBytes = typeof NumberOfBytesSchema.infer

export const NumberOfItemsSchema = type('number.integer')

export type NumberOfItems = typeof NumberOfItemsSchema.infer

export const ExecutionStatisticsSchema = type({
  'AverageExecutionTimeMillis?': type(NumberOfMillisecondsSchema).and(
    type('unknown').describe('The average time the request took to be executed.'),
  ),
  'DataScannedBytes?': type(NumberOfBytesSchema).and(
    type('unknown').describe('The amount of data that was scanned in bytes.'),
  ),
  'WorkUnitsExecutedCount?': type(NumberOfItemsSchema).and(
    type('unknown').describe('The number of work units executed.'),
  ),
}).describe('Statistics related to the processing of a query statement.')

export type ExecutionStatistics = typeof ExecutionStatisticsSchema.infer

export const PlanningStatisticsSchema = type({
  'EstimatedDataToScanBytes?': type(NumberOfBytesSchema).and(
    type('unknown').describe('An estimate of the data that was scanned in bytes.'),
  ),
  'PlanningTimeMillis?': type(NumberOfMillisecondsSchema).and(
    type('unknown').describe('The time that it took to process the request.'),
  ),
  'QueueTimeMillis?': type(NumberOfMillisecondsSchema).and(
    type('unknown').describe('The time the request was in queue to be processed.'),
  ),
  'WorkUnitsGeneratedCount?': type(NumberOfItemsSchema).and(
    type('unknown').describe('The number of work units generated.'),
  ),
}).describe('Statistics related to the processing of a query statement.')

export type PlanningStatistics = typeof PlanningStatisticsSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const GetQueryStatisticsResponseSchema = type({
  'ExecutionStatistics?': type(ExecutionStatisticsSchema).and(
    type('unknown').describe(
      'An <code>ExecutionStatistics</code> structure containing execution statistics.',
    ),
  ),
  'PlanningStatistics?': type(PlanningStatisticsSchema).and(
    type('unknown').describe(
      'A <code>PlanningStatistics</code> structure containing query planning statistics.',
    ),
  ),
  'QuerySubmissionTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the query was submitted.'),
  ),
})

export type GetQueryStatisticsResponse = typeof GetQueryStatisticsResponseSchema.infer

export const StatisticsNotReadyYetExceptionSchema = type('unknown')

export type StatisticsNotReadyYetException = typeof StatisticsNotReadyYetExceptionSchema.infer

export const ExpiredExceptionSchema = type('unknown')

export type ExpiredException = typeof ExpiredExceptionSchema.infer

export const ThrottledExceptionSchema = type('unknown')

export type ThrottledException = typeof ThrottledExceptionSchema.infer

export const LFTagsListSchema = type(type(LFTagPairSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type LFTagsList = typeof LFTagsListSchema.infer

export const ColumnLFTagSchema = type({
  'Name?': type(NameStringSchema).and(type('unknown').describe('The name of a column resource.')),
  'LFTags?': type(LFTagsListSchema).and(
    type('unknown').describe('The LF-tags attached to a column resource.'),
  ),
}).describe('A structure containing the name of a column resource and the LF-tags attached to it.')

export type ColumnLFTag = typeof ColumnLFTagSchema.infer

export const ColumnLFTagsListSchema = type(ColumnLFTagSchema).array()

export type ColumnLFTagsList = typeof ColumnLFTagsListSchema.infer

export const GetResourceLFTagsResponseSchema = type({
  'LFTagOnDatabase?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags applied to a database resource.'),
  ),
  'LFTagsOnTable?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags applied to a table resource.'),
  ),
  'LFTagsOnColumns?': type(ColumnLFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags applied to a column resource.'),
  ),
})

export type GetResourceLFTagsResponse = typeof GetResourceLFTagsResponseSchema.infer

export const GlueEncryptionExceptionSchema = type('unknown')

export type GlueEncryptionException = typeof GlueEncryptionExceptionSchema.infer

export const PartitionValueStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type PartitionValueString = typeof PartitionValueStringSchema.infer

export const PartitionValuesListSchema = type(type(PartitionValueStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type PartitionValuesList = typeof PartitionValuesListSchema.infer

export const ObjectSizeSchema = type('number.integer')

export type ObjectSize = typeof ObjectSizeSchema.infer

export const TableObjectSchema = type({
  'Uri?': type(URISchema).and(type('unknown').describe('The Amazon S3 location of the object.')),
  'ETag?': type(ETagStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
    ),
  ),
  'Size?': type(ObjectSizeSchema).and(
    type('unknown').describe('The size of the Amazon S3 object in bytes.'),
  ),
}).describe('Specifies the details of a governed table.')

export type TableObject = typeof TableObjectSchema.infer

export const TableObjectListSchema = type(TableObjectSchema).array()

export type TableObjectList = typeof TableObjectListSchema.infer

export const PartitionObjectsSchema = type({
  'PartitionValues?': type(PartitionValuesListSchema).and(
    type('unknown').describe('A list of partition values.'),
  ),
  'Objects?': type(TableObjectListSchema).and(type('unknown').describe('A list of table objects')),
}).describe('A structure containing a list of partition values and table objects.')

export type PartitionObjects = typeof PartitionObjectsSchema.infer

export const PartitionedTableObjectsListSchema = type(PartitionObjectsSchema).array()

export type PartitionedTableObjectsList = typeof PartitionedTableObjectsListSchema.infer

export const TokenStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type TokenString = typeof TokenStringSchema.infer

export const GetTableObjectsResponseSchema = type({
  'Objects?': type(PartitionedTableObjectsListSchema).and(
    type('unknown').describe('A list of objects organized by partition keys.'),
  ),
  'NextToken?': type(TokenStringSchema).and(
    type('unknown').describe(
      'A continuation token indicating whether additional data is available.',
    ),
  ),
})

export type GetTableObjectsResponse = typeof GetTableObjectsResponseSchema.infer

export const GetTemporaryGluePartitionCredentialsResponseSchema = type({
  'AccessKeyId?': type(AccessKeyIdStringSchema).and(
    type('unknown').describe('The access key ID for the temporary credentials.'),
  ),
  'SecretAccessKey?': type(SecretAccessKeyStringSchema).and(
    type('unknown').describe('The secret key for the temporary credentials.'),
  ),
  'SessionToken?': type(SessionTokenStringSchema).and(
    type('unknown').describe('The session token for the temporary credentials.'),
  ),
  'Expiration?': type(ExpirationTimestampSchema).and(
    type('unknown').describe('The date and time when the temporary credentials expire.'),
  ),
})

export type GetTemporaryGluePartitionCredentialsResponse =
  typeof GetTemporaryGluePartitionCredentialsResponseSchema.infer

export const ValueStringSchema = type('string')

export type ValueString = typeof ValueStringSchema.infer

export const ValueStringListSchema = type(type(ValueStringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ValueStringList = typeof ValueStringListSchema.infer

export const AuditContextStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuditContextString = typeof AuditContextStringSchema.infer

export const PermissionTypeSchema = type("'COLUMN_PERMISSION' | 'CELL_FILTER_PERMISSION'")

export type PermissionType = typeof PermissionTypeSchema.infer

export const PermissionTypeMismatchExceptionSchema = type('unknown')

export type PermissionTypeMismatchException = typeof PermissionTypeMismatchExceptionSchema.infer

export const GetTemporaryGlueTableCredentialsResponseSchema = type({
  'AccessKeyId?': type(AccessKeyIdStringSchema).and(
    type('unknown').describe('The access key ID for the temporary credentials.'),
  ),
  'SecretAccessKey?': type(SecretAccessKeyStringSchema).and(
    type('unknown').describe('The secret key for the temporary credentials.'),
  ),
  'SessionToken?': type(SessionTokenStringSchema).and(
    type('unknown').describe('The session token for the temporary credentials.'),
  ),
  'Expiration?': type(ExpirationTimestampSchema).and(
    type('unknown').describe('The date and time when the temporary credentials expire.'),
  ),
})

export type GetTemporaryGlueTableCredentialsResponse =
  typeof GetTemporaryGlueTableCredentialsResponseSchema.infer

export const ResultStreamSchema = type('string')

export type ResultStream = typeof ResultStreamSchema.infer

export const GetWorkUnitResultsResponseSchema = type({
  'ResultStream?': type(ResultStreamSchema).and(
    type('unknown').describe(
      'Rows returned from the <code>GetWorkUnitResults</code> operation as a stream of Apache Arrow v1.0 messages.',
    ),
  ),
}).describe('A structure for the output.')

export type GetWorkUnitResultsResponse = typeof GetWorkUnitResultsResponseSchema.infer

export const QueryIdStringSchema = type('string')

export type QueryIdString = typeof QueryIdStringSchema.infer

export const WorkUnitIdLongSchema = type('number.integer')

export type WorkUnitIdLong = typeof WorkUnitIdLongSchema.infer

export const WorkUnitTokenStringSchema = type('string')

export type WorkUnitTokenString = typeof WorkUnitTokenStringSchema.infer

export const WorkUnitRangeSchema = type({
  WorkUnitIdMax: type(WorkUnitIdLongSchema).and(
    type('unknown').describe(
      'Defines the maximum work unit ID in the range. The maximum value is inclusive.',
    ),
  ),
  WorkUnitIdMin: type(WorkUnitIdLongSchema).and(
    type('unknown').describe('Defines the minimum work unit ID in the range.'),
  ),
  WorkUnitToken: type(WorkUnitTokenStringSchema).and(
    type('unknown').describe('A work token used to query the execution service.'),
  ),
}).describe('Defines the valid range of work unit IDs for querying the execution service.')

export type WorkUnitRange = typeof WorkUnitRangeSchema.infer

export const WorkUnitRangeListSchema = type(WorkUnitRangeSchema).array()

export type WorkUnitRangeList = typeof WorkUnitRangeListSchema.infer

export const GetWorkUnitsResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
  QueryId: type(QueryIdStringSchema).and(
    type('unknown').describe('The ID of the plan query operation.'),
  ),
  WorkUnitRanges: type(WorkUnitRangeListSchema).and(
    type('unknown').describe(
      'A <code>WorkUnitRangeList</code> object that specifies the valid range of work unit IDs for querying the execution service.',
    ),
  ),
}).describe('A structure for the output.')

export type GetWorkUnitsResponse = typeof GetWorkUnitsResponseSchema.infer

export const WorkUnitsNotReadyYetExceptionSchema = type('unknown')

export type WorkUnitsNotReadyYetException = typeof WorkUnitsNotReadyYetExceptionSchema.infer

export const GrantPermissionsResponseSchema = type({})

export type GrantPermissionsResponse = typeof GrantPermissionsResponseSchema.infer

export const DataCellsFilterListSchema = type(DataCellsFilterSchema).array()

export type DataCellsFilterList = typeof DataCellsFilterListSchema.infer

export const ListDataCellsFilterResponseSchema = type({
  'DataCellsFilters?': type(DataCellsFilterListSchema).and(
    type('unknown').describe('A list of <code>DataCellFilter</code> structures.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if not all requested data cell filters have been returned.',
    ),
  ),
})

export type ListDataCellsFilterResponse = typeof ListDataCellsFilterResponseSchema.infer

export const ListLFTagsResponseSchema = type({
  'LFTags?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags that the requested has permission to view.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
})

export type ListLFTagsResponse = typeof ListLFTagsResponseSchema.infer

export const ListPermissionsResponseSchema = type({
  'PrincipalResourcePermissions?': type(PrincipalResourcePermissionsListSchema).and(
    type('unknown').describe(
      'A list of principals and their permissions on the resource for the specified principal and resource types.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
})

export type ListPermissionsResponse = typeof ListPermissionsResponseSchema.infer

export const ResourceInfoListSchema = type(ResourceInfoSchema).array()

export type ResourceInfoList = typeof ResourceInfoListSchema.infer

export const ListResourcesResponseSchema = type({
  'ResourceInfoList?': type(ResourceInfoListSchema).and(
    type('unknown').describe('A summary of the data lake resources.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve these resources.',
    ),
  ),
})

export type ListResourcesResponse = typeof ListResourcesResponseSchema.infer

export const FieldNameStringSchema = type("'RESOURCE_ARN' | 'ROLE_ARN' | 'LAST_MODIFIED'")

export type FieldNameString = typeof FieldNameStringSchema.infer

export const ComparisonOperatorSchema = type(
  "'EQ' | 'NE' | 'LE' | 'LT' | 'GE' | 'GT' | 'CONTAINS' | 'NOT_CONTAINS' | 'BEGINS_WITH' | 'IN' | 'BETWEEN'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const StringValueSchema = type('string')

export type StringValue = typeof StringValueSchema.infer

export const StringValueListSchema = type(StringValueSchema).array()

export type StringValueList = typeof StringValueListSchema.infer

export const FilterConditionSchema = type({
  'Field?': type(FieldNameStringSchema).and(
    type('unknown').describe('The field to filter in the filter condition.'),
  ),
  'ComparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe('The comparison operator used in the filter condition.'),
  ),
  'StringValueList?': type(StringValueListSchema).and(
    type('unknown').describe('A string with values used in evaluating the filter condition.'),
  ),
}).describe(
  'This structure describes the filtering of columns in a table based on a filter condition.',
)

export type FilterCondition = typeof FilterConditionSchema.infer

export const OptimizerTypeSchema = type("'COMPACTION' | 'GARBAGE_COLLECTION' | 'ALL'")

export type OptimizerType = typeof OptimizerTypeSchema.infer

export const StorageOptimizerConfigValueSchema = type('string')

export type StorageOptimizerConfigValue = typeof StorageOptimizerConfigValueSchema.infer

export const StorageOptimizerConfigSchema = type({ '[string]': StorageOptimizerConfigValueSchema })

export type StorageOptimizerConfig = typeof StorageOptimizerConfigSchema.infer

export const MessageStringSchema = type('string')

export type MessageString = typeof MessageStringSchema.infer

export const StorageOptimizerSchema = type({
  'StorageOptimizerType?': type(OptimizerTypeSchema).and(
    type('unknown').describe(
      'The specific type of storage optimizer. The supported value is <code>compaction</code>.',
    ),
  ),
  'Config?': type(StorageOptimizerConfigSchema).and(
    type('unknown').describe(
      'A map of the storage optimizer configuration. Currently contains only one key-value pair: <code>is_enabled</code> indicates true or false for acceleration.',
    ),
  ),
  'ErrorMessage?': type(MessageStringSchema).and(
    type('unknown').describe(
      '<p>A message that contains information about any error (if present).</p> <p>When an acceleration result has an enabled status, the error message is empty.</p> <p>When an acceleration result has a disabled status, the message describes an error or simply indicates "disabled by the user".</p>',
    ),
  ),
  'Warnings?': type(MessageStringSchema).and(
    type('unknown').describe(
      'A message that contains information about any warnings (if present).',
    ),
  ),
  'LastRunDetails?': type(MessageStringSchema).and(
    type('unknown').describe(
      'When an acceleration result has an enabled status, contains the details of the last job run.',
    ),
  ),
}).describe('A structure describing the configuration and details of a storage optimizer.')

export type StorageOptimizer = typeof StorageOptimizerSchema.infer

export const StorageOptimizerListSchema = type(StorageOptimizerSchema).array()

export type StorageOptimizerList = typeof StorageOptimizerListSchema.infer

export const ListTableStorageOptimizersResponseSchema = type({
  'StorageOptimizerList?': type(StorageOptimizerListSchema).and(
    type('unknown').describe('A list of the storage optimizers associated with a table.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
    ),
  ),
})

export type ListTableStorageOptimizersResponse =
  typeof ListTableStorageOptimizersResponseSchema.infer

export const TransactionDescriptionListSchema = type(TransactionDescriptionSchema).array()

export type TransactionDescriptionList = typeof TransactionDescriptionListSchema.infer

export const ListTransactionsResponseSchema = type({
  'Transactions?': type(TransactionDescriptionListSchema).and(
    type('unknown').describe(
      'A list of transactions. The record for each transaction is a <code>TransactionDescription</code> object.',
    ),
  ),
  'NextToken?': type(TokenStringSchema).and(
    type('unknown').describe(
      'A continuation token indicating whether additional data is available.',
    ),
  ),
})

export type ListTransactionsResponse = typeof ListTransactionsResponseSchema.infer

export const PutDataLakeSettingsResponseSchema = type({})

export type PutDataLakeSettingsResponse = typeof PutDataLakeSettingsResponseSchema.infer

export const RegisterResourceResponseSchema = type({})

export type RegisterResourceResponse = typeof RegisterResourceResponseSchema.infer

export const RemoveLFTagsFromResourceResponseSchema = type({
  'Failures?': type(LFTagErrorsSchema).and(
    type('unknown').describe('A list of failures to untag a resource.'),
  ),
})

export type RemoveLFTagsFromResourceResponse = typeof RemoveLFTagsFromResourceResponseSchema.infer

export const RevokePermissionsResponseSchema = type({})

export type RevokePermissionsResponse = typeof RevokePermissionsResponseSchema.infer

export const TaggedDatabaseSchema = type({
  'Database?': type(DatabaseResourceSchema).and(
    type('unknown').describe('A database that has LF-tags attached to it.'),
  ),
  'LFTags?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags attached to the database.'),
  ),
}).describe('A structure describing a database resource with LF-tags.')

export type TaggedDatabase = typeof TaggedDatabaseSchema.infer

export const DatabaseLFTagsListSchema = type(TaggedDatabaseSchema).array()

export type DatabaseLFTagsList = typeof DatabaseLFTagsListSchema.infer

export const SearchDatabasesByLFTagsResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
  'DatabaseList?': type(DatabaseLFTagsListSchema).and(
    type('unknown').describe('A list of databases that meet the LF-tag conditions.'),
  ),
})

export type SearchDatabasesByLFTagsResponse = typeof SearchDatabasesByLFTagsResponseSchema.infer

export const TaggedTableSchema = type({
  'Table?': type(TableResourceSchema).and(
    type('unknown').describe('A table that has LF-tags attached to it.'),
  ),
  'LFTagOnDatabase?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags attached to the database where the table resides.'),
  ),
  'LFTagsOnTable?': type(LFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags attached to the table.'),
  ),
  'LFTagsOnColumns?': type(ColumnLFTagsListSchema).and(
    type('unknown').describe('A list of LF-tags attached to columns in the table.'),
  ),
}).describe('A structure describing a table resource with LF-tags.')

export type TaggedTable = typeof TaggedTableSchema.infer

export const TableLFTagsListSchema = type(TaggedTableSchema).array()

export type TableLFTagsList = typeof TableLFTagsListSchema.infer

export const SearchTablesByLFTagsResponseSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, present if the current list segment is not the last.',
    ),
  ),
  'TableList?': type(TableLFTagsListSchema).and(
    type('unknown').describe('A list of tables that meet the LF-tag conditions.'),
  ),
})

export type SearchTablesByLFTagsResponse = typeof SearchTablesByLFTagsResponseSchema.infer

export const StartQueryPlanningResponseSchema = type({
  QueryId: type(QueryIdStringSchema).and(
    type('unknown').describe(
      'The ID of the plan query operation can be used to fetch the actual work unit descriptors that are produced as the result of the operation. The ID is also used to get the query state and as an input to the <code>Execute</code> operation.',
    ),
  ),
}).describe('A structure for the output.')

export type StartQueryPlanningResponse = typeof StartQueryPlanningResponseSchema.infer

export const QueryPlanningContextDatabaseNameStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type QueryPlanningContextDatabaseNameString =
  typeof QueryPlanningContextDatabaseNameStringSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const QueryParameterMapSchema = type({ '[string]': StringSchema })

export type QueryParameterMap = typeof QueryParameterMapSchema.infer

export const StartTransactionResponseSchema = type({
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('An opaque identifier for the transaction.'),
  ),
})

export type StartTransactionResponse = typeof StartTransactionResponseSchema.infer

export const UpdateDataCellsFilterResponseSchema = type({})

export type UpdateDataCellsFilterResponse = typeof UpdateDataCellsFilterResponseSchema.infer

export const UpdateLFTagResponseSchema = type({})

export type UpdateLFTagResponse = typeof UpdateLFTagResponseSchema.infer

export const UpdateResourceResponseSchema = type({})

export type UpdateResourceResponse = typeof UpdateResourceResponseSchema.infer

export const UpdateTableObjectsResponseSchema = type({})

export type UpdateTableObjectsResponse = typeof UpdateTableObjectsResponseSchema.infer

export const AddObjectInputSchema = type({
  Uri: type(URISchema).and(type('unknown').describe('The Amazon S3 location of the object.')),
  ETag: type(ETagStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
    ),
  ),
  Size: type(ObjectSizeSchema).and(
    type('unknown').describe('The size of the Amazon S3 object in bytes.'),
  ),
  'PartitionValues?': type(PartitionValuesListSchema).and(
    type('unknown').describe(
      '<p>A list of partition values for the object. A value must be specified for each partition key associated with the table.</p> <p>The supported data types are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p>',
    ),
  ),
}).describe('A new object to add to the governed table.')

export type AddObjectInput = typeof AddObjectInputSchema.infer

export const DeleteObjectInputSchema = type({
  Uri: type(URISchema).and(
    type('unknown').describe('The Amazon S3 location of the object to delete.'),
  ),
  'ETag?': type(ETagStringSchema).and(
    type('unknown').describe(
      'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
    ),
  ),
  'PartitionValues?': type(PartitionValuesListSchema).and(
    type('unknown').describe(
      'A list of partition values for the object. A value must be specified for each partition key associated with the governed table.',
    ),
  ),
}).describe('An object to delete from the governed table.')

export type DeleteObjectInput = typeof DeleteObjectInputSchema.infer

export const WriteOperationSchema = type({
  'AddObject?': type(AddObjectInputSchema).and(
    type('unknown').describe('A new object to add to the governed table.'),
  ),
  'DeleteObject?': type(DeleteObjectInputSchema).and(
    type('unknown').describe('An object to delete from the governed table.'),
  ),
}).describe('Defines an object to add to or delete from a governed table.')

export type WriteOperation = typeof WriteOperationSchema.infer

export const ResultSchema = type('string')

export type Result = typeof ResultSchema.infer

export const UpdateTableStorageOptimizerResponseSchema = type({
  'Result?': type(ResultSchema).and(
    type('unknown').describe('A response indicating the success of failure of the operation.'),
  ),
})

export type UpdateTableStorageOptimizerResponse =
  typeof UpdateTableStorageOptimizerResponseSchema.infer

export const AddLFTagsToResourceRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Resource: type(ResourceSchema).and(
    type('unknown').describe(
      'The database, table, or column resource to which to attach an LF-tag.',
    ),
  ),
  LFTags: type(LFTagsListSchema).and(
    type('unknown').describe('The LF-tags to attach to the resource.'),
  ),
})

export type AddLFTagsToResourceRequest = typeof AddLFTagsToResourceRequestSchema.infer

export const SAMLAssertionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type SAMLAssertionString = typeof SAMLAssertionStringSchema.infer

export const IAMSAMLProviderArnSchema = type('string').and(/arn:aws:iam::[0-9]*:saml-provider\/.*/)

export type IAMSAMLProviderArn = typeof IAMSAMLProviderArnSchema.infer

export const CredentialTimeoutDurationSecondIntegerSchema = type(
  'number.integer >= 900 & number.integer <= 43200',
)

export type CredentialTimeoutDurationSecondInteger =
  typeof CredentialTimeoutDurationSecondIntegerSchema.infer

export const AssumeDecoratedRoleWithSAMLRequestSchema = type({
  SAMLAssertion: type(SAMLAssertionStringSchema).and(
    type('unknown').describe(
      'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
    ),
  ),
  RoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
    ),
  ),
  PrincipalArn: type(IAMSAMLProviderArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
    ),
  ),
  'DurationSeconds?': type(CredentialTimeoutDurationSecondIntegerSchema).and(
    type('unknown').describe(
      'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
    ),
  ),
})

export type AssumeDecoratedRoleWithSAMLRequest =
  typeof AssumeDecoratedRoleWithSAMLRequestSchema.infer

export const AuditContextSchema = type({
  'AdditionalAuditContext?': type(AuditContextStringSchema).and(
    type('unknown').describe(
      "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
    ),
  ),
}).describe('A structure used to include auditing information on the privileged API. ')

export type AuditContext = typeof AuditContextSchema.infer

export const BatchPermissionsRequestEntryListSchema = type(
  BatchPermissionsRequestEntrySchema,
).array()

export type BatchPermissionsRequestEntryList = typeof BatchPermissionsRequestEntryListSchema.infer

export const BatchGrantPermissionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Entries: type(BatchPermissionsRequestEntryListSchema).and(
    type('unknown').describe(
      'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
    ),
  ),
})

export type BatchGrantPermissionsRequest = typeof BatchGrantPermissionsRequestSchema.infer

export const BatchRevokePermissionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Entries: type(BatchPermissionsRequestEntryListSchema).and(
    type('unknown').describe(
      'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
    ),
  ),
})

export type BatchRevokePermissionsRequest = typeof BatchRevokePermissionsRequestSchema.infer

export const BooleanNullableSchema = type('boolean')

export type BooleanNullable = typeof BooleanNullableSchema.infer

export const CancelTransactionRequestSchema = type({
  TransactionId: type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction to cancel.'),
  ),
})

export type CancelTransactionRequest = typeof CancelTransactionRequestSchema.infer

export const CommitTransactionRequestSchema = type({
  TransactionId: type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction to commit.'),
  ),
})

export type CommitTransactionRequest = typeof CommitTransactionRequestSchema.infer

export const CreateDataCellsFilterRequestSchema = type({
  TableData: type(DataCellsFilterSchema).and(
    type('unknown').describe(
      'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
    ),
  ),
})

export type CreateDataCellsFilterRequest = typeof CreateDataCellsFilterRequestSchema.infer

export const CreateLFTagRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(LFTagKeySchema).and(type('unknown').describe('The key-name for the LF-tag.')),
  TagValues: type(TagValueListSchema).and(
    type('unknown').describe('A list of possible values an attribute can take.'),
  ),
})

export type CreateLFTagRequest = typeof CreateLFTagRequestSchema.infer

export const DataLakeResourceTypeSchema = type(
  "'CATALOG' | 'DATABASE' | 'TABLE' | 'DATA_LOCATION' | 'LF_TAG' | 'LF_TAG_POLICY' | 'LF_TAG_POLICY_DATABASE' | 'LF_TAG_POLICY_TABLE'",
)

export type DataLakeResourceType = typeof DataLakeResourceTypeSchema.infer

export const DeleteDataCellsFilterRequestSchema = type({
  'TableCatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the catalog to which the table belongs.'),
  ),
  'DatabaseName?': type(NameStringSchema).and(
    type('unknown').describe('A database in the Glue Data Catalog.'),
  ),
  'TableName?': type(NameStringSchema).and(type('unknown').describe('A table in the database.')),
  'Name?': type(NameStringSchema).and(
    type('unknown').describe('The name given by the user to the data filter cell.'),
  ),
})

export type DeleteDataCellsFilterRequest = typeof DeleteDataCellsFilterRequestSchema.infer

export const DeleteLFTagRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(LFTagKeySchema).and(
    type('unknown').describe('The key-name for the LF-tag to delete.'),
  ),
})

export type DeleteLFTagRequest = typeof DeleteLFTagRequestSchema.infer

export const VirtualObjectListSchema = type(type(VirtualObjectSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type VirtualObjectList = typeof VirtualObjectListSchema.infer

export const DeleteObjectsOnCancelRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The database that contains the governed table.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the governed table.'),
  ),
  TransactionId: type(TransactionIdStringSchema).and(
    type('unknown').describe('ID of the transaction that the writes occur in.'),
  ),
  Objects: type(VirtualObjectListSchema).and(
    type('unknown').describe(
      'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
    ),
  ),
})

export type DeleteObjectsOnCancelRequest = typeof DeleteObjectsOnCancelRequestSchema.infer

export const DeregisterResourceRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
    ),
  ),
})

export type DeregisterResourceRequest = typeof DeregisterResourceRequestSchema.infer

export const DescribeResourceRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(type('unknown').describe('The resource ARN.')),
})

export type DescribeResourceRequest = typeof DescribeResourceRequestSchema.infer

export const DescribeTransactionRequestSchema = type({
  TransactionId: type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction for which to return status.'),
  ),
})

export type DescribeTransactionRequest = typeof DescribeTransactionRequestSchema.infer

export const ExtendTransactionRequestSchema = type({
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction to extend.'),
  ),
})

export type ExtendTransactionRequest = typeof ExtendTransactionRequestSchema.infer

export const FilterConditionListSchema = type(type(FilterConditionSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type FilterConditionList = typeof FilterConditionListSchema.infer

export const GetDataCellsFilterRequestSchema = type({
  TableCatalogId: type(CatalogIdStringSchema).and(
    type('unknown').describe('The ID of the catalog to which the table belongs.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('A database in the Glue Data Catalog.'),
  ),
  TableName: type(NameStringSchema).and(type('unknown').describe('A table in the database.')),
  Name: type(NameStringSchema).and(
    type('unknown').describe('The name given by the user to the data filter cell.'),
  ),
})

export type GetDataCellsFilterRequest = typeof GetDataCellsFilterRequestSchema.infer

export const GetDataLakeSettingsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
})

export type GetDataLakeSettingsRequest = typeof GetDataLakeSettingsRequestSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 1000')

export type PageSize = typeof PageSizeSchema.infer

export const GetEffectivePermissionsForPathRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type GetEffectivePermissionsForPathRequest =
  typeof GetEffectivePermissionsForPathRequestSchema.infer

export const GetLFTagRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(LFTagKeySchema).and(type('unknown').describe('The key-name for the LF-tag.')),
})

export type GetLFTagRequest = typeof GetLFTagRequestSchema.infer

export const GetQueryStateRequestQueryIdStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type GetQueryStateRequestQueryIdString = typeof GetQueryStateRequestQueryIdStringSchema.infer

export const GetQueryStateRequestSchema = type({
  QueryId: type(GetQueryStateRequestQueryIdStringSchema).and(
    type('unknown').describe('The ID of the plan query operation.'),
  ),
})

export type GetQueryStateRequest = typeof GetQueryStateRequestSchema.infer

export const GetQueryStatisticsRequestQueryIdStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type GetQueryStatisticsRequestQueryIdString =
  typeof GetQueryStatisticsRequestQueryIdStringSchema.infer

export const GetQueryStatisticsRequestSchema = type({
  QueryId: type(GetQueryStatisticsRequestQueryIdStringSchema).and(
    type('unknown').describe('The ID of the plan query operation.'),
  ),
})

export type GetQueryStatisticsRequest = typeof GetQueryStatisticsRequestSchema.infer

export const GetResourceLFTagsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Resource: type(ResourceSchema).and(
    type('unknown').describe(
      'The database, table, or column resource for which you want to return LF-tags.',
    ),
  ),
  'ShowAssignedLFTags?': type(BooleanNullableSchema).and(
    type('unknown').describe('Indicates whether to show the assigned LF-tags.'),
  ),
})

export type GetResourceLFTagsRequest = typeof GetResourceLFTagsRequestSchema.infer

export const GetTableObjectsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The catalog containing the governed table. Defaults to the caller’s account.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The database containing the governed table.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The governed table for which to retrieve objects.'),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe(
      'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
    ),
  ),
  'QueryAsOfTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
    ),
  ),
  'PartitionPredicate?': type(PredicateStringSchema).and(
    type('unknown').describe(
      '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('Specifies how many values to return in a page.'),
  ),
  'NextToken?': type(TokenStringSchema).and(
    type('unknown').describe(
      'A continuation token if this is not the first call to retrieve these objects.',
    ),
  ),
})

export type GetTableObjectsRequest = typeof GetTableObjectsRequestSchema.infer

export const PartitionValueListSchema = type({
  Values: type(ValueStringListSchema).and(
    type('unknown').describe('The list of partition values.'),
  ),
}).describe('Contains a list of values defining partitions.')

export type PartitionValueList = typeof PartitionValueListSchema.infer

export const PermissionTypeListSchema = type(type(PermissionTypeSchema).array()).and(
  type('1 <= unknown[] <= 255'),
)

export type PermissionTypeList = typeof PermissionTypeListSchema.infer

export const GetTemporaryGluePartitionCredentialsRequestSchema = type({
  TableArn: type(ResourceArnStringSchema).and(
    type('unknown').describe("The ARN of the partitions' table."),
  ),
  Partition: type(PartitionValueListSchema).and(
    type('unknown').describe('A list of partition values identifying a single partition.'),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
    ),
  ),
  'DurationSeconds?': type(CredentialTimeoutDurationSecondIntegerSchema).and(
    type('unknown').describe(
      'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
    ),
  ),
  'AuditContext?': type(AuditContextSchema).and(
    type('unknown').describe(
      'A structure representing context to access a resource (column names, query ID, etc).',
    ),
  ),
  SupportedPermissionTypes: type(PermissionTypeListSchema).and(
    type('unknown').describe(
      'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
    ),
  ),
})

export type GetTemporaryGluePartitionCredentialsRequest =
  typeof GetTemporaryGluePartitionCredentialsRequestSchema.infer

export const GetTemporaryGlueTableCredentialsRequestSchema = type({
  TableArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
    ),
  ),
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
    ),
  ),
  'DurationSeconds?': type(CredentialTimeoutDurationSecondIntegerSchema).and(
    type('unknown').describe(
      'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
    ),
  ),
  'AuditContext?': type(AuditContextSchema).and(
    type('unknown').describe(
      'A structure representing context to access a resource (column names, query ID, etc).',
    ),
  ),
  SupportedPermissionTypes: type(PermissionTypeListSchema).and(
    type('unknown').describe(
      'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
    ),
  ),
})

export type GetTemporaryGlueTableCredentialsRequest =
  typeof GetTemporaryGlueTableCredentialsRequestSchema.infer

export const GetWorkUnitResultsRequestQueryIdStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type GetWorkUnitResultsRequestQueryIdString =
  typeof GetWorkUnitResultsRequestQueryIdStringSchema.infer

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = type('number.integer >= 0')

export type GetWorkUnitResultsRequestWorkUnitIdLong =
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema.infer

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenString =
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema.infer

export const GetWorkUnitResultsRequestSchema = type({
  QueryId: type(GetWorkUnitResultsRequestQueryIdStringSchema).and(
    type('unknown').describe('The ID of the plan query operation for which to get results.'),
  ),
  WorkUnitId: type(GetWorkUnitResultsRequestWorkUnitIdLongSchema).and(
    type('unknown').describe(
      'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
    ),
  ),
  WorkUnitToken: type(SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema).and(
    type('unknown').describe(
      'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
    ),
  ),
})

export type GetWorkUnitResultsRequest = typeof GetWorkUnitResultsRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const GetWorkUnitsRequestQueryIdStringSchema = type('string').narrow(
  (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
)

export type GetWorkUnitsRequestQueryIdString = typeof GetWorkUnitsRequestQueryIdStringSchema.infer

export const GetWorkUnitsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'PageSize?': type(IntegerSchema).and(
    type('unknown').describe(
      "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
    ),
  ),
  QueryId: type(GetWorkUnitsRequestQueryIdStringSchema).and(
    type('unknown').describe('The ID of the plan query operation.'),
  ),
})

export type GetWorkUnitsRequest = typeof GetWorkUnitsRequestSchema.infer

export const GrantPermissionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Principal: type(DataLakePrincipalSchema).and(
    type('unknown').describe(
      '<p>The principal to be granted the permissions on the resource. Supported principals are IAM users or IAM roles, and they are defined by their principal type and their ARN.</p> <p>Note that if you define a resource with a particular ARN, then later delete, and recreate a resource with that same ARN, the resource maintains the permissions already granted. </p>',
    ),
  ),
  Resource: type(ResourceSchema).and(
    type('unknown').describe(
      'The resource to which permissions are to be granted. Resources in Lake Formation are the Data Catalog, databases, and tables.',
    ),
  ),
  Permissions: type(PermissionListSchema).and(
    type('unknown').describe(
      'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
    ),
  ),
  'PermissionsWithGrantOption?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
    ),
  ),
})

export type GrantPermissionsRequest = typeof GrantPermissionsRequestSchema.infer

export const KeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KeyString = typeof KeyStringSchema.infer

export const ListDataCellsFilterRequestSchema = type({
  'Table?': type(TableResourceSchema).and(
    type('unknown').describe('A table in the Glue Data Catalog.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum size of the response.'),
  ),
})

export type ListDataCellsFilterRequest = typeof ListDataCellsFilterRequestSchema.infer

export const ResourceShareTypeSchema = type("'FOREIGN' | 'ALL'")

export type ResourceShareType = typeof ResourceShareTypeSchema.infer

export const ListLFTagsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  'ResourceShareType?': type(ResourceShareTypeSchema).and(
    type('unknown').describe(
      'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
})

export type ListLFTagsRequest = typeof ListLFTagsRequestSchema.infer

export const TrueFalseStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type TrueFalseString = typeof TrueFalseStringSchema.infer

export const ListPermissionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  'Principal?': type(DataLakePrincipalSchema).and(
    type('unknown').describe('Specifies a principal to filter the permissions returned.'),
  ),
  'ResourceType?': type(DataLakeResourceTypeSchema).and(
    type('unknown').describe('Specifies a resource type to filter the permissions returned.'),
  ),
  'Resource?': type(ResourceSchema).and(
    type('unknown').describe(
      '<p>A resource where you will get a list of the principal permissions.</p> <p>This operation does not support getting privileges on a table with columns. Instead, call this operation on the table, and the operation returns the table and the table w columns.</p>',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'IncludeRelated?': type(TrueFalseStringSchema).and(
    type('unknown').describe(
      'Indicates that related permissions should be included in the results.',
    ),
  ),
})

export type ListPermissionsRequest = typeof ListPermissionsRequestSchema.infer

export const ListResourcesRequestSchema = type({
  'FilterConditionList?': type(FilterConditionListSchema).and(
    type('unknown').describe(
      'Any applicable row-level and/or column-level filtering conditions for the resources.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of resource results.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve these resources.',
    ),
  ),
})

export type ListResourcesRequest = typeof ListResourcesRequestSchema.infer

export const ListTableStorageOptimizersRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The Catalog ID of the table.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('Name of the database where the table is present.'),
  ),
  TableName: type(NameStringSchema).and(type('unknown').describe('Name of the table.')),
  'StorageOptimizerType?': type(OptimizerTypeSchema).and(
    type('unknown').describe(
      'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The number of storage optimizers to return on each call.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('A continuation token, if this is a continuation call.'),
  ),
})

export type ListTableStorageOptimizersRequest = typeof ListTableStorageOptimizersRequestSchema.infer

export const TransactionStatusFilterSchema = type(
  "'ALL' | 'COMPLETED' | 'ACTIVE' | 'COMMITTED' | 'ABORTED'",
)

export type TransactionStatusFilter = typeof TransactionStatusFilterSchema.infer

export const ListTransactionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The catalog for which to list transactions. Defaults to the account ID of the caller.',
    ),
  ),
  'StatusFilter?': type(TransactionStatusFilterSchema).and(
    type('unknown').describe(
      ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of transactions to return in a single call.'),
  ),
  'NextToken?': type(TokenStringSchema).and(
    type('unknown').describe(
      'A continuation token if this is not the first call to retrieve transactions.',
    ),
  ),
})

export type ListTransactionsRequest = typeof ListTransactionsRequestSchema.infer

export const PutDataLakeSettingsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  DataLakeSettings: type(DataLakeSettingsSchema).and(
    type('unknown').describe(
      'A structure representing a list of Lake Formation principals designated as data lake administrators.',
    ),
  ),
})

export type PutDataLakeSettingsRequest = typeof PutDataLakeSettingsRequestSchema.infer

export const QueryPlanningContextSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
    ),
  ),
  DatabaseName: type(QueryPlanningContextDatabaseNameStringSchema).and(
    type('unknown').describe('The database containing the table.'),
  ),
  'QueryAsOfTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
    ),
  ),
  'QueryParameters?': type(QueryParameterMapSchema).and(
    type('unknown').describe('A map consisting of key-value pairs.'),
  ),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe(
      'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
    ),
  ),
}).describe('A structure containing information about the query plan.')

export type QueryPlanningContext = typeof QueryPlanningContextSchema.infer

export const RegisterResourceRequestSchema = type({
  ResourceArn: type(ResourceArnStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to register.',
    ),
  ),
  'UseServiceLinkedRole?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
    ),
  ),
  'RoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe('The identifier for the role that registers the resource.'),
  ),
  'WithFederation?': type(NullableBooleanSchema).and(
    type('unknown').describe('Whether or not the resource is a federated resource.'),
  ),
})

export type RegisterResourceRequest = typeof RegisterResourceRequestSchema.infer

export const RemoveLFTagsFromResourceRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Resource: type(ResourceSchema).and(
    type('unknown').describe(
      'The database, table, or column resource where you want to remove an LF-tag.',
    ),
  ),
  LFTags: type(LFTagsListSchema).and(
    type('unknown').describe('The LF-tags to be removed from the resource.'),
  ),
})

export type RemoveLFTagsFromResourceRequest = typeof RemoveLFTagsFromResourceRequestSchema.infer

export const RevokePermissionsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Principal: type(DataLakePrincipalSchema).and(
    type('unknown').describe('The principal to be revoked permissions on the resource.'),
  ),
  Resource: type(ResourceSchema).and(
    type('unknown').describe('The resource to which permissions are to be revoked.'),
  ),
  Permissions: type(PermissionListSchema).and(
    type('unknown').describe(
      'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
    ),
  ),
  'PermissionsWithGrantOption?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
    ),
  ),
})

export type RevokePermissionsRequest = typeof RevokePermissionsRequestSchema.infer

export const SearchPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type SearchPageSize = typeof SearchPageSizeSchema.infer

export const SearchDatabasesByLFTagsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
  'MaxResults?': type(SearchPageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
    ),
  ),
})

export type SearchDatabasesByLFTagsRequest = typeof SearchDatabasesByLFTagsRequestSchema.infer

export const SearchTablesByLFTagsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A continuation token, if this is not the first call to retrieve this list.',
    ),
  ),
  'MaxResults?': type(SearchPageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
    ),
  ),
})

export type SearchTablesByLFTagsRequest = typeof SearchTablesByLFTagsRequestSchema.infer

export const SyntheticStartQueryPlanningRequestQueryStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SyntheticStartQueryPlanningRequestQueryString =
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema.infer

export const StartQueryPlanningRequestSchema = type({
  QueryPlanningContext: type(QueryPlanningContextSchema).and(
    type('unknown').describe('A structure containing information about the query plan.'),
  ),
  QueryString: type(SyntheticStartQueryPlanningRequestQueryStringSchema).and(
    type('unknown').describe('A PartiQL query statement used as an input to the planner service.'),
  ),
})

export type StartQueryPlanningRequest = typeof StartQueryPlanningRequestSchema.infer

export const TransactionTypeSchema = type("'READ_AND_WRITE' | 'READ_ONLY'")

export type TransactionType = typeof TransactionTypeSchema.infer

export const StartTransactionRequestSchema = type({
  'TransactionType?': type(TransactionTypeSchema).and(
    type('unknown').describe(
      'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
    ),
  ),
})

export type StartTransactionRequest = typeof StartTransactionRequestSchema.infer

export const StorageOptimizerConfigKeySchema = type('string')

export type StorageOptimizerConfigKey = typeof StorageOptimizerConfigKeySchema.infer

export const StorageOptimizerConfigMapSchema = type({ '[string]': StorageOptimizerConfigSchema })

export type StorageOptimizerConfigMap = typeof StorageOptimizerConfigMapSchema.infer

export const UpdateDataCellsFilterRequestSchema = type({
  TableData: type(DataCellsFilterSchema).and(
    type('unknown').describe(
      'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
    ),
  ),
})

export type UpdateDataCellsFilterRequest = typeof UpdateDataCellsFilterRequestSchema.infer

export const UpdateLFTagRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
    ),
  ),
  TagKey: type(LFTagKeySchema).and(
    type('unknown').describe('The key-name for the LF-tag for which to add or delete values.'),
  ),
  'TagValuesToDelete?': type(TagValueListSchema).and(
    type('unknown').describe('A list of LF-tag values to delete from the LF-tag.'),
  ),
  'TagValuesToAdd?': type(TagValueListSchema).and(
    type('unknown').describe('A list of LF-tag values to add from the LF-tag.'),
  ),
})

export type UpdateLFTagRequest = typeof UpdateLFTagRequestSchema.infer

export const UpdateResourceRequestSchema = type({
  RoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe(
      'The new role to use for the given resource registered in Lake Formation.',
    ),
  ),
  ResourceArn: type(ResourceArnStringSchema).and(type('unknown').describe('The resource ARN.')),
  'WithFederation?': type(NullableBooleanSchema).and(
    type('unknown').describe('Whether or not the resource is a federated resource.'),
  ),
})

export type UpdateResourceRequest = typeof UpdateResourceRequestSchema.infer

export const WriteOperationListSchema = type(type(WriteOperationSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type WriteOperationList = typeof WriteOperationListSchema.infer

export const UpdateTableObjectsRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe(
      'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The database containing the governed table to update.'),
  ),
  TableName: type(NameStringSchema).and(type('unknown').describe('The governed table to update.')),
  'TransactionId?': type(TransactionIdStringSchema).and(
    type('unknown').describe('The transaction at which to do the write.'),
  ),
  WriteOperations: type(WriteOperationListSchema).and(
    type('unknown').describe(
      'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
    ),
  ),
})

export type UpdateTableObjectsRequest = typeof UpdateTableObjectsRequestSchema.infer

export const UpdateTableStorageOptimizerRequestSchema = type({
  'CatalogId?': type(CatalogIdStringSchema).and(
    type('unknown').describe('The Catalog ID of the table.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('Name of the database where the table is present.'),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('Name of the table for which to enable the storage optimizer.'),
  ),
  StorageOptimizerConfig: type(StorageOptimizerConfigMapSchema).and(
    type('unknown').describe('Name of the table for which to enable the storage optimizer.'),
  ),
})

export type UpdateTableStorageOptimizerRequest =
  typeof UpdateTableStorageOptimizerRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAddLFTagsToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      LFTags: type(type(LFTagPairSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The LF-tags to attach to the resource.'),
    })['~standard'],
  },
  response: { '~standard': AddLFTagsToResourceResponseSchema['~standard'] },
})

export const postAssumeDecoratedRoleWithSAMLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      SAMLAssertion: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe(
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
        ),
      RoleArn: type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe(
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
        ),
      PrincipalArn: type('string')
        .and(/arn:aws:iam::[0-9]*:saml-provider\/.*/)
        .describe(
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
        ),
      'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
        'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssumeDecoratedRoleWithSAMLResponseSchema['~standard'] },
})

export const postBatchGrantPermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Entries: type(BatchPermissionsRequestEntrySchema)
        .array()
        .describe(
          'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGrantPermissionsResponseSchema['~standard'] },
})

export const postBatchRevokePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Entries: type(BatchPermissionsRequestEntrySchema)
        .array()
        .describe(
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchRevokePermissionsResponseSchema['~standard'] },
})

export const postCancelTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to cancel.'),
    })['~standard'],
  },
  response: { '~standard': CancelTransactionResponseSchema['~standard'] },
})

export const postCommitTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to commit.'),
    })['~standard'],
  },
  response: { '~standard': CommitTransactionResponseSchema['~standard'] },
})

export const postCreateDataCellsFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TableData: type({
        'TableCatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe('The ID of the catalog to which the table belongs.'),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe('A database in the Glue Data Catalog.'),
        ),
        'TableName?': type(NameStringSchema).and(
          type('unknown').describe('A table in the database.'),
        ),
        'Name?': type(NameStringSchema).and(
          type('unknown').describe('The name given by the user to the data filter cell.'),
        ),
        'RowFilter?': type(RowFilterSchema).and(type('unknown').describe('A PartiQL predicate.')),
        'ColumnNames?': type(ColumnNamesSchema).and(
          type('unknown').describe('A list of column names.'),
        ),
        'ColumnWildcard?': type(ColumnWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          ),
        ),
        'VersionId?': type(VersionStringSchema).and(
          type('unknown').describe('The ID of the data cells filter version.'),
        ),
      }).describe('A structure that describes certain columns on certain rows.'),
    })['~standard'],
  },
  response: { '~standard': CreateDataCellsFilterResponseSchema['~standard'] },
})

export const postCreateLFTagHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag.'),
      TagValues: type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of possible values an attribute can take.'),
    })['~standard'],
  },
  response: { '~standard': CreateLFTagResponseSchema['~standard'] },
})

export const postDeleteDataCellsFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'TableCatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID of the catalog to which the table belongs.'),
      'DatabaseName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A database in the Glue Data Catalog.'),
      'TableName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A table in the database.'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name given by the user to the data filter cell.'),
    })['~standard'],
  },
  response: { '~standard': DeleteDataCellsFilterResponseSchema['~standard'] },
})

export const postDeleteLFTagHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteLFTagResponseSchema['~standard'] },
})

export const postDeleteObjectsOnCancelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        ),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The database that contains the governed table.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the governed table.'),
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the transaction that the writes occur in.'),
      Objects: type(type(VirtualObjectSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteObjectsOnCancelResponseSchema['~standard'] },
})

export const postDeregisterResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeregisterResourceResponseSchema['~standard'] },
})

export const postDescribeResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ ResourceArn: type('string').describe('The resource ARN.') })['~standard'],
  },
  response: { '~standard': DescribeResourceResponseSchema['~standard'] },
})

export const postDescribeTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction for which to return status.'),
    })['~standard'],
  },
  response: { '~standard': DescribeTransactionResponseSchema['~standard'] },
})

export const postExtendTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'TransactionId?': type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to extend.'),
    })['~standard'],
  },
  response: { '~standard': ExtendTransactionResponseSchema['~standard'] },
})

export const postGetDataCellsFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TableCatalogId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID of the catalog to which the table belongs.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A database in the Glue Data Catalog.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A table in the database.'),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name given by the user to the data filter cell.'),
    })['~standard'],
  },
  response: { '~standard': GetDataCellsFilterResponseSchema['~standard'] },
})

export const postGetDataLakeSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
    })['~standard'],
  },
  response: { '~standard': GetDataLakeSettingsResponseSchema['~standard'] },
})

export const postGetEffectivePermissionsForPathHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve this list.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetEffectivePermissionsForPathResponseSchema['~standard'] },
})

export const postGetLFTagHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag.'),
    })['~standard'],
  },
  response: { '~standard': GetLFTagResponseSchema['~standard'] },
})

export const postGetQueryStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    })['~standard'],
  },
  response: { '~standard': GetQueryStateResponseSchema['~standard'] },
})

export const postGetQueryStatisticsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    })['~standard'],
  },
  response: { '~standard': GetQueryStatisticsResponseSchema['~standard'] },
})

export const postGetResourceLFTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      'ShowAssignedLFTags?': type('boolean').describe(
        'Indicates whether to show the assigned LF-tags.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetResourceLFTagsResponseSchema['~standard'] },
})

export const postGetTableObjectsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The catalog containing the governed table. Defaults to the caller’s account.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The database containing the governed table.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The governed table for which to retrieve objects.'),
      'TransactionId?': type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        ),
      'QueryAsOfTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
      ),
      'PartitionPredicate?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Specifies how many values to return in a page.',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('A continuation token if this is not the first call to retrieve these objects.'),
    })['~standard'],
  },
  response: { '~standard': GetTableObjectsResponseSchema['~standard'] },
})

export const postGetTemporaryGluePartitionCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TableArn: type('string').describe("The ARN of the partitions' table."),
      Partition: type({
        'Values?': type(ValueStringListSchema).and(
          type('unknown').describe('The list of partition values.'),
        ),
      }).describe('Contains a list of values defining partitions.'),
      'Permissions?': type(PermissionSchema)
        .array()
        .describe(
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        ),
      'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
        'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
      ),
      'AuditContext?': type({
        'AdditionalAuditContext?': type(AuditContextStringSchema).and(
          type('unknown').describe(
            "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
          ),
        ),
      }).describe('A structure used to include auditing information on the privileged API. '),
      SupportedPermissionTypes: type(type(PermissionTypeSchema).array())
        .and(type('1 <= unknown[] <= 255'))
        .describe(
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetTemporaryGluePartitionCredentialsResponseSchema['~standard'] },
})

export const postGetTemporaryGlueTableCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TableArn: type('string').describe(
        'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
      ),
      'Permissions?': type(PermissionSchema)
        .array()
        .describe(
          'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        ),
      'DurationSeconds?': type('number.integer >= 900 & number.integer <= 43200').describe(
        'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
      ),
      'AuditContext?': type({
        'AdditionalAuditContext?': type(AuditContextStringSchema).and(
          type('unknown').describe(
            "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
          ),
        ),
      }).describe('A structure used to include auditing information on the privileged API. '),
      SupportedPermissionTypes: type(type(PermissionTypeSchema).array())
        .and(type('1 <= unknown[] <= 255'))
        .describe(
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetTemporaryGlueTableCredentialsResponseSchema['~standard'] },
})

export const postGetWorkUnitResultsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation for which to get results.'),
      WorkUnitId: type('number.integer >= 0').describe(
        'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
      ),
      WorkUnitToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetWorkUnitResultsResponseSchema['~standard'] },
})

export const postGetWorkUnitsHandler = defineHandler({
  query: { '~standard': type({ 'PageSize?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
      'PageSize?': type('number.integer').describe(
        "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
      ),
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    })['~standard'],
  },
  response: { '~standard': GetWorkUnitsResponseSchema['~standard'] },
})

export const postGrantPermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Principal: type({
        'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
          type('unknown').describe('An identifier for the Lake Formation principal.'),
        ),
      }).describe('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      Permissions: type(PermissionSchema)
        .array()
        .describe(
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        ),
      'PermissionsWithGrantOption?': type(PermissionSchema)
        .array()
        .describe(
          'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': GrantPermissionsResponseSchema['~standard'] },
})

export const postListDataCellsFilterHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Table?': type({
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          ),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
          ),
        ),
        'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
        'TableWildcard?': type(TableWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
          ),
        ),
      }).describe(
        'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum size of the response.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListDataCellsFilterResponseSchema['~standard'] },
})

export const postListLFTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      'ResourceShareType?': type("'FOREIGN' | 'ALL'").describe(
        'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve this list.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListLFTagsResponseSchema['~standard'] },
})

export const postListPermissionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      'Principal?': type({
        'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
          type('unknown').describe('An identifier for the Lake Formation principal.'),
        ),
      }).describe('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
      'ResourceType?': type(
        "'CATALOG' | 'DATABASE' | 'TABLE' | 'DATA_LOCATION' | 'LF_TAG' | 'LF_TAG_POLICY' | 'LF_TAG_POLICY_DATABASE' | 'LF_TAG_POLICY_TABLE'",
      ).describe('Specifies a resource type to filter the permissions returned.'),
      'Resource?': type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve this list.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return.',
      ),
      'IncludeRelated?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
        .describe('Indicates that related permissions should be included in the results.'),
    })['~standard'],
  },
  response: { '~standard': ListPermissionsResponseSchema['~standard'] },
})

export const postListResourcesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'FilterConditionList?': type(type(FilterConditionSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe(
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of resource results.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve these resources.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListResourcesResponseSchema['~standard'] },
})

export const postListTableStorageOptimizersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The Catalog ID of the table.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the database where the table is present.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the table.'),
      'StorageOptimizerType?': type("'COMPACTION' | 'GARBAGE_COLLECTION' | 'ALL'").describe(
        'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The number of storage optimizers to return on each call.',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListTableStorageOptimizersResponseSchema['~standard'] },
})

export const postListTransactionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        ),
      'StatusFilter?': type("'ALL' | 'COMPLETED' | 'ACTIVE' | 'COMMITTED' | 'ABORTED'").describe(
        ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of transactions to return in a single call.',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('A continuation token if this is not the first call to retrieve transactions.'),
    })['~standard'],
  },
  response: { '~standard': ListTransactionsResponseSchema['~standard'] },
})

export const postPutDataLakeSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      DataLakeSettings: type({
        'DataLakeAdmins?': type(DataLakePrincipalListSchema).and(
          type('unknown').describe(
            'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
          ),
        ),
        'CreateDatabaseDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
          type('unknown').describe(
            '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          ),
        ),
        'CreateTableDefaultPermissions?': type(PrincipalPermissionsListSchema).and(
          type('unknown').describe(
            '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          ),
        ),
        'Parameters?': type(ParametersMapSchema).and(
          type('unknown').describe(
            'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
          ),
        ),
        'TrustedResourceOwners?': type(TrustedResourceOwnersSchema).and(
          type('unknown').describe(
            "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
          ),
        ),
        'AllowExternalDataFiltering?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
          ),
        ),
        'ExternalDataFilteringAllowList?': type(DataLakePrincipalListSchema).and(
          type('unknown').describe(
            'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
          ),
        ),
        'AuthorizedSessionTagValueList?': type(AuthorizedSessionTagValueListSchema).and(
          type('unknown').describe(
            'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
          ),
        ),
      }).describe(
        'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutDataLakeSettingsResponseSchema['~standard'] },
})

export const postRegisterResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource that you want to register.',
      ),
      'UseServiceLinkedRole?': type('boolean').describe(
        '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
      ),
      'RoleArn?': type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe('The identifier for the role that registers the resource.'),
      'WithFederation?': type('boolean').describe(
        'Whether or not the resource is a federated resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': RegisterResourceResponseSchema['~standard'] },
})

export const postRemoveLFTagsFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      LFTags: type(type(LFTagPairSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The LF-tags to be removed from the resource.'),
    })['~standard'],
  },
  response: { '~standard': RemoveLFTagsFromResourceResponseSchema['~standard'] },
})

export const postRevokePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Principal: type({
        'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
          type('unknown').describe('An identifier for the Lake Formation principal.'),
        ),
      }).describe('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      Permissions: type(PermissionSchema)
        .array()
        .describe(
          'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
        ),
      'PermissionsWithGrantOption?': type(PermissionSchema)
        .array()
        .describe(
          'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
        ),
    })['~standard'],
  },
  response: { '~standard': RevokePermissionsResponseSchema['~standard'] },
})

export const postSearchDatabasesByLFTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve this list.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Expression: type(LFTagSchema)
        .array()
        .describe(
          'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
        ),
    })['~standard'],
  },
  response: { '~standard': SearchDatabasesByLFTagsResponseSchema['~standard'] },
})

export const postSearchTablesByLFTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string').describe(
        'A continuation token, if this is not the first call to retrieve this list.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Expression: type(LFTagSchema)
        .array()
        .describe(
          'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
        ),
    })['~standard'],
  },
  response: { '~standard': SearchTablesByLFTagsResponseSchema['~standard'] },
})

export const postStartQueryPlanningHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      QueryPlanningContext: type({
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        'DatabaseName?': type(QueryPlanningContextDatabaseNameStringSchema).and(
          type('unknown').describe('The database containing the table.'),
        ),
        'QueryAsOfTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
        'QueryParameters?': type(QueryParameterMapSchema).and(
          type('unknown').describe('A map consisting of key-value pairs.'),
        ),
        'TransactionId?': type(TransactionIdStringSchema).and(
          type('unknown').describe(
            'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          ),
        ),
      }).describe('A structure containing information about the query plan.'),
      QueryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('A PartiQL query statement used as an input to the planner service.'),
    })['~standard'],
  },
  response: { '~standard': StartQueryPlanningResponseSchema['~standard'] },
})

export const postStartTransactionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'TransactionType?': type("'READ_AND_WRITE' | 'READ_ONLY'").describe(
        'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
      ),
    })['~standard'],
  },
  response: { '~standard': StartTransactionResponseSchema['~standard'] },
})

export const postUpdateDataCellsFilterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      TableData: type({
        'TableCatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe('The ID of the catalog to which the table belongs.'),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe('A database in the Glue Data Catalog.'),
        ),
        'TableName?': type(NameStringSchema).and(
          type('unknown').describe('A table in the database.'),
        ),
        'Name?': type(NameStringSchema).and(
          type('unknown').describe('The name given by the user to the data filter cell.'),
        ),
        'RowFilter?': type(RowFilterSchema).and(type('unknown').describe('A PartiQL predicate.')),
        'ColumnNames?': type(ColumnNamesSchema).and(
          type('unknown').describe('A list of column names.'),
        ),
        'ColumnWildcard?': type(ColumnWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          ),
        ),
        'VersionId?': type(VersionStringSchema).and(
          type('unknown').describe('The ID of the data cells filter version.'),
        ),
      }).describe('A structure that describes certain columns on certain rows.'),
    })['~standard'],
  },
  response: { '~standard': UpdateDataCellsFilterResponseSchema['~standard'] },
})

export const postUpdateLFTagHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag for which to add or delete values.'),
      'TagValuesToDelete?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to delete from the LF-tag.'),
      'TagValuesToAdd?': type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of LF-tag values to add from the LF-tag.'),
    })['~standard'],
  },
  response: { '~standard': UpdateLFTagResponseSchema['~standard'] },
})

export const postUpdateResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      RoleArn: type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe('The new role to use for the given resource registered in Lake Formation.'),
      ResourceArn: type('string').describe('The resource ARN.'),
      'WithFederation?': type('boolean').describe(
        'Whether or not the resource is a federated resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateResourceResponseSchema['~standard'] },
})

export const postUpdateTableObjectsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        ),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The database containing the governed table to update.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The governed table to update.'),
      'TransactionId?': type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction at which to do the write.'),
      WriteOperations: type(type(WriteOperationSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateTableObjectsResponseSchema['~standard'] },
})

export const postUpdateTableStorageOptimizerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The Catalog ID of the table.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the database where the table is present.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the table for which to enable the storage optimizer.'),
      StorageOptimizerConfig: type({ '[string]': StorageOptimizerConfigSchema }).describe(
        'Name of the table for which to enable the storage optimizer.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateTableStorageOptimizerResponseSchema['~standard'] },
})
