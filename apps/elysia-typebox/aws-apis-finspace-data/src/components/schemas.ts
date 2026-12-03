import { t } from 'elysia'

export const StatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const AssociateUserToPermissionGroupResponseSchema = t.Object({
  statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const DatasetIdSchema = t.String({
  minLength: 1,
  maxLength: 26,
  description: 'ID for a given Dataset',
})

export const ChangesetIdSchema = t.String({
  minLength: 1,
  maxLength: 26,
  description: 'ID used to identify a Changeset',
})

export const CreateChangesetResponseSchema = t.Object(
  {
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    changesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
  },
  { description: 'The response from a CreateChangeset operation.' },
)

export const StringMapValueSchema = t.String({ pattern: '[\\s\\S]*\\S[\\s\\S]*', maxLength: 1000 })

export const LimitExceededExceptionSchema = t.Unknown()

export const DataViewIdSchema = t.String({
  minLength: 1,
  maxLength: 26,
  description: 'DataView ID',
})

export const CreateDataViewResponseSchema = t.Object(
  {
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    dataViewId: t.Optional(t.Intersect([DataViewIdSchema, t.Unknown()])),
  },
  { description: 'Response for creating a data view.' },
)

export const StringValueLength1to255Schema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
  description: '1 - 255 character String',
})

export const DataViewDestinationTypeSchema = t.String({ description: 'DataView Destination Type' })

export const ExportFileFormatSchema = t.UnionEnum(['PARQUET', 'DELIMITED_TEXT'], {
  description: 'Data View Export File Format',
  default: undefined,
})

export const S3DestinationFormatOptionsSchema = t.Record(t.String(), StringMapValueSchema)

export const CreateDatasetResponseSchema = t.Object(
  { datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])) },
  { description: 'The response from a CreateDataset operation' },
)

export const OwnerNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 250,
  description: '1 - 250 character String',
})

export const PhoneNumberSchema = t.String({
  pattern: '^[\\+0-9\\#\\,\\(][\\+0-9\\-\\.\\/\\(\\)\\,\\#\\s]+$',
  minLength: 10,
  maxLength: 20,
  description: 'PhoneNumber of Dataset Owner',
})

export const EmailSchema = t.String({
  pattern: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,4}',
  minLength: 4,
  maxLength: 320,
})

export const PermissionGroupIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 })

export const StringValueLength1to250Schema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 250,
  description: '1 - 250 character String',
})

export const ResourcePermissionSchema = t.Object(
  { permission: t.Optional(t.Intersect([StringValueLength1to250Schema, t.Unknown()])) },
  {
    description:
      '<p>Resource permission for a dataset. When you create a dataset, all the other members of the same user group inherit access to the dataset. You can only create a dataset if your user group has application permission for Create Datasets.</p> <p>The following is a list of valid dataset permissions that you can apply: </p> <ul> <li> <p> <code>ViewDatasetDetails</code> </p> </li> <li> <p> <code>ReadDatasetDetails</code> </p> </li> <li> <p> <code>AddDatasetData</code> </p> </li> <li> <p> <code>CreateDataView</code> </p> </li> <li> <p> <code>EditDatasetMetadata</code> </p> </li> <li> <p> <code>DeleteDataset</code> </p> </li> </ul> <p>For more information on the dataset permissions, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/managing-user-permissions.html#supported-dataset-permissions">Supported Dataset Permissions</a> in the FinSpace User Guide.</p>',
  },
)

export const ResourcePermissionsListSchema = t.Array(ResourcePermissionSchema, {
  description: 'List of Resource Permissions',
})

export const ColumnDataTypeSchema = t.UnionEnum(
  [
    'STRING',
    'CHAR',
    'INTEGER',
    'TINYINT',
    'SMALLINT',
    'BIGINT',
    'FLOAT',
    'DOUBLE',
    'DATE',
    'DATETIME',
    'BOOLEAN',
    'BINARY',
  ],
  { description: 'Data type of a column.', default: undefined },
)

export const ColumnNameSchema = t.String({
  pattern: '.*\\S.*',
  maxLength: 126,
  description: 'Column Name',
})

export const ColumnDescriptionSchema = t.String({
  pattern: '[\\s\\S]*',
  maxLength: 512,
  description: 'Column Description',
})

