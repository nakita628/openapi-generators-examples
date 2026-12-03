import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusCodeSchema = v.pipe(v.number(), v.integer())

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const AssociateUserToPermissionGroupResponseSchema = v.partial(
  v.object({
    statusCode: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The returned status code of the response.')),
    ]),
  }),
)

export type AssociateUserToPermissionGroupResponse = v.InferOutput<
  typeof AssociateUserToPermissionGroupResponseSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const DatasetIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
  v.description('ID for a given Dataset'),
)

export type DatasetId = v.InferOutput<typeof DatasetIdSchema>

export const ChangesetIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
  v.description('ID used to identify a Changeset'),
)

export type ChangesetId = v.InferOutput<typeof ChangesetIdSchema>

export const CreateChangesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the FinSpace Dataset where the Changeset is created.',
          ),
        ),
      ]),
      changesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the Changeset that is created.')),
      ]),
    }),
  ),
  v.description('The response from a CreateChangeset operation.'),
)

export type CreateChangesetResponse = v.InferOutput<typeof CreateChangesetResponseSchema>

export const StringMapValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.maxCodePoints(1000),
)

export type StringMapValue = v.InferOutput<typeof StringMapValueSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DataViewIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
  v.description('DataView ID'),
)

export type DataViewId = v.InferOutput<typeof DataViewIdSchema>

export const CreateDataViewResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the Dataset used for the Dataview.'),
        ),
      ]),
      dataViewId: v.intersect([
        DataViewIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the created Dataview.')),
      ]),
    }),
  ),
  v.description('Response for creating a data view.'),
)

export type CreateDataViewResponse = v.InferOutput<typeof CreateDataViewResponseSchema>

export const StringValueLength1to255Schema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.description('1 - 255 character String'),
)

export type StringValueLength1to255 = v.InferOutput<typeof StringValueLength1to255Schema>

export const DataViewDestinationTypeSchema = v.pipe(
  v.string(),
  v.description('DataView Destination Type'),
)

export type DataViewDestinationType = v.InferOutput<typeof DataViewDestinationTypeSchema>

export const ExportFileFormatSchema = v.pipe(
  v.picklist(['PARQUET', 'DELIMITED_TEXT']),
  v.description('Data View Export File Format'),
)

export type ExportFileFormat = v.InferOutput<typeof ExportFileFormatSchema>

export const S3DestinationFormatOptionsSchema = v.record(v.string(), StringMapValueSchema)

export type S3DestinationFormatOptions = v.InferOutput<typeof S3DestinationFormatOptionsSchema>

export const CreateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the created Dataset.')),
      ]),
    }),
  ),
  v.description('The response from a CreateDataset operation'),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const OwnerNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(250)),
  v.description('1 - 250 character String'),
)

export type OwnerName = v.InferOutput<typeof OwnerNameSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/),
    v.minCodePoints(10),
    v.maxCodePoints(20),
  ),
  v.description('PhoneNumber of Dataset Owner'),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const EmailSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/),
  v.minCodePoints(4),
  v.maxCodePoints(320),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const PermissionGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(26),
)

export type PermissionGroupId = v.InferOutput<typeof PermissionGroupIdSchema>

export const StringValueLength1to250Schema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(250)),
  v.description('1 - 250 character String'),
)

export type StringValueLength1to250 = v.InferOutput<typeof StringValueLength1to250Schema>

export const ResourcePermissionSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.intersect([
        StringValueLength1to250Schema,
        v.pipe(v.any(), v.description('Permission for a resource.')),
      ]),
    }),
  ),
  v.description(
    '<p>Resource permission for a dataset. When you create a dataset, all the other members of the same user group inherit access to the dataset. You can only create a dataset if your user group has application permission for Create Datasets.</p> <p>The following is a list of valid dataset permissions that you can apply: </p> <ul> <li> <p> <code>ViewDatasetDetails</code> </p> </li> <li> <p> <code>ReadDatasetDetails</code> </p> </li> <li> <p> <code>AddDatasetData</code> </p> </li> <li> <p> <code>CreateDataView</code> </p> </li> <li> <p> <code>EditDatasetMetadata</code> </p> </li> <li> <p> <code>DeleteDataset</code> </p> </li> </ul> <p>For more information on the dataset permissions, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/managing-user-permissions.html#supported-dataset-permissions">Supported Dataset Permissions</a> in the FinSpace User Guide.</p>',
  ),
)

export type ResourcePermission = v.InferOutput<typeof ResourcePermissionSchema>

export const ResourcePermissionsListSchema = v.pipe(
  v.array(ResourcePermissionSchema),
  v.description('List of Resource Permissions'),
)

export type ResourcePermissionsList = v.InferOutput<typeof ResourcePermissionsListSchema>

export const ColumnDataTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Data type of a column.'),
)

export type ColumnDataType = v.InferOutput<typeof ColumnDataTypeSchema>

export const ColumnNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(126)),
  v.description('Column Name'),
)

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const ColumnDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(512)),
  v.description('Column Description'),
)

export type ColumnDescription = v.InferOutput<typeof ColumnDescriptionSchema>

export const ColumnDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      dataType: v.intersect([
        ColumnDataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Data type of a column.</p> <ul> <li> <p> <code>STRING</code> – A String data type.</p> <p> <code>CHAR</code> – A char data type.</p> <p> <code>INTEGER</code> – An integer data type.</p> <p> <code>TINYINT</code> – A tinyint data type.</p> <p> <code>SMALLINT</code> – A smallint data type.</p> <p> <code>BIGINT</code> – A bigint data type.</p> <p> <code>FLOAT</code> – A float data type.</p> <p> <code>DOUBLE</code> – A double data type.</p> <p> <code>DATE</code> – A date data type.</p> <p> <code>DATETIME</code> – A datetime data type.</p> <p> <code>BOOLEAN</code> – A boolean data type.</p> <p> <code>BINARY</code> – A binary data type.</p> </li> </ul>',
          ),
        ),
      ]),
      columnName: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of a column.')),
      ]),
      columnDescription: v.intersect([
        ColumnDescriptionSchema,
        v.pipe(v.any(), v.description('Description for a column.')),
      ]),
    }),
  ),
  v.description('The definition of a column in a tabular Dataset.'),
)

export type ColumnDefinition = v.InferOutput<typeof ColumnDefinitionSchema>

export const ColumnListSchema = v.pipe(
  v.array(ColumnDefinitionSchema),
  v.description('List of Column Definitions'),
)

export type ColumnList = v.InferOutput<typeof ColumnListSchema>

export const ColumnNameListSchema = v.pipe(
  v.array(ColumnNameSchema),
  v.description('List of Column Names'),
)

export type ColumnNameList = v.InferOutput<typeof ColumnNameListSchema>

export const SchemaDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.intersect([
        ColumnListSchema,
        v.pipe(v.any(), v.description('List of column definitions.')),
      ]),
      primaryKeyColumns: v.intersect([
        ColumnNameListSchema,
        v.pipe(v.any(), v.description('List of column names used for primary key.')),
      ]),
    }),
  ),
  v.description('Definition for a schema on a tabular Dataset.'),
)

export type SchemaDefinition = v.InferOutput<typeof SchemaDefinitionSchema>

