import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StatusCodeSchema = type('number.integer')

export type StatusCode = typeof StatusCodeSchema.infer

export const AssociateUserToPermissionGroupResponseSchema = type({
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe('The returned status code of the response.'),
  ),
})

export type AssociateUserToPermissionGroupResponse =
  typeof AssociateUserToPermissionGroupResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const DatasetIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
  .describe('ID for a given Dataset')

export type DatasetId = typeof DatasetIdSchema.infer

export const ChangesetIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
  .describe('ID used to identify a Changeset')

export type ChangesetId = typeof ChangesetIdSchema.infer

export const CreateChangesetResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the FinSpace Dataset where the Changeset is created.',
    ),
  ),
  'changesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier of the Changeset that is created.'),
  ),
}).describe('The response from a CreateChangeset operation.')

export type CreateChangesetResponse = typeof CreateChangesetResponseSchema.infer

export const StringMapValueSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type StringMapValue = typeof StringMapValueSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DataViewIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
  .describe('DataView ID')

export type DataViewId = typeof DataViewIdSchema.infer

export const CreateDataViewResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier of the Dataset used for the Dataview.'),
  ),
  'dataViewId?': type(DataViewIdSchema).and(
    type('unknown').describe('The unique identifier for the created Dataview.'),
  ),
}).describe('Response for creating a data view.')

export type CreateDataViewResponse = typeof CreateDataViewResponseSchema.infer

export const StringValueLength1to255Schema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('1 - 255 character String')

export type StringValueLength1to255 = typeof StringValueLength1to255Schema.infer

export const DataViewDestinationTypeSchema = type('string').describe('DataView Destination Type')

export type DataViewDestinationType = typeof DataViewDestinationTypeSchema.infer

export const ExportFileFormatSchema = type("'PARQUET' | 'DELIMITED_TEXT'").describe(
  'Data View Export File Format',
)

export type ExportFileFormat = typeof ExportFileFormatSchema.infer

export const S3DestinationFormatOptionsSchema = type({ '[string]': StringMapValueSchema })

export type S3DestinationFormatOptions = typeof S3DestinationFormatOptionsSchema.infer

export const CreateDatasetResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier for the created Dataset.'),
  ),
}).describe('The response from a CreateDataset operation')

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const OwnerNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .describe('1 - 250 character String')

export type OwnerName = typeof OwnerNameSchema.infer

export const PhoneNumberSchema = type('string')
  .and(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .describe('PhoneNumber of Dataset Owner')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const EmailSchema = type('string')
  .and(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type Email = typeof EmailSchema.infer

export const PermissionGroupIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))

export type PermissionGroupId = typeof PermissionGroupIdSchema.infer

export const StringValueLength1to250Schema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .describe('1 - 250 character String')

export type StringValueLength1to250 = typeof StringValueLength1to250Schema.infer

export const ResourcePermissionSchema = type({
  'permission?': type(StringValueLength1to250Schema).and(
    type('unknown').describe('Permission for a resource.'),
  ),
}).describe(
  '<p>Resource permission for a dataset. When you create a dataset, all the other members of the same user group inherit access to the dataset. You can only create a dataset if your user group has application permission for Create Datasets.</p> <p>The following is a list of valid dataset permissions that you can apply: </p> <ul> <li> <p> <code>ViewDatasetDetails</code> </p> </li> <li> <p> <code>ReadDatasetDetails</code> </p> </li> <li> <p> <code>AddDatasetData</code> </p> </li> <li> <p> <code>CreateDataView</code> </p> </li> <li> <p> <code>EditDatasetMetadata</code> </p> </li> <li> <p> <code>DeleteDataset</code> </p> </li> </ul> <p>For more information on the dataset permissions, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/managing-user-permissions.html#supported-dataset-permissions">Supported Dataset Permissions</a> in the FinSpace User Guide.</p>',
)

export type ResourcePermission = typeof ResourcePermissionSchema.infer

export const ResourcePermissionsListSchema = type(ResourcePermissionSchema)
  .array()
  .describe('List of Resource Permissions')

export type ResourcePermissionsList = typeof ResourcePermissionsListSchema.infer

export const ColumnDataTypeSchema = type(
  "'STRING' | 'CHAR' | 'INTEGER' | 'TINYINT' | 'SMALLINT' | 'BIGINT' | 'FLOAT' | 'DOUBLE' | 'DATE' | 'DATETIME' | 'BOOLEAN' | 'BINARY'",
).describe('Data type of a column.')

export type ColumnDataType = typeof ColumnDataTypeSchema.infer

export const ColumnNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length <= 126 || ctx.mustBe('at most 126 characters'))
  .describe('Column Name')

export type ColumnName = typeof ColumnNameSchema.infer

export const ColumnDescriptionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('Column Description')

export type ColumnDescription = typeof ColumnDescriptionSchema.infer

export const ColumnDefinitionSchema = type({
  'dataType?': type(ColumnDataTypeSchema).and(
    type('unknown').describe(
      '<p>Data type of a column.</p> <ul> <li> <p> <code>STRING</code> – A String data type.</p> <p> <code>CHAR</code> – A char data type.</p> <p> <code>INTEGER</code> – An integer data type.</p> <p> <code>TINYINT</code> – A tinyint data type.</p> <p> <code>SMALLINT</code> – A smallint data type.</p> <p> <code>BIGINT</code> – A bigint data type.</p> <p> <code>FLOAT</code> – A float data type.</p> <p> <code>DOUBLE</code> – A double data type.</p> <p> <code>DATE</code> – A date data type.</p> <p> <code>DATETIME</code> – A datetime data type.</p> <p> <code>BOOLEAN</code> – A boolean data type.</p> <p> <code>BINARY</code> – A binary data type.</p> </li> </ul>',
    ),
  ),
  'columnName?': type(ColumnNameSchema).and(type('unknown').describe('The name of a column.')),
  'columnDescription?': type(ColumnDescriptionSchema).and(
    type('unknown').describe('Description for a column.'),
  ),
}).describe('The definition of a column in a tabular Dataset.')

export type ColumnDefinition = typeof ColumnDefinitionSchema.infer

export const ColumnListSchema = type(ColumnDefinitionSchema)
  .array()
  .describe('List of Column Definitions')

export type ColumnList = typeof ColumnListSchema.infer

export const ColumnNameListSchema = type(ColumnNameSchema).array().describe('List of Column Names')

export type ColumnNameList = typeof ColumnNameListSchema.infer

export const SchemaDefinitionSchema = type({
  'columns?': type(ColumnListSchema).and(type('unknown').describe('List of column definitions.')),
  'primaryKeyColumns?': type(ColumnNameListSchema).and(
    type('unknown').describe('List of column names used for primary key.'),
  ),
}).describe('Definition for a schema on a tabular Dataset.')

