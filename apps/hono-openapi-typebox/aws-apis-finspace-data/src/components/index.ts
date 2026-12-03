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

export const StatusCodeSchema = Type.Integer({ ref: 'StatusCode' })

export type StatusCode = Static<typeof StatusCodeSchema>

export const AssociateUserToPermissionGroupResponseSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The returned status code of the response.' }),
      ]),
    ),
  },
  { ref: 'AssociateUserToPermissionGroupResponse' },
)

export type AssociateUserToPermissionGroupResponse = Static<
  typeof AssociateUserToPermissionGroupResponseSchema
>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const DatasetIdSchema = Type.String({
  ref: 'DatasetId',
  minLength: 1,
  maxLength: 26,
  description: 'ID for a given Dataset',
})

export type DatasetId = Static<typeof DatasetIdSchema>

export const ChangesetIdSchema = Type.String({
  ref: 'ChangesetId',
  minLength: 1,
  maxLength: 26,
  description: 'ID used to identify a Changeset',
})

export type ChangesetId = Static<typeof ChangesetIdSchema>

export const CreateChangesetResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({
          description:
            'The unique identifier for the FinSpace Dataset where the Changeset is created.',
        }),
      ]),
    ),
    changesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier of the Changeset that is created.' }),
      ]),
    ),
  },
  { ref: 'CreateChangesetResponse', description: 'The response from a CreateChangeset operation.' },
)

export type CreateChangesetResponse = Static<typeof CreateChangesetResponseSchema>

export const StringMapValueSchema = Type.String({
  ref: 'StringMapValue',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 1000,
})

export type StringMapValue = Static<typeof StringMapValueSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DataViewIdSchema = Type.String({
  ref: 'DataViewId',
  minLength: 1,
  maxLength: 26,
  description: 'DataView ID',
})

export type DataViewId = Static<typeof DataViewIdSchema>

export const CreateDataViewResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier of the Dataset used for the Dataview.' }),
      ]),
    ),
    dataViewId: Type.Optional(
      Type.Intersect([
        DataViewIdSchema,
        Type.Any({ description: 'The unique identifier for the created Dataview.' }),
      ]),
    ),
  },
  { ref: 'CreateDataViewResponse', description: 'Response for creating a data view.' },
)

export type CreateDataViewResponse = Static<typeof CreateDataViewResponseSchema>

export const StringValueLength1to255Schema = Type.String({
  ref: 'StringValueLength1to255',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
  description: '1 - 255 character String',
})

export type StringValueLength1to255 = Static<typeof StringValueLength1to255Schema>

export const DataViewDestinationTypeSchema = Type.String({
  ref: 'DataViewDestinationType',
  description: 'DataView Destination Type',
})

export type DataViewDestinationType = Static<typeof DataViewDestinationTypeSchema>

export const ExportFileFormatSchema = Type.Union(
  [Type.Literal('PARQUET'), Type.Literal('DELIMITED_TEXT')],
  { ref: 'ExportFileFormat', description: 'Data View Export File Format' },
)

export type ExportFileFormat = Static<typeof ExportFileFormatSchema>

export const S3DestinationFormatOptionsSchema = Type.Record(Type.String(), StringMapValueSchema, {
  ref: 'S3DestinationFormatOptions',
})

export type S3DestinationFormatOptions = Static<typeof S3DestinationFormatOptionsSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier for the created Dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetResponse', description: 'The response from a CreateDataset operation' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const OwnerNameSchema = Type.String({
  ref: 'OwnerName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 250,
  description: '1 - 250 character String',
})

export type OwnerName = Static<typeof OwnerNameSchema>

export const PhoneNumberSchema = Type.String({
  ref: 'PhoneNumber',
  pattern: '^[\\+0-9\\#\\,\\(][\\+0-9\\-\\.\\/\\(\\)\\,\\#\\s]+$',
  minLength: 10,
  maxLength: 20,
  description: 'PhoneNumber of Dataset Owner',
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  pattern: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,4}',
  minLength: 4,
  maxLength: 320,
})

export type Email = Static<typeof EmailSchema>

export const PermissionGroupIdSchema = Type.String({
  ref: 'PermissionGroupId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 26,
})

export type PermissionGroupId = Static<typeof PermissionGroupIdSchema>

export const StringValueLength1to250Schema = Type.String({
  ref: 'StringValueLength1to250',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 250,
  description: '1 - 250 character String',
})

export type StringValueLength1to250 = Static<typeof StringValueLength1to250Schema>

export const ResourcePermissionSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Intersect([
        StringValueLength1to250Schema,
        Type.Any({ description: 'Permission for a resource.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePermission',
    description:
      '<p>Resource permission for a dataset. When you create a dataset, all the other members of the same user group inherit access to the dataset. You can only create a dataset if your user group has application permission for Create Datasets.</p> <p>The following is a list of valid dataset permissions that you can apply: </p> <ul> <li> <p> <code>ViewDatasetDetails</code> </p> </li> <li> <p> <code>ReadDatasetDetails</code> </p> </li> <li> <p> <code>AddDatasetData</code> </p> </li> <li> <p> <code>CreateDataView</code> </p> </li> <li> <p> <code>EditDatasetMetadata</code> </p> </li> <li> <p> <code>DeleteDataset</code> </p> </li> </ul> <p>For more information on the dataset permissions, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/managing-user-permissions.html#supported-dataset-permissions">Supported Dataset Permissions</a> in the FinSpace User Guide.</p>',
  },
)

export type ResourcePermission = Static<typeof ResourcePermissionSchema>

export const ResourcePermissionsListSchema = Type.Array(ResourcePermissionSchema, {
  ref: 'ResourcePermissionsList',
  description: 'List of Resource Permissions',
})

export type ResourcePermissionsList = Static<typeof ResourcePermissionsListSchema>

export const ColumnDataTypeSchema = Type.Union(
  [
    Type.Literal('STRING'),
    Type.Literal('CHAR'),
    Type.Literal('INTEGER'),
    Type.Literal('TINYINT'),
    Type.Literal('SMALLINT'),
    Type.Literal('BIGINT'),
    Type.Literal('FLOAT'),
    Type.Literal('DOUBLE'),
    Type.Literal('DATE'),
    Type.Literal('DATETIME'),
    Type.Literal('BOOLEAN'),
    Type.Literal('BINARY'),
  ],
  { ref: 'ColumnDataType', description: 'Data type of a column.' },
)

export type ColumnDataType = Static<typeof ColumnDataTypeSchema>

export const ColumnNameSchema = Type.String({
  ref: 'ColumnName',
  pattern: '.*\\S.*',
  maxLength: 126,
  description: 'Column Name',
})

export type ColumnName = Static<typeof ColumnNameSchema>

export const ColumnDescriptionSchema = Type.String({
  ref: 'ColumnDescription',
  pattern: '[\\s\\S]*',
  maxLength: 512,
  description: 'Column Description',
})

export type ColumnDescription = Static<typeof ColumnDescriptionSchema>

export const ColumnDefinitionSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Intersect([
        ColumnDataTypeSchema,
        Type.Any({
          description:
            '<p>Data type of a column.</p> <ul> <li> <p> <code>STRING</code> – A String data type.</p> <p> <code>CHAR</code> – A char data type.</p> <p> <code>INTEGER</code> – An integer data type.</p> <p> <code>TINYINT</code> – A tinyint data type.</p> <p> <code>SMALLINT</code> – A smallint data type.</p> <p> <code>BIGINT</code> – A bigint data type.</p> <p> <code>FLOAT</code> – A float data type.</p> <p> <code>DOUBLE</code> – A double data type.</p> <p> <code>DATE</code> – A date data type.</p> <p> <code>DATETIME</code> – A datetime data type.</p> <p> <code>BOOLEAN</code> – A boolean data type.</p> <p> <code>BINARY</code> – A binary data type.</p> </li> </ul>',
        }),
      ]),
    ),
    columnName: Type.Optional(
      Type.Intersect([ColumnNameSchema, Type.Any({ description: 'The name of a column.' })]),
    ),
    columnDescription: Type.Optional(
      Type.Intersect([
        ColumnDescriptionSchema,
        Type.Any({ description: 'Description for a column.' }),
      ]),
    ),
  },
  { ref: 'ColumnDefinition', description: 'The definition of a column in a tabular Dataset.' },
)