export const CreatePermissionGroupResponseSchema = v.partial(
  v.object({
    permissionGroupId: v.intersect([
      PermissionGroupIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the permission group.')),
    ]),
  }),
)

export type CreatePermissionGroupResponse = v.InferOutput<
  typeof CreatePermissionGroupResponseSchema
>

export const ApplicationPermissionSchema = v.picklist([
  'CreateDataset',
  'ManageClusters',
  'ManageUsersAndGroups',
  'ManageAttributeSets',
  'ViewAuditData',
  'AccessNotebooks',
  'GetTemporaryCredentials',
])

export type ApplicationPermission = v.InferOutput<typeof ApplicationPermissionSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(26),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const CreateUserResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the user.')),
    ]),
  }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const DeleteDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the deleted Dataset.')),
      ]),
    }),
  ),
  v.description('The response from an DeleteDataset operation'),
)

export type DeleteDatasetResponse = v.InferOutput<typeof DeleteDatasetResponseSchema>

export const DeletePermissionGroupResponseSchema = v.partial(
  v.object({
    permissionGroupId: v.intersect([
      PermissionGroupIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the deleted permission group.')),
    ]),
  }),
)

export type DeletePermissionGroupResponse = v.InferOutput<
  typeof DeletePermissionGroupResponseSchema
>

export const DisableUserResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the disabled user account.')),
    ]),
  }),
)

export type DisableUserResponse = v.InferOutput<typeof DisableUserResponseSchema>

export const DisassociateUserFromPermissionGroupResponseSchema = v.partial(
  v.object({
    statusCode: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The returned status code of the response.')),
    ]),
  }),
)

export type DisassociateUserFromPermissionGroupResponse = v.InferOutput<
  typeof DisassociateUserFromPermissionGroupResponseSchema
>

export const EnableUserResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the enabled user account.')),
    ]),
  }),
)

export type EnableUserResponse = v.InferOutput<typeof EnableUserResponseSchema>

export const ChangesetArnSchema = v.pipe(v.string(), v.description('Arn for a given Changeset'))

export type ChangesetArn = v.InferOutput<typeof ChangesetArnSchema>

export const ChangeTypeSchema = v.pipe(
  v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
  v.description('Indicates how the given change will be applied to the dataset.'),
)

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const SourceParamsSchema = v.pipe(
  v.record(v.string(), StringMapValueSchema),
  v.description('Source Parameters of a Changeset'),
)

export type SourceParams = v.InferOutput<typeof SourceParamsSchema>

export const FormatParamsSchema = v.pipe(
  v.record(v.string(), StringMapValueSchema),
  v.description('Format Parameters of a Changeset'),
)

export type FormatParams = v.InferOutput<typeof FormatParamsSchema>

export const TimestampEpochSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Milliseconds since UTC epoch'),
)

export type TimestampEpoch = v.InferOutput<typeof TimestampEpochSchema>

export const IngestionStatusSchema = v.pipe(
  v.picklist(['PENDING', 'FAILED', 'SUCCESS', 'RUNNING', 'STOP_REQUESTED']),
  v.description('Status of the ingestion process returned from scheduler service.'),
)

export type IngestionStatus = v.InferOutput<typeof IngestionStatusSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.description('Changeset Error Message'),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorCategorySchema = v.pipe(
  v.picklist([
    'VALIDATION',
    'SERVICE_QUOTA_EXCEEDED',
    'ACCESS_DENIED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INTERNAL_SERVICE_EXCEPTION',
    'CANCELLED',
    'USER_RECOVERABLE',
  ]),
  v.description('Changeset Error Category'),
)

export type ErrorCategory = v.InferOutput<typeof ErrorCategorySchema>

export const ChangesetErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The text of the error message.')),
      ]),
      errorCategory: v.intersect([
        ErrorCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure with error messages.'),
)

export type ChangesetErrorInfo = v.InferOutput<typeof ChangesetErrorInfoSchema>

export const GetChangesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      changesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a Changeset.')),
      ]),
      changesetArn: v.intersect([
        ChangesetArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Changeset.')),
      ]),
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the FinSpace Dataset where the Changeset is created.',
          ),
        ),
      ]),
      changeType: v.intersect([
        ChangeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
          ),
        ),
      ]),
      sourceParams: v.intersect([
        SourceParamsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define the location of the data being ingested.'),
        ),
      ]),
      formatParams: v.intersect([
        FormatParamsSchema,
        v.pipe(v.any(), v.description('Structure of the source file(s).')),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      status: v.intersect([
        IngestionStatusSchema,
        v.pipe(v.any(), v.description('The status of Changeset creation operation.')),
      ]),
      errorInfo: v.intersect([
        ChangesetErrorInfoSchema,
        v.pipe(v.any(), v.description('The structure with error messages.')),
      ]),
      activeUntilTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      activeFromTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      updatesChangesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier of the Changeset that is being updated.'),
        ),
      ]),
      updatedByChangesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the updated Changeset.')),
      ]),
    }),
  ),
  v.description('The response from a describe changeset operation'),
)

export type GetChangesetResponse = v.InferOutput<typeof GetChangesetResponseSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.description('Common Boolean data type'))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const PartitionColumnListSchema = v.pipe(
  v.array(StringValueLength1to255Schema),
  v.description('DataView Partition Column List'),
)

export type PartitionColumnList = v.InferOutput<typeof PartitionColumnListSchema>