export type SchemaDefinition = typeof SchemaDefinitionSchema.infer

export const CreatePermissionGroupResponseSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the permission group.'),
  ),
})

export type CreatePermissionGroupResponse = typeof CreatePermissionGroupResponseSchema.infer

export const ApplicationPermissionSchema = type(
  "'CreateDataset' | 'ManageClusters' | 'ManageUsersAndGroups' | 'ManageAttributeSets' | 'ViewAuditData' | 'AccessNotebooks' | 'GetTemporaryCredentials'",
)

export type ApplicationPermission = typeof ApplicationPermissionSchema.infer

export const UserIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))

export type UserId = typeof UserIdSchema.infer

export const CreateUserResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the user.'),
  ),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const DeleteDatasetResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier for the deleted Dataset.'),
  ),
}).describe('The response from an DeleteDataset operation')

export type DeleteDatasetResponse = typeof DeleteDatasetResponseSchema.infer

export const DeletePermissionGroupResponseSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the deleted permission group.'),
  ),
})

export type DeletePermissionGroupResponse = typeof DeletePermissionGroupResponseSchema.infer

export const DisableUserResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the disabled user account.'),
  ),
})

export type DisableUserResponse = typeof DisableUserResponseSchema.infer

export const DisassociateUserFromPermissionGroupResponseSchema = type({
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe('The returned status code of the response.'),
  ),
})

export type DisassociateUserFromPermissionGroupResponse =
  typeof DisassociateUserFromPermissionGroupResponseSchema.infer

export const EnableUserResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the enabled user account.'),
  ),
})

export type EnableUserResponse = typeof EnableUserResponseSchema.infer

export const ChangesetArnSchema = type('string').describe('Arn for a given Changeset')

export type ChangesetArn = typeof ChangesetArnSchema.infer

export const ChangeTypeSchema = type("'REPLACE' | 'APPEND' | 'MODIFY'").describe(
  'Indicates how the given change will be applied to the dataset.',
)

export type ChangeType = typeof ChangeTypeSchema.infer

export const SourceParamsSchema = type({ '[string]': StringMapValueSchema }).describe(
  'Source Parameters of a Changeset',
)

export type SourceParams = typeof SourceParamsSchema.infer

export const FormatParamsSchema = type({ '[string]': StringMapValueSchema }).describe(
  'Format Parameters of a Changeset',
)

export type FormatParams = typeof FormatParamsSchema.infer

export const TimestampEpochSchema = type('number.integer').describe('Milliseconds since UTC epoch')

export type TimestampEpoch = typeof TimestampEpochSchema.infer

export const IngestionStatusSchema = type(
  "'PENDING' | 'FAILED' | 'SUCCESS' | 'RUNNING' | 'STOP_REQUESTED'",
).describe('Status of the ingestion process returned from scheduler service.')

export type IngestionStatus = typeof IngestionStatusSchema.infer

export const ErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Changeset Error Message')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorCategorySchema = type(
  "'VALIDATION' | 'SERVICE_QUOTA_EXCEEDED' | 'ACCESS_DENIED' | 'RESOURCE_NOT_FOUND' | 'THROTTLING' | 'INTERNAL_SERVICE_EXCEPTION' | 'CANCELLED' | 'USER_RECOVERABLE'",
).describe('Changeset Error Category')

export type ErrorCategory = typeof ErrorCategorySchema.infer

export const ChangesetErrorInfoSchema = type({
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The text of the error message.'),
  ),
  'errorCategory?': type(ErrorCategorySchema).and(
    type('unknown').describe(
      '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
    ),
  ),
}).describe('The structure with error messages.')

export type ChangesetErrorInfo = typeof ChangesetErrorInfoSchema.infer

export const GetChangesetResponseSchema = type({
  'changesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier for a Changeset.'),
  ),
  'changesetArn?': type(ChangesetArnSchema).and(
    type('unknown').describe('The ARN identifier of the Changeset.'),
  ),
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the FinSpace Dataset where the Changeset is created.',
    ),
  ),
  'changeType?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
    ),
  ),
  'sourceParams?': type(SourceParamsSchema).and(
    type('unknown').describe('Options that define the location of the data being ingested.'),
  ),
  'formatParams?': type(FormatParamsSchema).and(
    type('unknown').describe('Structure of the source file(s).'),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'status?': type(IngestionStatusSchema).and(
    type('unknown').describe('The status of Changeset creation operation.'),
  ),
  'errorInfo?': type(ChangesetErrorInfoSchema).and(
    type('unknown').describe('The structure with error messages.'),
  ),
  'activeUntilTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'activeFromTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'updatesChangesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier of the Changeset that is being updated.'),
  ),
  'updatedByChangesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier of the updated Changeset.'),
  ),
}).describe('The response from a describe changeset operation')

export type GetChangesetResponse = typeof GetChangesetResponseSchema.infer

export const BooleanSchema = type('boolean').describe('Common Boolean data type')

export type Boolean = typeof BooleanSchema.infer

export const PartitionColumnListSchema = type(StringValueLength1to255Schema)
  .array()
  .describe('DataView Partition Column List')

export type PartitionColumnList = typeof PartitionColumnListSchema.infer

export const DataViewErrorInfoSchema = type({
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The text of the error message.'),
  ),
  'errorCategory?': type(ErrorCategorySchema).and(
    type('unknown').describe(
      '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
    ),
  ),
}).describe('The structure with error messages.')

export type DataViewErrorInfo = typeof DataViewErrorInfoSchema.infer

export const SortColumnListSchema = type(StringValueLength1to255Schema)
  .array()
  .describe('DataView Sort Column List')

export type SortColumnList = typeof SortColumnListSchema.infer

export const DataViewArnSchema = type('string').describe('Arn of a DataView')

export type DataViewArn = typeof DataViewArnSchema.infer

export const DataViewDestinationTypeParamsSchema = type({
  destinationType: type(DataViewDestinationTypeSchema).and(
    type('unknown').describe(
      '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
    ),
  ),
  's3DestinationExportFileFormat?': type(ExportFileFormatSchema).and(
    type('unknown').describe(
      '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
    ),
  ),
  's3DestinationExportFileFormatOptions?': type(S3DestinationFormatOptionsSchema).and(
    type('unknown').describe(
      '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
    ),
  ),
}).describe('Structure for the Dataview destination type parameters.')

export type DataViewDestinationTypeParams = typeof DataViewDestinationTypeParamsSchema.infer

export const DataViewStatusSchema = type(
  "'RUNNING' | 'STARTING' | 'FAILED' | 'CANCELLED' | 'TIMEOUT' | 'SUCCESS' | 'PENDING' | 'FAILED_CLEANUP_FAILED'",
).describe('Status of a DataView')