export type ColumnDefinition = Static<typeof ColumnDefinitionSchema>

export const ColumnListSchema = Type.Array(ColumnDefinitionSchema, {
  ref: 'ColumnList',
  description: 'List of Column Definitions',
})

export type ColumnList = Static<typeof ColumnListSchema>

export const ColumnNameListSchema = Type.Array(ColumnNameSchema, {
  ref: 'ColumnNameList',
  description: 'List of Column Names',
})

export type ColumnNameList = Static<typeof ColumnNameListSchema>

export const SchemaDefinitionSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Intersect([ColumnListSchema, Type.Any({ description: 'List of column definitions.' })]),
    ),
    primaryKeyColumns: Type.Optional(
      Type.Intersect([
        ColumnNameListSchema,
        Type.Any({ description: 'List of column names used for primary key.' }),
      ]),
    ),
  },
  { ref: 'SchemaDefinition', description: 'Definition for a schema on a tabular Dataset.' },
)

export type SchemaDefinition = Static<typeof SchemaDefinitionSchema>

export const CreatePermissionGroupResponseSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the permission group.' }),
      ]),
    ),
  },
  { ref: 'CreatePermissionGroupResponse' },
)

export type CreatePermissionGroupResponse = Static<typeof CreatePermissionGroupResponseSchema>

export const ApplicationPermissionSchema = Type.Union(
  [
    Type.Literal('CreateDataset'),
    Type.Literal('ManageClusters'),
    Type.Literal('ManageUsersAndGroups'),
    Type.Literal('ManageAttributeSets'),
    Type.Literal('ViewAuditData'),
    Type.Literal('AccessNotebooks'),
    Type.Literal('GetTemporaryCredentials'),
  ],
  { ref: 'ApplicationPermission' },
)

export type ApplicationPermission = Static<typeof ApplicationPermissionSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 26,
})

export type UserId = Static<typeof UserIdSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the user.' }),
      ]),
    ),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const DeleteDatasetResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier for the deleted Dataset.' }),
      ]),
    ),
  },
  { ref: 'DeleteDatasetResponse', description: 'The response from an DeleteDataset operation' },
)

export type DeleteDatasetResponse = Static<typeof DeleteDatasetResponseSchema>

export const DeletePermissionGroupResponseSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the deleted permission group.' }),
      ]),
    ),
  },
  { ref: 'DeletePermissionGroupResponse' },
)

export type DeletePermissionGroupResponse = Static<typeof DeletePermissionGroupResponseSchema>

export const DisableUserResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the disabled user account.' }),
      ]),
    ),
  },
  { ref: 'DisableUserResponse' },
)

export type DisableUserResponse = Static<typeof DisableUserResponseSchema>

export const DisassociateUserFromPermissionGroupResponseSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The returned status code of the response.' }),
      ]),
    ),
  },
  { ref: 'DisassociateUserFromPermissionGroupResponse' },
)

export type DisassociateUserFromPermissionGroupResponse = Static<
  typeof DisassociateUserFromPermissionGroupResponseSchema
>

export const EnableUserResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the enabled user account.' }),
      ]),
    ),
  },
  { ref: 'EnableUserResponse' },
)

export type EnableUserResponse = Static<typeof EnableUserResponseSchema>

export const ChangesetArnSchema = Type.String({
  ref: 'ChangesetArn',
  description: 'Arn for a given Changeset',
})

export type ChangesetArn = Static<typeof ChangesetArnSchema>

export const ChangeTypeSchema = Type.Union(
  [Type.Literal('REPLACE'), Type.Literal('APPEND'), Type.Literal('MODIFY')],
  {
    ref: 'ChangeType',
    description: 'Indicates how the given change will be applied to the dataset.',
  },
)

export type ChangeType = Static<typeof ChangeTypeSchema>

export const SourceParamsSchema = Type.Record(Type.String(), StringMapValueSchema, {
  ref: 'SourceParams',
  description: 'Source Parameters of a Changeset',
})

export type SourceParams = Static<typeof SourceParamsSchema>

export const FormatParamsSchema = Type.Record(Type.String(), StringMapValueSchema, {
  ref: 'FormatParams',
  description: 'Format Parameters of a Changeset',
})

export type FormatParams = Static<typeof FormatParamsSchema>

export const TimestampEpochSchema = Type.Integer({
  ref: 'TimestampEpoch',
  description: 'Milliseconds since UTC epoch',
})

export type TimestampEpoch = Static<typeof TimestampEpochSchema>

export const IngestionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCESS'),
    Type.Literal('RUNNING'),
    Type.Literal('STOP_REQUESTED'),
  ],
  {
    ref: 'IngestionStatus',
    description: 'Status of the ingestion process returned from scheduler service.',
  },
)

export type IngestionStatus = Static<typeof IngestionStatusSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  maxLength: 1000,
  description: 'Changeset Error Message',
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorCategorySchema = Type.Union(
  [
    Type.Literal('VALIDATION'),
    Type.Literal('SERVICE_QUOTA_EXCEEDED'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('RESOURCE_NOT_FOUND'),
    Type.Literal('THROTTLING'),
    Type.Literal('INTERNAL_SERVICE_EXCEPTION'),
    Type.Literal('CANCELLED'),
    Type.Literal('USER_RECOVERABLE'),
  ],
  { ref: 'ErrorCategory', description: 'Changeset Error Category' },
)

export type ErrorCategory = Static<typeof ErrorCategorySchema>

export const ChangesetErrorInfoSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The text of the error message.' }),
      ]),
    ),
    errorCategory: Type.Optional(
      Type.Intersect([
        ErrorCategorySchema,
        Type.Any({
          description:
            '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ChangesetErrorInfo', description: 'The structure with error messages.' },
)

export type ChangesetErrorInfo = Static<typeof ChangesetErrorInfoSchema>

export const GetChangesetResponseSchema = Type.Object(
  {
    changesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier for a Changeset.' }),
      ]),
    ),
    changesetArn: Type.Optional(
      Type.Intersect([
        ChangesetArnSchema,
        Type.Any({ description: 'The ARN identifier of the Changeset.' }),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({
          description:
            'The unique identifier for the FinSpace Dataset where the Changeset is created.',
        }),
      ]),
    ),
    changeType: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
        }),
      ]),
    ),
    sourceParams: Type.Optional(
      Type.Intersect([
        SourceParamsSchema,
        Type.Any({ description: 'Options that define the location of the data being ingested.' }),
      ]),
    ),
    formatParams: Type.Optional(
      Type.Intersect([
        FormatParamsSchema,
        Type.Any({ description: 'Structure of the source file(s).' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        IngestionStatusSchema,
        Type.Any({ description: 'The status of Changeset creation operation.' }),
      ]),
    ),
    errorInfo: Type.Optional(
      Type.Intersect([
        ChangesetErrorInfoSchema,
        Type.Any({ description: 'The structure with error messages.' }),
      ]),
    ),
    activeUntilTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    activeFromTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    updatesChangesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier of the Changeset that is being updated.' }),
      ]),
    ),
    updatedByChangesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier of the updated Changeset.' }),
      ]),
    ),
  },
  { ref: 'GetChangesetResponse', description: 'The response from a describe changeset operation' },
)

export type GetChangesetResponse = Static<typeof GetChangesetResponseSchema>

export const BooleanSchema = Type.Boolean({
  ref: 'Boolean',
  description: 'Common Boolean data type',
})

export type Boolean = Static<typeof BooleanSchema>

