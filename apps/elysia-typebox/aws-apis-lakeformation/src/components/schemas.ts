import { t } from 'elysia'

export const CatalogIdStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const LFTagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*)$',
  minLength: 1,
  maxLength: 128,
})

export const LFTagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\*\\/=+\\-@%]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagValueListSchema = t.Array(LFTagValueSchema, { minItems: 1, maxItems: 50 })

export const LFTagPairSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
    TagValues: t.Intersect([TagValueListSchema, t.Unknown()]),
  },
  { description: 'A structure containing an LF-tag key-value pair.' },
)

export const NameStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const DescriptionStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ErrorDetailSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about an error.' },
)

export const LFTagErrorSchema = t.Object(
  {
    LFTag: t.Optional(t.Intersect([LFTagPairSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  {
    description:
      'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
  },
)

export const LFTagErrorsSchema = t.Array(LFTagErrorSchema)

export const AddLFTagsToResourceResponseSchema = t.Object({
  Failures: t.Optional(t.Intersect([LFTagErrorsSchema, t.Unknown()])),
})

export const CatalogResourceSchema = t.Object(
  {},
  { description: 'A structure for the catalog object.' },
)

export const DatabaseResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { description: 'A structure for the database object.' },
)

export const TableWildcardSchema = t.Object(
  {},
  { description: 'A wildcard object representing every table under a database.' },
)

export const TableResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TableWildcard: t.Optional(t.Intersect([TableWildcardSchema, t.Unknown()])),
  },
  {
    description:
      'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
  },
)

export const ColumnNamesSchema = t.Array(NameStringSchema)

export const ColumnWildcardSchema = t.Object(
  { ExcludedColumnNames: t.Optional(t.Intersect([ColumnNamesSchema, t.Unknown()])) },
  {
    description:
      'A wildcard object, consisting of an optional list of excluded column names or indexes.',
  },
)

export const TableWithColumnsResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    ColumnNames: t.Optional(t.Intersect([ColumnNamesSchema, t.Unknown()])),
    ColumnWildcard: t.Optional(t.Intersect([ColumnWildcardSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
  },
)

export const ResourceArnStringSchema = t.String()

export const DataLocationResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
  },
  {
    description:
      'A structure for a data location object where permissions are granted or revoked. ',
  },
)

export const DataCellsFilterResourceSchema = t.Object(
  {
    TableCatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A structure for a data cells filter resource. ' },
)

export const LFTagKeyResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([NameStringSchema, t.Unknown()]),
    TagValues: t.Intersect([TagValueListSchema, t.Unknown()]),
  },
  { description: 'A structure containing an LF-tag key and values for a resource.' },
)

export const ResourceTypeSchema = t.UnionEnum(['DATABASE', 'TABLE'], { default: undefined })

export const LFTagSchema = t.Object(
  {
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
    TagValues: t.Intersect([TagValueListSchema, t.Unknown()]),
  },
  {
    description:
      "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
  },
)

export const ExpressionSchema = t.Array(LFTagSchema)

export const LFTagPolicyResourceSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ResourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  {
    description:
      "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
  },
)

export const EntityNotFoundExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const OperationTimeoutExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const AccessKeyIdStringSchema = t.String()

export const SecretAccessKeyStringSchema = t.String()

export const SessionTokenStringSchema = t.String()

export const ExpirationTimestampSchema = t.Date()

export const AssumeDecoratedRoleWithSAMLResponseSchema = t.Object({
  AccessKeyId: t.Optional(t.Intersect([AccessKeyIdStringSchema, t.Unknown()])),
  SecretAccessKey: t.Optional(t.Intersect([SecretAccessKeyStringSchema, t.Unknown()])),
  SessionToken: t.Optional(t.Intersect([SessionTokenStringSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ExpirationTimestampSchema, t.Unknown()])),
})

export const IdentifierSchema = t.String({ minLength: 1, maxLength: 255 })

export const DataLakePrincipalStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const DataLakePrincipalSchema = t.Object(
  {
    DataLakePrincipalIdentifier: t.Optional(
      t.Intersect([DataLakePrincipalStringSchema, t.Unknown()]),
    ),
  },
  { description: 'The Lake Formation principal. Supported principals are IAM users or IAM roles.' },
)