export type DataViewStatus = typeof DataViewStatusSchema.infer

export const GetDataViewResponseSchema = type({
  'autoUpdate?': type(BooleanSchema).and(
    type('unknown').describe('Flag to indicate Dataview should be updated automatically.'),
  ),
  'partitionColumns?': type(PartitionColumnListSchema).and(
    type('unknown').describe('Ordered set of column names used to partition data.'),
  ),
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier for the Dataset used in the Dataview.'),
  ),
  'asOfTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'errorInfo?': type(DataViewErrorInfoSchema).and(
    type('unknown').describe('Information about an error that occurred for the Dataview.'),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'sortColumns?': type(SortColumnListSchema).and(
    type('unknown').describe('Columns to be used for sorting the data.'),
  ),
  'dataViewId?': type(DataViewIdSchema).and(
    type('unknown').describe('The unique identifier for the Dataview.'),
  ),
  'dataViewArn?': type(DataViewArnSchema).and(
    type('unknown').describe('The ARN identifier of the Dataview.'),
  ),
  'destinationTypeParams?': type(DataViewDestinationTypeParamsSchema).and(
    type('unknown').describe('Options that define the destination type for the Dataview.'),
  ),
  'status?': type(DataViewStatusSchema).and(
    type('unknown').describe(
      '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Response from retrieving a dataview, which includes details on the target database and table name',
)

export type GetDataViewResponse = typeof GetDataViewResponseSchema.infer

export const DatasetArnSchema = type('string').describe('Arn of a Dataset')

export type DatasetArn = typeof DatasetArnSchema.infer

export const DatasetTitleSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Title for a given Dataset')

export type DatasetTitle = typeof DatasetTitleSchema.infer

export const DatasetKindSchema = type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind')

export type DatasetKind = typeof DatasetKindSchema.infer

export const DatasetDescriptionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .describe('Description of a dataset')

export type DatasetDescription = typeof DatasetDescriptionSchema.infer

export const SchemaUnionSchema = type({
  'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
    type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
  ),
}).describe('A union of schema types.')

export type SchemaUnion = typeof SchemaUnionSchema.infer

export const AliasStringSchema = type('string')
  .and(/^alias\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AliasString = typeof AliasStringSchema.infer

export const DatasetStatusSchema = type("'PENDING' | 'FAILED' | 'SUCCESS' | 'RUNNING'").describe(
  'Status of the dataset process returned from scheduler service.',
)

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const GetDatasetResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier for a Dataset.'),
  ),
  'datasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe('The ARN identifier of the Dataset.'),
  ),
  'datasetTitle?': type(DatasetTitleSchema).and(
    type('unknown').describe('Display title for a Dataset.'),
  ),
  'kind?': type(DatasetKindSchema).and(
    type('unknown').describe(
      '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
    ),
  ),
  'datasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe('A description of the Dataset.'),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'schemaDefinition?': type(SchemaUnionSchema).and(
    type('unknown').describe('Definition for a schema on a tabular Dataset.'),
  ),
  'alias?': type(AliasStringSchema).and(
    type('unknown').describe('The unique resource identifier for a Dataset.'),
  ),
  'status?': type(DatasetStatusSchema).and(
    type('unknown').describe(
      '<p>Status of the Dataset creation.</p> <ul> <li> <p> <code>PENDING</code> – Dataset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Dataset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Dataset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Dataset creation is running.</p> </li> </ul>',
    ),
  ),
}).describe('Response for the GetDataset operation')

export type GetDatasetResponse = typeof GetDatasetResponseSchema.infer

export const AccessKeyIdSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AccessKeyId = typeof AccessKeyIdSchema.infer

export const SecretAccessKeySchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SecretAccessKey = typeof SecretAccessKeySchema.infer

export const SessionTokenSchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SessionToken = typeof SessionTokenSchema.infer

export const AwsCredentialsSchema = type({
  'accessKeyId?': type(AccessKeyIdSchema).and(
    type('unknown').describe(' The unique identifier for the security credentials.'),
  ),
  'secretAccessKey?': type(SecretAccessKeySchema).and(
    type('unknown').describe(' The secret access key that can be used to sign requests.'),
  ),
  'sessionToken?': type(SessionTokenSchema).and(
    type('unknown').describe(' The token that users must pass to use the credentials.'),
  ),
  'expiration?': type(TimestampEpochSchema).and(
    type('unknown').describe(' The Epoch time when the current credentials expire.'),
  ),
}).describe(' The credentials required to access the external Dataview from the S3 location.')

export type AwsCredentials = typeof AwsCredentialsSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^.*\S.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeySchema = type('string')
  .and(/^.*\S.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3LocationSchema = type({
  bucket: type(S3BucketNameSchema).and(type('unknown').describe(' The name of the S3 bucket.')),
  key: type(S3KeySchema).and(
    type('unknown').describe(
      ' The path of the folder, within the S3 bucket that contains the Dataset.',
    ),
  ),
}).describe('The location of an external Dataview in an S3 bucket.')

export type S3Location = typeof S3LocationSchema.infer

export const GetExternalDataViewAccessDetailsResponseSchema = type({
  'credentials?': type(AwsCredentialsSchema).and(
    type('unknown').describe(
      'The credentials required to access the external Dataview from the S3 location.',
    ),
  ),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location where the external Dataview is stored.'),
  ),
})

export type GetExternalDataViewAccessDetailsResponse =
  typeof GetExternalDataViewAccessDetailsResponseSchema.infer

export const PermissionGroupNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type PermissionGroupName = typeof PermissionGroupNameSchema.infer

export const PermissionGroupDescriptionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))

export type PermissionGroupDescription = typeof PermissionGroupDescriptionSchema.infer

export const ApplicationPermissionListSchema = type(ApplicationPermissionSchema).array()

export type ApplicationPermissionList = typeof ApplicationPermissionListSchema.infer

export const PermissionGroupMembershipStatusSchema = type(
  "'ADDITION_IN_PROGRESS' | 'ADDITION_SUCCESS' | 'REMOVAL_IN_PROGRESS'",
)

export type PermissionGroupMembershipStatus = typeof PermissionGroupMembershipStatusSchema.infer

export const PermissionGroupSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe(' The unique identifier for the permission group.'),
  ),
  'name?': type(PermissionGroupNameSchema).and(
    type('unknown').describe('The name of the permission group.'),
  ),
  'description?': type(PermissionGroupDescriptionSchema).and(
    type('unknown').describe(' A brief description for the permission group.'),
  ),
  'applicationPermissions?': type(ApplicationPermissionListSchema).and(
    type('unknown').describe(
      "<p>Indicates the permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
    ),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the group was created in FinSpace. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the permission group was updated. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'membershipStatus?': type(PermissionGroupMembershipStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
    ),
  ),
}).describe('The structure for a permission group.')