export const ColumnDefinitionSchema = t.Object(
  {
    dataType: t.Optional(t.Intersect([ColumnDataTypeSchema, t.Unknown()])),
    columnName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    columnDescription: t.Optional(t.Intersect([ColumnDescriptionSchema, t.Unknown()])),
  },
  { description: 'The definition of a column in a tabular Dataset.' },
)

export const ColumnListSchema = t.Array(ColumnDefinitionSchema, {
  description: 'List of Column Definitions',
})

export const ColumnNameListSchema = t.Array(ColumnNameSchema, {
  description: 'List of Column Names',
})

export const SchemaDefinitionSchema = t.Object(
  {
    columns: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    primaryKeyColumns: t.Optional(t.Intersect([ColumnNameListSchema, t.Unknown()])),
  },
  { description: 'Definition for a schema on a tabular Dataset.' },
)

export const CreatePermissionGroupResponseSchema = t.Object({
  permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
})

export const ApplicationPermissionSchema = t.UnionEnum(
  [
    'CreateDataset',
    'ManageClusters',
    'ManageUsersAndGroups',
    'ManageAttributeSets',
    'ViewAuditData',
    'AccessNotebooks',
    'GetTemporaryCredentials',
  ],
  { default: undefined },
)

export const UserIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 })

export const CreateUserResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
})

export const DeleteDatasetResponseSchema = t.Object(
  { datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])) },
  { description: 'The response from an DeleteDataset operation' },
)

export const DeletePermissionGroupResponseSchema = t.Object({
  permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
})

export const DisableUserResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
})

export const DisassociateUserFromPermissionGroupResponseSchema = t.Object({
  statusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const EnableUserResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
})

export const ChangesetArnSchema = t.String({ description: 'Arn for a given Changeset' })

export const ChangeTypeSchema = t.UnionEnum(['REPLACE', 'APPEND', 'MODIFY'], {
  description: 'Indicates how the given change will be applied to the dataset.',
  default: undefined,
})

export const SourceParamsSchema = t.Record(t.String(), StringMapValueSchema, {
  description: 'Source Parameters of a Changeset',
})

export const FormatParamsSchema = t.Record(t.String(), StringMapValueSchema, {
  description: 'Format Parameters of a Changeset',
})

export const TimestampEpochSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'Milliseconds since UTC epoch',
})

export const IngestionStatusSchema = t.UnionEnum(
  ['PENDING', 'FAILED', 'SUCCESS', 'RUNNING', 'STOP_REQUESTED'],
  {
    description: 'Status of the ingestion process returned from scheduler service.',
    default: undefined,
  },
)

export const ErrorMessageSchema = t.String({
  maxLength: 1000,
  description: 'Changeset Error Message',
})

export const ErrorCategorySchema = t.UnionEnum(
  [
    'VALIDATION',
    'SERVICE_QUOTA_EXCEEDED',
    'ACCESS_DENIED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INTERNAL_SERVICE_EXCEPTION',
    'CANCELLED',
    'USER_RECOVERABLE',
  ],
  { description: 'Changeset Error Category', default: undefined },
)

export const ChangesetErrorInfoSchema = t.Object(
  {
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    errorCategory: t.Optional(t.Intersect([ErrorCategorySchema, t.Unknown()])),
  },
  { description: 'The structure with error messages.' },
)