export const DataViewErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The text of the error message.')),
      ]),
      errorCategory: v.intersect([
        ErrorCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure with error messages.'),
)

export type DataViewErrorInfo = v.InferOutput<typeof DataViewErrorInfoSchema>

export const SortColumnListSchema = v.pipe(
  v.array(StringValueLength1to255Schema),
  v.description('DataView Sort Column List'),
)

export type SortColumnList = v.InferOutput<typeof SortColumnListSchema>

export const DataViewArnSchema = v.pipe(v.string(), v.description('Arn of a DataView'))

export type DataViewArn = v.InferOutput<typeof DataViewArnSchema>

export const DataViewDestinationTypeParamsSchema = v.pipe(
  v.object({
    destinationType: v.intersect([
      DataViewDestinationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
        ),
      ),
    ]),
    s3DestinationExportFileFormat: v.optional(
      v.intersect([
        ExportFileFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    s3DestinationExportFileFormatOptions: v.optional(
      v.intersect([
        S3DestinationFormatOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Structure for the Dataview destination type parameters.'),
)

export type DataViewDestinationTypeParams = v.InferOutput<
  typeof DataViewDestinationTypeParamsSchema
>

export const DataViewStatusSchema = v.pipe(
  v.picklist([
    'RUNNING',
    'STARTING',
    'FAILED',
    'CANCELLED',
    'TIMEOUT',
    'SUCCESS',
    'PENDING',
    'FAILED_CLEANUP_FAILED',
  ]),
  v.description('Status of a DataView'),
)

export type DataViewStatus = v.InferOutput<typeof DataViewStatusSchema>

export const GetDataViewResponseSchema = v.pipe(
  v.partial(
    v.object({
      autoUpdate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Flag to indicate Dataview should be updated automatically.'),
        ),
      ]),
      partitionColumns: v.intersect([
        PartitionColumnListSchema,
        v.pipe(v.any(), v.description('Ordered set of column names used to partition data.')),
      ]),
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the Dataset used in the Dataview.'),
        ),
      ]),
      asOfTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      errorInfo: v.intersect([
        DataViewErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description('Information about an error that occurred for the Dataview.'),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      sortColumns: v.intersect([
        SortColumnListSchema,
        v.pipe(v.any(), v.description('Columns to be used for sorting the data.')),
      ]),
      dataViewId: v.intersect([
        DataViewIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Dataview.')),
      ]),
      dataViewArn: v.intersect([
        DataViewArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Dataview.')),
      ]),
      destinationTypeParams: v.intersect([
        DataViewDestinationTypeParamsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define the destination type for the Dataview.'),
        ),
      ]),
      status: v.intersect([
        DataViewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Response from retrieving a dataview, which includes details on the target database and table name',
  ),
)

export type GetDataViewResponse = v.InferOutput<typeof GetDataViewResponseSchema>

export const DatasetArnSchema = v.pipe(v.string(), v.description('Arn of a Dataset'))

export type DatasetArn = v.InferOutput<typeof DatasetArnSchema>

export const DatasetTitleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.description('Title for a given Dataset'),
)

export type DatasetTitle = v.InferOutput<typeof DatasetTitleSchema>

export const DatasetKindSchema = v.pipe(
  v.picklist(['TABULAR', 'NON_TABULAR']),
  v.description('Dataset Kind'),
)

export type DatasetKind = v.InferOutput<typeof DatasetKindSchema>

export const DatasetDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
  v.description('Description of a dataset'),
)

export type DatasetDescription = v.InferOutput<typeof DatasetDescriptionSchema>

export const SchemaUnionSchema = v.pipe(
  v.partial(
    v.object({
      tabularSchemaConfig: v.intersect([
        SchemaDefinitionSchema,
        v.pipe(v.any(), v.description('The configuration for a schema on a tabular Dataset.')),
      ]),
    }),
  ),
  v.description('A union of schema types.'),
)

export type SchemaUnion = v.InferOutput<typeof SchemaUnionSchema>

export const AliasStringSchema = v.pipe(
  v.string(),
  v.regex(/^alias\/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AliasString = v.InferOutput<typeof AliasStringSchema>

export const DatasetStatusSchema = v.pipe(
  v.picklist(['PENDING', 'FAILED', 'SUCCESS', 'RUNNING']),
  v.description('Status of the dataset process returned from scheduler service.'),
)

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const GetDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a Dataset.')),
      ]),
      datasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Dataset.')),
      ]),
      datasetTitle: v.intersect([
        DatasetTitleSchema,
        v.pipe(v.any(), v.description('Display title for a Dataset.')),
      ]),
      kind: v.intersect([
        DatasetKindSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
          ),
        ),
      ]),
      datasetDescription: v.intersect([
        DatasetDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the Dataset.')),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      schemaDefinition: v.intersect([
        SchemaUnionSchema,
        v.pipe(v.any(), v.description('Definition for a schema on a tabular Dataset.')),
      ]),
      alias: v.intersect([
        AliasStringSchema,
        v.pipe(v.any(), v.description('The unique resource identifier for a Dataset.')),
      ]),
      status: v.intersect([
        DatasetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status of the Dataset creation.</p> <ul> <li> <p> <code>PENDING</code> – Dataset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Dataset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Dataset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Dataset creation is running.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Response for the GetDataset operation'),
)

export type GetDatasetResponse = v.InferOutput<typeof GetDatasetResponseSchema>

export const AccessKeyIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type AccessKeyId = v.InferOutput<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type SecretAccessKey = v.InferOutput<typeof SecretAccessKeySchema>

export const SessionTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type SessionToken = v.InferOutput<typeof SessionTokenSchema>

export const AwsCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        AccessKeyIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier for the security credentials.')),
      ]),
      secretAccessKey: v.intersect([
        SecretAccessKeySchema,
        v.pipe(v.any(), v.description(' The secret access key that can be used to sign requests.')),
      ]),
      sessionToken: v.intersect([
        SessionTokenSchema,
        v.pipe(v.any(), v.description(' The token that users must pass to use the credentials.')),
      ]),
      expiration: v.intersect([
        TimestampEpochSchema,
        v.pipe(v.any(), v.description(' The Epoch time when the current credentials expire.')),
      ]),
    }),
  ),
  v.description(' The credentials required to access the external Dataview from the S3 location.'),
)

export type AwsCredentials = v.InferOutput<typeof AwsCredentialsSchema>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^.*\S.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeySchema = v.pipe(
  v.string(),
  v.regex(/^.*\S.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3LocationSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description(' The name of the S3 bucket.')),
    ]),
    key: v.intersect([
      S3KeySchema,
      v.pipe(
        v.any(),
        v.description(' The path of the folder, within the S3 bucket that contains the Dataset.'),
      ),
    ]),
  }),
  v.description('The location of an external Dataview in an S3 bucket.'),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const GetExternalDataViewAccessDetailsResponseSchema = v.partial(
  v.object({
    credentials: v.intersect([
      AwsCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The credentials required to access the external Dataview from the S3 location.',
        ),
      ),
    ]),
    s3Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The location where the external Dataview is stored.')),
    ]),
  }),
)

export type GetExternalDataViewAccessDetailsResponse = v.InferOutput<
  typeof GetExternalDataViewAccessDetailsResponseSchema
>

export const PermissionGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type PermissionGroupName = v.InferOutput<typeof PermissionGroupNameSchema>

export const PermissionGroupDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(4000),
)

export type PermissionGroupDescription = v.InferOutput<typeof PermissionGroupDescriptionSchema>

export const ApplicationPermissionListSchema = v.array(ApplicationPermissionSchema)

export type ApplicationPermissionList = v.InferOutput<typeof ApplicationPermissionListSchema>

export const PermissionGroupMembershipStatusSchema = v.picklist([
  'ADDITION_IN_PROGRESS',
  'ADDITION_SUCCESS',
  'REMOVAL_IN_PROGRESS',
])

export type PermissionGroupMembershipStatus = v.InferOutput<
  typeof PermissionGroupMembershipStatusSchema
>

export const PermissionGroupSchema = v.pipe(
  v.partial(
    v.object({
      permissionGroupId: v.intersect([
        PermissionGroupIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier for the permission group.')),
      ]),
      name: v.intersect([
        PermissionGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the permission group.')),
      ]),
      description: v.intersect([
        PermissionGroupDescriptionSchema,
        v.pipe(v.any(), v.description(' A brief description for the permission group.')),
      ]),
      applicationPermissions: v.intersect([
        ApplicationPermissionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates the permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          ),
        ),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the group was created in FinSpace. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the last time the permission group was updated. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
      membershipStatus: v.intersect([
        PermissionGroupMembershipStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure for a permission group.'),
)

export type PermissionGroup = v.InferOutput<typeof PermissionGroupSchema>

export const GetPermissionGroupResponseSchema = v.partial(
  v.object({ permissionGroup: PermissionGroupSchema }),
)

export type GetPermissionGroupResponse = v.InferOutput<typeof GetPermissionGroupResponseSchema>

export const StringValueLength1to2552Schema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type StringValueLength1to2552 = v.InferOutput<typeof StringValueLength1to2552Schema>

export const StringValueMaxLength1000Schema = v.pipe(v.string(), v.maxCodePoints(1000))

export type StringValueMaxLength1000 = v.InferOutput<typeof StringValueMaxLength1000Schema>

export const CredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        StringValueLength1to2552Schema,
        v.pipe(v.any(), v.description('The access key identifier.')),
      ]),
      secretAccessKey: v.intersect([
        StringValueMaxLength1000Schema,
        v.pipe(v.any(), v.description('The access key.')),
      ]),
      sessionToken: v.intersect([
        StringValueMaxLength1000Schema,
        v.pipe(v.any(), v.description('The session token.')),
      ]),
    }),
  ),
  v.description('Short term API credentials.'),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const SessionDurationSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(720),
)