export const PartitionColumnListSchema = Type.Array(StringValueLength1to255Schema, {
  ref: 'PartitionColumnList',
  description: 'DataView Partition Column List',
})

export type PartitionColumnList = Static<typeof PartitionColumnListSchema>

export const DataViewErrorInfoSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The text of the error message.' }),
      ]),
    ),
    errorCategory: Type.Optional(
      Type.Intersect([
        ErrorCategorySchema,
        Type.Any({
          description:
            '<p>The category of the error.</p> <ul> <li> <p> <code>VALIDATION</code> – The inputs to this request are invalid.</p> </li> <li> <p> <code>SERVICE_QUOTA_EXCEEDED</code> – Service quotas have been exceeded. Please contact AWS support to increase quotas.</p> </li> <li> <p> <code>ACCESS_DENIED</code> – Missing required permission to perform this request.</p> </li> <li> <p> <code>RESOURCE_NOT_FOUND</code> – One or more inputs to this request were not found.</p> </li> <li> <p> <code>THROTTLING</code> – The system temporarily lacks sufficient resources to process the request.</p> </li> <li> <p> <code>INTERNAL_SERVICE_EXCEPTION</code> – An internal service error has occurred.</p> </li> <li> <p> <code>CANCELLED</code> – Cancelled.</p> </li> <li> <p> <code>USER_RECOVERABLE</code> – A user recoverable error has occurred.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DataViewErrorInfo', description: 'The structure with error messages.' },
)

export type DataViewErrorInfo = Static<typeof DataViewErrorInfoSchema>

export const SortColumnListSchema = Type.Array(StringValueLength1to255Schema, {
  ref: 'SortColumnList',
  description: 'DataView Sort Column List',
})

export type SortColumnList = Static<typeof SortColumnListSchema>

export const DataViewArnSchema = Type.String({
  ref: 'DataViewArn',
  description: 'Arn of a DataView',
})

export type DataViewArn = Static<typeof DataViewArnSchema>

export const DataViewDestinationTypeParamsSchema = Type.Object(
  {
    destinationType: Type.Intersect([
      DataViewDestinationTypeSchema,
      Type.Any({
        description:
          '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
      }),
    ]),
    s3DestinationExportFileFormat: Type.Optional(
      Type.Intersect([
        ExportFileFormatSchema,
        Type.Any({
          description:
            '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
        }),
      ]),
    ),
    s3DestinationExportFileFormatOptions: Type.Optional(
      Type.Intersect([
        S3DestinationFormatOptionsSchema,
        Type.Any({
          description:
            '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataViewDestinationTypeParams',
    description: 'Structure for the Dataview destination type parameters.',
  },
)

export type DataViewDestinationTypeParams = Static<typeof DataViewDestinationTypeParamsSchema>

export const DataViewStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('STARTING'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
    Type.Literal('TIMEOUT'),
    Type.Literal('SUCCESS'),
    Type.Literal('PENDING'),
    Type.Literal('FAILED_CLEANUP_FAILED'),
  ],
  { ref: 'DataViewStatus', description: 'Status of a DataView' },
)

export type DataViewStatus = Static<typeof DataViewStatusSchema>

export const GetDataViewResponseSchema = Type.Object(
  {
    autoUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Flag to indicate Dataview should be updated automatically.' }),
      ]),
    ),
    partitionColumns: Type.Optional(
      Type.Intersect([
        PartitionColumnListSchema,
        Type.Any({ description: 'Ordered set of column names used to partition data.' }),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier for the Dataset used in the Dataview.' }),
      ]),
    ),
    asOfTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    errorInfo: Type.Optional(
      Type.Intersect([
        DataViewErrorInfoSchema,
        Type.Any({ description: 'Information about an error that occurred for the Dataview.' }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    sortColumns: Type.Optional(
      Type.Intersect([
        SortColumnListSchema,
        Type.Any({ description: 'Columns to be used for sorting the data.' }),
      ]),
    ),
    dataViewId: Type.Optional(
      Type.Intersect([
        DataViewIdSchema,
        Type.Any({ description: 'The unique identifier for the Dataview.' }),
      ]),
    ),
    dataViewArn: Type.Optional(
      Type.Intersect([
        DataViewArnSchema,
        Type.Any({ description: 'The ARN identifier of the Dataview.' }),
      ]),
    ),
    destinationTypeParams: Type.Optional(
      Type.Intersect([
        DataViewDestinationTypeParamsSchema,
        Type.Any({ description: 'Options that define the destination type for the Dataview.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DataViewStatusSchema,
        Type.Any({
          description:
            '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDataViewResponse',
    description:
      'Response from retrieving a dataview, which includes details on the target database and table name',
  },
)

export type GetDataViewResponse = Static<typeof GetDataViewResponseSchema>

export const DatasetArnSchema = Type.String({ ref: 'DatasetArn', description: 'Arn of a Dataset' })

export type DatasetArn = Static<typeof DatasetArnSchema>

export const DatasetTitleSchema = Type.String({
  ref: 'DatasetTitle',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
  description: 'Title for a given Dataset',
})

export type DatasetTitle = Static<typeof DatasetTitleSchema>

export const DatasetKindSchema = Type.Union(
  [Type.Literal('TABULAR'), Type.Literal('NON_TABULAR')],
  { ref: 'DatasetKind', description: 'Dataset Kind' },
)

export type DatasetKind = Static<typeof DatasetKindSchema>

export const DatasetDescriptionSchema = Type.String({
  ref: 'DatasetDescription',
  pattern: '[\\s\\S]*',
  maxLength: 1000,
  description: 'Description of a dataset',
})

export type DatasetDescription = Static<typeof DatasetDescriptionSchema>

export const SchemaUnionSchema = Type.Object(
  {
    tabularSchemaConfig: Type.Optional(
      Type.Intersect([
        SchemaDefinitionSchema,
        Type.Any({ description: 'The configuration for a schema on a tabular Dataset.' }),
      ]),
    ),
  },
  { ref: 'SchemaUnion', description: 'A union of schema types.' },
)

export type SchemaUnion = Static<typeof SchemaUnionSchema>

export const AliasStringSchema = Type.String({
  ref: 'AliasString',
  pattern: '^alias\\/\\S+',
  minLength: 1,
  maxLength: 255,
})

export type AliasString = Static<typeof AliasStringSchema>

export const DatasetStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCESS'),
    Type.Literal('RUNNING'),
  ],
  {
    ref: 'DatasetStatus',
    description: 'Status of the dataset process returned from scheduler service.',
  },
)

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const GetDatasetResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier for a Dataset.' }),
      ]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({ description: 'The ARN identifier of the Dataset.' }),
      ]),
    ),
    datasetTitle: Type.Optional(
      Type.Intersect([
        DatasetTitleSchema,
        Type.Any({ description: 'Display title for a Dataset.' }),
      ]),
    ),
    kind: Type.Optional(
      Type.Intersect([
        DatasetKindSchema,
        Type.Any({
          description:
            '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        }),
      ]),
    ),
    datasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: 'A description of the Dataset.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    schemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaUnionSchema,
        Type.Any({ description: 'Definition for a schema on a tabular Dataset.' }),
      ]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        AliasStringSchema,
        Type.Any({ description: 'The unique resource identifier for a Dataset.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({
          description:
            '<p>Status of the Dataset creation.</p> <ul> <li> <p> <code>PENDING</code> – Dataset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Dataset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Dataset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Dataset creation is running.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetDatasetResponse', description: 'Response for the GetDataset operation' },
)

export type GetDatasetResponse = Static<typeof GetDatasetResponseSchema>

export const AccessKeyIdSchema = Type.String({
  ref: 'AccessKeyId',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export type AccessKeyId = Static<typeof AccessKeyIdSchema>

export const SecretAccessKeySchema = Type.String({
  ref: 'SecretAccessKey',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 1000,
})

export type SecretAccessKey = Static<typeof SecretAccessKeySchema>

export const SessionTokenSchema = Type.String({
  ref: 'SessionToken',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 1000,
})

export type SessionToken = Static<typeof SessionTokenSchema>

export const AwsCredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyIdSchema,
        Type.Any({ description: ' The unique identifier for the security credentials.' }),
      ]),
    ),
    secretAccessKey: Type.Optional(
      Type.Intersect([
        SecretAccessKeySchema,
        Type.Any({ description: ' The secret access key that can be used to sign requests.' }),
      ]),
    ),
    sessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenSchema,
        Type.Any({ description: ' The token that users must pass to use the credentials.' }),
      ]),
    ),
    expiration: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({ description: ' The Epoch time when the current credentials expire.' }),
      ]),
    ),
  },
  {
    ref: 'AwsCredentials',
    description: ' The credentials required to access the external Dataview from the S3 location.',
  },
)

export type AwsCredentials = Static<typeof AwsCredentialsSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^.*\\S.*$',
  minLength: 1,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeySchema = Type.String({
  ref: 'S3Key',
  pattern: '^.*\\S.*$',
  minLength: 1,
  maxLength: 1024,
})

export type S3Key = Static<typeof S3KeySchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: ' The name of the S3 bucket.' }),
    ]),
    key: Type.Intersect([
      S3KeySchema,
      Type.Any({
        description: ' The path of the folder, within the S3 bucket that contains the Dataset.',
      }),
    ]),
  },
  { ref: 'S3Location', description: 'The location of an external Dataview in an S3 bucket.' },
)