export const GetChangesetResponseSchema = t.Object(
  {
    changesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
    changesetArn: t.Optional(t.Intersect([ChangesetArnSchema, t.Unknown()])),
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    changeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    sourceParams: t.Optional(t.Intersect([SourceParamsSchema, t.Unknown()])),
    formatParams: t.Optional(t.Intersect([FormatParamsSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([IngestionStatusSchema, t.Unknown()])),
    errorInfo: t.Optional(t.Intersect([ChangesetErrorInfoSchema, t.Unknown()])),
    activeUntilTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    activeFromTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    updatesChangesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
    updatedByChangesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
  },
  { description: 'The response from a describe changeset operation' },
)

export const BooleanSchema = t.Boolean({ description: 'Common Boolean data type' })

export const PartitionColumnListSchema = t.Array(StringValueLength1to255Schema, {
  description: 'DataView Partition Column List',
})

export const DataViewErrorInfoSchema = t.Object(
  {
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    errorCategory: t.Optional(t.Intersect([ErrorCategorySchema, t.Unknown()])),
  },
  { description: 'The structure with error messages.' },
)

export const SortColumnListSchema = t.Array(StringValueLength1to255Schema, {
  description: 'DataView Sort Column List',
})

export const DataViewArnSchema = t.String({ description: 'Arn of a DataView' })

export const DataViewDestinationTypeParamsSchema = t.Object(
  {
    destinationType: t.Intersect([DataViewDestinationTypeSchema, t.Unknown()]),
    s3DestinationExportFileFormat: t.Optional(t.Intersect([ExportFileFormatSchema, t.Unknown()])),
    s3DestinationExportFileFormatOptions: t.Optional(
      t.Intersect([S3DestinationFormatOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Structure for the Dataview destination type parameters.' },
)

export const DataViewStatusSchema = t.UnionEnum(
  [
    'RUNNING',
    'STARTING',
    'FAILED',
    'CANCELLED',
    'TIMEOUT',
    'SUCCESS',
    'PENDING',
    'FAILED_CLEANUP_FAILED',
  ],
  { description: 'Status of a DataView', default: undefined },
)

export const GetDataViewResponseSchema = t.Object(
  {
    autoUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    partitionColumns: t.Optional(t.Intersect([PartitionColumnListSchema, t.Unknown()])),
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    asOfTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    errorInfo: t.Optional(t.Intersect([DataViewErrorInfoSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    sortColumns: t.Optional(t.Intersect([SortColumnListSchema, t.Unknown()])),
    dataViewId: t.Optional(t.Intersect([DataViewIdSchema, t.Unknown()])),
    dataViewArn: t.Optional(t.Intersect([DataViewArnSchema, t.Unknown()])),
    destinationTypeParams: t.Optional(
      t.Intersect([DataViewDestinationTypeParamsSchema, t.Unknown()]),
    ),
    status: t.Optional(t.Intersect([DataViewStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Response from retrieving a dataview, which includes details on the target database and table name',
  },
)

export const DatasetArnSchema = t.String({ description: 'Arn of a Dataset' })

export const DatasetTitleSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
  description: 'Title for a given Dataset',
})

export const DatasetKindSchema = t.UnionEnum(['TABULAR', 'NON_TABULAR'], {
  description: 'Dataset Kind',
  default: undefined,
})

export const DatasetDescriptionSchema = t.String({
  pattern: '[\\s\\S]*',
  maxLength: 1000,
  description: 'Description of a dataset',
})

export const SchemaUnionSchema = t.Object(
  { tabularSchemaConfig: t.Optional(t.Intersect([SchemaDefinitionSchema, t.Unknown()])) },
  { description: 'A union of schema types.' },
)

export const AliasStringSchema = t.String({
  pattern: '^alias\\/\\S+',
  minLength: 1,
  maxLength: 255,
})

export const DatasetStatusSchema = t.UnionEnum(['PENDING', 'FAILED', 'SUCCESS', 'RUNNING'], {
  description: 'Status of the dataset process returned from scheduler service.',
  default: undefined,
})

export const GetDatasetResponseSchema = t.Object(
  {
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    datasetTitle: t.Optional(t.Intersect([DatasetTitleSchema, t.Unknown()])),
    kind: t.Optional(t.Intersect([DatasetKindSchema, t.Unknown()])),
    datasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    schemaDefinition: t.Optional(t.Intersect([SchemaUnionSchema, t.Unknown()])),
    alias: t.Optional(t.Intersect([AliasStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
  },
  { description: 'Response for the GetDataset operation' },
)

export const AccessKeyIdSchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export const SecretAccessKeySchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 1000,
})

export const SessionTokenSchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 1000,
})

export const AwsCredentialsSchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([AccessKeyIdSchema, t.Unknown()])),
    secretAccessKey: t.Optional(t.Intersect([SecretAccessKeySchema, t.Unknown()])),
    sessionToken: t.Optional(t.Intersect([SessionTokenSchema, t.Unknown()])),
    expiration: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  },
  {
    description: ' The credentials required to access the external Dataview from the S3 location.',
  },
)

export const S3BucketNameSchema = t.String({ pattern: '^.*\\S.*$', minLength: 1, maxLength: 63 })

export const S3KeySchema = t.String({ pattern: '^.*\\S.*$', minLength: 1, maxLength: 1024 })

export const S3LocationSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'The location of an external Dataview in an S3 bucket.' },
)

export const GetExternalDataViewAccessDetailsResponseSchema = t.Object({
  credentials: t.Optional(t.Intersect([AwsCredentialsSchema, t.Unknown()])),
  s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
})

export const PermissionGroupNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
})

export const PermissionGroupDescriptionSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4000,
})