export type SessionDuration = v.InferOutput<typeof SessionDurationSchema>

export const GetProgrammaticAccessCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      credentials: v.intersect([
        CredentialsSchema,
        v.pipe(v.any(), v.description('Returns the programmatic credentials.')),
      ]),
      durationInMinutes: v.intersect([
        SessionDurationSchema,
        v.pipe(
          v.any(),
          v.description('Returns the duration in which the credentials will remain valid.'),
        ),
      ]),
    }),
  ),
  v.description('Response for GetProgrammaticAccessCredentials operation'),
)

export type GetProgrammaticAccessCredentialsResponse = v.InferOutput<
  typeof GetProgrammaticAccessCredentialsResponseSchema
>

export const UserStatusSchema = v.picklist(['CREATING', 'ENABLED', 'DISABLED'])

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const FirstNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const LastNameSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const UserTypeSchema = v.picklist(['SUPER_USER', 'APP_USER'])

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const ApiAccessSchema = v.picklist(['ENABLED', 'DISABLED'])

export type ApiAccess = v.InferOutput<typeof ApiAccessSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const GetUserResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the user account that is retrieved.'),
      ),
    ]),
    status: v.intersect([
      UserStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
        ),
      ),
    ]),
    firstName: v.intersect([
      FirstNameSchema,
      v.pipe(v.any(), v.description('The first name of the user.')),
    ]),
    lastName: v.intersect([
      LastNameSchema,
      v.pipe(v.any(), v.description('The last name of the user.')),
    ]),
    emailAddress: v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address that is associated with the user.')),
    ]),
    type: v.intersect([
      UserTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates the type of user. </p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> </ul> <ul> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        ),
      ),
    ]),
    apiAccess: v.intersect([
      ApiAccessSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations. </p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        ),
      ),
    ]),
    apiAccessPrincipalArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      ),
    ]),
    createTime: v.intersect([
      TimestampEpochSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
        ),
      ),
    ]),
    lastEnabledTime: v.intersect([
      TimestampEpochSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds.',
        ),
      ),
    ]),
    lastDisabledTime: v.intersect([
      TimestampEpochSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
        ),
      ),
    ]),
    lastModifiedTime: v.intersect([
      TimestampEpochSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds.',
        ),
      ),
    ]),
    lastLoginTime: v.intersect([
      TimestampEpochSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds.',
        ),
      ),
    ]),
  }),
)

export type GetUserResponse = v.InferOutput<typeof GetUserResponseSchema>

export const StringValueLength1to1024Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type StringValueLength1to1024 = v.InferOutput<typeof StringValueLength1to1024Schema>

export const StringValueLength1to63Schema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type StringValueLength1to63 = v.InferOutput<typeof StringValueLength1to63Schema>

export const GetWorkingLocationResponseSchema = v.partial(
  v.object({
    s3Uri: v.intersect([
      StringValueLength1to1024Schema,
      v.pipe(v.any(), v.description('Returns the Amazon S3 URI for the working location.')),
    ]),
    s3Path: v.intersect([
      StringValueLength1to1024Schema,
      v.pipe(v.any(), v.description('Returns the Amazon S3 Path for the working location.')),
    ]),
    s3Bucket: v.intersect([
      StringValueLength1to63Schema,
      v.pipe(v.any(), v.description('Returns the Amazon S3 bucket name for the working location.')),
    ]),
  }),
)

export type GetWorkingLocationResponse = v.InferOutput<typeof GetWorkingLocationResponseSchema>

export const ChangesetSummarySchema = v.pipe(
  v.partial(
    v.object({
      changesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a Changeset.')),
      ]),
      changesetArn: v.intersect([
        ChangesetArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Changeset.')),
      ]),
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
          ),
        ),
      ]),
      changeType: v.intersect([
        ChangeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
          ),
        ),
      ]),
      sourceParams: v.intersect([
        SourceParamsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define the location of the data being ingested.'),
        ),
      ]),
      formatParams: v.intersect([
        FormatParamsSchema,
        v.pipe(v.any(), v.description('Options that define the structure of the source file(s).')),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      status: v.intersect([
        IngestionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status of the Changeset ingestion.</p> <ul> <li> <p> <code>PENDING</code> – Changeset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Changeset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Changeset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Changeset creation is running.</p> </li> <li> <p> <code>STOP_REQUESTED</code> – User requested Changeset creation to stop.</p> </li> </ul>',
          ),
        ),
      ]),
      errorInfo: v.intersect([
        ChangesetErrorInfoSchema,
        v.pipe(v.any(), v.description('The structure with error messages.')),
      ]),
      activeUntilTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      activeFromTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      updatesChangesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the Changeset that is updated.')),
      ]),
      updatedByChangesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the updated Changeset.')),
      ]),
    }),
  ),
  v.description('A Changeset is unit of data in a Dataset.'),
)

export type ChangesetSummary = v.InferOutput<typeof ChangesetSummarySchema>

export const ChangesetListSchema = v.pipe(
  v.array(ChangesetSummarySchema),
  v.description('List of Changeset Summaries'),
)

export type ChangesetList = v.InferOutput<typeof ChangesetListSchema>

export const PaginationTokenSchema = v.string()

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListChangesetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      changesets: v.intersect([
        ChangesetListSchema,
        v.pipe(v.any(), v.description('List of Changesets found.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
      ]),
    }),
  ),
  v.description(
    'Response to ListChangesetsResponse. This returns a list of dataset changesets that match the query criteria.',
  ),
)

export type ListChangesetsResponse = v.InferOutput<typeof ListChangesetsResponseSchema>

export const DataViewSummarySchema = v.pipe(
  v.partial(
    v.object({
      dataViewId: v.intersect([
        DataViewIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Dataview.')),
      ]),
      dataViewArn: v.intersect([
        DataViewArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Dataview.')),
      ]),
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('Th unique identifier for the Dataview Dataset.')),
      ]),
      asOfTimestamp: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      partitionColumns: v.intersect([
        PartitionColumnListSchema,
        v.pipe(v.any(), v.description('Ordered set of column names used to partition data.')),
      ]),
      sortColumns: v.intersect([
        SortColumnListSchema,
        v.pipe(v.any(), v.description('Columns to be used for sorting the data.')),
      ]),
      status: v.intersect([
        DataViewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
          ),
        ),
      ]),
      errorInfo: v.intersect([
        DataViewErrorInfoSchema,
        v.pipe(v.any(), v.description('The structure with error messages.')),
      ]),
      destinationTypeProperties: v.intersect([
        DataViewDestinationTypeParamsSchema,
        v.pipe(v.any(), v.description('Information about the Dataview destination.')),
      ]),
      autoUpdate: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('The flag to indicate Dataview should be updated automatically.'),
        ),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Structure for the summary of a Dataview.'),
)