export type S3Location = Static<typeof S3LocationSchema>

export const GetExternalDataViewAccessDetailsResponseSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Intersect([
        AwsCredentialsSchema,
        Type.Any({
          description:
            'The credentials required to access the external Dataview from the S3 location.',
        }),
      ]),
    ),
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The location where the external Dataview is stored.' }),
      ]),
    ),
  },
  { ref: 'GetExternalDataViewAccessDetailsResponse' },
)

export type GetExternalDataViewAccessDetailsResponse = Static<
  typeof GetExternalDataViewAccessDetailsResponseSchema
>

export const PermissionGroupNameSchema = Type.String({
  ref: 'PermissionGroupName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 255,
})

export type PermissionGroupName = Static<typeof PermissionGroupNameSchema>

export const PermissionGroupDescriptionSchema = Type.String({
  ref: 'PermissionGroupDescription',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4000,
})

export type PermissionGroupDescription = Static<typeof PermissionGroupDescriptionSchema>

export const ApplicationPermissionListSchema = Type.Array(ApplicationPermissionSchema, {
  ref: 'ApplicationPermissionList',
})

export type ApplicationPermissionList = Static<typeof ApplicationPermissionListSchema>

export const PermissionGroupMembershipStatusSchema = Type.Union(
  [
    Type.Literal('ADDITION_IN_PROGRESS'),
    Type.Literal('ADDITION_SUCCESS'),
    Type.Literal('REMOVAL_IN_PROGRESS'),
  ],
  { ref: 'PermissionGroupMembershipStatus' },
)

export type PermissionGroupMembershipStatus = Static<typeof PermissionGroupMembershipStatusSchema>

export const PermissionGroupSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: ' The unique identifier for the permission group.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        PermissionGroupNameSchema,
        Type.Any({ description: 'The name of the permission group.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        PermissionGroupDescriptionSchema,
        Type.Any({ description: ' A brief description for the permission group.' }),
      ]),
    ),
    applicationPermissions: Type.Optional(
      Type.Intersect([
        ApplicationPermissionListSchema,
        Type.Any({
          description:
            "<p>Indicates the permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the group was created in FinSpace. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the permission group was updated. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    membershipStatus: Type.Optional(
      Type.Intersect([
        PermissionGroupMembershipStatusSchema,
        Type.Any({
          description:
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'PermissionGroup', description: 'The structure for a permission group.' },
)

export type PermissionGroup = Static<typeof PermissionGroupSchema>

export const GetPermissionGroupResponseSchema = Type.Object(
  { permissionGroup: Type.Optional(PermissionGroupSchema) },
  { ref: 'GetPermissionGroupResponse' },
)

export type GetPermissionGroupResponse = Static<typeof GetPermissionGroupResponseSchema>

export const StringValueLength1to2552Schema = Type.String({
  ref: 'stringValueLength1to255',
  minLength: 1,
  maxLength: 255,
})

export type StringValueLength1to2552 = Static<typeof StringValueLength1to2552Schema>

export const StringValueMaxLength1000Schema = Type.String({
  ref: 'stringValueMaxLength1000',
  maxLength: 1000,
})

export type StringValueMaxLength1000 = Static<typeof StringValueMaxLength1000Schema>

export const CredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        StringValueLength1to2552Schema,
        Type.Any({ description: 'The access key identifier.' }),
      ]),
    ),
    secretAccessKey: Type.Optional(
      Type.Intersect([
        StringValueMaxLength1000Schema,
        Type.Any({ description: 'The access key.' }),
      ]),
    ),
    sessionToken: Type.Optional(
      Type.Intersect([
        StringValueMaxLength1000Schema,
        Type.Any({ description: 'The session token.' }),
      ]),
    ),
  },
  { ref: 'Credentials', description: 'Short term API credentials.' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const SessionDurationSchema = Type.Integer({
  ref: 'SessionDuration',
  minimum: 60,
  maximum: 720,
})

export type SessionDuration = Static<typeof SessionDurationSchema>

export const GetProgrammaticAccessCredentialsResponseSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Intersect([
        CredentialsSchema,
        Type.Any({ description: 'Returns the programmatic credentials.' }),
      ]),
    ),
    durationInMinutes: Type.Optional(
      Type.Intersect([
        SessionDurationSchema,
        Type.Any({
          description: 'Returns the duration in which the credentials will remain valid.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetProgrammaticAccessCredentialsResponse',
    description: 'Response for GetProgrammaticAccessCredentials operation',
  },
)

export type GetProgrammaticAccessCredentialsResponse = Static<
  typeof GetProgrammaticAccessCredentialsResponseSchema
>

export const UserStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'UserStatus' },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const FirstNameSchema = Type.String({
  ref: 'FirstName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 50,
})

export type FirstName = Static<typeof FirstNameSchema>

export const LastNameSchema = Type.String({
  ref: 'LastName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 50,
})

export type LastName = Static<typeof LastNameSchema>

export const UserTypeSchema = Type.Union([Type.Literal('SUPER_USER'), Type.Literal('APP_USER')], {
  ref: 'UserType',
})

export type UserType = Static<typeof UserTypeSchema>

export const ApiAccessSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'ApiAccess',
})

export type ApiAccess = Static<typeof ApiAccessSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const GetUserResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the user account that is retrieved.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
        }),
      ]),
    ),
    firstName: Type.Optional(
      Type.Intersect([FirstNameSchema, Type.Any({ description: 'The first name of the user.' })]),
    ),
    lastName: Type.Optional(
      Type.Intersect([LastNameSchema, Type.Any({ description: 'The last name of the user.' })]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address that is associated with the user.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UserTypeSchema,
        Type.Any({
          description:
            '<p>Indicates the type of user. </p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> </ul> <ul> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccess: Type.Optional(
      Type.Intersect([
        ApiAccessSchema,
        Type.Any({
          description:
            '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations. </p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccessPrincipalArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    lastEnabledTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds.',
        }),
      ]),
    ),
    lastDisabledTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds.',
        }),
      ]),
    ),
    lastLoginTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds.',
        }),
      ]),
    ),
  },
  { ref: 'GetUserResponse' },
)

export type GetUserResponse = Static<typeof GetUserResponseSchema>