export const ApplicationPermissionListSchema = t.Array(ApplicationPermissionSchema)

export const PermissionGroupMembershipStatusSchema = t.UnionEnum(
  ['ADDITION_IN_PROGRESS', 'ADDITION_SUCCESS', 'REMOVAL_IN_PROGRESS'],
  { default: undefined },
)

export const PermissionGroupSchema = t.Object(
  {
    permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([PermissionGroupNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([PermissionGroupDescriptionSchema, t.Unknown()])),
    applicationPermissions: t.Optional(t.Intersect([ApplicationPermissionListSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    membershipStatus: t.Optional(t.Intersect([PermissionGroupMembershipStatusSchema, t.Unknown()])),
  },
  { description: 'The structure for a permission group.' },
)

export const GetPermissionGroupResponseSchema = t.Object({
  permissionGroup: t.Optional(PermissionGroupSchema),
})

export const StringValueLength1to2552Schema = t.String({ minLength: 1, maxLength: 255 })

export const StringValueMaxLength1000Schema = t.String({ maxLength: 1000 })

export const CredentialsSchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([StringValueLength1to2552Schema, t.Unknown()])),
    secretAccessKey: t.Optional(t.Intersect([StringValueMaxLength1000Schema, t.Unknown()])),
    sessionToken: t.Optional(t.Intersect([StringValueMaxLength1000Schema, t.Unknown()])),
  },
  { description: 'Short term API credentials.' },
)

export const SessionDurationSchema = t.Integer({ minimum: 60, maximum: 720 })

export const GetProgrammaticAccessCredentialsResponseSchema = t.Object(
  {
    credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
    durationInMinutes: t.Optional(t.Intersect([SessionDurationSchema, t.Unknown()])),
  },
  { description: 'Response for GetProgrammaticAccessCredentials operation' },
)

export const UserStatusSchema = t.UnionEnum(['CREATING', 'ENABLED', 'DISABLED'], {
  default: undefined,
})

export const FirstNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 50 })

export const LastNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 50 })

export const UserTypeSchema = t.UnionEnum(['SUPER_USER', 'APP_USER'], { default: undefined })

export const ApiAccessSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const RoleArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const GetUserResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
  firstName: t.Optional(t.Intersect([FirstNameSchema, t.Unknown()])),
  lastName: t.Optional(t.Intersect([LastNameSchema, t.Unknown()])),
  emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
  apiAccess: t.Optional(t.Intersect([ApiAccessSchema, t.Unknown()])),
  apiAccessPrincipalArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  lastEnabledTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  lastDisabledTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  lastLoginTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
})

export const StringValueLength1to1024Schema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export const StringValueLength1to63Schema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 63,
})

export const GetWorkingLocationResponseSchema = t.Object({
  s3Uri: t.Optional(t.Intersect([StringValueLength1to1024Schema, t.Unknown()])),
  s3Path: t.Optional(t.Intersect([StringValueLength1to1024Schema, t.Unknown()])),
  s3Bucket: t.Optional(t.Intersect([StringValueLength1to63Schema, t.Unknown()])),
})