export type DataViewSummary = v.InferOutput<typeof DataViewSummarySchema>

export const DataViewListSchema = v.pipe(
  v.array(DataViewSummarySchema),
  v.description('List of Data Views'),
)

export type DataViewList = v.InferOutput<typeof DataViewListSchema>

export const ListDataViewsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
    ]),
    dataViews: v.intersect([
      DataViewListSchema,
      v.pipe(v.any(), v.description('A list of Dataviews.')),
    ]),
  }),
)

export type ListDataViewsResponse = v.InferOutput<typeof ListDataViewsResponseSchema>

export const DatasetOwnerInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        OwnerNameSchema,
        v.pipe(v.any(), v.description('The name of the Dataset owner.')),
      ]),
      phoneNumber: v.intersect([
        PhoneNumberSchema,
        v.pipe(v.any(), v.description('Phone number for the Dataset owner.')),
      ]),
      email: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('Email address for the Dataset owner.')),
      ]),
    }),
  ),
  v.description('A structure for Dataset owner info.'),
)

export type DatasetOwnerInfo = v.InferOutput<typeof DatasetOwnerInfoSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('An identifier for a Dataset.')),
      ]),
      datasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(v.any(), v.description('The ARN identifier of the Dataset.')),
      ]),
      datasetTitle: v.intersect([
        DatasetTitleSchema,
        v.pipe(v.any(), v.description('Display title for a Dataset.')),
      ]),
      kind: v.intersect([
        DatasetKindSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
          ),
        ),
      ]),
      datasetDescription: v.intersect([
        DatasetDescriptionSchema,
        v.pipe(v.any(), v.description('Description for a Dataset.')),
      ]),
      ownerInfo: v.intersect([
        DatasetOwnerInfoSchema,
        v.pipe(v.any(), v.description('Contact information for a Dataset owner.')),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
      schemaDefinition: v.intersect([
        SchemaUnionSchema,
        v.pipe(v.any(), v.description('Definition for a schema on a tabular Dataset.')),
      ]),
      alias: v.intersect([
        AliasStringSchema,
        v.pipe(v.any(), v.description('The unique resource identifier for a Dataset.')),
      ]),
    }),
  ),
  v.description('The structure for a Dataset.'),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetListSchema = v.pipe(
  v.array(DatasetSchema),
  v.description('List of Dataset structures'),
)

export type DatasetList = v.InferOutput<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasets: v.intersect([
        DatasetListSchema,
        v.pipe(v.any(), v.description('List of Datasets.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
      ]),
    }),
  ),
  v.description('Response for the ListDatasets operation'),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const PermissionGroupListSchema = v.array(PermissionGroupSchema)

export type PermissionGroupList = v.InferOutput<typeof PermissionGroupListSchema>

export const ListPermissionGroupsResponseSchema = v.partial(
  v.object({
    permissionGroups: v.intersect([
      PermissionGroupListSchema,
      v.pipe(v.any(), v.description('A list of all the permission groups.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
    ]),
  }),
)

export type ListPermissionGroupsResponse = v.InferOutput<typeof ListPermissionGroupsResponseSchema>

export const PermissionGroupByUserSchema = v.pipe(
  v.partial(
    v.object({
      permissionGroupId: v.intersect([
        PermissionGroupIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the permission group.')),
      ]),
      name: v.intersect([
        PermissionGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the permission group.')),
      ]),
      membershipStatus: v.intersect([
        PermissionGroupMembershipStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure of a permission group associated with a user account.'),
)

export type PermissionGroupByUser = v.InferOutput<typeof PermissionGroupByUserSchema>

export const PermissionGroupByUserListSchema = v.array(PermissionGroupByUserSchema)

export type PermissionGroupByUserList = v.InferOutput<typeof PermissionGroupByUserListSchema>

export const ListPermissionGroupsByUserResponseSchema = v.partial(
  v.object({
    permissionGroups: v.intersect([
      PermissionGroupByUserListSchema,
      v.pipe(v.any(), v.description('A list of returned permission groups.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
    ]),
  }),
)

export type ListPermissionGroupsByUserResponse = v.InferOutput<
  typeof ListPermissionGroupsByUserResponseSchema
>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      userId: v.intersect([
        UserIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the user.')),
      ]),
      status: v.intersect([
        UserStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
          ),
        ),
      ]),
      firstName: v.intersect([
        FirstNameSchema,
        v.pipe(v.any(), v.description('The first name of the user.')),
      ]),
      lastName: v.intersect([
        LastNameSchema,
        v.pipe(v.any(), v.description(' The last name of the user.')),
      ]),
      emailAddress: v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            "The email address of the user. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
          ),
        ),
      ]),
      type: v.intersect([
        UserTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          ),
        ),
      ]),
      apiAccess: v.intersect([
        ApiAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
          ),
        ),
      ]),
      apiAccessPrincipalArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
          ),
        ),
      ]),
      createTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
      lastEnabledTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
      lastDisabledTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
          ),
        ),
      ]),
      lastModifiedTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
      lastLoginTime: v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details of the user account.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserListSchema = v.array(UserSchema)

export type UserList = v.InferOutput<typeof UserListSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    users: v.intersect([
      UserListSchema,
      v.pipe(v.any(), v.description('A list of all the user accounts.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
    ]),
  }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const UserByPermissionGroupSchema = v.pipe(
  v.partial(
    v.object({
      userId: v.intersect([
        UserIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the user.')),
      ]),
      status: v.intersect([
        UserStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
          ),
        ),
      ]),
      firstName: v.intersect([
        FirstNameSchema,
        v.pipe(v.any(), v.description('The first name of the user.')),
      ]),
      lastName: v.intersect([
        LastNameSchema,
        v.pipe(v.any(), v.description('The last name of the user.')),
      ]),
      emailAddress: v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            "The email address of the user. The email address serves as a unique identifier for each user and cannot be changed after it's created.",
          ),
        ),
      ]),
      type: v.intersect([
        UserTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          ),
        ),
      ]),
      apiAccess: v.intersect([
        ApiAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the user can access FinSpace API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the API operations.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any API operations.</p> </li> </ul>',
          ),
        ),
      ]),
      apiAccessPrincipalArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description('The IAM ARN identifier that is attached to FinSpace API calls.'),
        ),
      ]),
      membershipStatus: v.intersect([
        PermissionGroupMembershipStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure of a user account associated with a permission group.'),
)

export type UserByPermissionGroup = v.InferOutput<typeof UserByPermissionGroupSchema>

export const UserByPermissionGroupListSchema = v.array(UserByPermissionGroupSchema)

export type UserByPermissionGroupList = v.InferOutput<typeof UserByPermissionGroupListSchema>

export const ListUsersByPermissionGroupResponseSchema = v.partial(
  v.object({
    users: v.intersect([
      UserByPermissionGroupListSchema,
      v.pipe(v.any(), v.description('Lists details of all users in a specific permission group.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('A token that indicates where a results page should begin.')),
    ]),
  }),
)

export type ListUsersByPermissionGroupResponse = v.InferOutput<
  typeof ListUsersByPermissionGroupResponseSchema
>

export const PasswordSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(8),
  v.maxCodePoints(20),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const ResetUserPasswordResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of the user that a new password is generated for.'),
      ),
    ]),
    temporaryPassword: v.intersect([
      PasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'A randomly generated temporary password for the requested user account. This password expires in 7 days.',
        ),
      ),
    ]),
  }),
)