export const StringValueLength1to1024Schema = Type.String({
  ref: 'stringValueLength1to1024',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type StringValueLength1to1024 = Static<typeof StringValueLength1to1024Schema>

export const StringValueLength1to63Schema = Type.String({
  ref: 'stringValueLength1to63',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 63,
})

export type StringValueLength1to63 = Static<typeof StringValueLength1to63Schema>

export const GetWorkingLocationResponseSchema = Type.Object(
  {
    s3Uri: Type.Optional(
      Type.Intersect([
        StringValueLength1to1024Schema,
        Type.Any({ description: 'Returns the Amazon S3 URI for the working location.' }),
      ]),
    ),
    s3Path: Type.Optional(
      Type.Intersect([
        StringValueLength1to1024Schema,
        Type.Any({ description: 'Returns the Amazon S3 Path for the working location.' }),
      ]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([
        StringValueLength1to63Schema,
        Type.Any({ description: 'Returns the Amazon S3 bucket name for the working location.' }),
      ]),
    ),
  },
  { ref: 'GetWorkingLocationResponse' },
)

export type GetWorkingLocationResponse = Static<typeof GetWorkingLocationResponseSchema>

export const ChangesetSummarySchema = Type.Object(
  {
    changesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier for a Changeset.' }),
      ]),
    ),
    changesetArn: Type.Optional(
      Type.Intersect([
        ChangesetArnSchema,
        Type.Any({ description: 'The ARN identifier of the Changeset.' }),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({
          description:
            'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
        }),
      ]),
    ),
    changeType: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            '<p>Type that indicates how a Changeset is applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset is considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset is considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
        }),
      ]),
    ),
    sourceParams: Type.Optional(
      Type.Intersect([
        SourceParamsSchema,
        Type.Any({ description: 'Options that define the location of the data being ingested.' }),
      ]),
    ),
    formatParams: Type.Optional(
      Type.Intersect([
        FormatParamsSchema,
        Type.Any({ description: 'Options that define the structure of the source file(s).' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Changeset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        IngestionStatusSchema,
        Type.Any({
          description:
            '<p>Status of the Changeset ingestion.</p> <ul> <li> <p> <code>PENDING</code> – Changeset is pending creation.</p> </li> <li> <p> <code>FAILED</code> – Changeset creation has failed.</p> </li> <li> <p> <code>SUCCESS</code> – Changeset creation has succeeded.</p> </li> <li> <p> <code>RUNNING</code> – Changeset creation is running.</p> </li> <li> <p> <code>STOP_REQUESTED</code> – User requested Changeset creation to stop.</p> </li> </ul>',
        }),
      ]),
    ),
    errorInfo: Type.Optional(
      Type.Intersect([
        ChangesetErrorInfoSchema,
        Type.Any({ description: 'The structure with error messages.' }),
      ]),
    ),
    activeUntilTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Time until which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    activeFromTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Beginning time from which the Changeset is active. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    updatesChangesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier of the Changeset that is updated.' }),
      ]),
    ),
    updatedByChangesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier of the updated Changeset.' }),
      ]),
    ),
  },
  { ref: 'ChangesetSummary', description: 'A Changeset is unit of data in a Dataset.' },
)

export type ChangesetSummary = Static<typeof ChangesetSummarySchema>

export const ChangesetListSchema = Type.Array(ChangesetSummarySchema, {
  ref: 'ChangesetList',
  description: 'List of Changeset Summaries',
})

export type ChangesetList = Static<typeof ChangesetListSchema>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken' })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListChangesetsResponseSchema = Type.Object(
  {
    changesets: Type.Optional(
      Type.Intersect([ChangesetListSchema, Type.Any({ description: 'List of Changesets found.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  {
    ref: 'ListChangesetsResponse',
    description:
      'Response to ListChangesetsResponse. This returns a list of dataset changesets that match the query criteria.',
  },
)

export type ListChangesetsResponse = Static<typeof ListChangesetsResponseSchema>

export const DataViewSummarySchema = Type.Object(
  {
    dataViewId: Type.Optional(
      Type.Intersect([
        DataViewIdSchema,
        Type.Any({ description: 'The unique identifier for the Dataview.' }),
      ]),
    ),
    dataViewArn: Type.Optional(
      Type.Intersect([
        DataViewArnSchema,
        Type.Any({ description: 'The ARN identifier of the Dataview.' }),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'Th unique identifier for the Dataview Dataset.' }),
      ]),
    ),
    asOfTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Time range to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    partitionColumns: Type.Optional(
      Type.Intersect([
        PartitionColumnListSchema,
        Type.Any({ description: 'Ordered set of column names used to partition data.' }),
      ]),
    ),
    sortColumns: Type.Optional(
      Type.Intersect([
        SortColumnListSchema,
        Type.Any({ description: 'Columns to be used for sorting the data.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DataViewStatusSchema,
        Type.Any({
          description:
            '<p>The status of a Dataview creation.</p> <ul> <li> <p> <code>RUNNING</code> – Dataview creation is running.</p> </li> <li> <p> <code>STARTING</code> – Dataview creation is starting.</p> </li> <li> <p> <code>FAILED</code> – Dataview creation has failed.</p> </li> <li> <p> <code>CANCELLED</code> – Dataview creation has been cancelled.</p> </li> <li> <p> <code>TIMEOUT</code> – Dataview creation has timed out.</p> </li> <li> <p> <code>SUCCESS</code> – Dataview creation has succeeded.</p> </li> <li> <p> <code>PENDING</code> – Dataview creation is pending.</p> </li> <li> <p> <code>FAILED_CLEANUP_FAILED</code> – Dataview creation failed and resource cleanup failed.</p> </li> </ul>',
        }),
      ]),
    ),
    errorInfo: Type.Optional(
      Type.Intersect([
        DataViewErrorInfoSchema,
        Type.Any({ description: 'The structure with error messages.' }),
      ]),
    ),
    destinationTypeProperties: Type.Optional(
      Type.Intersect([
        DataViewDestinationTypeParamsSchema,
        Type.Any({ description: 'Information about the Dataview destination.' }),
      ]),
    ),
    autoUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'The flag to indicate Dataview should be updated automatically.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Dataview was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The last time that a Dataview was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
  },
  { ref: 'DataViewSummary', description: 'Structure for the summary of a Dataview.' },
)

export type DataViewSummary = Static<typeof DataViewSummarySchema>

export const DataViewListSchema = Type.Array(DataViewSummarySchema, {
  ref: 'DataViewList',
  description: 'List of Data Views',
})

export type DataViewList = Static<typeof DataViewListSchema>

export const ListDataViewsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
    dataViews: Type.Optional(
      Type.Intersect([DataViewListSchema, Type.Any({ description: 'A list of Dataviews.' })]),
    ),
  },
  { ref: 'ListDataViewsResponse' },
)

export type ListDataViewsResponse = Static<typeof ListDataViewsResponseSchema>

export const DatasetOwnerInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        OwnerNameSchema,
        Type.Any({ description: 'The name of the Dataset owner.' }),
      ]),
    ),
    phoneNumber: Type.Optional(
      Type.Intersect([
        PhoneNumberSchema,
        Type.Any({ description: 'Phone number for the Dataset owner.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'Email address for the Dataset owner.' }),
      ]),
    ),
  },
  { ref: 'DatasetOwnerInfo', description: 'A structure for Dataset owner info.' },
)

export type DatasetOwnerInfo = Static<typeof DatasetOwnerInfoSchema>