export const ChangesetSummarySchema = t.Object(
  {
    changesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
    changesetArn: t.Optional(t.Intersect([ChangesetArnSchema, t.Unknown()])),
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    changeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    sourceParams: t.Optional(t.Intersect([SourceParamsSchema, t.Unknown()])),
    formatParams: t.Optional(t.Intersect([FormatParamsSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([IngestionStatusSchema, t.Unknown()])),
    errorInfo: t.Optional(t.Intersect([ChangesetErrorInfoSchema, t.Unknown()])),
    activeUntilTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    activeFromTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    updatesChangesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
    updatedByChangesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
  },
  { description: 'A Changeset is unit of data in a Dataset.' },
)

export const ChangesetListSchema = t.Array(ChangesetSummarySchema, {
  description: 'List of Changeset Summaries',
})

export const PaginationTokenSchema = t.String()

export const ListChangesetsResponseSchema = t.Object(
  {
    changesets: t.Optional(t.Intersect([ChangesetListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Response to ListChangesetsResponse. This returns a list of dataset changesets that match the query criteria.',
  },
)

export const DataViewSummarySchema = t.Object(
  {
    dataViewId: t.Optional(t.Intersect([DataViewIdSchema, t.Unknown()])),
    dataViewArn: t.Optional(t.Intersect([DataViewArnSchema, t.Unknown()])),
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    asOfTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    partitionColumns: t.Optional(t.Intersect([PartitionColumnListSchema, t.Unknown()])),
    sortColumns: t.Optional(t.Intersect([SortColumnListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DataViewStatusSchema, t.Unknown()])),
    errorInfo: t.Optional(t.Intersect([DataViewErrorInfoSchema, t.Unknown()])),
    destinationTypeProperties: t.Optional(
      t.Intersect([DataViewDestinationTypeParamsSchema, t.Unknown()]),
    ),
    autoUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  },
  { description: 'Structure for the summary of a Dataview.' },
)

export const DataViewListSchema = t.Array(DataViewSummarySchema, {
  description: 'List of Data Views',
})

export const ListDataViewsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  dataViews: t.Optional(t.Intersect([DataViewListSchema, t.Unknown()])),
})

export const DatasetOwnerInfoSchema = t.Object(
  {
    name: t.Optional(t.Intersect([OwnerNameSchema, t.Unknown()])),
    phoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  },
  { description: 'A structure for Dataset owner info.' },
)

export const DatasetSchema = t.Object(
  {
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    datasetTitle: t.Optional(t.Intersect([DatasetTitleSchema, t.Unknown()])),
    kind: t.Optional(t.Intersect([DatasetKindSchema, t.Unknown()])),
    datasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])),
    ownerInfo: t.Optional(t.Intersect([DatasetOwnerInfoSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    schemaDefinition: t.Optional(t.Intersect([SchemaUnionSchema, t.Unknown()])),
    alias: t.Optional(t.Intersect([AliasStringSchema, t.Unknown()])),
  },
  { description: 'The structure for a Dataset.' },
)

export const DatasetListSchema = t.Array(DatasetSchema, {
  description: 'List of Dataset structures',
})

export const ListDatasetsResponseSchema = t.Object(
  {
    datasets: t.Optional(t.Intersect([DatasetListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'Response for the ListDatasets operation' },
)

export const PermissionGroupListSchema = t.Array(PermissionGroupSchema)

export const ListPermissionGroupsResponseSchema = t.Object({
  permissionGroups: t.Optional(t.Intersect([PermissionGroupListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PermissionGroupByUserSchema = t.Object(
  {
    permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([PermissionGroupNameSchema, t.Unknown()])),
    membershipStatus: t.Optional(t.Intersect([PermissionGroupMembershipStatusSchema, t.Unknown()])),
  },
  { description: 'The structure of a permission group associated with a user account.' },
)

export const PermissionGroupByUserListSchema = t.Array(PermissionGroupByUserSchema)

export const ListPermissionGroupsByUserResponseSchema = t.Object({
  permissionGroups: t.Optional(t.Intersect([PermissionGroupByUserListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const UserSchema = t.Object(
  {
    userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
    firstName: t.Optional(t.Intersect([FirstNameSchema, t.Unknown()])),
    lastName: t.Optional(t.Intersect([LastNameSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    apiAccess: t.Optional(t.Intersect([ApiAccessSchema, t.Unknown()])),
    apiAccessPrincipalArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastEnabledTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastDisabledTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    lastLoginTime: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
  },
  { description: 'The details of the user account.' },
)

export const UserListSchema = t.Array(UserSchema)

export const ListUsersResponseSchema = t.Object({
  users: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const UserByPermissionGroupSchema = t.Object(
  {
    userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
    firstName: t.Optional(t.Intersect([FirstNameSchema, t.Unknown()])),
    lastName: t.Optional(t.Intersect([LastNameSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    apiAccess: t.Optional(t.Intersect([ApiAccessSchema, t.Unknown()])),
    apiAccessPrincipalArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    membershipStatus: t.Optional(t.Intersect([PermissionGroupMembershipStatusSchema, t.Unknown()])),
  },
  { description: 'The structure of a user account associated with a permission group.' },
)

export const UserByPermissionGroupListSchema = t.Array(UserByPermissionGroupSchema)

export const ListUsersByPermissionGroupResponseSchema = t.Object({
  users: t.Optional(t.Intersect([UserByPermissionGroupListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const PasswordSchema = t.String({ pattern: '.*\\S.*', minLength: 8, maxLength: 20 })

export const ResetUserPasswordResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  temporaryPassword: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
})

export const UpdateChangesetResponseSchema = t.Object(
  {
    changesetId: t.Optional(t.Intersect([ChangesetIdSchema, t.Unknown()])),
    datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])),
  },
  { description: 'The response from a update changeset operation.' },
)

export const UpdateDatasetResponseSchema = t.Object(
  { datasetId: t.Optional(t.Intersect([DatasetIdSchema, t.Unknown()])) },
  { description: 'The response from an UpdateDataset operation' },
)

export const UpdatePermissionGroupResponseSchema = t.Object({
  permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
})

export const UpdateUserResponseSchema = t.Object({
  userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
})

export const ClientTokenSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
  description: 'Idempotence Token for API operations',
})

export const AssociateUserToPermissionGroupRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'AssociateUserToPermissionGroupRequest' },
)

export const CreateChangesetRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    changeType: t.Intersect([ChangeTypeSchema, t.Unknown()]),
    sourceParams: t.Intersect([SourceParamsSchema, t.Unknown()]),
    formatParams: t.Intersect([FormatParamsSchema, t.Unknown()]),
  },
  { title: 'CreateChangesetRequest', description: 'The request for a CreateChangeset operation.' },
)

export const CreateDataViewRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    autoUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    sortColumns: t.Optional(t.Intersect([SortColumnListSchema, t.Unknown()])),
    partitionColumns: t.Optional(t.Intersect([PartitionColumnListSchema, t.Unknown()])),
    asOfTimestamp: t.Optional(t.Intersect([TimestampEpochSchema, t.Unknown()])),
    destinationTypeParams: t.Intersect([DataViewDestinationTypeParamsSchema, t.Unknown()]),
  },
  { title: 'CreateDataViewRequest', description: 'Request for creating a data view.' },
)

export const PermissionGroupParamsSchema = t.Object(
  {
    permissionGroupId: t.Optional(t.Intersect([PermissionGroupIdSchema, t.Unknown()])),
    datasetPermissions: t.Optional(t.Intersect([ResourcePermissionsListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
  },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    datasetTitle: t.Intersect([DatasetTitleSchema, t.Unknown()]),
    kind: t.Intersect([DatasetKindSchema, t.Unknown()]),
    datasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])),
    ownerInfo: t.Optional(t.Intersect([DatasetOwnerInfoSchema, t.Unknown()])),
    permissionGroupParams: t.Intersect([PermissionGroupParamsSchema, t.Unknown()]),
    alias: t.Optional(t.Intersect([AliasStringSchema, t.Unknown()])),
    schemaDefinition: t.Optional(t.Intersect([SchemaUnionSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest', description: 'The request for a CreateDataset operation' },
)

export const CreatePermissionGroupRequestSchema = t.Object(
  {
    name: t.Intersect([PermissionGroupNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([PermissionGroupDescriptionSchema, t.Unknown()])),
    applicationPermissions: t.Intersect([ApplicationPermissionListSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreatePermissionGroupRequest' },
)

export const CreateUserRequestSchema = t.Object(
  {
    emailAddress: t.Intersect([EmailSchema, t.Unknown()]),
    type: t.Intersect([UserTypeSchema, t.Unknown()]),
    firstName: t.Optional(t.Intersect([FirstNameSchema, t.Unknown()])),
    lastName: t.Optional(t.Intersect([LastNameSchema, t.Unknown()])),
    ApiAccess: t.Optional(t.Intersect([ApiAccessSchema, t.Unknown()])),
    apiAccessPrincipalArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const DeleteDatasetRequestSchema = t.Object(
  {},
  { title: 'DeleteDatasetRequest', description: 'The request for a DeleteDataset operation.' },
)

export const DeletePermissionGroupRequestSchema = t.Object(
  {},
  { title: 'DeletePermissionGroupRequest' },
)

export const DisableUserRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'DisableUserRequest' },
)

export const DisassociateUserFromPermissionGroupRequestSchema = t.Object(
  {},
  { title: 'DisassociateUserFromPermissionGroupRequest' },
)

export const EnableUserRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'EnableUserRequest' },
)

export const GetChangesetRequestSchema = t.Object(
  {},
  { title: 'GetChangesetRequest', description: 'Request to describe a changeset.' },
)

export const GetDataViewRequestSchema = t.Object(
  {},
  {
    title: 'GetDataViewRequest',
    description:
      'Request for retrieving a data view detail. Grouped / accessible within a dataset by its dataset id.',
  },
)

export const GetDatasetRequestSchema = t.Object(
  {},
  { title: 'GetDatasetRequest', description: 'Request for the GetDataset operation.' },
)

export const GetExternalDataViewAccessDetailsRequestSchema = t.Object(
  {},
  { title: 'GetExternalDataViewAccessDetailsRequest' },
)

export const GetPermissionGroupRequestSchema = t.Object({}, { title: 'GetPermissionGroupRequest' })

export const IdTypeSchema = t.String({ minLength: 1, maxLength: 26 })

export const GetProgrammaticAccessCredentialsRequestSchema = t.Object(
  {},
  {
    title: 'GetProgrammaticAccessCredentialsRequest',
    description: 'Request for GetProgrammaticAccessCredentials operation',
  },
)

export const GetUserRequestSchema = t.Object({}, { title: 'GetUserRequest' })

export const LocationTypeSchema = t.UnionEnum(['INGESTION', 'SAGEMAKER'], { default: undefined })

export const GetWorkingLocationRequestSchema = t.Object(
  { locationType: t.Optional(t.Intersect([LocationTypeSchema, t.Unknown()])) },
  { title: 'GetWorkingLocationRequest' },
)

export const ResultLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListChangesetsRequestSchema = t.Object(
  {},
  {
    title: 'ListChangesetsRequest',
    description: 'Request to ListChangesetsRequest. It exposes minimal query filters.',
  },
)

export const ListDataViewsRequestSchema = t.Object(
  {},
  { title: 'ListDataViewsRequest', description: 'Request for a list data views.' },
)

export const ListDatasetsRequestSchema = t.Object(
  {},
  { title: 'ListDatasetsRequest', description: 'Request for the ListDatasets operation.' },
)

export const ListPermissionGroupsByUserRequestSchema = t.Object(
  {},
  { title: 'ListPermissionGroupsByUserRequest' },
)

export const ListPermissionGroupsRequestSchema = t.Object(
  {},
  { title: 'ListPermissionGroupsRequest' },
)

export const ListUsersByPermissionGroupRequestSchema = t.Object(
  {},
  { title: 'ListUsersByPermissionGroupRequest' },
)

export const ListUsersRequestSchema = t.Object({}, { title: 'ListUsersRequest' })

export const ResetUserPasswordRequestSchema = t.Object(
  { clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'ResetUserPasswordRequest' },
)

export const StringMapKeySchema = t.String({ pattern: '[\\s\\S]*\\S[\\s\\S]*', maxLength: 128 })

export const UpdateChangesetRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    sourceParams: t.Intersect([SourceParamsSchema, t.Unknown()]),
    formatParams: t.Intersect([FormatParamsSchema, t.Unknown()]),
  },
  { title: 'UpdateChangesetRequest', description: 'Request to update an existing changeset.' },
)

export const UpdateDatasetRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    datasetTitle: t.Intersect([DatasetTitleSchema, t.Unknown()]),
    kind: t.Intersect([DatasetKindSchema, t.Unknown()]),
    datasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])),
    alias: t.Optional(t.Intersect([AliasStringSchema, t.Unknown()])),
    schemaDefinition: t.Optional(t.Intersect([SchemaUnionSchema, t.Unknown()])),
  },
  { title: 'UpdateDatasetRequest', description: 'The request for an UpdateDataset operation' },
)

export const UpdatePermissionGroupRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([PermissionGroupNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([PermissionGroupDescriptionSchema, t.Unknown()])),
    applicationPermissions: t.Optional(t.Intersect([ApplicationPermissionListSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdatePermissionGroupRequest' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    type: t.Optional(t.Intersect([UserTypeSchema, t.Unknown()])),
    firstName: t.Optional(t.Intersect([FirstNameSchema, t.Unknown()])),
    lastName: t.Optional(t.Intersect([LastNameSchema, t.Unknown()])),
    apiAccess: t.Optional(t.Intersect([ApiAccessSchema, t.Unknown()])),
    apiAccessPrincipalArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateUserRequest' },
)