export type ResetUserPasswordResponse = v.InferOutput<typeof ResetUserPasswordResponseSchema>

export const UpdateChangesetResponseSchema = v.pipe(
  v.partial(
    v.object({
      changesetId: v.intersect([
        ChangesetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Changeset to update.')),
      ]),
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from a update changeset operation.'),
)

export type UpdateChangesetResponse = v.InferOutput<typeof UpdateChangesetResponseSchema>

export const UpdateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.intersect([
        DatasetIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for updated Dataset.')),
      ]),
    }),
  ),
  v.description('The response from an UpdateDataset operation'),
)

export type UpdateDatasetResponse = v.InferOutput<typeof UpdateDatasetResponseSchema>

export const UpdatePermissionGroupResponseSchema = v.partial(
  v.object({
    permissionGroupId: v.intersect([
      PermissionGroupIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the updated permission group.')),
    ]),
  }),
)

export type UpdatePermissionGroupResponse = v.InferOutput<
  typeof UpdatePermissionGroupResponseSchema
>

export const UpdateUserResponseSchema = v.partial(
  v.object({
    userId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the updated user account.')),
    ]),
  }),
)

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('Idempotence Token for API operations'),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const AssociateUserToPermissionGroupRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type AssociateUserToPermissionGroupRequest = v.InferOutput<
  typeof AssociateUserToPermissionGroupRequestSchema
>

export const CreateChangesetRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
        ),
      ]),
    ),
    changeType: v.intersect([
      ChangeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The option to indicate how a Changeset will be applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset will be considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset will be considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
        ),
      ),
    ]),
    sourceParams: v.intersect([
      SourceParamsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a> section.</p>',
        ),
      ),
    ]),
    formatParams: v.intersect([
      FormatParamsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
        ),
      ),
    ]),
  }),
  v.description('The request for a CreateChangeset operation.'),
)

export type CreateChangesetRequest = v.InferOutput<typeof CreateChangesetRequestSchema>

export const CreateDataViewRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
        ),
      ]),
    ),
    autoUpdate: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Flag to indicate Dataview should be updated automatically.'),
        ),
      ]),
    ),
    sortColumns: v.optional(
      v.intersect([
        SortColumnListSchema,
        v.pipe(v.any(), v.description('Columns to be used for sorting the data.')),
      ]),
    ),
    partitionColumns: v.optional(
      v.intersect([
        PartitionColumnListSchema,
        v.pipe(v.any(), v.description('Ordered set of column names used to partition data.')),
      ]),
    ),
    asOfTimestamp: v.optional(
      v.intersect([
        TimestampEpochSchema,
        v.pipe(
          v.any(),
          v.description(
            'Beginning time to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          ),
        ),
      ]),
    ),
    destinationTypeParams: v.intersect([
      DataViewDestinationTypeParamsSchema,
      v.pipe(v.any(), v.description('Options that define the destination type for the Dataview.')),
    ]),
  }),
  v.description('Request for creating a data view.'),
)

export type CreateDataViewRequest = v.InferOutput<typeof CreateDataViewRequestSchema>

export const PermissionGroupParamsSchema = v.pipe(
  v.partial(
    v.object({
      permissionGroupId: v.intersect([
        PermissionGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the <code>PermissionGroup</code>.'),
        ),
      ]),
      datasetPermissions: v.intersect([
        ResourcePermissionsListSchema,
        v.pipe(v.any(), v.description('List of resource permissions.')),
      ]),
    }),
  ),
  v.description(
    '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
  ),
)

export type PermissionGroupParams = v.InferOutput<typeof PermissionGroupParamsSchema>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
        ),
      ]),
    ),
    datasetTitle: v.intersect([
      DatasetTitleSchema,
      v.pipe(v.any(), v.description('Display title for a FinSpace Dataset.')),
    ]),
    kind: v.intersect([
      DatasetKindSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        ),
      ),
    ]),
    datasetDescription: v.optional(
      v.intersect([
        DatasetDescriptionSchema,
        v.pipe(v.any(), v.description('Description of a Dataset.')),
      ]),
    ),
    ownerInfo: v.optional(
      v.intersect([
        DatasetOwnerInfoSchema,
        v.pipe(v.any(), v.description('Contact information for a Dataset owner.')),
      ]),
    ),
    permissionGroupParams: v.intersect([
      PermissionGroupParamsSchema,
      v.pipe(v.any(), v.description('Permission group parameters for Dataset permissions.')),
    ]),
    alias: v.optional(
      v.intersect([
        AliasStringSchema,
        v.pipe(v.any(), v.description('The unique resource identifier for a Dataset.')),
      ]),
    ),
    schemaDefinition: v.optional(
      v.intersect([
        SchemaUnionSchema,
        v.pipe(v.any(), v.description('Definition for a schema on a tabular Dataset.')),
      ]),
    ),
  }),
  v.description('The request for a CreateDataset operation'),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreatePermissionGroupRequestSchema = v.object({
  name: v.intersect([
    PermissionGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the permission group.')),
  ]),
  description: v.optional(
    v.intersect([
      PermissionGroupDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description for the permission group.')),
    ]),
  ),
  applicationPermissions: v.intersect([
    ApplicationPermissionListSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  ),
})

export type CreatePermissionGroupRequest = v.InferOutput<typeof CreatePermissionGroupRequestSchema>

export const CreateUserRequestSchema = v.object({
  emailAddress: v.intersect([
    EmailSchema,
    v.pipe(
      v.any(),
      v.description(
        "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
      ),
    ),
  ]),
  type: v.intersect([
    UserTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      ),
    ),
  ]),
  firstName: v.optional(
    v.intersect([
      FirstNameSchema,
      v.pipe(v.any(), v.description('The first name of the user that you want to register.')),
    ]),
  ),
  lastName: v.optional(
    v.intersect([
      LastNameSchema,
      v.pipe(v.any(), v.description('The last name of the user that you want to register.')),
    ]),
  ),
  ApiAccess: v.optional(
    v.intersect([
      ApiAccessSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  apiAccessPrincipalArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  ),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const DeleteDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request for a DeleteDataset operation.'),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DeletePermissionGroupRequestSchema = v.partial(v.object({}))

export type DeletePermissionGroupRequest = v.InferOutput<typeof DeletePermissionGroupRequestSchema>

export const DisableUserRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type DisableUserRequest = v.InferOutput<typeof DisableUserRequestSchema>

export const DisassociateUserFromPermissionGroupRequestSchema = v.partial(v.object({}))

export type DisassociateUserFromPermissionGroupRequest = v.InferOutput<
  typeof DisassociateUserFromPermissionGroupRequestSchema
>

export const EnableUserRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type EnableUserRequest = v.InferOutput<typeof EnableUserRequestSchema>

export const GetChangesetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe a changeset.'),
)

export type GetChangesetRequest = v.InferOutput<typeof GetChangesetRequestSchema>

export const GetDataViewRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request for retrieving a data view detail. Grouped / accessible within a dataset by its dataset id.',
  ),
)