export const ResourceSchema = t.Object(
  {
    Catalog: t.Optional(t.Intersect([CatalogResourceSchema, t.Unknown()])),
    Database: t.Optional(t.Intersect([DatabaseResourceSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([TableResourceSchema, t.Unknown()])),
    TableWithColumns: t.Optional(t.Intersect([TableWithColumnsResourceSchema, t.Unknown()])),
    DataLocation: t.Optional(t.Intersect([DataLocationResourceSchema, t.Unknown()])),
    DataCellsFilter: t.Optional(t.Intersect([DataCellsFilterResourceSchema, t.Unknown()])),
    LFTag: t.Optional(t.Intersect([LFTagKeyResourceSchema, t.Unknown()])),
    LFTagPolicy: t.Optional(t.Intersect([LFTagPolicyResourceSchema, t.Unknown()])),
  },
  { description: 'A structure for the resource.' },
)

export const PermissionSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PermissionListSchema = t.Array(PermissionSchema)

export const BatchPermissionsRequestEntrySchema = t.Object(
  {
    Id: t.Intersect([IdentifierSchema, t.Unknown()]),
    Principal: t.Optional(t.Intersect([DataLakePrincipalSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([ResourceSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
    PermissionsWithGrantOption: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  },
  { description: 'A permission to a resource granted by batch operation to the principal.' },
)

export const BatchPermissionsFailureEntrySchema = t.Object(
  {
    RequestEntry: t.Optional(t.Intersect([BatchPermissionsRequestEntrySchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'A list of failures when performing a batch grant or batch revoke operation.' },
)

export const BatchPermissionsFailureListSchema = t.Array(BatchPermissionsFailureEntrySchema)

export const BatchGrantPermissionsResponseSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchPermissionsFailureListSchema, t.Unknown()])),
})

export const BatchRevokePermissionsResponseSchema = t.Object({
  Failures: t.Optional(t.Intersect([BatchPermissionsFailureListSchema, t.Unknown()])),
})

export const CancelTransactionResponseSchema = t.Object({})

export const TransactionCommittedExceptionSchema = t.Unknown()

export const TransactionCommitInProgressExceptionSchema = t.Unknown()

export const TransactionStatusSchema = t.UnionEnum(
  ['ACTIVE', 'COMMITTED', 'ABORTED', 'COMMIT_IN_PROGRESS'],
  { default: undefined },
)

export const CommitTransactionResponseSchema = t.Object({
  TransactionStatus: t.Optional(t.Intersect([TransactionStatusSchema, t.Unknown()])),
})

export const TransactionCanceledExceptionSchema = t.Unknown()

export const CreateDataCellsFilterResponseSchema = t.Object({})

export const PredicateStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const AllRowsWildcardSchema = t.Object(
  {},
  { description: 'A structure that you pass to indicate you want all rows in a filter. ' },
)

export const RowFilterSchema = t.Object(
  {
    FilterExpression: t.Optional(t.Intersect([PredicateStringSchema, t.Unknown()])),
    AllRowsWildcard: t.Optional(t.Intersect([AllRowsWildcardSchema, t.Unknown()])),
  },
  { description: 'A PartiQL predicate.' },
)

export const VersionStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const AlreadyExistsExceptionSchema = t.Unknown()

export const ResourceNumberLimitExceededExceptionSchema = t.Unknown()

export const CreateLFTagResponseSchema = t.Object({})

export const DeleteDataCellsFilterResponseSchema = t.Object({})

export const DeleteLFTagResponseSchema = t.Object({})

export const DeleteObjectsOnCancelResponseSchema = t.Object({})

export const URISchema = t.String({ minLength: 1, maxLength: 1024 })

export const ETagStringSchema = t.String({
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export const VirtualObjectSchema = t.Object(
  {
    Uri: t.Intersect([URISchema, t.Unknown()]),
    ETag: t.Optional(t.Intersect([ETagStringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
  },
)

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const DeregisterResourceResponseSchema = t.Object({})

export const IAMRoleArnSchema = t.String({ pattern: 'arn:aws:iam::[0-9]*:role/.*' })

export const LastModifiedTimestampSchema = t.Date()

export const NullableBooleanSchema = t.Boolean()

export const ResourceInfoSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ResourceArnStringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedTimestampSchema, t.Unknown()])),
    WithFederation: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A structure containing information about an Lake Formation resource.' },
)

export const DescribeResourceResponseSchema = t.Object({
  ResourceInfo: t.Optional(t.Intersect([ResourceInfoSchema, t.Unknown()])),
})

export const TransactionIdStringSchema = t.String({
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export const TimestampSchema = t.Date()

export const TransactionDescriptionSchema = t.Object(
  {
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    TransactionStatus: t.Optional(t.Intersect([TransactionStatusSchema, t.Unknown()])),
    TransactionStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TransactionEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information about a transaction.' },
)

export const DescribeTransactionResponseSchema = t.Object({
  TransactionDescription: t.Optional(t.Intersect([TransactionDescriptionSchema, t.Unknown()])),
})

export const ExtendTransactionResponseSchema = t.Object({})

export const DataCellsFilterSchema = t.Object(
  {
    TableCatalogId: t.Intersect([CatalogIdStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RowFilter: t.Optional(t.Intersect([RowFilterSchema, t.Unknown()])),
    ColumnNames: t.Optional(t.Intersect([ColumnNamesSchema, t.Unknown()])),
    ColumnWildcard: t.Optional(t.Intersect([ColumnWildcardSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
  },
  { description: 'A structure that describes certain columns on certain rows.' },
)

export const GetDataCellsFilterResponseSchema = t.Object({
  DataCellsFilter: t.Optional(t.Intersect([DataCellsFilterSchema, t.Unknown()])),
})

export const DataLakePrincipalListSchema = t.Array(DataLakePrincipalSchema, {
  minItems: 0,
  maxItems: 30,
})

export const PrincipalPermissionsSchema = t.Object(
  {
    Principal: t.Optional(t.Intersect([DataLakePrincipalSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  },
  { description: 'Permissions granted to a principal.' },
)

export const PrincipalPermissionsListSchema = t.Array(PrincipalPermissionsSchema)

export const ParametersMapValueSchema = t.String({ maxLength: 512000 })

export const ParametersMapSchema = t.Record(t.String(), ParametersMapValueSchema)

export const TrustedResourceOwnersSchema = t.Array(CatalogIdStringSchema)

export const AuthorizedSessionTagValueListSchema = t.Array(NameStringSchema)

export const DataLakeSettingsSchema = t.Object(
  {
    DataLakeAdmins: t.Optional(t.Intersect([DataLakePrincipalListSchema, t.Unknown()])),
    CreateDatabaseDefaultPermissions: t.Optional(
      t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
    ),
    CreateTableDefaultPermissions: t.Optional(
      t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
    ),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    TrustedResourceOwners: t.Optional(t.Intersect([TrustedResourceOwnersSchema, t.Unknown()])),
    AllowExternalDataFiltering: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    ExternalDataFilteringAllowList: t.Optional(
      t.Intersect([DataLakePrincipalListSchema, t.Unknown()]),
    ),
    AuthorizedSessionTagValueList: t.Optional(
      t.Intersect([AuthorizedSessionTagValueListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
  },
)

export const GetDataLakeSettingsResponseSchema = t.Object({
  DataLakeSettings: t.Optional(t.Intersect([DataLakeSettingsSchema, t.Unknown()])),
})

export const RAMResourceShareArnSchema = t.String()

export const ResourceShareListSchema = t.Array(RAMResourceShareArnSchema)

export const DetailsMapSchema = t.Object(
  { ResourceShare: t.Optional(t.Intersect([ResourceShareListSchema, t.Unknown()])) },
  {
    description:
      '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
  },
)

export const PrincipalResourcePermissionsSchema = t.Object(
  {
    Principal: t.Optional(t.Intersect([DataLakePrincipalSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([ResourceSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
    PermissionsWithGrantOption: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
    AdditionalDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
  },
  { description: 'The permissions granted or revoked on a resource.' },
)

export const PrincipalResourcePermissionsListSchema = t.Array(PrincipalResourcePermissionsSchema)

export const TokenSchema = t.String()

export const GetEffectivePermissionsForPathResponseSchema = t.Object({
  Permissions: t.Optional(t.Intersect([PrincipalResourcePermissionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetLFTagResponseSchema = t.Object({
  CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
  TagKey: t.Optional(t.Intersect([LFTagKeySchema, t.Unknown()])),
  TagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
})

export const ErrorMessageStringSchema = t.String()

export const QueryStateStringSchema = t.UnionEnum(
  ['PENDING', 'WORKUNITS_AVAILABLE', 'ERROR', 'FINISHED', 'EXPIRED'],
  { default: undefined },
)

export const GetQueryStateResponseSchema = t.Object(
  {
    Error: t.Optional(t.Intersect([ErrorMessageStringSchema, t.Unknown()])),
    State: t.Intersect([QueryStateStringSchema, t.Unknown()]),
  },
  { description: 'A structure for the output.' },
)

export const NumberOfMillisecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const NumberOfBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const NumberOfItemsSchema = t.Integer({ maximum: 9007199254740991 })

export const ExecutionStatisticsSchema = t.Object(
  {
    AverageExecutionTimeMillis: t.Optional(t.Intersect([NumberOfMillisecondsSchema, t.Unknown()])),
    DataScannedBytes: t.Optional(t.Intersect([NumberOfBytesSchema, t.Unknown()])),
    WorkUnitsExecutedCount: t.Optional(t.Intersect([NumberOfItemsSchema, t.Unknown()])),
  },
  { description: 'Statistics related to the processing of a query statement.' },
)

export const PlanningStatisticsSchema = t.Object(
  {
    EstimatedDataToScanBytes: t.Optional(t.Intersect([NumberOfBytesSchema, t.Unknown()])),
    PlanningTimeMillis: t.Optional(t.Intersect([NumberOfMillisecondsSchema, t.Unknown()])),
    QueueTimeMillis: t.Optional(t.Intersect([NumberOfMillisecondsSchema, t.Unknown()])),
    WorkUnitsGeneratedCount: t.Optional(t.Intersect([NumberOfItemsSchema, t.Unknown()])),
  },
  { description: 'Statistics related to the processing of a query statement.' },
)

export const DateTimeSchema = t.Date()

export const GetQueryStatisticsResponseSchema = t.Object({
  ExecutionStatistics: t.Optional(t.Intersect([ExecutionStatisticsSchema, t.Unknown()])),
  PlanningStatistics: t.Optional(t.Intersect([PlanningStatisticsSchema, t.Unknown()])),
  QuerySubmissionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const StatisticsNotReadyYetExceptionSchema = t.Unknown()

export const ExpiredExceptionSchema = t.Unknown()

export const ThrottledExceptionSchema = t.Unknown()

export const LFTagsListSchema = t.Array(LFTagPairSchema, { minItems: 1, maxItems: 50 })

export const ColumnLFTagSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    LFTags: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
  },
  {
    description:
      'A structure containing the name of a column resource and the LF-tags attached to it.',
  },
)

export const ColumnLFTagsListSchema = t.Array(ColumnLFTagSchema)

export const GetResourceLFTagsResponseSchema = t.Object({
  LFTagOnDatabase: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
  LFTagsOnTable: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
  LFTagsOnColumns: t.Optional(t.Intersect([ColumnLFTagsListSchema, t.Unknown()])),
})

export const GlueEncryptionExceptionSchema = t.Unknown()

export const PartitionValueStringSchema = t.String({ maxLength: 1024 })

export const PartitionValuesListSchema = t.Array(PartitionValueStringSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ObjectSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const TableObjectSchema = t.Object(
  {
    Uri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([ETagStringSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([ObjectSizeSchema, t.Unknown()])),
  },
  { description: 'Specifies the details of a governed table.' },
)

export const TableObjectListSchema = t.Array(TableObjectSchema)

export const PartitionObjectsSchema = t.Object(
  {
    PartitionValues: t.Optional(t.Intersect([PartitionValuesListSchema, t.Unknown()])),
    Objects: t.Optional(t.Intersect([TableObjectListSchema, t.Unknown()])),
  },
  { description: 'A structure containing a list of partition values and table objects.' },
)

export const PartitionedTableObjectsListSchema = t.Array(PartitionObjectsSchema)

export const TokenStringSchema = t.String({ maxLength: 4096 })

export const GetTableObjectsResponseSchema = t.Object({
  Objects: t.Optional(t.Intersect([PartitionedTableObjectsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
})

export const GetTemporaryGluePartitionCredentialsResponseSchema = t.Object({
  AccessKeyId: t.Optional(t.Intersect([AccessKeyIdStringSchema, t.Unknown()])),
  SecretAccessKey: t.Optional(t.Intersect([SecretAccessKeyStringSchema, t.Unknown()])),
  SessionToken: t.Optional(t.Intersect([SessionTokenStringSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ExpirationTimestampSchema, t.Unknown()])),
})

export const ValueStringSchema = t.String()

export const ValueStringListSchema = t.Array(ValueStringSchema, { minItems: 1 })

export const AuditContextStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const PermissionTypeSchema = t.UnionEnum(['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION'], {
  default: undefined,
})

export const PermissionTypeMismatchExceptionSchema = t.Unknown()

export const GetTemporaryGlueTableCredentialsResponseSchema = t.Object({
  AccessKeyId: t.Optional(t.Intersect([AccessKeyIdStringSchema, t.Unknown()])),
  SecretAccessKey: t.Optional(t.Intersect([SecretAccessKeyStringSchema, t.Unknown()])),
  SessionToken: t.Optional(t.Intersect([SessionTokenStringSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ExpirationTimestampSchema, t.Unknown()])),
})

export const ResultStreamSchema = t.String()

export const GetWorkUnitResultsResponseSchema = t.Object(
  { ResultStream: t.Optional(t.Intersect([ResultStreamSchema, t.Unknown()])) },
  { description: 'A structure for the output.' },
)

export const QueryIdStringSchema = t.String()

export const WorkUnitIdLongSchema = t.Integer({ maximum: 9007199254740991 })

export const WorkUnitTokenStringSchema = t.String()

export const WorkUnitRangeSchema = t.Object(
  {
    WorkUnitIdMax: t.Intersect([WorkUnitIdLongSchema, t.Unknown()]),
    WorkUnitIdMin: t.Intersect([WorkUnitIdLongSchema, t.Unknown()]),
    WorkUnitToken: t.Intersect([WorkUnitTokenStringSchema, t.Unknown()]),
  },
  { description: 'Defines the valid range of work unit IDs for querying the execution service.' },
)

export const WorkUnitRangeListSchema = t.Array(WorkUnitRangeSchema)

export const GetWorkUnitsResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    QueryId: t.Intersect([QueryIdStringSchema, t.Unknown()]),
    WorkUnitRanges: t.Intersect([WorkUnitRangeListSchema, t.Unknown()]),
  },
  { description: 'A structure for the output.' },
)

export const WorkUnitsNotReadyYetExceptionSchema = t.Unknown()

export const GrantPermissionsResponseSchema = t.Object({})

export const DataCellsFilterListSchema = t.Array(DataCellsFilterSchema)

export const ListDataCellsFilterResponseSchema = t.Object({
  DataCellsFilters: t.Optional(t.Intersect([DataCellsFilterListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListLFTagsResponseSchema = t.Object({
  LFTags: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListPermissionsResponseSchema = t.Object({
  PrincipalResourcePermissions: t.Optional(
    t.Intersect([PrincipalResourcePermissionsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ResourceInfoListSchema = t.Array(ResourceInfoSchema)

export const ListResourcesResponseSchema = t.Object({
  ResourceInfoList: t.Optional(t.Intersect([ResourceInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const FieldNameStringSchema = t.UnionEnum(['RESOURCE_ARN', 'ROLE_ARN', 'LAST_MODIFIED'], {
  default: undefined,
})

export const ComparisonOperatorSchema = t.UnionEnum(
  ['EQ', 'NE', 'LE', 'LT', 'GE', 'GT', 'CONTAINS', 'NOT_CONTAINS', 'BEGINS_WITH', 'IN', 'BETWEEN'],
  { default: undefined },
)

export const StringValueSchema = t.String()

export const StringValueListSchema = t.Array(StringValueSchema)

export const FilterConditionSchema = t.Object(
  {
    Field: t.Optional(t.Intersect([FieldNameStringSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    StringValueList: t.Optional(t.Intersect([StringValueListSchema, t.Unknown()])),
  },
  {
    description:
      'This structure describes the filtering of columns in a table based on a filter condition.',
  },
)

export const OptimizerTypeSchema = t.UnionEnum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'], {
  default: undefined,
})

export const StorageOptimizerConfigValueSchema = t.String()

export const StorageOptimizerConfigSchema = t.Record(t.String(), StorageOptimizerConfigValueSchema)

export const MessageStringSchema = t.String()

export const StorageOptimizerSchema = t.Object(
  {
    StorageOptimizerType: t.Optional(t.Intersect([OptimizerTypeSchema, t.Unknown()])),
    Config: t.Optional(t.Intersect([StorageOptimizerConfigSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([MessageStringSchema, t.Unknown()])),
    Warnings: t.Optional(t.Intersect([MessageStringSchema, t.Unknown()])),
    LastRunDetails: t.Optional(t.Intersect([MessageStringSchema, t.Unknown()])),
  },
  { description: 'A structure describing the configuration and details of a storage optimizer.' },
)

export const StorageOptimizerListSchema = t.Array(StorageOptimizerSchema)

export const ListTableStorageOptimizersResponseSchema = t.Object({
  StorageOptimizerList: t.Optional(t.Intersect([StorageOptimizerListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const TransactionDescriptionListSchema = t.Array(TransactionDescriptionSchema)

export const ListTransactionsResponseSchema = t.Object({
  Transactions: t.Optional(t.Intersect([TransactionDescriptionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
})

export const PutDataLakeSettingsResponseSchema = t.Object({})

export const RegisterResourceResponseSchema = t.Object({})

export const RemoveLFTagsFromResourceResponseSchema = t.Object({
  Failures: t.Optional(t.Intersect([LFTagErrorsSchema, t.Unknown()])),
})

export const RevokePermissionsResponseSchema = t.Object({})

export const TaggedDatabaseSchema = t.Object(
  {
    Database: t.Optional(t.Intersect([DatabaseResourceSchema, t.Unknown()])),
    LFTags: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
  },
  { description: 'A structure describing a database resource with LF-tags.' },
)

export const DatabaseLFTagsListSchema = t.Array(TaggedDatabaseSchema)

export const SearchDatabasesByLFTagsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  DatabaseList: t.Optional(t.Intersect([DatabaseLFTagsListSchema, t.Unknown()])),
})

export const TaggedTableSchema = t.Object(
  {
    Table: t.Optional(t.Intersect([TableResourceSchema, t.Unknown()])),
    LFTagOnDatabase: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
    LFTagsOnTable: t.Optional(t.Intersect([LFTagsListSchema, t.Unknown()])),
    LFTagsOnColumns: t.Optional(t.Intersect([ColumnLFTagsListSchema, t.Unknown()])),
  },
  { description: 'A structure describing a table resource with LF-tags.' },
)

export const TableLFTagsListSchema = t.Array(TaggedTableSchema)

export const SearchTablesByLFTagsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  TableList: t.Optional(t.Intersect([TableLFTagsListSchema, t.Unknown()])),
})

export const StartQueryPlanningResponseSchema = t.Object(
  { QueryId: t.Intersect([QueryIdStringSchema, t.Unknown()]) },
  { description: 'A structure for the output.' },
)

export const QueryPlanningContextDatabaseNameStringSchema = t.String({ minLength: 1 })

export const StringSchema = t.String()

export const QueryParameterMapSchema = t.Record(t.String(), StringSchema)

export const StartTransactionResponseSchema = t.Object({
  TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
})

export const UpdateDataCellsFilterResponseSchema = t.Object({})

export const UpdateLFTagResponseSchema = t.Object({})

export const UpdateResourceResponseSchema = t.Object({})

export const UpdateTableObjectsResponseSchema = t.Object({})

export const AddObjectInputSchema = t.Object(
  {
    Uri: t.Intersect([URISchema, t.Unknown()]),
    ETag: t.Intersect([ETagStringSchema, t.Unknown()]),
    Size: t.Intersect([ObjectSizeSchema, t.Unknown()]),
    PartitionValues: t.Optional(t.Intersect([PartitionValuesListSchema, t.Unknown()])),
  },
  { description: 'A new object to add to the governed table.' },
)

export const DeleteObjectInputSchema = t.Object(
  {
    Uri: t.Intersect([URISchema, t.Unknown()]),
    ETag: t.Optional(t.Intersect([ETagStringSchema, t.Unknown()])),
    PartitionValues: t.Optional(t.Intersect([PartitionValuesListSchema, t.Unknown()])),
  },
  { description: 'An object to delete from the governed table.' },
)

export const WriteOperationSchema = t.Object(
  {
    AddObject: t.Optional(t.Intersect([AddObjectInputSchema, t.Unknown()])),
    DeleteObject: t.Optional(t.Intersect([DeleteObjectInputSchema, t.Unknown()])),
  },
  { description: 'Defines an object to add to or delete from a governed table.' },
)

export const ResultSchema = t.String()

export const UpdateTableStorageOptimizerResponseSchema = t.Object({
  Result: t.Optional(t.Intersect([ResultSchema, t.Unknown()])),
})

export const AddLFTagsToResourceRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    LFTags: t.Intersect([LFTagsListSchema, t.Unknown()]),
  },
  { title: 'AddLFTagsToResourceRequest' },
)

export const SAMLAssertionStringSchema = t.String({ minLength: 4, maxLength: 100000 })

export const IAMSAMLProviderArnSchema = t.String({
  pattern: 'arn:aws:iam::[0-9]*:saml-provider/.*',
})

export const CredentialTimeoutDurationSecondIntegerSchema = t.Integer({
  minimum: 900,
  maximum: 43200,
})

export const AssumeDecoratedRoleWithSAMLRequestSchema = t.Object(
  {
    SAMLAssertion: t.Intersect([SAMLAssertionStringSchema, t.Unknown()]),
    RoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    PrincipalArn: t.Intersect([IAMSAMLProviderArnSchema, t.Unknown()]),
    DurationSeconds: t.Optional(
      t.Intersect([CredentialTimeoutDurationSecondIntegerSchema, t.Unknown()]),
    ),
  },
  { title: 'AssumeDecoratedRoleWithSAMLRequest' },
)

export const AuditContextSchema = t.Object(
  { AdditionalAuditContext: t.Optional(t.Intersect([AuditContextStringSchema, t.Unknown()])) },
  { description: 'A structure used to include auditing information on the privileged API. ' },
)

export const BatchPermissionsRequestEntryListSchema = t.Array(BatchPermissionsRequestEntrySchema)

export const BatchGrantPermissionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Entries: t.Intersect([BatchPermissionsRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'BatchGrantPermissionsRequest' },
)

export const BatchRevokePermissionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Entries: t.Intersect([BatchPermissionsRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'BatchRevokePermissionsRequest' },
)

export const BooleanNullableSchema = t.Boolean()

export const CancelTransactionRequestSchema = t.Object(
  { TransactionId: t.Intersect([TransactionIdStringSchema, t.Unknown()]) },
  { title: 'CancelTransactionRequest' },
)

export const CommitTransactionRequestSchema = t.Object(
  { TransactionId: t.Intersect([TransactionIdStringSchema, t.Unknown()]) },
  { title: 'CommitTransactionRequest' },
)

export const CreateDataCellsFilterRequestSchema = t.Object(
  { TableData: t.Intersect([DataCellsFilterSchema, t.Unknown()]) },
  { title: 'CreateDataCellsFilterRequest' },
)

export const CreateLFTagRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
    TagValues: t.Intersect([TagValueListSchema, t.Unknown()]),
  },
  { title: 'CreateLFTagRequest' },
)

export const DataLakeResourceTypeSchema = t.UnionEnum(
  [
    'CATALOG',
    'DATABASE',
    'TABLE',
    'DATA_LOCATION',
    'LF_TAG',
    'LF_TAG_POLICY',
    'LF_TAG_POLICY_DATABASE',
    'LF_TAG_POLICY_TABLE',
  ],
  { default: undefined },
)

export const DeleteDataCellsFilterRequestSchema = t.Object(
  {
    TableCatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { title: 'DeleteDataCellsFilterRequest' },
)

export const DeleteLFTagRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
  },
  { title: 'DeleteLFTagRequest' },
)

export const VirtualObjectListSchema = t.Array(VirtualObjectSchema, { minItems: 1, maxItems: 100 })

export const DeleteObjectsOnCancelRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    TransactionId: t.Intersect([TransactionIdStringSchema, t.Unknown()]),
    Objects: t.Intersect([VirtualObjectListSchema, t.Unknown()]),
  },
  { title: 'DeleteObjectsOnCancelRequest' },
)

export const DeregisterResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]) },
  { title: 'DeregisterResourceRequest' },
)

export const DescribeResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]) },
  { title: 'DescribeResourceRequest' },
)

export const DescribeTransactionRequestSchema = t.Object(
  { TransactionId: t.Intersect([TransactionIdStringSchema, t.Unknown()]) },
  { title: 'DescribeTransactionRequest' },
)

export const ExtendTransactionRequestSchema = t.Object(
  { TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])) },
  { title: 'ExtendTransactionRequest' },
)

export const FilterConditionListSchema = t.Array(FilterConditionSchema, {
  minItems: 1,
  maxItems: 20,
})

export const GetDataCellsFilterRequestSchema = t.Object(
  {
    TableCatalogId: t.Intersect([CatalogIdStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'GetDataCellsFilterRequest' },
)

export const GetDataLakeSettingsRequestSchema = t.Object(
  { CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])) },
  { title: 'GetDataLakeSettingsRequest' },
)

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetEffectivePermissionsForPathRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetEffectivePermissionsForPathRequest' },
)

export const GetLFTagRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
  },
  { title: 'GetLFTagRequest' },
)

export const GetQueryStateRequestQueryIdStringSchema = t.String({ minLength: 36, maxLength: 36 })

export const GetQueryStateRequestSchema = t.Object(
  { QueryId: t.Intersect([GetQueryStateRequestQueryIdStringSchema, t.Unknown()]) },
  { title: 'GetQueryStateRequest' },
)

export const GetQueryStatisticsRequestQueryIdStringSchema = t.String({
  minLength: 36,
  maxLength: 36,
})

export const GetQueryStatisticsRequestSchema = t.Object(
  { QueryId: t.Intersect([GetQueryStatisticsRequestQueryIdStringSchema, t.Unknown()]) },
  { title: 'GetQueryStatisticsRequest' },
)

export const GetResourceLFTagsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    ShowAssignedLFTags: t.Optional(t.Intersect([BooleanNullableSchema, t.Unknown()])),
  },
  { title: 'GetResourceLFTagsRequest' },
)

export const GetTableObjectsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PartitionPredicate: t.Optional(t.Intersect([PredicateStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
  },
  { title: 'GetTableObjectsRequest' },
)

export const PartitionValueListSchema = t.Object(
  { Values: t.Intersect([ValueStringListSchema, t.Unknown()]) },
  { description: 'Contains a list of values defining partitions.' },
)

export const PermissionTypeListSchema = t.Array(PermissionTypeSchema, {
  minItems: 1,
  maxItems: 255,
})

export const GetTemporaryGluePartitionCredentialsRequestSchema = t.Object(
  {
    TableArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    Partition: t.Intersect([PartitionValueListSchema, t.Unknown()]),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
    DurationSeconds: t.Optional(
      t.Intersect([CredentialTimeoutDurationSecondIntegerSchema, t.Unknown()]),
    ),
    AuditContext: t.Optional(t.Intersect([AuditContextSchema, t.Unknown()])),
    SupportedPermissionTypes: t.Intersect([PermissionTypeListSchema, t.Unknown()]),
  },
  { title: 'GetTemporaryGluePartitionCredentialsRequest' },
)

export const GetTemporaryGlueTableCredentialsRequestSchema = t.Object(
  {
    TableArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
    DurationSeconds: t.Optional(
      t.Intersect([CredentialTimeoutDurationSecondIntegerSchema, t.Unknown()]),
    ),
    AuditContext: t.Optional(t.Intersect([AuditContextSchema, t.Unknown()])),
    SupportedPermissionTypes: t.Intersect([PermissionTypeListSchema, t.Unknown()]),
  },
  { title: 'GetTemporaryGlueTableCredentialsRequest' },
)

export const GetWorkUnitResultsRequestQueryIdStringSchema = t.String({
  minLength: 36,
  maxLength: 36,
})

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = t.String({
  minLength: 1,
})

export const GetWorkUnitResultsRequestSchema = t.Object(
  {
    QueryId: t.Intersect([GetWorkUnitResultsRequestQueryIdStringSchema, t.Unknown()]),
    WorkUnitId: t.Intersect([GetWorkUnitResultsRequestWorkUnitIdLongSchema, t.Unknown()]),
    WorkUnitToken: t.Intersect([
      SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema,
      t.Unknown(),
    ]),
  },
  { title: 'GetWorkUnitResultsRequest' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const GetWorkUnitsRequestQueryIdStringSchema = t.String({ minLength: 36, maxLength: 36 })

export const GetWorkUnitsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    QueryId: t.Intersect([GetWorkUnitsRequestQueryIdStringSchema, t.Unknown()]),
  },
  { title: 'GetWorkUnitsRequest' },
)

export const GrantPermissionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Principal: t.Intersect([DataLakePrincipalSchema, t.Unknown()]),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    Permissions: t.Intersect([PermissionListSchema, t.Unknown()]),
    PermissionsWithGrantOption: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  },
  { title: 'GrantPermissionsRequest' },
)

export const KeyStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const ListDataCellsFilterRequestSchema = t.Object(
  {
    Table: t.Optional(t.Intersect([TableResourceSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDataCellsFilterRequest' },
)

export const ResourceShareTypeSchema = t.UnionEnum(['FOREIGN', 'ALL'], { default: undefined })

export const ListLFTagsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ResourceShareType: t.Optional(t.Intersect([ResourceShareTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListLFTagsRequest' },
)

export const TrueFalseStringSchema = t.String({ minLength: 1, maxLength: 5 })

export const ListPermissionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([DataLakePrincipalSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([DataLakeResourceTypeSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([ResourceSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    IncludeRelated: t.Optional(t.Intersect([TrueFalseStringSchema, t.Unknown()])),
  },
  { title: 'ListPermissionsRequest' },
)

export const ListResourcesRequestSchema = t.Object(
  {
    FilterConditionList: t.Optional(t.Intersect([FilterConditionListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListResourcesRequest' },
)

export const ListTableStorageOptimizersRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    StorageOptimizerType: t.Optional(t.Intersect([OptimizerTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListTableStorageOptimizersRequest' },
)

export const TransactionStatusFilterSchema = t.UnionEnum(
  ['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED'],
  { default: undefined },
)

export const ListTransactionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    StatusFilter: t.Optional(t.Intersect([TransactionStatusFilterSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
  },
  { title: 'ListTransactionsRequest' },
)

export const PutDataLakeSettingsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DataLakeSettings: t.Intersect([DataLakeSettingsSchema, t.Unknown()]),
  },
  { title: 'PutDataLakeSettingsRequest' },
)

export const QueryPlanningContextSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([QueryPlanningContextDatabaseNameStringSchema, t.Unknown()]),
    QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    QueryParameters: t.Optional(t.Intersect([QueryParameterMapSchema, t.Unknown()])),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
  },
  { description: 'A structure containing information about the query plan.' },
)

export const RegisterResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    UseServiceLinkedRole: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    WithFederation: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'RegisterResourceRequest' },
)

export const RemoveLFTagsFromResourceRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    LFTags: t.Intersect([LFTagsListSchema, t.Unknown()]),
  },
  { title: 'RemoveLFTagsFromResourceRequest' },
)

export const RevokePermissionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Principal: t.Intersect([DataLakePrincipalSchema, t.Unknown()]),
    Resource: t.Intersect([ResourceSchema, t.Unknown()]),
    Permissions: t.Intersect([PermissionListSchema, t.Unknown()]),
    PermissionsWithGrantOption: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  },
  { title: 'RevokePermissionsRequest' },
)

export const SearchPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchDatabasesByLFTagsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SearchPageSizeSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { title: 'SearchDatabasesByLFTagsRequest' },
)

export const SearchTablesByLFTagsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([SearchPageSizeSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
  },
  { title: 'SearchTablesByLFTagsRequest' },
)

export const SyntheticStartQueryPlanningRequestQueryStringSchema = t.String({ minLength: 1 })

export const StartQueryPlanningRequestSchema = t.Object(
  {
    QueryPlanningContext: t.Intersect([QueryPlanningContextSchema, t.Unknown()]),
    QueryString: t.Intersect([SyntheticStartQueryPlanningRequestQueryStringSchema, t.Unknown()]),
  },
  { title: 'StartQueryPlanningRequest' },
)

export const TransactionTypeSchema = t.UnionEnum(['READ_AND_WRITE', 'READ_ONLY'], {
  default: undefined,
})

export const StartTransactionRequestSchema = t.Object(
  { TransactionType: t.Optional(t.Intersect([TransactionTypeSchema, t.Unknown()])) },
  { title: 'StartTransactionRequest' },
)

export const StorageOptimizerConfigKeySchema = t.String()

export const StorageOptimizerConfigMapSchema = t.Record(t.String(), StorageOptimizerConfigSchema)

export const UpdateDataCellsFilterRequestSchema = t.Object(
  { TableData: t.Intersect([DataCellsFilterSchema, t.Unknown()]) },
  { title: 'UpdateDataCellsFilterRequest' },
)

export const UpdateLFTagRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    TagKey: t.Intersect([LFTagKeySchema, t.Unknown()]),
    TagValuesToDelete: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
    TagValuesToAdd: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  { title: 'UpdateLFTagRequest' },
)

export const UpdateResourceRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ResourceArnStringSchema, t.Unknown()]),
    WithFederation: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateResourceRequest' },
)

export const WriteOperationListSchema = t.Array(WriteOperationSchema, {
  minItems: 1,
  maxItems: 100,
})

export const UpdateTableObjectsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    WriteOperations: t.Intersect([WriteOperationListSchema, t.Unknown()]),
  },
  { title: 'UpdateTableObjectsRequest' },
)

export const UpdateTableStorageOptimizerRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    StorageOptimizerConfig: t.Intersect([StorageOptimizerConfigMapSchema, t.Unknown()]),
  },
  { title: 'UpdateTableStorageOptimizerRequest' },
)