export type PermissionGroup = typeof PermissionGroupSchema.infer

export const GetPermissionGroupResponseSchema = type({ 'permissionGroup?': PermissionGroupSchema })

export type GetPermissionGroupResponse = typeof GetPermissionGroupResponseSchema.infer

export const StringValueLength1to2552Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type StringValueLength1to2552 = typeof StringValueLength1to2552Schema.infer

export const StringValueMaxLength1000Schema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type StringValueMaxLength1000 = typeof StringValueMaxLength1000Schema.infer

export const CredentialsSchema = type({
  'accessKeyId?': type(StringValueLength1to2552Schema).and(
    type('unknown').describe('The access key identifier.'),
  ),
  'secretAccessKey?': type(StringValueMaxLength1000Schema).and(
    type('unknown').describe('The access key.'),
  ),
  'sessionToken?': type(StringValueMaxLength1000Schema).and(
    type('unknown').describe('The session token.'),
  ),
}).describe('Short term API credentials.')

export type Credentials = typeof CredentialsSchema.infer

export const SessionDurationSchema = type('number.integer >= 60 & number.integer <= 720')

export type SessionDuration = typeof SessionDurationSchema.infer

export const GetProgrammaticAccessCredentialsResponseSchema = type({
  'credentials?': type(CredentialsSchema).and(
    type('unknown').describe('Returns the programmatic credentials.'),
  ),
  'durationInMinutes?': type(SessionDurationSchema).and(
    type('unknown').describe('Returns the duration in which the credentials will remain valid.'),
  ),
}).describe('Response for GetProgrammaticAccessCredentials operation')

export type GetProgrammaticAccessCredentialsResponse =
  typeof GetProgrammaticAccessCredentialsResponseSchema.infer

export const UserStatusSchema = type("'CREATING' | 'ENABLED' | 'DISABLED'")

export type UserStatus = typeof UserStatusSchema.infer

export const FirstNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type FirstName = typeof FirstNameSchema.infer

export const LastNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type LastName = typeof LastNameSchema.infer

export const UserTypeSchema = type("'SUPER_USER' | 'APP_USER'")

export type UserType = typeof UserTypeSchema.infer

export const ApiAccessSchema = type("'ENABLED' | 'DISABLED'")

export type ApiAccess = typeof ApiAccessSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const GetUserResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the user account that is retrieved.'),
  ),
  'status?': type(UserStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
    ),
  ),
  'firstName?': type(FirstNameSchema).and(type('unknown').describe('The first name of the user.')),
  'lastName?': type(LastNameSchema).and(type('unknown').describe('The last name of the user.')),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe('The email address that is associated with the user.'),
  ),
  'type?': type(UserTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of user. </p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> </ul> <ul> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
    ),
  ),
  'apiAccess?': type(ApiAccessSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations. </p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
    ),
  ),
  'apiAccessPrincipalArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
    ),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'lastEnabledTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds.',
    ),
  ),
  'lastDisabledTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds.',
    ),
  ),
  'lastLoginTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds.',
    ),
  ),
})

export type GetUserResponse = typeof GetUserResponseSchema.infer

export const StringValueLength1to1024Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type StringValueLength1to1024 = typeof StringValueLength1to1024Schema.infer

export const StringValueLength1to63Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type StringValueLength1to63 = typeof StringValueLength1to63Schema.infer

export const GetWorkingLocationResponseSchema = type({
  's3Uri?': type(StringValueLength1to1024Schema).and(
    type('unknown').describe('Returns the Amazon S3 URI for the working location.'),
  ),
  's3Path?': type(StringValueLength1to1024Schema).and(
    type('unknown').describe('Returns the Amazon S3 Path for the working location.'),
  ),
  's3Bucket?': type(StringValueLength1to63Schema).and(
    type('unknown').describe('Returns the Amazon S3 bucket name for the working location.'),
  ),
})

export type GetWorkingLocationResponse = typeof GetWorkingLocationResponseSchema.infer

export const ChangesetSummarySchema = type({
  'changesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier for a Changeset.'),
  ),
  'changesetArn?': type(ChangesetArnSchema).and(
    type('unknown').describe('The ARN identifier of the Changeset.'),
  ),
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
    ),
  ),
  'changeType?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
    ),
  ),
  'sourceParams?': type(SourceParamsSchema).and(
    type('unknown').describe('Options that define the location of the data being ingested.'),
  ),
  'formatParams?': type(FormatParamsSchema).and(
    type('unknown').describe('Options that define the structure of the source file(s).'),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'status?': type(IngestionStatusSchema).and(
    type('unknown').describe(
      '<p>Status of the Changeset ingestion.</p> <ul> <li> <p> <code>PENDING</code> – Changeset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Changeset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Changeset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Changeset creation is running.</p> </li> <li> <p> <code>STOP_REQUESTED</code> – User requested Changeset creation to stop.</p> </li> </ul>',
    ),
  ),
  'errorInfo?': type(ChangesetErrorInfoSchema).and(
    type('unknown').describe('The structure with error messages.'),
  ),
  'activeUntilTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'activeFromTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'updatesChangesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier of the Changeset that is updated.'),
  ),
  'updatedByChangesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier of the updated Changeset.'),
  ),
}).describe('A Changeset is unit of data in a Dataset.')

export type ChangesetSummary = typeof ChangesetSummarySchema.infer

export const ChangesetListSchema = type(ChangesetSummarySchema)
  .array()
  .describe('List of Changeset Summaries')

export type ChangesetList = typeof ChangesetListSchema.infer