export type GetDataViewRequest = v.InferOutput<typeof GetDataViewRequestSchema>

export const GetDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the GetDataset operation.'),
)

export type GetDatasetRequest = v.InferOutput<typeof GetDatasetRequestSchema>

export const GetExternalDataViewAccessDetailsRequestSchema = v.partial(v.object({}))

export type GetExternalDataViewAccessDetailsRequest = v.InferOutput<
  typeof GetExternalDataViewAccessDetailsRequestSchema
>

export const GetPermissionGroupRequestSchema = v.partial(v.object({}))

export type GetPermissionGroupRequest = v.InferOutput<typeof GetPermissionGroupRequestSchema>

export const IdTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26))

export type IdType = v.InferOutput<typeof IdTypeSchema>

export const GetProgrammaticAccessCredentialsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GetProgrammaticAccessCredentials operation'),
)

export type GetProgrammaticAccessCredentialsRequest = v.InferOutput<
  typeof GetProgrammaticAccessCredentialsRequestSchema
>

export const GetUserRequestSchema = v.partial(v.object({}))

export type GetUserRequest = v.InferOutput<typeof GetUserRequestSchema>

export const LocationTypeSchema = v.picklist(['INGESTION', 'SAGEMAKER'])

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const GetWorkingLocationRequestSchema = v.partial(
  v.object({
    locationType: v.intersect([
      LocationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type GetWorkingLocationRequest = v.InferOutput<typeof GetWorkingLocationRequestSchema>

export const ResultLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type ResultLimit = v.InferOutput<typeof ResultLimitSchema>

export const ListChangesetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to ListChangesetsRequest. It exposes minimal query filters.'),
)

export type ListChangesetsRequest = v.InferOutput<typeof ListChangesetsRequestSchema>

export const ListDataViewsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for a list data views.'),
)

export type ListDataViewsRequest = v.InferOutput<typeof ListDataViewsRequestSchema>

export const ListDatasetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the ListDatasets operation.'),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const ListPermissionGroupsByUserRequestSchema = v.partial(v.object({}))

export type ListPermissionGroupsByUserRequest = v.InferOutput<
  typeof ListPermissionGroupsByUserRequestSchema
>

export const ListPermissionGroupsRequestSchema = v.partial(v.object({}))

export type ListPermissionGroupsRequest = v.InferOutput<typeof ListPermissionGroupsRequestSchema>

export const ListUsersByPermissionGroupRequestSchema = v.partial(v.object({}))

export type ListUsersByPermissionGroupRequest = v.InferOutput<
  typeof ListUsersByPermissionGroupRequestSchema
>

export const ListUsersRequestSchema = v.partial(v.object({}))

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const ResetUserPasswordRequestSchema = v.partial(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type ResetUserPasswordRequest = v.InferOutput<typeof ResetUserPasswordRequestSchema>

export const StringMapKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*\S[\s\S]*/),
  v.maxCodePoints(128),
)

export type StringMapKey = v.InferOutput<typeof StringMapKeySchema>

export const UpdateChangesetRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
        ),
      ]),
    ),
    sourceParams: v.intersect([
      SourceParamsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a>section.</p>',
        ),
      ),
    ]),
    formatParams: v.intersect([
      FormatParamsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
        ),
      ),
    ]),
  }),
  v.description('Request to update an existing changeset.'),
)

export type UpdateChangesetRequest = v.InferOutput<typeof UpdateChangesetRequestSchema>

export const UpdateDatasetRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
        ),
      ]),
    ),
    datasetTitle: v.intersect([
      DatasetTitleSchema,
      v.pipe(v.any(), v.description('A display title for the Dataset.')),
    ]),
    kind: v.intersect([
      DatasetKindSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The format in which the Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        ),
      ),
    ]),
    datasetDescription: v.optional(
      v.intersect([
        DatasetDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the Dataset.')),
      ]),
    ),
    alias: v.optional(
      v.intersect([
        AliasStringSchema,
        v.pipe(v.any(), v.description('The unique resource identifier for a Dataset.')),
      ]),
    ),
    schemaDefinition: v.optional(
      v.intersect([
        SchemaUnionSchema,
        v.pipe(v.any(), v.description('Definition for a schema on a tabular Dataset.')),
      ]),
    ),
  }),
  v.description('The request for an UpdateDataset operation'),
)

export type UpdateDatasetRequest = v.InferOutput<typeof UpdateDatasetRequestSchema>

export const UpdatePermissionGroupRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      PermissionGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the permission group.')),
    ]),
    description: v.intersect([
      PermissionGroupDescriptionSchema,
      v.pipe(v.any(), v.description('A brief description for the permission group.')),
    ]),
    applicationPermissions: v.intersect([
      ApplicationPermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type UpdatePermissionGroupRequest = v.InferOutput<typeof UpdatePermissionGroupRequestSchema>

export const UpdateUserRequestSchema = v.partial(
  v.object({
    type: v.intersect([
      UserTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        ),
      ),
    ]),
    firstName: v.intersect([
      FirstNameSchema,
      v.pipe(v.any(), v.description('The first name of the user.')),
    ]),
    lastName: v.intersect([
      LastNameSchema,
      v.pipe(v.any(), v.description('The last name of the user.')),
    ]),
    apiAccess: v.intersect([
      ApiAccessSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        ),
      ),
    ]),
    apiAccessPrincipalArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description('A token that ensures idempotency. This token expires in 10 minutes.'),
      ),
    ]),
  }),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postPermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: AssociateUserToPermissionGroupResponseSchema,
})

export const deletePermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DisassociateUserFromPermissionGroupResponseSchema,
})

export const postPermissionGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the permission group.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
        v.description('A brief description for the permission group.'),
      ),
    ),
    applicationPermissions: v.pipe(
      v.array(ApplicationPermissionSchema),
      v.description(
        "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
  }),
  response: CreatePermissionGroupResponseSchema,
})

export const getPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetPermissionGroupResponseSchema,
})

export const putPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the permission group.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
        v.description('A brief description for the permission group.'),
      ),
      applicationPermissions: v.pipe(
        v.array(ApplicationPermissionSchema),
        v.description(
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: UpdatePermissionGroupResponseSchema,
})

export const deletePermissionGroupPermissionGroupIdHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePermissionGroupResponseSchema,
})

export const getPermissionGroupPermissionGroupIdUsersMaxResultsHandler = defineHandler({
  param: v.object({
    permissionGroupId: v.pipe(
      v.string(),
      v.regex(/.*\S.*/),
      v.minCodePoints(1),
      v.maxCodePoints(26),
    ),
  }),
  query: v.object({
    nextToken: v.optional(v.string()),
    maxResults: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListUsersByPermissionGroupResponseSchema,
})

export const getDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListChangesetsResponseSchema,
})

export const postDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
    changeType: v.pipe(
      v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
      v.description('Indicates how the given change will be applied to the dataset.'),
    ),
    sourceParams: v.pipe(
      v.record(v.string(), StringMapValueSchema),
      v.description('Source Parameters of a Changeset'),
    ),
    formatParams: v.pipe(
      v.record(v.string(), StringMapValueSchema),
      v.description('Format Parameters of a Changeset'),
    ),
  }),
  response: CreateChangesetResponseSchema,
})

