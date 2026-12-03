import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StatusCodeSchema = z.int()

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const AssociateUserToPermissionGroupResponseSchema = z.object({
  statusCode: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The returned status code of the response.' }),
    )
    .exactOptional(),
})

export type AssociateUserToPermissionGroupResponse = z.infer<
  typeof AssociateUserToPermissionGroupResponseSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const DatasetIdSchema = z
  .string()
  .min(1)
  .max(26)
  .meta({ description: 'ID for a given Dataset' })

export type DatasetId = z.infer<typeof DatasetIdSchema>

export const ChangesetIdSchema = z
  .string()
  .min(1)
  .max(26)
  .meta({ description: 'ID used to identify a Changeset' })

export type ChangesetId = z.infer<typeof ChangesetIdSchema>

export const CreateChangesetResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the FinSpace Dataset where the Changeset is created.',
          }),
      )
      .exactOptional(),
    changesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier of the Changeset that is created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from a CreateChangeset operation.' })

export type CreateChangesetResponse = z.infer<typeof CreateChangesetResponseSchema>

export const StringMapValueSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .max(1000)

export type StringMapValue = z.infer<typeof StringMapValueSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DataViewIdSchema = z.string().min(1).max(26).meta({ description: 'DataView ID' })

export type DataViewId = z.infer<typeof DataViewIdSchema>