export const PaginationTokenSchema = type('string')

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListChangesetsResponseSchema = type({
  'changesets?': type(ChangesetListSchema).and(
    type('unknown').describe('List of Changesets found.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
}).describe(
  'Response to ListChangesetsResponse. This returns a list of dataset changesets that match the query criteria.',
)

export type ListChangesetsResponse = typeof ListChangesetsResponseSchema.infer

export const DataViewSummarySchema = type({
  'dataViewId?': type(DataViewIdSchema).and(
    type('unknown').describe('The unique identifier for the Dataview.'),
  ),
  'dataViewArn?': type(DataViewArnSchema).and(
    type('unknown').describe('The ARN identifier of the Dataview.'),
  ),
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('Th unique identifier for the Dataview Dataset.'),
  ),
  'asOfTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'partitionColumns?': type(PartitionColumnListSchema).and(
    type('unknown').describe('Ordered set of column names used to partition data.'),
  ),
  'sortColumns?': type(SortColumnListSchema).and(
    type('unknown').describe('Columns to be used for sorting the data.'),
  ),
  'status?': type(DataViewStatusSchema).and(
    type('unknown').describe(
      '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
    ),
  ),
  'errorInfo?': type(DataViewErrorInfoSchema).and(
    type('unknown').describe('The structure with error messages.'),
  ),
  'destinationTypeProperties?': type(DataViewDestinationTypeParamsSchema).and(
    type('unknown').describe('Information about the Dataview destination.'),
  ),
  'autoUpdate?': type(BooleanSchema).and(
    type('unknown').describe('The flag to indicate Dataview should be updated automatically.'),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
}).describe('Structure for the summary of a Dataview.')

export type DataViewSummary = typeof DataViewSummarySchema.infer

export const DataViewListSchema = type(DataViewSummarySchema).array().describe('List of Data Views')

export type DataViewList = typeof DataViewListSchema.infer

export const ListDataViewsResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
  'dataViews?': type(DataViewListSchema).and(type('unknown').describe('A list of Dataviews.')),
})

export type ListDataViewsResponse = typeof ListDataViewsResponseSchema.infer

export const DatasetOwnerInfoSchema = type({
  'name?': type(OwnerNameSchema).and(type('unknown').describe('The name of the Dataset owner.')),
  'phoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('Phone number for the Dataset owner.'),
  ),
  'email?': type(EmailSchema).and(type('unknown').describe('Email address for the Dataset owner.')),
}).describe('A structure for Dataset owner info.')

export type DatasetOwnerInfo = typeof DatasetOwnerInfoSchema.infer

export const DatasetSchema = type({
  'datasetId?': type(DatasetIdSchema).and(type('unknown').describe('An identifier for a Dataset.')),
  'datasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe('The ARN identifier of the Dataset.'),
  ),
  'datasetTitle?': type(DatasetTitleSchema).and(
    type('unknown').describe('Display title for a Dataset.'),
  ),
  'kind?': type(DatasetKindSchema).and(
    type('unknown').describe(
      '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
    ),
  ),
  'datasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe('Description for a Dataset.'),
  ),
  'ownerInfo?': type(DatasetOwnerInfoSchema).and(
    type('unknown').describe('Contact information for a Dataset owner.'),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  'schemaDefinition?': type(SchemaUnionSchema).and(
    type('unknown').describe('Definition for a schema on a tabular Dataset.'),
  ),
  'alias?': type(AliasStringSchema).and(
    type('unknown').describe('The unique resource identifier for a Dataset.'),
  ),
}).describe('The structure for a Dataset.')

export type Dataset = typeof DatasetSchema.infer

export const DatasetListSchema = type(DatasetSchema).array().describe('List of Dataset structures')

export type DatasetList = typeof DatasetListSchema.infer

export const ListDatasetsResponseSchema = type({
  'datasets?': type(DatasetListSchema).and(type('unknown').describe('List of Datasets.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
}).describe('Response for the ListDatasets operation')

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const PermissionGroupListSchema = type(PermissionGroupSchema).array()

export type PermissionGroupList = typeof PermissionGroupListSchema.infer

export const ListPermissionGroupsResponseSchema = type({
  'permissionGroups?': type(PermissionGroupListSchema).and(
    type('unknown').describe('A list of all the permission groups.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
})

export type ListPermissionGroupsResponse = typeof ListPermissionGroupsResponseSchema.infer

export const PermissionGroupByUserSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the permission group.'),
  ),
  'name?': type(PermissionGroupNameSchema).and(
    type('unknown').describe('The name of the permission group.'),
  ),
  'membershipStatus?': type(PermissionGroupMembershipStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
    ),
  ),
}).describe('The structure of a permission group associated with a user account.')

export type PermissionGroupByUser = typeof PermissionGroupByUserSchema.infer

export const PermissionGroupByUserListSchema = type(PermissionGroupByUserSchema).array()

export type PermissionGroupByUserList = typeof PermissionGroupByUserListSchema.infer

export const ListPermissionGroupsByUserResponseSchema = type({
  'permissionGroups?': type(PermissionGroupByUserListSchema).and(
    type('unknown').describe('A list of returned permission groups.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
})

export type ListPermissionGroupsByUserResponse =
  typeof ListPermissionGroupsByUserResponseSchema.infer

export const UserSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the user.'),
  ),
  'status?': type(UserStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
    ),
  ),
  'firstName?': type(FirstNameSchema).and(type('unknown').describe('The first name of the user.')),
  'lastName?': type(LastNameSchema).and(type('unknown').describe(' The last name of the user.')),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address of the user. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
    ),
  ),
  'type?': type(UserTypeSchema).and(
    type('unknown').describe(
      '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
    ),
  ),
  'apiAccess?': type(ApiAccessSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
    ),
  ),
  'apiAccessPrincipalArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
    ),
  ),
  'createTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'lastEnabledTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      ' Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'lastDisabledTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
    ),
  ),
  'lastModifiedTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds. ',
    ),
  ),
  'lastLoginTime?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds. ',
    ),
  ),
}).describe('The details of the user account.')

export type User = typeof UserSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserList = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'users?': type(UserListSchema).and(type('unknown').describe('A list of all the user accounts.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const UserByPermissionGroupSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier for the user.'),
  ),
  'status?': type(UserStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
    ),
  ),
  'firstName?': type(FirstNameSchema).and(type('unknown').describe('The first name of the user.')),
  'lastName?': type(LastNameSchema).and(type('unknown').describe('The last name of the user.')),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address of the user. The email address serves as a unique identifier for each user and cannot be changed after it's created.",
    ),
  ),
  'type?': type(UserTypeSchema).and(
    type('unknown').describe(
      '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
    ),
  ),
  'apiAccess?': type(ApiAccessSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the user can access FinSpace API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the API operations.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any API operations.</p> </li> </ul>',
    ),
  ),
  'apiAccessPrincipalArn?': type(RoleArnSchema).and(
    type('unknown').describe('The IAM ARN identifier that is attached to FinSpace API calls.'),
  ),
  'membershipStatus?': type(PermissionGroupMembershipStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
    ),
  ),
}).describe('The structure of a user account associated with a permission group.')

export type UserByPermissionGroup = typeof UserByPermissionGroupSchema.infer

export const UserByPermissionGroupListSchema = type(UserByPermissionGroupSchema).array()

export type UserByPermissionGroupList = typeof UserByPermissionGroupListSchema.infer