export const getDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDataViewsResponseSchema,
})

export const postDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
    autoUpdate: v.optional(v.pipe(v.boolean(), v.description('Common Boolean data type'))),
    sortColumns: v.optional(
      v.pipe(v.array(StringValueLength1to255Schema), v.description('DataView Sort Column List')),
    ),
    partitionColumns: v.optional(
      v.pipe(
        v.array(StringValueLength1to255Schema),
        v.description('DataView Partition Column List'),
      ),
    ),
    asOfTimestamp: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Milliseconds since UTC epoch')),
    ),
    destinationTypeParams: v.pipe(
      v.partial(
        v.object({
          destinationType: v.intersect([
            DataViewDestinationTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
              ),
            ),
          ]),
          s3DestinationExportFileFormat: v.intersect([
            ExportFileFormatSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
              ),
            ),
          ]),
          s3DestinationExportFileFormatOptions: v.intersect([
            S3DestinationFormatOptionsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
              ),
            ),
          ]),
        }),
      ),
      v.description('Structure for the Dataview destination type parameters.'),
    ),
  }),
  response: CreateDataViewResponseSchema,
})

export const getDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
    changesetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID used to identify a Changeset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetChangesetResponseSchema,
})

export const putDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
    changesetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID used to identify a Changeset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
    sourceParams: v.pipe(
      v.record(v.string(), StringMapValueSchema),
      v.description('Source Parameters of a Changeset'),
    ),
    formatParams: v.pipe(
      v.record(v.string(), StringMapValueSchema),
      v.description('Format Parameters of a Changeset'),
    ),
  }),
  response: UpdateChangesetResponseSchema,
})

export const getDatasetsDatasetIdDataviewsv2DataviewIdHandler = defineHandler({
  param: v.object({
    dataviewId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('DataView ID'),
    ),
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDataViewResponseSchema,
})

export const postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsHandler = defineHandler(
  {
    param: v.object({
      dataviewId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('DataView ID'),
      ),
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetExternalDataViewAccessDetailsResponseSchema,
  },
)

export const getDatasetsv2Handler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDatasetsResponseSchema,
})

export const postDatasetsv2Handler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
    datasetTitle: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Title for a given Dataset'),
    ),
    kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
    datasetDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
        v.description('Description of a dataset'),
      ),
    ),
    ownerInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              OwnerNameSchema,
              v.pipe(v.any(), v.description('The name of the Dataset owner.')),
            ]),
            phoneNumber: v.intersect([
              PhoneNumberSchema,
              v.pipe(v.any(), v.description('Phone number for the Dataset owner.')),
            ]),
            email: v.intersect([
              EmailSchema,
              v.pipe(v.any(), v.description('Email address for the Dataset owner.')),
            ]),
          }),
        ),
        v.description('A structure for Dataset owner info.'),
      ),
    ),
    permissionGroupParams: v.pipe(
      v.partial(
        v.object({
          permissionGroupId: v.intersect([
            PermissionGroupIdSchema,
            v.pipe(
              v.any(),
              v.description('The unique identifier for the <code>PermissionGroup</code>.'),
            ),
          ]),
          datasetPermissions: v.intersect([
            ResourcePermissionsListSchema,
            v.pipe(v.any(), v.description('List of resource permissions.')),
          ]),
        }),
      ),
      v.description(
        '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The unique resource identifier for a Dataset.'),
      ),
    ),
    schemaDefinition: v.optional(
      v.pipe(
        v.partial(
          v.object({
            tabularSchemaConfig: v.intersect([
              SchemaDefinitionSchema,
              v.pipe(
                v.any(),
                v.description('The configuration for a schema on a tabular Dataset.'),
              ),
            ]),
          }),
        ),
        v.description('A union of schema types.'),
      ),
    ),
  }),
  response: CreateDatasetResponseSchema,
})

export const getDatasetsv2DatasetIdHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('1 - 255 character String'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDatasetResponseSchema,
})

export const putDatasetsv2DatasetIdHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
    datasetTitle: v.pipe(
      v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Title for a given Dataset'),
    ),
    kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
    datasetDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
        v.description('Description of a dataset'),
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The unique resource identifier for a Dataset.'),
      ),
    ),
    schemaDefinition: v.optional(
      v.pipe(
        v.partial(
          v.object({
            tabularSchemaConfig: v.intersect([
              SchemaDefinitionSchema,
              v.pipe(
                v.any(),
                v.description('The configuration for a schema on a tabular Dataset.'),
              ),
            ]),
          }),
        ),
        v.description('A union of schema types.'),
      ),
    ),
  }),
  response: UpdateDatasetResponseSchema,
})

export const deleteDatasetsv2DatasetIdHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      v.description('ID for a given Dataset'),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteDatasetResponseSchema,
})

export const postUserHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    emailAddress: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/),
        v.minCodePoints(4),
        v.maxCodePoints(320),
      ),
      v.description(
        "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
      ),
    ),
    type: v.pipe(
      v.picklist(['SUPER_USER', 'APP_USER']),
      v.description(
        '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      ),
    ),
    firstName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The first name of the user that you want to register.'),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The last name of the user that you want to register.'),
      ),
    ),
    ApiAccess: v.optional(
      v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        ),
      ),
    ),
    apiAccessPrincipalArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    ),
  }),
  response: CreateUserResponseSchema,
})

export const postUserUserIdDisableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: DisableUserResponseSchema,
})

export const postUserUserIdEnableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: EnableUserResponseSchema,
})

export const getUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetUserResponseSchema,
})

export const putUserUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['SUPER_USER', 'APP_USER']),
        v.description(
          '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        ),
      ),
      firstName: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The first name of the user.'),
      ),
      lastName: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The last name of the user.'),
      ),
      apiAccess: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        ),
      ),
      apiAccessPrincipalArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description(
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: UpdateUserResponseSchema,
})

export const getUserUserIdPermissionGroupsMaxResultsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  query: v.object({
    nextToken: v.optional(v.string()),
    maxResults: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPermissionGroupsByUserResponseSchema,
})

export const postUserUserIdPasswordHandler = defineHandler({
  param: v.object({
    userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Idempotence Token for API operations'),
      ),
    }),
  ),
  response: ResetUserPasswordResponseSchema,
})

export const getCredentialsProgrammaticEnvironmentIdHandler = defineHandler({
  query: v.object({
    durationInMinutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 60, maximum: 720 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(60),
        v.maxValue(720),
      ),
    ),
    environmentId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetProgrammaticAccessCredentialsResponseSchema,
})

export const postWorkingLocationV1Handler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      locationType: v.pipe(
        v.picklist(['INGESTION', 'SAGEMAKER']),
        v.description(
          '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
        ),
      ),
    }),
  ),
  response: GetWorkingLocationResponseSchema,
})

export const getPermissionGroupMaxResultsHandler = defineHandler({
  query: v.object({
    nextToken: v.optional(v.string()),
    maxResults: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPermissionGroupsResponseSchema,
})

export const getUserMaxResultsHandler = defineHandler({
  query: v.object({
    nextToken: v.optional(v.string()),
    maxResults: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListUsersResponseSchema,
})