export const CreateDataViewResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier of the Dataset used for the Dataview.' }),
      )
      .exactOptional(),
    dataViewId: z
      .intersection(
        DataViewIdSchema,
        z.any().meta({ description: 'The unique identifier for the created Dataview.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for creating a data view.' })

export type CreateDataViewResponse = z.infer<typeof CreateDataViewResponseSchema>

export const StringValueLength1to255Schema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(255)
  .meta({ description: '1 - 255 character String' })

export type StringValueLength1to255 = z.infer<typeof StringValueLength1to255Schema>

export const DataViewDestinationTypeSchema = z
  .string()
  .meta({ description: 'DataView Destination Type' })

export type DataViewDestinationType = z.infer<typeof DataViewDestinationTypeSchema>

export const ExportFileFormatSchema = z
  .enum(['PARQUET', 'DELIMITED_TEXT'])
  .meta({ description: 'Data View Export File Format' })

export type ExportFileFormat = z.infer<typeof ExportFileFormatSchema>

export const S3DestinationFormatOptionsSchema = z.record(z.string(), StringMapValueSchema)

export type S3DestinationFormatOptions = z.infer<typeof S3DestinationFormatOptionsSchema>

export const CreateDatasetResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z.any().meta({ description: 'The unique identifier for the created Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from a CreateDataset operation' })

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const OwnerNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(250)
  .meta({ description: '1 - 250 character String' })

export type OwnerName = z.infer<typeof OwnerNameSchema>

export const PhoneNumberSchema = z
  .string()
  .regex(/^[\+0-9\#\,\(][\+0-9\-\.\/\(\)\,\#\s]+$/)
  .min(10)
  .max(20)
  .meta({ description: 'PhoneNumber of Dataset Owner' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const EmailSchema = z
  .string()
  .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
  .min(4)
  .max(320)

export type Email = z.infer<typeof EmailSchema>

export const PermissionGroupIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(26)

export type PermissionGroupId = z.infer<typeof PermissionGroupIdSchema>

export const StringValueLength1to250Schema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(250)
  .meta({ description: '1 - 250 character String' })

export type StringValueLength1to250 = z.infer<typeof StringValueLength1to250Schema>

export const ResourcePermissionSchema = z
  .object({
    permission: z
      .intersection(
        StringValueLength1to250Schema,
        z.any().meta({ description: 'Permission for a resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Resource permission for a dataset. When you create a dataset, all the other members of the same user group inherit access to the dataset. You can only create a dataset if your user group has application permission for Create Datasets.</p> <p>The following is a list of valid dataset permissions that you can apply: </p> <ul> <li> <p> <code>ViewDatasetDetails</code> </p> </li> <li> <p> <code>ReadDatasetDetails</code> </p> </li> <li> <p> <code>AddDatasetData</code> </p> </li> <li> <p> <code>CreateDataView</code> </p> </li> <li> <p> <code>EditDatasetMetadata</code> </p> </li> <li> <p> <code>DeleteDataset</code> </p> </li> </ul> <p>For more information on the dataset permissions, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/managing-user-permissions.html#supported-dataset-permissions">Supported Dataset Permissions</a> in the FinSpace User Guide.</p>',
  })

export type ResourcePermission = z.infer<typeof ResourcePermissionSchema>

export const ResourcePermissionsListSchema = z
  .array(ResourcePermissionSchema)
  .meta({ description: 'List of Resource Permissions' })

export type ResourcePermissionsList = z.infer<typeof ResourcePermissionsListSchema>

export const ColumnDataTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Data type of a column.' })

export type ColumnDataType = z.infer<typeof ColumnDataTypeSchema>

export const ColumnNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .max(126)
  .meta({ description: 'Column Name' })

export type ColumnName = z.infer<typeof ColumnNameSchema>

export const ColumnDescriptionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(512)
  .meta({ description: 'Column Description' })

export type ColumnDescription = z.infer<typeof ColumnDescriptionSchema>

export const ColumnDefinitionSchema = z
  .object({
    dataType: z
      .intersection(
        ColumnDataTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Data type of a column.</p> <ul> <li> <p> <code>STRING</code> – A String data type.</p> <p> <code>CHAR</code> – A char data type.</p> <p> <code>INTEGER</code> – An integer data type.</p> <p> <code>TINYINT</code> – A tinyint data type.</p> <p> <code>SMALLINT</code> – A smallint data type.</p> <p> <code>BIGINT</code> – A bigint data type.</p> <p> <code>FLOAT</code> – A float data type.</p> <p> <code>DOUBLE</code> – A double data type.</p> <p> <code>DATE</code> – A date data type.</p> <p> <code>DATETIME</code> – A datetime data type.</p> <p> <code>BOOLEAN</code> – A boolean data type.</p> <p> <code>BINARY</code> – A binary data type.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    columnName: z
      .intersection(ColumnNameSchema, z.any().meta({ description: 'The name of a column.' }))
      .exactOptional(),
    columnDescription: z
      .intersection(
        ColumnDescriptionSchema,
        z.any().meta({ description: 'Description for a column.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The definition of a column in a tabular Dataset.' })

export type ColumnDefinition = z.infer<typeof ColumnDefinitionSchema>

export const ColumnListSchema = z
  .array(ColumnDefinitionSchema)
  .meta({ description: 'List of Column Definitions' })

export type ColumnList = z.infer<typeof ColumnListSchema>

export const ColumnNameListSchema = z
  .array(ColumnNameSchema)
  .meta({ description: 'List of Column Names' })

export type ColumnNameList = z.infer<typeof ColumnNameListSchema>

export const SchemaDefinitionSchema = z
  .object({
    columns: z
      .intersection(ColumnListSchema, z.any().meta({ description: 'List of column definitions.' }))
      .exactOptional(),
    primaryKeyColumns: z
      .intersection(
        ColumnNameListSchema,
        z.any().meta({ description: 'List of column names used for primary key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Definition for a schema on a tabular Dataset.' })

export type SchemaDefinition = z.infer<typeof SchemaDefinitionSchema>

export const CreatePermissionGroupResponseSchema = z.object({
  permissionGroupId: z
    .intersection(
      PermissionGroupIdSchema,
      z.any().meta({ description: 'The unique identifier for the permission group.' }),
    )
    .exactOptional(),
})

export type CreatePermissionGroupResponse = z.infer<typeof CreatePermissionGroupResponseSchema>

export const ApplicationPermissionSchema = z.enum([
  'CreateDataset',
  'ManageClusters',
  'ManageUsersAndGroups',
  'ManageAttributeSets',
  'ViewAuditData',
  'AccessNotebooks',
  'GetTemporaryCredentials',
])

export type ApplicationPermission = z.infer<typeof ApplicationPermissionSchema>

export const UserIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(26)

export type UserId = z.infer<typeof UserIdSchema>

export const CreateUserResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The unique identifier for the user.' }),
    )
    .exactOptional(),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const DeleteDatasetResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z.any().meta({ description: 'The unique identifier for the deleted Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from an DeleteDataset operation' })

export type DeleteDatasetResponse = z.infer<typeof DeleteDatasetResponseSchema>

export const DeletePermissionGroupResponseSchema = z.object({
  permissionGroupId: z
    .intersection(
      PermissionGroupIdSchema,
      z.any().meta({ description: 'The unique identifier for the deleted permission group.' }),
    )
    .exactOptional(),
})

export type DeletePermissionGroupResponse = z.infer<typeof DeletePermissionGroupResponseSchema>

export const DisableUserResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The unique identifier for the disabled user account.' }),
    )
    .exactOptional(),
})

export type DisableUserResponse = z.infer<typeof DisableUserResponseSchema>

export const DisassociateUserFromPermissionGroupResponseSchema = z.object({
  statusCode: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The returned status code of the response.' }),
    )
    .exactOptional(),
})

export type DisassociateUserFromPermissionGroupResponse = z.infer<
  typeof DisassociateUserFromPermissionGroupResponseSchema
>

export const EnableUserResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The unique identifier for the enabled user account.' }),
    )
    .exactOptional(),
})

export type EnableUserResponse = z.infer<typeof EnableUserResponseSchema>

export const ChangesetArnSchema = z.string().meta({ description: 'Arn for a given Changeset' })

export type ChangesetArn = z.infer<typeof ChangesetArnSchema>

export const ChangeTypeSchema = z
  .enum(['REPLACE', 'APPEND', 'MODIFY'])
  .meta({ description: 'Indicates how the given change will be applied to the dataset.' })

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const SourceParamsSchema = z
  .record(z.string(), StringMapValueSchema)
  .meta({ description: 'Source Parameters of a Changeset' })

export type SourceParams = z.infer<typeof SourceParamsSchema>

export const FormatParamsSchema = z
  .record(z.string(), StringMapValueSchema)
  .meta({ description: 'Format Parameters of a Changeset' })

export type FormatParams = z.infer<typeof FormatParamsSchema>

export const TimestampEpochSchema = z.int().meta({ description: 'Milliseconds since UTC epoch' })

export type TimestampEpoch = z.infer<typeof TimestampEpochSchema>

export const IngestionStatusSchema = z
  .enum(['PENDING', 'FAILED', 'SUCCESS', 'RUNNING', 'STOP_REQUESTED'])
  .meta({ description: 'Status of the ingestion process returned from scheduler service.' })

export type IngestionStatus = z.infer<typeof IngestionStatusSchema>

export const ErrorMessageSchema = z
  .string()
  .max(1000)
  .meta({ description: 'Changeset Error Message' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorCategorySchema = z
  .enum([
    'VALIDATION',
    'SERVICE_QUOTA_EXCEEDED',
    'ACCESS_DENIED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INTERNAL_SERVICE_EXCEPTION',
    'CANCELLED',
    'USER_RECOVERABLE',
  ])
  .meta({ description: 'Changeset Error Category' })

export type ErrorCategory = z.infer<typeof ErrorCategorySchema>

export const ChangesetErrorInfoSchema = z
  .object({
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The text of the error message.' }),
      )
      .exactOptional(),
    errorCategory: z
      .intersection(
        ErrorCategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure with error messages.' })

export type ChangesetErrorInfo = z.infer<typeof ChangesetErrorInfoSchema>

export const GetChangesetResponseSchema = z
  .object({
    changesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier for a Changeset.' }),
      )
      .exactOptional(),
    changesetArn: z
      .intersection(
        ChangesetArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Changeset.' }),
      )
      .exactOptional(),
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the FinSpace Dataset where the Changeset is created.',
          }),
      )
      .exactOptional(),
    changeType: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    sourceParams: z
      .intersection(
        SourceParamsSchema,
        z
          .any()
          .meta({ description: 'Options that define the location of the data being ingested.' }),
      )
      .exactOptional(),
    formatParams: z
      .intersection(
        FormatParamsSchema,
        z.any().meta({ description: 'Structure of the source file(s).' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        IngestionStatusSchema,
        z.any().meta({ description: 'The status of Changeset creation operation.' }),
      )
      .exactOptional(),
    errorInfo: z
      .intersection(
        ChangesetErrorInfoSchema,
        z.any().meta({ description: 'The structure with error messages.' }),
      )
      .exactOptional(),
    activeUntilTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    activeFromTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    updatesChangesetId: z
      .intersection(
        ChangesetIdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier of the Changeset that is being updated.' }),
      )
      .exactOptional(),
    updatedByChangesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier of the updated Changeset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from a describe changeset operation' })

export type GetChangesetResponse = z.infer<typeof GetChangesetResponseSchema>

export const BooleanSchema = z.boolean().meta({ description: 'Common Boolean data type' })

export type Boolean = z.infer<typeof BooleanSchema>

export const PartitionColumnListSchema = z
  .array(StringValueLength1to255Schema)
  .meta({ description: 'DataView Partition Column List' })

export type PartitionColumnList = z.infer<typeof PartitionColumnListSchema>

export const DataViewErrorInfoSchema = z
  .object({
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The text of the error message.' }),
      )
      .exactOptional(),
    errorCategory: z
      .intersection(
        ErrorCategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure with error messages.' })

export type DataViewErrorInfo = z.infer<typeof DataViewErrorInfoSchema>

export const SortColumnListSchema = z
  .array(StringValueLength1to255Schema)
  .meta({ description: 'DataView Sort Column List' })

export type SortColumnList = z.infer<typeof SortColumnListSchema>

export const DataViewArnSchema = z.string().meta({ description: 'Arn of a DataView' })

export type DataViewArn = z.infer<typeof DataViewArnSchema>

export const DataViewDestinationTypeParamsSchema = z
  .object({
    destinationType: z.intersection(
      DataViewDestinationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
        }),
    ),
    s3DestinationExportFileFormat: z
      .intersection(
        ExportFileFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    s3DestinationExportFileFormatOptions: z
      .intersection(
        S3DestinationFormatOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure for the Dataview destination type parameters.' })

export type DataViewDestinationTypeParams = z.infer<typeof DataViewDestinationTypeParamsSchema>

export const DataViewStatusSchema = z
  .enum([
    'RUNNING',
    'STARTING',
    'FAILED',
    'CANCELLED',
    'TIMEOUT',
    'SUCCESS',
    'PENDING',
    'FAILED_CLEANUP_FAILED',
  ])
  .meta({ description: 'Status of a DataView' })

export type DataViewStatus = z.infer<typeof DataViewStatusSchema>

export const GetDataViewResponseSchema = z
  .object({
    autoUpdate: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Flag to indicate Dataview should be updated automatically.' }),
      )
      .exactOptional(),
    partitionColumns: z
      .intersection(
        PartitionColumnListSchema,
        z.any().meta({ description: 'Ordered set of column names used to partition data.' }),
      )
      .exactOptional(),
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the Dataset used in the Dataview.' }),
      )
      .exactOptional(),
    asOfTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    errorInfo: z
      .intersection(
        DataViewErrorInfoSchema,
        z.any().meta({ description: 'Information about an error that occurred for the Dataview.' }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    sortColumns: z
      .intersection(
        SortColumnListSchema,
        z.any().meta({ description: 'Columns to be used for sorting the data.' }),
      )
      .exactOptional(),
    dataViewId: z
      .intersection(
        DataViewIdSchema,
        z.any().meta({ description: 'The unique identifier for the Dataview.' }),
      )
      .exactOptional(),
    dataViewArn: z
      .intersection(
        DataViewArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Dataview.' }),
      )
      .exactOptional(),
    destinationTypeParams: z
      .intersection(
        DataViewDestinationTypeParamsSchema,
        z.any().meta({ description: 'Options that define the destination type for the Dataview.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DataViewStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Response from retrieving a dataview, which includes details on the target database and table name',
  })

export type GetDataViewResponse = z.infer<typeof GetDataViewResponseSchema>

export const DatasetArnSchema = z.string().meta({ description: 'Arn of a Dataset' })

export type DatasetArn = z.infer<typeof DatasetArnSchema>

export const DatasetTitleSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(255)
  .meta({ description: 'Title for a given Dataset' })

export type DatasetTitle = z.infer<typeof DatasetTitleSchema>

export const DatasetKindSchema = z
  .enum(['TABULAR', 'NON_TABULAR'])
  .meta({ description: 'Dataset Kind' })

export type DatasetKind = z.infer<typeof DatasetKindSchema>

export const DatasetDescriptionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(1000)
  .meta({ description: 'Description of a dataset' })

export type DatasetDescription = z.infer<typeof DatasetDescriptionSchema>

export const SchemaUnionSchema = z
  .object({
    tabularSchemaConfig: z
      .intersection(
        SchemaDefinitionSchema,
        z.any().meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A union of schema types.' })

export type SchemaUnion = z.infer<typeof SchemaUnionSchema>

export const AliasStringSchema = z
  .string()
  .regex(/^alias\/\S+/)
  .min(1)
  .max(255)

export type AliasString = z.infer<typeof AliasStringSchema>

export const DatasetStatusSchema = z
  .enum(['PENDING', 'FAILED', 'SUCCESS', 'RUNNING'])
  .meta({ description: 'Status of the dataset process returned from scheduler service.' })

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const GetDatasetResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z.any().meta({ description: 'The unique identifier for a Dataset.' }),
      )
      .exactOptional(),
    datasetArn: z
      .intersection(
        DatasetArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Dataset.' }),
      )
      .exactOptional(),
    datasetTitle: z
      .intersection(
        DatasetTitleSchema,
        z.any().meta({ description: 'Display title for a Dataset.' }),
      )
      .exactOptional(),
    kind: z
      .intersection(
        DatasetKindSchema,
        z
          .any()
          .meta({
            description:
              '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    datasetDescription: z
      .intersection(
        DatasetDescriptionSchema,
        z.any().meta({ description: 'A description of the Dataset.' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    schemaDefinition: z
      .intersection(
        SchemaUnionSchema,
        z.any().meta({ description: 'Definition for a schema on a tabular Dataset.' }),
      )
      .exactOptional(),
    alias: z
      .intersection(
        AliasStringSchema,
        z.any().meta({ description: 'The unique resource identifier for a Dataset.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DatasetStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Status of the Dataset creation.</p> <ul> <li> <p> <code>PENDING</code> – Dataset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Dataset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Dataset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Dataset creation is running.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for the GetDataset operation' })

export type GetDatasetResponse = z.infer<typeof GetDatasetResponseSchema>

export const AccessKeyIdSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(255)

export type AccessKeyId = z.infer<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(1000)

export type SecretAccessKey = z.infer<typeof SecretAccessKeySchema>

export const SessionTokenSchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .min(1)
  .max(1000)

export type SessionToken = z.infer<typeof SessionTokenSchema>

export const AwsCredentialsSchema = z
  .object({
    accessKeyId: z
      .intersection(
        AccessKeyIdSchema,
        z.any().meta({ description: ' The unique identifier for the security credentials.' }),
      )
      .exactOptional(),
    secretAccessKey: z
      .intersection(
        SecretAccessKeySchema,
        z.any().meta({ description: ' The secret access key that can be used to sign requests.' }),
      )
      .exactOptional(),
    sessionToken: z
      .intersection(
        SessionTokenSchema,
        z.any().meta({ description: ' The token that users must pass to use the credentials.' }),
      )
      .exactOptional(),
    expiration: z
      .intersection(
        TimestampEpochSchema,
        z.any().meta({ description: ' The Epoch time when the current credentials expire.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The credentials required to access the external Dataview from the S3 location.',
  })

export type AwsCredentials = z.infer<typeof AwsCredentialsSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^.*\S.*$/)
  .min(1)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3KeySchema = z
  .string()
  .regex(/^.*\S.*$/)
  .min(1)
  .max(1024)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3LocationSchema = z
  .object({
    bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: ' The name of the S3 bucket.' }),
    ),
    key: z.intersection(
      S3KeySchema,
      z
        .any()
        .meta({
          description: ' The path of the folder, within the S3 bucket that contains the Dataset.',
        }),
    ),
  })
  .meta({ description: 'The location of an external Dataview in an S3 bucket.' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const GetExternalDataViewAccessDetailsResponseSchema = z.object({
  credentials: z
    .intersection(
      AwsCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'The credentials required to access the external Dataview from the S3 location.',
        }),
    )
    .exactOptional(),
  s3Location: z
    .intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The location where the external Dataview is stored.' }),
    )
    .exactOptional(),
})

export type GetExternalDataViewAccessDetailsResponse = z.infer<
  typeof GetExternalDataViewAccessDetailsResponseSchema
>

export const PermissionGroupNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(255)

export type PermissionGroupName = z.infer<typeof PermissionGroupNameSchema>

export const PermissionGroupDescriptionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4000)

export type PermissionGroupDescription = z.infer<typeof PermissionGroupDescriptionSchema>

export const ApplicationPermissionListSchema = z.array(ApplicationPermissionSchema)

export type ApplicationPermissionList = z.infer<typeof ApplicationPermissionListSchema>

export const PermissionGroupMembershipStatusSchema = z.enum([
  'ADDITION_IN_PROGRESS',
  'ADDITION_SUCCESS',
  'REMOVAL_IN_PROGRESS',
])

export type PermissionGroupMembershipStatus = z.infer<typeof PermissionGroupMembershipStatusSchema>

export const PermissionGroupSchema = z
  .object({
    permissionGroupId: z
      .intersection(
        PermissionGroupIdSchema,
        z.any().meta({ description: ' The unique identifier for the permission group.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        PermissionGroupNameSchema,
        z.any().meta({ description: 'The name of the permission group.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        PermissionGroupDescriptionSchema,
        z.any().meta({ description: ' A brief description for the permission group.' }),
      )
      .exactOptional(),
    applicationPermissions: z
      .intersection(
        ApplicationPermissionListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates the permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the group was created in FinSpace. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Describes the last time the permission group was updated. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
    membershipStatus: z
      .intersection(
        PermissionGroupMembershipStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure for a permission group.' })

export type PermissionGroup = z.infer<typeof PermissionGroupSchema>

export const GetPermissionGroupResponseSchema = z.object({
  permissionGroup: PermissionGroupSchema.exactOptional(),
})

export type GetPermissionGroupResponse = z.infer<typeof GetPermissionGroupResponseSchema>

export const StringValueLength1to2552Schema = z.string().min(1).max(255)

export type StringValueLength1to2552 = z.infer<typeof StringValueLength1to2552Schema>

export const StringValueMaxLength1000Schema = z.string().max(1000)

export type StringValueMaxLength1000 = z.infer<typeof StringValueMaxLength1000Schema>

export const CredentialsSchema = z
  .object({
    accessKeyId: z
      .intersection(
        StringValueLength1to2552Schema,
        z.any().meta({ description: 'The access key identifier.' }),
      )
      .exactOptional(),
    secretAccessKey: z
      .intersection(
        StringValueMaxLength1000Schema,
        z.any().meta({ description: 'The access key.' }),
      )
      .exactOptional(),
    sessionToken: z
      .intersection(
        StringValueMaxLength1000Schema,
        z.any().meta({ description: 'The session token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Short term API credentials.' })

export type Credentials = z.infer<typeof CredentialsSchema>

export const SessionDurationSchema = z.int().min(60).max(720)

export type SessionDuration = z.infer<typeof SessionDurationSchema>

export const GetProgrammaticAccessCredentialsResponseSchema = z
  .object({
    credentials: z
      .intersection(
        CredentialsSchema,
        z.any().meta({ description: 'Returns the programmatic credentials.' }),
      )
      .exactOptional(),
    durationInMinutes: z
      .intersection(
        SessionDurationSchema,
        z
          .any()
          .meta({
            description: 'Returns the duration in which the credentials will remain valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for GetProgrammaticAccessCredentials operation' })

export type GetProgrammaticAccessCredentialsResponse = z.infer<
  typeof GetProgrammaticAccessCredentialsResponseSchema
>

export const UserStatusSchema = z.enum(['CREATING', 'ENABLED', 'DISABLED'])

export type UserStatus = z.infer<typeof UserStatusSchema>

export const FirstNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(50)

export type FirstName = z.infer<typeof FirstNameSchema>

export const LastNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(50)

export type LastName = z.infer<typeof LastNameSchema>

export const UserTypeSchema = z.enum(['SUPER_USER', 'APP_USER'])

export type UserType = z.infer<typeof UserTypeSchema>

export const ApiAccessSchema = z.enum(['ENABLED', 'DISABLED'])

export type ApiAccess = z.infer<typeof ApiAccessSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .min(20)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const GetUserResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the user account that is retrieved.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      UserStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  firstName: z
    .intersection(FirstNameSchema, z.any().meta({ description: 'The first name of the user.' }))
    .exactOptional(),
  lastName: z
    .intersection(LastNameSchema, z.any().meta({ description: 'The last name of the user.' }))
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address that is associated with the user.' }),
    )
    .exactOptional(),
  type: z
    .intersection(
      UserTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates the type of user. </p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> </ul> <ul> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  apiAccess: z
    .intersection(
      ApiAccessSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations. </p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  apiAccessPrincipalArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
    )
    .exactOptional(),
  createTime: z
    .intersection(
      TimestampEpochSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
        }),
    )
    .exactOptional(),
  lastEnabledTime: z
    .intersection(
      TimestampEpochSchema,
      z
        .any()
        .meta({
          description:
            'Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds.',
        }),
    )
    .exactOptional(),
  lastDisabledTime: z
    .intersection(
      TimestampEpochSchema,
      z
        .any()
        .meta({
          description:
            'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
        }),
    )
    .exactOptional(),
  lastModifiedTime: z
    .intersection(
      TimestampEpochSchema,
      z
        .any()
        .meta({
          description:
            'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds.',
        }),
    )
    .exactOptional(),
  lastLoginTime: z
    .intersection(
      TimestampEpochSchema,
      z
        .any()
        .meta({
          description:
            'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds.',
        }),
    )
    .exactOptional(),
})

export type GetUserResponse = z.infer<typeof GetUserResponseSchema>

export const StringValueLength1to1024Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type StringValueLength1to1024 = z.infer<typeof StringValueLength1to1024Schema>

export const StringValueLength1to63Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(63)

export type StringValueLength1to63 = z.infer<typeof StringValueLength1to63Schema>

export const GetWorkingLocationResponseSchema = z.object({
  s3Uri: z
    .intersection(
      StringValueLength1to1024Schema,
      z.any().meta({ description: 'Returns the Amazon S3 URI for the working location.' }),
    )
    .exactOptional(),
  s3Path: z
    .intersection(
      StringValueLength1to1024Schema,
      z.any().meta({ description: 'Returns the Amazon S3 Path for the working location.' }),
    )
    .exactOptional(),
  s3Bucket: z
    .intersection(
      StringValueLength1to63Schema,
      z.any().meta({ description: 'Returns the Amazon S3 bucket name for the working location.' }),
    )
    .exactOptional(),
})

export type GetWorkingLocationResponse = z.infer<typeof GetWorkingLocationResponseSchema>

export const ChangesetSummarySchema = z
  .object({
    changesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier for a Changeset.' }),
      )
      .exactOptional(),
    changesetArn: z
      .intersection(
        ChangesetArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Changeset.' }),
      )
      .exactOptional(),
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
          }),
      )
      .exactOptional(),
    changeType: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    sourceParams: z
      .intersection(
        SourceParamsSchema,
        z
          .any()
          .meta({ description: 'Options that define the location of the data being ingested.' }),
      )
      .exactOptional(),
    formatParams: z
      .intersection(
        FormatParamsSchema,
        z.any().meta({ description: 'Options that define the structure of the source file(s).' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        IngestionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Status of the Changeset ingestion.</p> <ul> <li> <p> <code>PENDING</code> – Changeset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Changeset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Changeset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Changeset creation is running.</p> </li> <li> <p> <code>STOP_REQUESTED</code> – User requested Changeset creation to stop.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    errorInfo: z
      .intersection(
        ChangesetErrorInfoSchema,
        z.any().meta({ description: 'The structure with error messages.' }),
      )
      .exactOptional(),
    activeUntilTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    activeFromTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    updatesChangesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier of the Changeset that is updated.' }),
      )
      .exactOptional(),
    updatedByChangesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier of the updated Changeset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A Changeset is unit of data in a Dataset.' })

export type ChangesetSummary = z.infer<typeof ChangesetSummarySchema>

export const ChangesetListSchema = z
  .array(ChangesetSummarySchema)
  .meta({ description: 'List of Changeset Summaries' })

export type ChangesetList = z.infer<typeof ChangesetListSchema>

export const PaginationTokenSchema = z.string()

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListChangesetsResponseSchema = z
  .object({
    changesets: z
      .intersection(ChangesetListSchema, z.any().meta({ description: 'List of Changesets found.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Response to ListChangesetsResponse. This returns a list of dataset changesets that match the query criteria.',
  })

export type ListChangesetsResponse = z.infer<typeof ListChangesetsResponseSchema>

export const DataViewSummarySchema = z
  .object({
    dataViewId: z
      .intersection(
        DataViewIdSchema,
        z.any().meta({ description: 'The unique identifier for the Dataview.' }),
      )
      .exactOptional(),
    dataViewArn: z
      .intersection(
        DataViewArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Dataview.' }),
      )
      .exactOptional(),
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z.any().meta({ description: 'Th unique identifier for the Dataview Dataset.' }),
      )
      .exactOptional(),
    asOfTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    partitionColumns: z
      .intersection(
        PartitionColumnListSchema,
        z.any().meta({ description: 'Ordered set of column names used to partition data.' }),
      )
      .exactOptional(),
    sortColumns: z
      .intersection(
        SortColumnListSchema,
        z.any().meta({ description: 'Columns to be used for sorting the data.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DataViewStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    errorInfo: z
      .intersection(
        DataViewErrorInfoSchema,
        z.any().meta({ description: 'The structure with error messages.' }),
      )
      .exactOptional(),
    destinationTypeProperties: z
      .intersection(
        DataViewDestinationTypeParamsSchema,
        z.any().meta({ description: 'Information about the Dataview destination.' }),
      )
      .exactOptional(),
    autoUpdate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'The flag to indicate Dataview should be updated automatically.' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure for the summary of a Dataview.' })

export type DataViewSummary = z.infer<typeof DataViewSummarySchema>

export const DataViewListSchema = z
  .array(DataViewSummarySchema)
  .meta({ description: 'List of Data Views' })

export type DataViewList = z.infer<typeof DataViewListSchema>

export const ListDataViewsResponseSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
    )
    .exactOptional(),
  dataViews: z
    .intersection(DataViewListSchema, z.any().meta({ description: 'A list of Dataviews.' }))
    .exactOptional(),
})

export type ListDataViewsResponse = z.infer<typeof ListDataViewsResponseSchema>

export const DatasetOwnerInfoSchema = z
  .object({
    name: z
      .intersection(
        OwnerNameSchema,
        z.any().meta({ description: 'The name of the Dataset owner.' }),
      )
      .exactOptional(),
    phoneNumber: z
      .intersection(
        PhoneNumberSchema,
        z.any().meta({ description: 'Phone number for the Dataset owner.' }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z.any().meta({ description: 'Email address for the Dataset owner.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for Dataset owner info.' })

export type DatasetOwnerInfo = z.infer<typeof DatasetOwnerInfoSchema>

export const DatasetSchema = z
  .object({
    datasetId: z
      .intersection(DatasetIdSchema, z.any().meta({ description: 'An identifier for a Dataset.' }))
      .exactOptional(),
    datasetArn: z
      .intersection(
        DatasetArnSchema,
        z.any().meta({ description: 'The ARN identifier of the Dataset.' }),
      )
      .exactOptional(),
    datasetTitle: z
      .intersection(
        DatasetTitleSchema,
        z.any().meta({ description: 'Display title for a Dataset.' }),
      )
      .exactOptional(),
    kind: z
      .intersection(
        DatasetKindSchema,
        z
          .any()
          .meta({
            description:
              '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    datasetDescription: z
      .intersection(
        DatasetDescriptionSchema,
        z.any().meta({ description: 'Description for a Dataset.' }),
      )
      .exactOptional(),
    ownerInfo: z
      .intersection(
        DatasetOwnerInfoSchema,
        z.any().meta({ description: 'Contact information for a Dataset owner.' }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    schemaDefinition: z
      .intersection(
        SchemaUnionSchema,
        z.any().meta({ description: 'Definition for a schema on a tabular Dataset.' }),
      )
      .exactOptional(),
    alias: z
      .intersection(
        AliasStringSchema,
        z.any().meta({ description: 'The unique resource identifier for a Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure for a Dataset.' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetListSchema = z
  .array(DatasetSchema)
  .meta({ description: 'List of Dataset structures' })

export type DatasetList = z.infer<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = z
  .object({
    datasets: z
      .intersection(DatasetListSchema, z.any().meta({ description: 'List of Datasets.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListDatasets operation' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const PermissionGroupListSchema = z.array(PermissionGroupSchema)

export type PermissionGroupList = z.infer<typeof PermissionGroupListSchema>

export const ListPermissionGroupsResponseSchema = z.object({
  permissionGroups: z
    .intersection(
      PermissionGroupListSchema,
      z.any().meta({ description: 'A list of all the permission groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
    )
    .exactOptional(),
})

export type ListPermissionGroupsResponse = z.infer<typeof ListPermissionGroupsResponseSchema>

export const PermissionGroupByUserSchema = z
  .object({
    permissionGroupId: z
      .intersection(
        PermissionGroupIdSchema,
        z.any().meta({ description: 'The unique identifier for the permission group.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        PermissionGroupNameSchema,
        z.any().meta({ description: 'The name of the permission group.' }),
      )
      .exactOptional(),
    membershipStatus: z
      .intersection(
        PermissionGroupMembershipStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure of a permission group associated with a user account.' })

export type PermissionGroupByUser = z.infer<typeof PermissionGroupByUserSchema>

export const PermissionGroupByUserListSchema = z.array(PermissionGroupByUserSchema)

export type PermissionGroupByUserList = z.infer<typeof PermissionGroupByUserListSchema>

export const ListPermissionGroupsByUserResponseSchema = z.object({
  permissionGroups: z
    .intersection(
      PermissionGroupByUserListSchema,
      z.any().meta({ description: 'A list of returned permission groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
    )
    .exactOptional(),
})

export type ListPermissionGroupsByUserResponse = z.infer<
  typeof ListPermissionGroupsByUserResponseSchema
>

export const UserSchema = z
  .object({
    userId: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The unique identifier for the user.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        UserStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    firstName: z
      .intersection(FirstNameSchema, z.any().meta({ description: 'The first name of the user.' }))
      .exactOptional(),
    lastName: z
      .intersection(LastNameSchema, z.any().meta({ description: ' The last name of the user.' }))
      .exactOptional(),
    emailAddress: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              "The email address of the user. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        UserTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    apiAccess: z
      .intersection(
        ApiAccessSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    apiAccessPrincipalArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
          }),
      )
      .exactOptional(),
    createTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
    lastEnabledTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
    lastDisabledTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
    lastLoginTime: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the user account.' })

export type User = z.infer<typeof UserSchema>

export const UserListSchema = z.array(UserSchema)

export type UserList = z.infer<typeof UserListSchema>

export const ListUsersResponseSchema = z.object({
  users: z
    .intersection(UserListSchema, z.any().meta({ description: 'A list of all the user accounts.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
    )
    .exactOptional(),
})

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const UserByPermissionGroupSchema = z
  .object({
    userId: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'The unique identifier for the user.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        UserStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    firstName: z
      .intersection(FirstNameSchema, z.any().meta({ description: 'The first name of the user.' }))
      .exactOptional(),
    lastName: z
      .intersection(LastNameSchema, z.any().meta({ description: 'The last name of the user.' }))
      .exactOptional(),
    emailAddress: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              "The email address of the user. The email address serves as a unique identifier for each user and cannot be changed after it's created.",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        UserTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    apiAccess: z
      .intersection(
        ApiAccessSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the user can access FinSpace API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the API operations.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any API operations.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    apiAccessPrincipalArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({ description: 'The IAM ARN identifier that is attached to FinSpace API calls.' }),
      )
      .exactOptional(),
    membershipStatus: z
      .intersection(
        PermissionGroupMembershipStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure of a user account associated with a permission group.' })

export type UserByPermissionGroup = z.infer<typeof UserByPermissionGroupSchema>

export const UserByPermissionGroupListSchema = z.array(UserByPermissionGroupSchema)

export type UserByPermissionGroupList = z.infer<typeof UserByPermissionGroupListSchema>

export const ListUsersByPermissionGroupResponseSchema = z.object({
  users: z
    .intersection(
      UserByPermissionGroupListSchema,
      z.any().meta({ description: 'Lists details of all users in a specific permission group.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'A token that indicates where a results page should begin.' }),
    )
    .exactOptional(),
})

export type ListUsersByPermissionGroupResponse = z.infer<
  typeof ListUsersByPermissionGroupResponseSchema
>

export const PasswordSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(8)
  .max(20)

export type Password = z.infer<typeof PasswordSchema>

export const ResetUserPasswordResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the user that a new password is generated for.',
        }),
    )
    .exactOptional(),
  temporaryPassword: z
    .intersection(
      PasswordSchema,
      z
        .any()
        .meta({
          description:
            'A randomly generated temporary password for the requested user account. This password expires in 7 days.',
        }),
    )
    .exactOptional(),
})

export type ResetUserPasswordResponse = z.infer<typeof ResetUserPasswordResponseSchema>

export const UpdateChangesetResponseSchema = z
  .object({
    changesetId: z
      .intersection(
        ChangesetIdSchema,
        z.any().meta({ description: 'The unique identifier for the Changeset to update.' }),
      )
      .exactOptional(),
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from a update changeset operation.' })

export type UpdateChangesetResponse = z.infer<typeof UpdateChangesetResponseSchema>

export const UpdateDatasetResponseSchema = z
  .object({
    datasetId: z
      .intersection(
        DatasetIdSchema,
        z.any().meta({ description: 'The unique identifier for updated Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response from an UpdateDataset operation' })

export type UpdateDatasetResponse = z.infer<typeof UpdateDatasetResponseSchema>

export const UpdatePermissionGroupResponseSchema = z.object({
  permissionGroupId: z
    .intersection(
      PermissionGroupIdSchema,
      z.any().meta({ description: 'The unique identifier for the updated permission group.' }),
    )
    .exactOptional(),
})

export type UpdatePermissionGroupResponse = z.infer<typeof UpdatePermissionGroupResponseSchema>

export const UpdateUserResponseSchema = z.object({
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The unique identifier of the updated user account.' }),
    )
    .exactOptional(),
})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)
  .meta({ description: 'Idempotence Token for API operations' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const AssociateUserToPermissionGroupRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type AssociateUserToPermissionGroupRequest = z.infer<
  typeof AssociateUserToPermissionGroupRequestSchema
>

export const CreateChangesetRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'A token that ensures idempotency. This token expires in 10 minutes.',
          }),
      )
      .exactOptional(),
    changeType: z.intersection(
      ChangeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The option to indicate how a Changeset will be applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset will be considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset will be considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
        }),
    ),
    sourceParams: z.intersection(
      SourceParamsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a> section.</p>',
        }),
    ),
    formatParams: z.intersection(
      FormatParamsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
        }),
    ),
  })
  .meta({ description: 'The request for a CreateChangeset operation.' })

export type CreateChangesetRequest = z.infer<typeof CreateChangesetRequestSchema>

export const CreateDataViewRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'A token that ensures idempotency. This token expires in 10 minutes.',
          }),
      )
      .exactOptional(),
    autoUpdate: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Flag to indicate Dataview should be updated automatically.' }),
      )
      .exactOptional(),
    sortColumns: z
      .intersection(
        SortColumnListSchema,
        z.any().meta({ description: 'Columns to be used for sorting the data.' }),
      )
      .exactOptional(),
    partitionColumns: z
      .intersection(
        PartitionColumnListSchema,
        z.any().meta({ description: 'Ordered set of column names used to partition data.' }),
      )
      .exactOptional(),
    asOfTimestamp: z
      .intersection(
        TimestampEpochSchema,
        z
          .any()
          .meta({
            description:
              'Beginning time to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
          }),
      )
      .exactOptional(),
    destinationTypeParams: z.intersection(
      DataViewDestinationTypeParamsSchema,
      z.any().meta({ description: 'Options that define the destination type for the Dataview.' }),
    ),
  })
  .meta({ description: 'Request for creating a data view.' })

export type CreateDataViewRequest = z.infer<typeof CreateDataViewRequestSchema>

export const PermissionGroupParamsSchema = z
  .object({
    permissionGroupId: z
      .intersection(
        PermissionGroupIdSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the <code>PermissionGroup</code>.' }),
      )
      .exactOptional(),
    datasetPermissions: z
      .intersection(
        ResourcePermissionsListSchema,
        z.any().meta({ description: 'List of resource permissions.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
  })

export type PermissionGroupParams = z.infer<typeof PermissionGroupParamsSchema>

export const CreateDatasetRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'A token that ensures idempotency. This token expires in 10 minutes.',
          }),
      )
      .exactOptional(),
    datasetTitle: z.intersection(
      DatasetTitleSchema,
      z.any().meta({ description: 'Display title for a FinSpace Dataset.' }),
    ),
    kind: z.intersection(
      DatasetKindSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        }),
    ),
    datasetDescription: z
      .intersection(
        DatasetDescriptionSchema,
        z.any().meta({ description: 'Description of a Dataset.' }),
      )
      .exactOptional(),
    ownerInfo: z
      .intersection(
        DatasetOwnerInfoSchema,
        z.any().meta({ description: 'Contact information for a Dataset owner.' }),
      )
      .exactOptional(),
    permissionGroupParams: z.intersection(
      PermissionGroupParamsSchema,
      z.any().meta({ description: 'Permission group parameters for Dataset permissions.' }),
    ),
    alias: z
      .intersection(
        AliasStringSchema,
        z.any().meta({ description: 'The unique resource identifier for a Dataset.' }),
      )
      .exactOptional(),
    schemaDefinition: z
      .intersection(
        SchemaUnionSchema,
        z.any().meta({ description: 'Definition for a schema on a tabular Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request for a CreateDataset operation' })

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreatePermissionGroupRequestSchema = z.object({
  name: z.intersection(
    PermissionGroupNameSchema,
    z.any().meta({ description: 'The name of the permission group.' }),
  ),
  description: z
    .intersection(
      PermissionGroupDescriptionSchema,
      z.any().meta({ description: 'A brief description for the permission group.' }),
    )
    .exactOptional(),
  applicationPermissions: z.intersection(
    ApplicationPermissionListSchema,
    z
      .any()
      .meta({
        description:
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type CreatePermissionGroupRequest = z.infer<typeof CreatePermissionGroupRequestSchema>

export const CreateUserRequestSchema = z.object({
  emailAddress: z.intersection(
    EmailSchema,
    z
      .any()
      .meta({
        description:
          "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
      }),
  ),
  type: z.intersection(
    UserTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      }),
  ),
  firstName: z
    .intersection(
      FirstNameSchema,
      z.any().meta({ description: 'The first name of the user that you want to register.' }),
    )
    .exactOptional(),
  lastName: z
    .intersection(
      LastNameSchema,
      z.any().meta({ description: 'The last name of the user that you want to register.' }),
    )
    .exactOptional(),
  ApiAccess: z
    .intersection(
      ApiAccessSchema,
      z
        .any()
        .meta({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  apiAccessPrincipalArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const DeleteDatasetRequestSchema = z
  .object({})
  .meta({ description: 'The request for a DeleteDataset operation.' })

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DeletePermissionGroupRequestSchema = z.object({})

export type DeletePermissionGroupRequest = z.infer<typeof DeletePermissionGroupRequestSchema>

export const DisableUserRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type DisableUserRequest = z.infer<typeof DisableUserRequestSchema>

export const DisassociateUserFromPermissionGroupRequestSchema = z.object({})

export type DisassociateUserFromPermissionGroupRequest = z.infer<
  typeof DisassociateUserFromPermissionGroupRequestSchema
>

export const EnableUserRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type EnableUserRequest = z.infer<typeof EnableUserRequestSchema>

export const GetChangesetRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a changeset.' })

export type GetChangesetRequest = z.infer<typeof GetChangesetRequestSchema>

export const GetDataViewRequestSchema = z
  .object({})
  .meta({
    description:
      'Request for retrieving a data view detail. Grouped / accessible within a dataset by its dataset id.',
  })

export type GetDataViewRequest = z.infer<typeof GetDataViewRequestSchema>

export const GetDatasetRequestSchema = z
  .object({})
  .meta({ description: 'Request for the GetDataset operation.' })

export type GetDatasetRequest = z.infer<typeof GetDatasetRequestSchema>

export const GetExternalDataViewAccessDetailsRequestSchema = z.object({})

export type GetExternalDataViewAccessDetailsRequest = z.infer<
  typeof GetExternalDataViewAccessDetailsRequestSchema
>

export const GetPermissionGroupRequestSchema = z.object({})

export type GetPermissionGroupRequest = z.infer<typeof GetPermissionGroupRequestSchema>

export const IdTypeSchema = z.string().min(1).max(26)

export type IdType = z.infer<typeof IdTypeSchema>

export const GetProgrammaticAccessCredentialsRequestSchema = z
  .object({})
  .meta({ description: 'Request for GetProgrammaticAccessCredentials operation' })

export type GetProgrammaticAccessCredentialsRequest = z.infer<
  typeof GetProgrammaticAccessCredentialsRequestSchema
>

export const GetUserRequestSchema = z.object({})

export type GetUserRequest = z.infer<typeof GetUserRequestSchema>

export const LocationTypeSchema = z.enum(['INGESTION', 'SAGEMAKER'])

export type LocationType = z.infer<typeof LocationTypeSchema>

export const GetWorkingLocationRequestSchema = z.object({
  locationType: z
    .intersection(
      LocationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetWorkingLocationRequest = z.infer<typeof GetWorkingLocationRequestSchema>

export const ResultLimitSchema = z.int().min(1).max(100)

export type ResultLimit = z.infer<typeof ResultLimitSchema>

export const ListChangesetsRequestSchema = z
  .object({})
  .meta({ description: 'Request to ListChangesetsRequest. It exposes minimal query filters.' })

export type ListChangesetsRequest = z.infer<typeof ListChangesetsRequestSchema>

export const ListDataViewsRequestSchema = z
  .object({})
  .meta({ description: 'Request for a list data views.' })

export type ListDataViewsRequest = z.infer<typeof ListDataViewsRequestSchema>

export const ListDatasetsRequestSchema = z
  .object({})
  .meta({ description: 'Request for the ListDatasets operation.' })

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const ListPermissionGroupsByUserRequestSchema = z.object({})

export type ListPermissionGroupsByUserRequest = z.infer<
  typeof ListPermissionGroupsByUserRequestSchema
>

export const ListPermissionGroupsRequestSchema = z.object({})

export type ListPermissionGroupsRequest = z.infer<typeof ListPermissionGroupsRequestSchema>

export const ListUsersByPermissionGroupRequestSchema = z.object({})

export type ListUsersByPermissionGroupRequest = z.infer<
  typeof ListUsersByPermissionGroupRequestSchema
>

export const ListUsersRequestSchema = z.object({})

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const ResetUserPasswordRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type ResetUserPasswordRequest = z.infer<typeof ResetUserPasswordRequestSchema>

export const StringMapKeySchema = z
  .string()
  .regex(/[\s\S]*\S[\s\S]*/)
  .max(128)

export type StringMapKey = z.infer<typeof StringMapKeySchema>

export const UpdateChangesetRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'A token that ensures idempotency. This token expires in 10 minutes.',
          }),
      )
      .exactOptional(),
    sourceParams: z.intersection(
      SourceParamsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a>section.</p>',
        }),
    ),
    formatParams: z.intersection(
      FormatParamsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
        }),
    ),
  })
  .meta({ description: 'Request to update an existing changeset.' })

export type UpdateChangesetRequest = z.infer<typeof UpdateChangesetRequestSchema>

export const UpdateDatasetRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'A token that ensures idempotency. This token expires in 10 minutes.',
          }),
      )
      .exactOptional(),
    datasetTitle: z.intersection(
      DatasetTitleSchema,
      z.any().meta({ description: 'A display title for the Dataset.' }),
    ),
    kind: z.intersection(
      DatasetKindSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format in which the Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        }),
    ),
    datasetDescription: z
      .intersection(
        DatasetDescriptionSchema,
        z.any().meta({ description: 'A description for the Dataset.' }),
      )
      .exactOptional(),
    alias: z
      .intersection(
        AliasStringSchema,
        z.any().meta({ description: 'The unique resource identifier for a Dataset.' }),
      )
      .exactOptional(),
    schemaDefinition: z
      .intersection(
        SchemaUnionSchema,
        z.any().meta({ description: 'Definition for a schema on a tabular Dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request for an UpdateDataset operation' })

export type UpdateDatasetRequest = z.infer<typeof UpdateDatasetRequestSchema>

export const UpdatePermissionGroupRequestSchema = z.object({
  name: z
    .intersection(
      PermissionGroupNameSchema,
      z.any().meta({ description: 'The name of the permission group.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      PermissionGroupDescriptionSchema,
      z.any().meta({ description: 'A brief description for the permission group.' }),
    )
    .exactOptional(),
  applicationPermissions: z
    .intersection(
      ApplicationPermissionListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type UpdatePermissionGroupRequest = z.infer<typeof UpdatePermissionGroupRequestSchema>

export const UpdateUserRequestSchema = z.object({
  type: z
    .intersection(
      UserTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  firstName: z
    .intersection(FirstNameSchema, z.any().meta({ description: 'The first name of the user.' }))
    .exactOptional(),
  lastName: z
    .intersection(LastNameSchema, z.any().meta({ description: 'The last name of the user.' }))
    .exactOptional(),
  apiAccess: z
    .intersection(
      ApiAccessSchema,
      z
        .any()
        .meta({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  apiAccessPrincipalArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
    )
    .exactOptional(),
})

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postPermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: AssociateUserToPermissionGroupResponseSchema,
})

export const deletePermissionGroupPermissionGroupIdUsersUserIdHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateUserFromPermissionGroupResponseSchema,
})

export const postPermissionGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the permission group.' }),
    description: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(4000)
      .meta({ description: 'A brief description for the permission group.' })
      .exactOptional(),
    applicationPermissions: z
      .array(ApplicationPermissionSchema)
      .meta({
        description:
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      }),
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: CreatePermissionGroupResponseSchema,
})

export const getPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPermissionGroupResponseSchema,
})

export const putPermissionGroupPermissionGroupIdHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the permission group.' })
      .exactOptional(),
    description: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(4000)
      .meta({ description: 'A brief description for the permission group.' })
      .exactOptional(),
    applicationPermissions: z
      .array(ApplicationPermissionSchema)
      .meta({
        description:
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: UpdatePermissionGroupResponseSchema,
})

export const deletePermissionGroupPermissionGroupIdHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePermissionGroupResponseSchema,
})

export const getPermissionGroupPermissionGroupIdUsersMaxResultsHandler = defineHandler({
  param: z.object({
    permissionGroupId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListUsersByPermissionGroupResponseSchema,
})

export const getDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListChangesetsResponseSchema,
})

export const postDatasetsDatasetIdChangesetsv2Handler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
    changeType: z
      .enum(['REPLACE', 'APPEND', 'MODIFY'])
      .meta({ description: 'Indicates how the given change will be applied to the dataset.' }),
    sourceParams: z
      .record(z.string(), StringMapValueSchema)
      .meta({ description: 'Source Parameters of a Changeset' }),
    formatParams: z
      .record(z.string(), StringMapValueSchema)
      .meta({ description: 'Format Parameters of a Changeset' }),
  }),
  response: CreateChangesetResponseSchema,
})

export const getDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDataViewsResponseSchema,
})

export const postDatasetsDatasetIdDataviewsv2Handler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
    autoUpdate: z.boolean().meta({ description: 'Common Boolean data type' }).exactOptional(),
    sortColumns: z
      .array(StringValueLength1to255Schema)
      .meta({ description: 'DataView Sort Column List' })
      .exactOptional(),
    partitionColumns: z
      .array(StringValueLength1to255Schema)
      .meta({ description: 'DataView Partition Column List' })
      .exactOptional(),
    asOfTimestamp: z.int().meta({ description: 'Milliseconds since UTC epoch' }).exactOptional(),
    destinationTypeParams: z
      .object({
        destinationType: z
          .intersection(
            DataViewDestinationTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        s3DestinationExportFileFormat: z
          .intersection(
            ExportFileFormatSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        s3DestinationExportFileFormatOptions: z
          .intersection(
            S3DestinationFormatOptionsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Structure for the Dataview destination type parameters.' }),
  }),
  response: CreateDataViewResponseSchema,
})

export const getDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
    changesetId: z.string().min(1).max(26).meta({ description: 'ID used to identify a Changeset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetChangesetResponseSchema,
})

export const putDatasetsDatasetIdChangesetsv2ChangesetIdHandler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
    changesetId: z.string().min(1).max(26).meta({ description: 'ID used to identify a Changeset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
    sourceParams: z
      .record(z.string(), StringMapValueSchema)
      .meta({ description: 'Source Parameters of a Changeset' }),
    formatParams: z
      .record(z.string(), StringMapValueSchema)
      .meta({ description: 'Format Parameters of a Changeset' }),
  }),
  response: UpdateChangesetResponseSchema,
})

export const getDatasetsDatasetIdDataviewsv2DataviewIdHandler = defineHandler({
  param: z.object({
    dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDataViewResponseSchema,
})

export const postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsHandler = defineHandler(
  {
    param: z.object({
      dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
      datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetExternalDataViewAccessDetailsResponseSchema,
  },
)

export const getDatasetsv2Handler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const postDatasetsv2Handler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
    datasetTitle: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255)
      .meta({ description: 'Title for a given Dataset' }),
    kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
    datasetDescription: z
      .string()
      .regex(/[\s\S]*/)
      .max(1000)
      .meta({ description: 'Description of a dataset' })
      .exactOptional(),
    ownerInfo: z
      .object({
        name: z
          .intersection(
            OwnerNameSchema,
            z.any().meta({ description: 'The name of the Dataset owner.' }),
          )
          .exactOptional(),
        phoneNumber: z
          .intersection(
            PhoneNumberSchema,
            z.any().meta({ description: 'Phone number for the Dataset owner.' }),
          )
          .exactOptional(),
        email: z
          .intersection(
            EmailSchema,
            z.any().meta({ description: 'Email address for the Dataset owner.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A structure for Dataset owner info.' })
      .exactOptional(),
    permissionGroupParams: z
      .object({
        permissionGroupId: z
          .intersection(
            PermissionGroupIdSchema,
            z
              .any()
              .meta({ description: 'The unique identifier for the <code>PermissionGroup</code>.' }),
          )
          .exactOptional(),
        datasetPermissions: z
          .intersection(
            ResourcePermissionsListSchema,
            z.any().meta({ description: 'List of resource permissions.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
      }),
    alias: z
      .string()
      .regex(/^alias\/\S+/)
      .min(1)
      .max(255)
      .meta({ description: 'The unique resource identifier for a Dataset.' })
      .exactOptional(),
    schemaDefinition: z
      .object({
        tabularSchemaConfig: z
          .intersection(
            SchemaDefinitionSchema,
            z.any().meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A union of schema types.' })
      .exactOptional(),
  }),
  response: CreateDatasetResponseSchema,
})

export const getDatasetsv2DatasetIdHandler = defineHandler({
  param: z.object({
    datasetId: z
      .string()
      .regex(/[\s\S]*\S[\s\S]*/)
      .min(1)
      .max(255)
      .meta({ description: '1 - 255 character String' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDatasetResponseSchema,
})

export const putDatasetsv2DatasetIdHandler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
    datasetTitle: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(255)
      .meta({ description: 'Title for a given Dataset' }),
    kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
    datasetDescription: z
      .string()
      .regex(/[\s\S]*/)
      .max(1000)
      .meta({ description: 'Description of a dataset' })
      .exactOptional(),
    alias: z
      .string()
      .regex(/^alias\/\S+/)
      .min(1)
      .max(255)
      .meta({ description: 'The unique resource identifier for a Dataset.' })
      .exactOptional(),
    schemaDefinition: z
      .object({
        tabularSchemaConfig: z
          .intersection(
            SchemaDefinitionSchema,
            z.any().meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A union of schema types.' })
      .exactOptional(),
  }),
  response: UpdateDatasetResponseSchema,
})

export const deleteDatasetsv2DatasetIdHandler = defineHandler({
  param: z.object({
    datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDatasetResponseSchema,
})

export const postUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    emailAddress: z
      .string()
      .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
      .min(4)
      .max(320)
      .meta({
        description:
          "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
      }),
    type: z
      .enum(['SUPER_USER', 'APP_USER'])
      .meta({
        description:
          '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      }),
    firstName: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(50)
      .meta({ description: 'The first name of the user that you want to register.' })
      .exactOptional(),
    lastName: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(50)
      .meta({ description: 'The last name of the user that you want to register.' })
      .exactOptional(),
    ApiAccess: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
      })
      .exactOptional(),
    apiAccessPrincipalArn: z
      .string()
      .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
      .min(20)
      .max(2048)
      .meta({
        description:
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: CreateUserResponseSchema,
})

export const postUserUserIdDisableHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: DisableUserResponseSchema,
})

export const postUserUserIdEnableHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: EnableUserResponseSchema,
})

export const getUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetUserResponseSchema,
})

export const putUserUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    type: z
      .enum(['SUPER_USER', 'APP_USER'])
      .meta({
        description:
          '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      })
      .exactOptional(),
    firstName: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(50)
      .meta({ description: 'The first name of the user.' })
      .exactOptional(),
    lastName: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(50)
      .meta({ description: 'The last name of the user.' })
      .exactOptional(),
    apiAccess: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
      })
      .exactOptional(),
    apiAccessPrincipalArn: z
      .string()
      .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
      .min(20)
      .max(2048)
      .meta({
        description:
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: UpdateUserResponseSchema,
})

export const getUserUserIdPermissionGroupsMaxResultsHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPermissionGroupsByUserResponseSchema,
})

export const postUserUserIdPasswordHandler = defineHandler({
  param: z.object({
    userId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(128)
      .meta({ description: 'Idempotence Token for API operations' })
      .exactOptional(),
  }),
  response: ResetUserPasswordResponseSchema,
})

export const getCredentialsProgrammaticEnvironmentIdHandler = defineHandler({
  query: z.object({
    durationInMinutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(60).max(720),
      )
      .exactOptional(),
    environmentId: z.string().min(1).max(26),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetProgrammaticAccessCredentialsResponseSchema,
})

export const postWorkingLocationV1Handler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    locationType: z
      .enum(['INGESTION', 'SAGEMAKER'])
      .meta({
        description:
          '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: GetWorkingLocationResponseSchema,
})

export const getPermissionGroupMaxResultsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPermissionGroupsResponseSchema,
})

export const getUserMaxResultsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListUsersResponseSchema,
})