export const ListUsersByPermissionGroupResponseSchema = type({
  'users?': type(UserByPermissionGroupListSchema).and(
    type('unknown').describe('Lists details of all users in a specific permission group.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('A token that indicates where a results page should begin.'),
  ),
})

export type ListUsersByPermissionGroupResponse =
  typeof ListUsersByPermissionGroupResponseSchema.infer

export const PasswordSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type Password = typeof PasswordSchema.infer

export const ResetUserPasswordResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the user that a new password is generated for.',
    ),
  ),
  'temporaryPassword?': type(PasswordSchema).and(
    type('unknown').describe(
      'A randomly generated temporary password for the requested user account. This password expires in 7 days.',
    ),
  ),
})

export type ResetUserPasswordResponse = typeof ResetUserPasswordResponseSchema.infer

export const UpdateChangesetResponseSchema = type({
  'changesetId?': type(ChangesetIdSchema).and(
    type('unknown').describe('The unique identifier for the Changeset to update.'),
  ),
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
    ),
  ),
}).describe('The response from a update changeset operation.')

export type UpdateChangesetResponse = typeof UpdateChangesetResponseSchema.infer

export const UpdateDatasetResponseSchema = type({
  'datasetId?': type(DatasetIdSchema).and(
    type('unknown').describe('The unique identifier for updated Dataset.'),
  ),
}).describe('The response from an UpdateDataset operation')

export type UpdateDatasetResponse = typeof UpdateDatasetResponseSchema.infer

export const UpdatePermissionGroupResponseSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the updated permission group.'),
  ),
})

export type UpdatePermissionGroupResponse = typeof UpdatePermissionGroupResponseSchema.infer

export const UpdateUserResponseSchema = type({
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The unique identifier of the updated user account.'),
  ),
})

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const ClientTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Idempotence Token for API operations')

export type ClientToken = typeof ClientTokenSchema.infer

export const AssociateUserToPermissionGroupRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type AssociateUserToPermissionGroupRequest =
  typeof AssociateUserToPermissionGroupRequestSchema.infer

export const CreateChangesetRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
  changeType: type(ChangeTypeSchema).and(
    type('unknown').describe(
      '<p>The option to indicate how a Changeset will be applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset will be considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset will be considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
    ),
  ),
  sourceParams: type(SourceParamsSchema).and(
    type('unknown').describe(
      '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a> section.</p>',
    ),
  ),
  formatParams: type(FormatParamsSchema).and(
    type('unknown').describe(
      '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
    ),
  ),
}).describe('The request for a CreateChangeset operation.')

export type CreateChangesetRequest = typeof CreateChangesetRequestSchema.infer

export const CreateDataViewRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
  'autoUpdate?': type(BooleanSchema).and(
    type('unknown').describe('Flag to indicate Dataview should be updated automatically.'),
  ),
  'sortColumns?': type(SortColumnListSchema).and(
    type('unknown').describe('Columns to be used for sorting the data.'),
  ),
  'partitionColumns?': type(PartitionColumnListSchema).and(
    type('unknown').describe('Ordered set of column names used to partition data.'),
  ),
  'asOfTimestamp?': type(TimestampEpochSchema).and(
    type('unknown').describe(
      'Beginning time to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
    ),
  ),
  destinationTypeParams: type(DataViewDestinationTypeParamsSchema).and(
    type('unknown').describe('Options that define the destination type for the Dataview.'),
  ),
}).describe('Request for creating a data view.')

export type CreateDataViewRequest = typeof CreateDataViewRequestSchema.infer

export const PermissionGroupParamsSchema = type({
  'permissionGroupId?': type(PermissionGroupIdSchema).and(
    type('unknown').describe('The unique identifier for the <code>PermissionGroup</code>.'),
  ),
  'datasetPermissions?': type(ResourcePermissionsListSchema).and(
    type('unknown').describe('List of resource permissions.'),
  ),
}).describe(
  '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
)

export type PermissionGroupParams = typeof PermissionGroupParamsSchema.infer