export const DatasetSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([DatasetIdSchema, Type.Any({ description: 'An identifier for a Dataset.' })]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({ description: 'The ARN identifier of the Dataset.' }),
      ]),
    ),
    datasetTitle: Type.Optional(
      Type.Intersect([
        DatasetTitleSchema,
        Type.Any({ description: 'Display title for a Dataset.' }),
      ]),
    ),
    kind: Type.Optional(
      Type.Intersect([
        DatasetKindSchema,
        Type.Any({
          description:
            '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
        }),
      ]),
    ),
    datasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: 'Description for a Dataset.' }),
      ]),
    ),
    ownerInfo: Type.Optional(
      Type.Intersect([
        DatasetOwnerInfoSchema,
        Type.Any({ description: 'Contact information for a Dataset owner.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the Dataset was created in FinSpace. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The last time that the Dataset was modified. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    schemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaUnionSchema,
        Type.Any({ description: 'Definition for a schema on a tabular Dataset.' }),
      ]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        AliasStringSchema,
        Type.Any({ description: 'The unique resource identifier for a Dataset.' }),
      ]),
    ),
  },
  { ref: 'Dataset', description: 'The structure for a Dataset.' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetListSchema = Type.Array(DatasetSchema, {
  ref: 'DatasetList',
  description: 'List of Dataset structures',
})

export type DatasetList = Static<typeof DatasetListSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Intersect([DatasetListSchema, Type.Any({ description: 'List of Datasets.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse', description: 'Response for the ListDatasets operation' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const PermissionGroupListSchema = Type.Array(PermissionGroupSchema, {
  ref: 'PermissionGroupList',
})

export type PermissionGroupList = Static<typeof PermissionGroupListSchema>

export const ListPermissionGroupsResponseSchema = Type.Object(
  {
    permissionGroups: Type.Optional(
      Type.Intersect([
        PermissionGroupListSchema,
        Type.Any({ description: 'A list of all the permission groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  { ref: 'ListPermissionGroupsResponse' },
)

export type ListPermissionGroupsResponse = Static<typeof ListPermissionGroupsResponseSchema>

export const PermissionGroupByUserSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the permission group.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        PermissionGroupNameSchema,
        Type.Any({ description: 'The name of the permission group.' }),
      ]),
    ),
    membershipStatus: Type.Optional(
      Type.Intersect([
        PermissionGroupMembershipStatusSchema,
        Type.Any({
          description:
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PermissionGroupByUser',
    description: 'The structure of a permission group associated with a user account.',
  },
)

export type PermissionGroupByUser = Static<typeof PermissionGroupByUserSchema>

export const PermissionGroupByUserListSchema = Type.Array(PermissionGroupByUserSchema, {
  ref: 'PermissionGroupByUserList',
})

export type PermissionGroupByUserList = Static<typeof PermissionGroupByUserListSchema>

export const ListPermissionGroupsByUserResponseSchema = Type.Object(
  {
    permissionGroups: Type.Optional(
      Type.Intersect([
        PermissionGroupByUserListSchema,
        Type.Any({ description: 'A list of returned permission groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  { ref: 'ListPermissionGroupsByUserResponse' },
)

export type ListPermissionGroupsByUserResponse = Static<
  typeof ListPermissionGroupsByUserResponseSchema
>

export const UserSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the user.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
        }),
      ]),
    ),
    firstName: Type.Optional(
      Type.Intersect([FirstNameSchema, Type.Any({ description: 'The first name of the user.' })]),
    ),
    lastName: Type.Optional(
      Type.Intersect([LastNameSchema, Type.Any({ description: ' The last name of the user.' })]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address of the user. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UserTypeSchema,
        Type.Any({
          description:
            '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccess: Type.Optional(
      Type.Intersect([
        ApiAccessSchema,
        Type.Any({
          description:
            '<p>Indicates whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccessPrincipalArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'The timestamp at which the user account was created in FinSpace. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    lastEnabledTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            ' Describes the last time the user account was enabled. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    lastDisabledTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the user account was disabled. The value is determined as epoch time in milliseconds.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time the user account was updated. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
    lastLoginTime: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Describes the last time that the user logged into their account. The value is determined as epoch time in milliseconds. ',
        }),
      ]),
    ),
  },
  { ref: 'User', description: 'The details of the user account.' },
)

export type User = Static<typeof UserSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({ description: 'A list of all the user accounts.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const UserByPermissionGroupSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier for the user.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the user account. </p> <ul> <li> <p> <code>CREATING</code> – The user account creation is in progress.</p> </li> <li> <p> <code>ENABLED</code> – The user account is created and is currently active.</p> </li> <li> <p> <code>DISABLED</code> – The user account is currently inactive.</p> </li> </ul>',
        }),
      ]),
    ),
    firstName: Type.Optional(
      Type.Intersect([FirstNameSchema, Type.Any({ description: 'The first name of the user.' })]),
    ),
    lastName: Type.Optional(
      Type.Intersect([LastNameSchema, Type.Any({ description: 'The last name of the user.' })]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address of the user. The email address serves as a unique identifier for each user and cannot be changed after it's created.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UserTypeSchema,
        Type.Any({
          description:
            '<p> Indicates the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccess: Type.Optional(
      Type.Intersect([
        ApiAccessSchema,
        Type.Any({
          description:
            '<p>Indicates whether the user can access FinSpace API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the API operations.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any API operations.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccessPrincipalArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The IAM ARN identifier that is attached to FinSpace API calls.' }),
      ]),
    ),
    membershipStatus: Type.Optional(
      Type.Intersect([
        PermissionGroupMembershipStatusSchema,
        Type.Any({
          description:
            '<p>Indicates the status of the user account within a permission group.</p> <ul> <li> <p> <code>ADDITION_IN_PROGRESS</code> – The user account is currently being added to the permission group.</p> </li> <li> <p> <code>ADDITION_SUCCESS</code> – The user account is successfully added to the permission group.</p> </li> <li> <p> <code>REMOVAL_IN_PROGRESS</code> – The user is currently being removed from the permission group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'UserByPermissionGroup',
    description: 'The structure of a user account associated with a permission group.',
  },
)

export type UserByPermissionGroup = Static<typeof UserByPermissionGroupSchema>

export const UserByPermissionGroupListSchema = Type.Array(UserByPermissionGroupSchema, {
  ref: 'UserByPermissionGroupList',
})

export type UserByPermissionGroupList = Static<typeof UserByPermissionGroupListSchema>

export const ListUsersByPermissionGroupResponseSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Intersect([
        UserByPermissionGroupListSchema,
        Type.Any({ description: 'Lists details of all users in a specific permission group.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'A token that indicates where a results page should begin.' }),
      ]),
    ),
  },
  { ref: 'ListUsersByPermissionGroupResponse' },
)

export type ListUsersByPermissionGroupResponse = Static<
  typeof ListUsersByPermissionGroupResponseSchema
>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern: '.*\\S.*',
  minLength: 8,
  maxLength: 20,
})

export type Password = Static<typeof PasswordSchema>

export const ResetUserPasswordResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({
          description: 'The unique identifier of the user that a new password is generated for.',
        }),
      ]),
    ),
    temporaryPassword: Type.Optional(
      Type.Intersect([
        PasswordSchema,
        Type.Any({
          description:
            'A randomly generated temporary password for the requested user account. This password expires in 7 days.',
        }),
      ]),
    ),
  },
  { ref: 'ResetUserPasswordResponse' },
)

export type ResetUserPasswordResponse = Static<typeof ResetUserPasswordResponseSchema>

export const UpdateChangesetResponseSchema = Type.Object(
  {
    changesetId: Type.Optional(
      Type.Intersect([
        ChangesetIdSchema,
        Type.Any({ description: 'The unique identifier for the Changeset to update.' }),
      ]),
    ),
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({
          description:
            'The unique identifier for the FinSpace Dataset in which the Changeset is created.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateChangesetResponse',
    description: 'The response from a update changeset operation.',
  },
)

export type UpdateChangesetResponse = Static<typeof UpdateChangesetResponseSchema>

export const UpdateDatasetResponseSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.Intersect([
        DatasetIdSchema,
        Type.Any({ description: 'The unique identifier for updated Dataset.' }),
      ]),
    ),
  },
  { ref: 'UpdateDatasetResponse', description: 'The response from an UpdateDataset operation' },
)

export type UpdateDatasetResponse = Static<typeof UpdateDatasetResponseSchema>

export const UpdatePermissionGroupResponseSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the updated permission group.' }),
      ]),
    ),
  },
  { ref: 'UpdatePermissionGroupResponse' },
)

export type UpdatePermissionGroupResponse = Static<typeof UpdatePermissionGroupResponseSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'The unique identifier of the updated user account.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
  description: 'Idempotence Token for API operations',
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const AssociateUserToPermissionGroupRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateUserToPermissionGroupRequest' },
)

export type AssociateUserToPermissionGroupRequest = Static<
  typeof AssociateUserToPermissionGroupRequestSchema
>

export const CreateChangesetRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
    changeType: Type.Intersect([
      ChangeTypeSchema,
      Type.Any({
        description:
          '<p>The option to indicate how a Changeset will be applied to a Dataset.</p> <ul> <li> <p> <code>REPLACE</code> – Changeset will be considered as a replacement to all prior loaded Changesets.</p> </li> <li> <p> <code>APPEND</code> – Changeset will be considered as an addition to the end of all prior loaded Changesets.</p> </li> <li> <p> <code>MODIFY</code> – Changeset is considered as a replacement to a specific prior ingested Changeset.</p> </li> </ul>',
      }),
    ]),
    sourceParams: Type.Intersect([
      SourceParamsSchema,
      Type.Any({
        description:
          '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a> section.</p>',
      }),
    ]),
    formatParams: Type.Intersect([
      FormatParamsSchema,
      Type.Any({
        description:
          '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
      }),
    ]),
  },
  { ref: 'CreateChangesetRequest', description: 'The request for a CreateChangeset operation.' },
)