export const CreateDatasetRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
  datasetTitle: type(DatasetTitleSchema).and(
    type('unknown').describe('Display title for a FinSpace Dataset.'),
  ),
  kind: type(DatasetKindSchema).and(
    type('unknown').describe(
      '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
    ),
  ),
  'datasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe('Description of a Dataset.'),
  ),
  'ownerInfo?': type(DatasetOwnerInfoSchema).and(
    type('unknown').describe('Contact information for a Dataset owner.'),
  ),
  permissionGroupParams: type(PermissionGroupParamsSchema).and(
    type('unknown').describe('Permission group parameters for Dataset permissions.'),
  ),
  'alias?': type(AliasStringSchema).and(
    type('unknown').describe('The unique resource identifier for a Dataset.'),
  ),
  'schemaDefinition?': type(SchemaUnionSchema).and(
    type('unknown').describe('Definition for a schema on a tabular Dataset.'),
  ),
}).describe('The request for a CreateDataset operation')

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const CreatePermissionGroupRequestSchema = type({
  name: type(PermissionGroupNameSchema).and(
    type('unknown').describe('The name of the permission group.'),
  ),
  'description?': type(PermissionGroupDescriptionSchema).and(
    type('unknown').describe('A brief description for the permission group.'),
  ),
  applicationPermissions: type(ApplicationPermissionListSchema).and(
    type('unknown').describe(
      "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type CreatePermissionGroupRequest = typeof CreatePermissionGroupRequestSchema.infer

export const CreateUserRequestSchema = type({
  emailAddress: type(EmailSchema).and(
    type('unknown').describe(
      "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
    ),
  ),
  type: type(UserTypeSchema).and(
    type('unknown').describe(
      '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
    ),
  ),
  'firstName?': type(FirstNameSchema).and(
    type('unknown').describe('The first name of the user that you want to register.'),
  ),
  'lastName?': type(LastNameSchema).and(
    type('unknown').describe('The last name of the user that you want to register.'),
  ),
  'ApiAccess?': type(ApiAccessSchema).and(
    type('unknown').describe(
      '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
    ),
  ),
  'apiAccessPrincipalArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const DeleteDatasetRequestSchema = type({}).describe(
  'The request for a DeleteDataset operation.',
)

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const DeletePermissionGroupRequestSchema = type({})

export type DeletePermissionGroupRequest = typeof DeletePermissionGroupRequestSchema.infer

export const DisableUserRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type DisableUserRequest = typeof DisableUserRequestSchema.infer

export const DisassociateUserFromPermissionGroupRequestSchema = type({})

export type DisassociateUserFromPermissionGroupRequest =
  typeof DisassociateUserFromPermissionGroupRequestSchema.infer

export const EnableUserRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type EnableUserRequest = typeof EnableUserRequestSchema.infer

export const GetChangesetRequestSchema = type({}).describe('Request to describe a changeset.')

export type GetChangesetRequest = typeof GetChangesetRequestSchema.infer

export const GetDataViewRequestSchema = type({}).describe(
  'Request for retrieving a data view detail. Grouped / accessible within a dataset by its dataset id.',
)

export type GetDataViewRequest = typeof GetDataViewRequestSchema.infer

export const GetDatasetRequestSchema = type({}).describe('Request for the GetDataset operation.')

export type GetDatasetRequest = typeof GetDatasetRequestSchema.infer

export const GetExternalDataViewAccessDetailsRequestSchema = type({})

export type GetExternalDataViewAccessDetailsRequest =
  typeof GetExternalDataViewAccessDetailsRequestSchema.infer

export const GetPermissionGroupRequestSchema = type({})

export type GetPermissionGroupRequest = typeof GetPermissionGroupRequestSchema.infer

export const IdTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))

export type IdType = typeof IdTypeSchema.infer

export const GetProgrammaticAccessCredentialsRequestSchema = type({}).describe(
  'Request for GetProgrammaticAccessCredentials operation',
)

export type GetProgrammaticAccessCredentialsRequest =
  typeof GetProgrammaticAccessCredentialsRequestSchema.infer

export const GetUserRequestSchema = type({})

export type GetUserRequest = typeof GetUserRequestSchema.infer

export const LocationTypeSchema = type("'INGESTION' | 'SAGEMAKER'")

export type LocationType = typeof LocationTypeSchema.infer

export const GetWorkingLocationRequestSchema = type({
  'locationType?': type(LocationTypeSchema).and(
    type('unknown').describe(
      '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
    ),
  ),
})

export type GetWorkingLocationRequest = typeof GetWorkingLocationRequestSchema.infer

export const ResultLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ResultLimit = typeof ResultLimitSchema.infer

export const ListChangesetsRequestSchema = type({}).describe(
  'Request to ListChangesetsRequest. It exposes minimal query filters.',
)

export type ListChangesetsRequest = typeof ListChangesetsRequestSchema.infer

export const ListDataViewsRequestSchema = type({}).describe('Request for a list data views.')

export type ListDataViewsRequest = typeof ListDataViewsRequestSchema.infer

export const ListDatasetsRequestSchema = type({}).describe(
  'Request for the ListDatasets operation.',
)

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const ListPermissionGroupsByUserRequestSchema = type({})

export type ListPermissionGroupsByUserRequest = typeof ListPermissionGroupsByUserRequestSchema.infer

export const ListPermissionGroupsRequestSchema = type({})

export type ListPermissionGroupsRequest = typeof ListPermissionGroupsRequestSchema.infer

export const ListUsersByPermissionGroupRequestSchema = type({})

export type ListUsersByPermissionGroupRequest = typeof ListUsersByPermissionGroupRequestSchema.infer

export const ListUsersRequestSchema = type({})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const ResetUserPasswordRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type ResetUserPasswordRequest = typeof ResetUserPasswordRequestSchema.infer

export const StringMapKeySchema = type('string')
  .and(/[\s\S]*\S[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StringMapKey = typeof StringMapKeySchema.infer

export const UpdateChangesetRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
  sourceParams: type(SourceParamsSchema).and(
    type('unknown').describe(
      '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a>section.</p>',
    ),
  ),
  formatParams: type(FormatParamsSchema).and(
    type('unknown').describe(
      '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
    ),
  ),
}).describe('Request to update an existing changeset.')

export type UpdateChangesetRequest = typeof UpdateChangesetRequestSchema.infer

export const UpdateDatasetRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
  datasetTitle: type(DatasetTitleSchema).and(
    type('unknown').describe('A display title for the Dataset.'),
  ),
  kind: type(DatasetKindSchema).and(
    type('unknown').describe(
      '<p>The format in which the Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
    ),
  ),
  'datasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe('A description for the Dataset.'),
  ),
  'alias?': type(AliasStringSchema).and(
    type('unknown').describe('The unique resource identifier for a Dataset.'),
  ),
  'schemaDefinition?': type(SchemaUnionSchema).and(
    type('unknown').describe('Definition for a schema on a tabular Dataset.'),
  ),
}).describe('The request for an UpdateDataset operation')

export type UpdateDatasetRequest = typeof UpdateDatasetRequestSchema.infer

export const UpdatePermissionGroupRequestSchema = type({
  'name?': type(PermissionGroupNameSchema).and(
    type('unknown').describe('The name of the permission group.'),
  ),
  'description?': type(PermissionGroupDescriptionSchema).and(
    type('unknown').describe('A brief description for the permission group.'),
  ),
  'applicationPermissions?': type(ApplicationPermissionListSchema).and(
    type('unknown').describe(
      "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type UpdatePermissionGroupRequest = typeof UpdatePermissionGroupRequestSchema.infer

export const UpdateUserRequestSchema = type({
  'type?': type(UserTypeSchema).and(
    type('unknown').describe(
      '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
    ),
  ),
  'firstName?': type(FirstNameSchema).and(type('unknown').describe('The first name of the user.')),
  'lastName?': type(LastNameSchema).and(type('unknown').describe('The last name of the user.')),
  'apiAccess?': type(ApiAccessSchema).and(
    type('unknown').describe(
      '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
    ),
  ),
  'apiAccessPrincipalArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('A token that ensures idempotency. This token expires in 10 minutes.'),
  ),
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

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

export const postPermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': AssociateUserToPermissionGroupResponseSchema['~standard'] },
})

export const deletePermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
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
  response: { '~standard': DisassociateUserFromPermissionGroupResponseSchema['~standard'] },
})

export const postPermissionGroupHandler = defineHandler({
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
      name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the permission group.'),
      'description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('A brief description for the permission group.'),
      applicationPermissions: type(ApplicationPermissionSchema)
        .array()
        .describe(
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': CreatePermissionGroupResponseSchema['~standard'] },
})

export const getPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
  response: { '~standard': GetPermissionGroupResponseSchema['~standard'] },
})

export const putPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the permission group.'),
      'description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('A brief description for the permission group.'),
      'applicationPermissions?': type(ApplicationPermissionSchema)
        .array()
        .describe(
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': UpdatePermissionGroupResponseSchema['~standard'] },
})

export const deletePermissionGroupPermissionGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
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
  response: { '~standard': DeletePermissionGroupResponseSchema['~standard'] },
})

export const getPermissionGroupPermissionGroupIdUsersMaxResultsHandler = defineHandler({
  param: {
    '~standard': type({
      permissionGroupId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListUsersByPermissionGroupResponseSchema['~standard'] },
})

export const getDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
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
  response: { '~standard': ListChangesetsResponseSchema['~standard'] },
})