export type CreateChangesetRequest = Static<typeof CreateChangesetRequestSchema>

export const CreateDataViewRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
    autoUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Flag to indicate Dataview should be updated automatically.' }),
      ]),
    ),
    sortColumns: Type.Optional(
      Type.Intersect([
        SortColumnListSchema,
        Type.Any({ description: 'Columns to be used for sorting the data.' }),
      ]),
    ),
    partitionColumns: Type.Optional(
      Type.Intersect([
        PartitionColumnListSchema,
        Type.Any({ description: 'Ordered set of column names used to partition data.' }),
      ]),
    ),
    asOfTimestamp: Type.Optional(
      Type.Intersect([
        TimestampEpochSchema,
        Type.Any({
          description:
            'Beginning time to use for the Dataview. The value is determined as epoch time in milliseconds. For example, the value for Monday, November 1, 2021 12:00:00 PM UTC is specified as 1635768000000.',
        }),
      ]),
    ),
    destinationTypeParams: Type.Intersect([
      DataViewDestinationTypeParamsSchema,
      Type.Any({ description: 'Options that define the destination type for the Dataview.' }),
    ]),
  },
  { ref: 'CreateDataViewRequest', description: 'Request for creating a data view.' },
)

export type CreateDataViewRequest = Static<typeof CreateDataViewRequestSchema>

export const PermissionGroupParamsSchema = Type.Object(
  {
    permissionGroupId: Type.Optional(
      Type.Intersect([
        PermissionGroupIdSchema,
        Type.Any({ description: 'The unique identifier for the <code>PermissionGroup</code>.' }),
      ]),
    ),
    datasetPermissions: Type.Optional(
      Type.Intersect([
        ResourcePermissionsListSchema,
        Type.Any({ description: 'List of resource permissions.' }),
      ]),
    ),
  },
  {
    ref: 'PermissionGroupParams',
    description:
      '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
  },
)

export type PermissionGroupParams = Static<typeof PermissionGroupParamsSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
    datasetTitle: Type.Intersect([
      DatasetTitleSchema,
      Type.Any({ description: 'Display title for a FinSpace Dataset.' }),
    ]),
    kind: Type.Intersect([
      DatasetKindSchema,
      Type.Any({
        description:
          '<p>The format in which Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
      }),
    ]),
    datasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: 'Description of a Dataset.' }),
      ]),
    ),
    ownerInfo: Type.Optional(
      Type.Intersect([
        DatasetOwnerInfoSchema,
        Type.Any({ description: 'Contact information for a Dataset owner.' }),
      ]),
    ),
    permissionGroupParams: Type.Intersect([
      PermissionGroupParamsSchema,
      Type.Any({ description: 'Permission group parameters for Dataset permissions.' }),
    ]),
    alias: Type.Optional(
      Type.Intersect([
        AliasStringSchema,
        Type.Any({ description: 'The unique resource identifier for a Dataset.' }),
      ]),
    ),
    schemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaUnionSchema,
        Type.Any({ description: 'Definition for a schema on a tabular Dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest', description: 'The request for a CreateDataset operation' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreatePermissionGroupRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      PermissionGroupNameSchema,
      Type.Any({ description: 'The name of the permission group.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        PermissionGroupDescriptionSchema,
        Type.Any({ description: 'A brief description for the permission group.' }),
      ]),
    ),
    applicationPermissions: Type.Intersect([
      ApplicationPermissionListSchema,
      Type.Any({
        description:
          "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePermissionGroupRequest' },
)

export type CreatePermissionGroupRequest = Static<typeof CreatePermissionGroupRequestSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    emailAddress: Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
      }),
    ]),
    type: Type.Intersect([
      UserTypeSchema,
      Type.Any({
        description:
          '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      }),
    ]),
    firstName: Type.Optional(
      Type.Intersect([
        FirstNameSchema,
        Type.Any({ description: 'The first name of the user that you want to register.' }),
      ]),
    ),
    lastName: Type.Optional(
      Type.Intersect([
        LastNameSchema,
        Type.Any({ description: 'The last name of the user that you want to register.' }),
      ]),
    ),
    ApiAccess: Type.Optional(
      Type.Intersect([
        ApiAccessSchema,
        Type.Any({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccessPrincipalArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const DeleteDatasetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDatasetRequest', description: 'The request for a DeleteDataset operation.' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DeletePermissionGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeletePermissionGroupRequest' },
)

export type DeletePermissionGroupRequest = Static<typeof DeletePermissionGroupRequestSchema>

export const DisableUserRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'DisableUserRequest' },
)

export type DisableUserRequest = Static<typeof DisableUserRequestSchema>

export const DisassociateUserFromPermissionGroupRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateUserFromPermissionGroupRequest' },
)

export type DisassociateUserFromPermissionGroupRequest = Static<
  typeof DisassociateUserFromPermissionGroupRequestSchema
>

export const EnableUserRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'EnableUserRequest' },
)

export type EnableUserRequest = Static<typeof EnableUserRequestSchema>

export const GetChangesetRequestSchema = Type.Object(
  {},
  { ref: 'GetChangesetRequest', description: 'Request to describe a changeset.' },
)

export type GetChangesetRequest = Static<typeof GetChangesetRequestSchema>

export const GetDataViewRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDataViewRequest',
    description:
      'Request for retrieving a data view detail. Grouped / accessible within a dataset by its dataset id.',
  },
)

export type GetDataViewRequest = Static<typeof GetDataViewRequestSchema>

export const GetDatasetRequestSchema = Type.Object(
  {},
  { ref: 'GetDatasetRequest', description: 'Request for the GetDataset operation.' },
)

export type GetDatasetRequest = Static<typeof GetDatasetRequestSchema>

export const GetExternalDataViewAccessDetailsRequestSchema = Type.Object(
  {},
  { ref: 'GetExternalDataViewAccessDetailsRequest' },
)

export type GetExternalDataViewAccessDetailsRequest = Static<
  typeof GetExternalDataViewAccessDetailsRequestSchema
>

export const GetPermissionGroupRequestSchema = Type.Object({}, { ref: 'GetPermissionGroupRequest' })

export type GetPermissionGroupRequest = Static<typeof GetPermissionGroupRequestSchema>

export const IdTypeSchema = Type.String({ ref: 'IdType', minLength: 1, maxLength: 26 })

export type IdType = Static<typeof IdTypeSchema>

export const GetProgrammaticAccessCredentialsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetProgrammaticAccessCredentialsRequest',
    description: 'Request for GetProgrammaticAccessCredentials operation',
  },
)

export type GetProgrammaticAccessCredentialsRequest = Static<
  typeof GetProgrammaticAccessCredentialsRequestSchema
>

export const GetUserRequestSchema = Type.Object({}, { ref: 'GetUserRequest' })

export type GetUserRequest = Static<typeof GetUserRequestSchema>

export const LocationTypeSchema = Type.Union(
  [Type.Literal('INGESTION'), Type.Literal('SAGEMAKER')],
  { ref: 'locationType' },
)

export type LocationType = Static<typeof LocationTypeSchema>

export const GetWorkingLocationRequestSchema = Type.Object(
  {
    locationType: Type.Optional(
      Type.Intersect([
        LocationTypeSchema,
        Type.Any({
          description:
            '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkingLocationRequest' },
)

export type GetWorkingLocationRequest = Static<typeof GetWorkingLocationRequestSchema>

export const ResultLimitSchema = Type.Integer({ ref: 'ResultLimit', minimum: 1, maximum: 100 })

export type ResultLimit = Static<typeof ResultLimitSchema>

export const ListChangesetsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListChangesetsRequest',
    description: 'Request to ListChangesetsRequest. It exposes minimal query filters.',
  },
)

export type ListChangesetsRequest = Static<typeof ListChangesetsRequestSchema>

export const ListDataViewsRequestSchema = Type.Object(
  {},
  { ref: 'ListDataViewsRequest', description: 'Request for a list data views.' },
)

export type ListDataViewsRequest = Static<typeof ListDataViewsRequestSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {},
  { ref: 'ListDatasetsRequest', description: 'Request for the ListDatasets operation.' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const ListPermissionGroupsByUserRequestSchema = Type.Object(
  {},
  { ref: 'ListPermissionGroupsByUserRequest' },
)

export type ListPermissionGroupsByUserRequest = Static<
  typeof ListPermissionGroupsByUserRequestSchema
>

export const ListPermissionGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListPermissionGroupsRequest' },
)

export type ListPermissionGroupsRequest = Static<typeof ListPermissionGroupsRequestSchema>

export const ListUsersByPermissionGroupRequestSchema = Type.Object(
  {},
  { ref: 'ListUsersByPermissionGroupRequest' },
)

export type ListUsersByPermissionGroupRequest = Static<
  typeof ListUsersByPermissionGroupRequestSchema
>

export const ListUsersRequestSchema = Type.Object({}, { ref: 'ListUsersRequest' })

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const ResetUserPasswordRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'ResetUserPasswordRequest' },
)

export type ResetUserPasswordRequest = Static<typeof ResetUserPasswordRequestSchema>

export const StringMapKeySchema = Type.String({
  ref: 'StringMapKey',
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 128,
})

export type StringMapKey = Static<typeof StringMapKeySchema>

export const UpdateChangesetRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
    sourceParams: Type.Intersect([
      SourceParamsSchema,
      Type.Any({
        description:
          '<p>Options that define the location of the data being ingested (<code>s3SourcePath</code>) and the source of the changeset (<code>sourceType</code>).</p> <p>Both <code>s3SourcePath</code> and <code>sourceType</code> are required attributes.</p> <p>Here is an example of how you could specify the <code>sourceParams</code>:</p> <p> <code> "sourceParams": { "s3SourcePath": "s3://finspace-landing-us-east-2-bk7gcfvitndqa6ebnvys4d/scratch/wr5hh8pwkpqqkxa4sxrmcw/ingestion/equity.csv", "sourceType": "S3" } </code> </p> <p>The S3 path that you specify must allow the FinSpace role access. To do that, you first need to configure the IAM policy on S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/finspace/latest/data-api/fs-using-the-finspace-api.html#access-s3-buckets">Loading data from an Amazon S3 Bucket using the FinSpace API</a>section.</p>',
      }),
    ]),
    formatParams: Type.Intersect([
      FormatParamsSchema,
      Type.Any({
        description:
          '<p>Options that define the structure of the source file(s) including the format type (<code>formatType</code>), header row (<code>withHeader</code>), data separation character (<code>separator</code>) and the type of compression (<code>compression</code>). </p> <p> <code>formatType</code> is a required attribute and can have the following values: </p> <ul> <li> <p> <code>PARQUET</code> – Parquet source file format.</p> </li> <li> <p> <code>CSV</code> – CSV source file format.</p> </li> <li> <p> <code>JSON</code> – JSON source file format.</p> </li> <li> <p> <code>XML</code> – XML source file format.</p> </li> </ul> <p>Here is an example of how you could specify the <code>formatParams</code>:</p> <p> <code> "formatParams": { "formatType": "CSV", "withHeader": "true", "separator": ",", "compression":"None" } </code> </p> <p>Note that if you only provide <code>formatType</code> as <code>CSV</code>, the rest of the attributes will automatically default to CSV values as following:</p> <p> <code> { "withHeader": "true", "separator": "," } </code> </p> <p> For more information about supported file formats, see <a href="https://docs.aws.amazon.com/finspace/latest/userguide/supported-data-types.html">Supported Data Types and File Formats</a> in the FinSpace User Guide.</p>',
      }),
    ]),
  },
  { ref: 'UpdateChangesetRequest', description: 'Request to update an existing changeset.' },
)

export type UpdateChangesetRequest = Static<typeof UpdateChangesetRequestSchema>

export const UpdateDatasetRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
    datasetTitle: Type.Intersect([
      DatasetTitleSchema,
      Type.Any({ description: 'A display title for the Dataset.' }),
    ]),
    kind: Type.Intersect([
      DatasetKindSchema,
      Type.Any({
        description:
          '<p>The format in which the Dataset data is structured.</p> <ul> <li> <p> <code>TABULAR</code> – Data is structured in a tabular format.</p> </li> <li> <p> <code>NON_TABULAR</code> – Data is structured in a non-tabular format.</p> </li> </ul>',
      }),
    ]),
    datasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: 'A description for the Dataset.' }),
      ]),
    ),
    alias: Type.Optional(
      Type.Intersect([
        AliasStringSchema,
        Type.Any({ description: 'The unique resource identifier for a Dataset.' }),
      ]),
    ),
    schemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaUnionSchema,
        Type.Any({ description: 'Definition for a schema on a tabular Dataset.' }),
      ]),
    ),
  },
  { ref: 'UpdateDatasetRequest', description: 'The request for an UpdateDataset operation' },
)

export type UpdateDatasetRequest = Static<typeof UpdateDatasetRequestSchema>

export const UpdatePermissionGroupRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        PermissionGroupNameSchema,
        Type.Any({ description: 'The name of the permission group.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        PermissionGroupDescriptionSchema,
        Type.Any({ description: 'A brief description for the permission group.' }),
      ]),
    ),
    applicationPermissions: Type.Optional(
      Type.Intersect([
        ApplicationPermissionListSchema,
        Type.Any({
          description:
            "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePermissionGroupRequest' },
)

export type UpdatePermissionGroupRequest = Static<typeof UpdatePermissionGroupRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        UserTypeSchema,
        Type.Any({
          description:
            '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        }),
      ]),
    ),
    firstName: Type.Optional(
      Type.Intersect([FirstNameSchema, Type.Any({ description: 'The first name of the user.' })]),
    ),
    lastName: Type.Optional(
      Type.Intersect([LastNameSchema, Type.Any({ description: 'The last name of the user.' })]),
    ),
    apiAccess: Type.Optional(
      Type.Intersect([
        ApiAccessSchema,
        Type.Any({
          description:
            '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        }),
      ]),
    ),
    apiAccessPrincipalArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'A token that ensures idempotency. This token expires in 10 minutes.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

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