export const postDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      changeType: type("'REPLACE' | 'APPEND' | 'MODIFY'").describe(
        'Indicates how the given change will be applied to the dataset.',
      ),
      sourceParams: type({ '[string]': StringMapValueSchema }).describe(
        'Source Parameters of a Changeset',
      ),
      formatParams: type({ '[string]': StringMapValueSchema }).describe(
        'Format Parameters of a Changeset',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateChangesetResponseSchema['~standard'] },
})

export const getDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListDataViewsResponseSchema['~standard'] },
})

export const postDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      'autoUpdate?': type('boolean').describe('Common Boolean data type'),
      'sortColumns?': type(StringValueLength1to255Schema)
        .array()
        .describe('DataView Sort Column List'),
      'partitionColumns?': type(StringValueLength1to255Schema)
        .array()
        .describe('DataView Partition Column List'),
      'asOfTimestamp?': type('number.integer').describe('Milliseconds since UTC epoch'),
      destinationTypeParams: type({
        'destinationType?': type(DataViewDestinationTypeSchema).and(
          type('unknown').describe(
            '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
          ),
        ),
        's3DestinationExportFileFormat?': type(ExportFileFormatSchema).and(
          type('unknown').describe(
            '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
          ),
        ),
        's3DestinationExportFileFormatOptions?': type(S3DestinationFormatOptionsSchema).and(
          type('unknown').describe(
            '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
          ),
        ),
      }).describe('Structure for the Dataview destination type parameters.'),
    })['~standard'],
  },
  response: { '~standard': CreateDataViewResponseSchema['~standard'] },
})

export const getDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      changesetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID used to identify a Changeset'),
    })['~standard'],
  },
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
  response: { '~standard': GetChangesetResponseSchema['~standard'] },
})

export const putDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      changesetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID used to identify a Changeset'),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      sourceParams: type({ '[string]': StringMapValueSchema }).describe(
        'Source Parameters of a Changeset',
      ),
      formatParams: type({ '[string]': StringMapValueSchema }).describe(
        'Format Parameters of a Changeset',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateChangesetResponseSchema['~standard'] },
})

export const getDatasetsDatasetIdDataviewsv2DataviewIdHandler = defineHandler({
  param: {
    '~standard': type({
      dataviewId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('DataView ID'),
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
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
  response: { '~standard': GetDataViewResponseSchema['~standard'] },
})

export const postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsHandler = defineHandler(
  {
    param: {
      '~standard': type({
        dataviewId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('DataView ID'),
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
      })['~standard'],
    },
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
    response: { '~standard': GetExternalDataViewAccessDetailsResponseSchema['~standard'] },
  },
)

export const getDatasetsv2Handler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListDatasetsResponseSchema['~standard'] },
})

export const postDatasetsv2Handler = defineHandler({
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      datasetTitle: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Title for a given Dataset'),
      kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
      'datasetDescription?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of a dataset'),
      'ownerInfo?': type({
        'name?': type(OwnerNameSchema).and(
          type('unknown').describe('The name of the Dataset owner.'),
        ),
        'phoneNumber?': type(PhoneNumberSchema).and(
          type('unknown').describe('Phone number for the Dataset owner.'),
        ),
        'email?': type(EmailSchema).and(
          type('unknown').describe('Email address for the Dataset owner.'),
        ),
      }).describe('A structure for Dataset owner info.'),
      permissionGroupParams: type({
        'permissionGroupId?': type(PermissionGroupIdSchema).and(
          type('unknown').describe('The unique identifier for the <code>PermissionGroup</code>.'),
        ),
        'datasetPermissions?': type(ResourcePermissionsListSchema).and(
          type('unknown').describe('List of resource permissions.'),
        ),
      }).describe(
        '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
      ),
      'alias?': type('string')
        .and(/^alias\/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The unique resource identifier for a Dataset.'),
      'schemaDefinition?': type({
        'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
          type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
        ),
      }).describe('A union of schema types.'),
    })['~standard'],
  },
  response: { '~standard': CreateDatasetResponseSchema['~standard'] },
})

export const getDatasetsv2DatasetIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .and(/[\s\S]*\S[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('1 - 255 character String'),
    })['~standard'],
  },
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
  response: { '~standard': GetDatasetResponseSchema['~standard'] },
})

export const putDatasetsv2DatasetIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      datasetTitle: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Title for a given Dataset'),
      kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
      'datasetDescription?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of a dataset'),
      'alias?': type('string')
        .and(/^alias\/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The unique resource identifier for a Dataset.'),
      'schemaDefinition?': type({
        'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
          type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
        ),
      }).describe('A union of schema types.'),
    })['~standard'],
  },
  response: { '~standard': UpdateDatasetResponseSchema['~standard'] },
})

export const deleteDatasetsv2DatasetIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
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
  response: { '~standard': DeleteDatasetResponseSchema['~standard'] },
})

export const postUserHandler = defineHandler({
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
      emailAddress: type('string')
        .and(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe(
          "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
        ),
      type: type("'SUPER_USER' | 'APP_USER'").describe(
        '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      ),
      'firstName?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The first name of the user that you want to register.'),
      'lastName?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The last name of the user that you want to register.'),
      'ApiAccess?': type("'ENABLED' | 'DISABLED'").describe(
        '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
      ),
      'apiAccessPrincipalArn?': type('string')
        .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postUserUserIdDisableHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': DisableUserResponseSchema['~standard'] },
})

export const postUserUserIdEnableHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': EnableUserResponseSchema['~standard'] },
})

export const getUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
  response: { '~standard': GetUserResponseSchema['~standard'] },
})

export const putUserUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'type?': type("'SUPER_USER' | 'APP_USER'").describe(
        '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      ),
      'firstName?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The first name of the user.'),
      'lastName?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The last name of the user.'),
      'apiAccess?': type("'ENABLED' | 'DISABLED'").describe(
        '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
      ),
      'apiAccessPrincipalArn?': type('string')
        .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})

export const getUserUserIdPermissionGroupsMaxResultsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListPermissionGroupsByUserResponseSchema['~standard'] },
})

export const postUserUserIdPasswordHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
    })['~standard'],
  },
  response: { '~standard': ResetUserPasswordResponseSchema['~standard'] },
})

export const getCredentialsProgrammaticEnvironmentIdHandler = defineHandler({
  query: {
    '~standard': type({
      'durationInMinutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 60 & number.integer <= 720'),
      environmentId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
    })['~standard'],
  },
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
  response: { '~standard': GetProgrammaticAccessCredentialsResponseSchema['~standard'] },
})

export const postWorkingLocationV1Handler = defineHandler({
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
      'locationType?': type("'INGESTION' | 'SAGEMAKER'").describe(
        '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': GetWorkingLocationResponseSchema['~standard'] },
})

export const getPermissionGroupMaxResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListPermissionGroupsResponseSchema['~standard'] },
})

export const getUserMaxResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      maxResults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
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
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})
