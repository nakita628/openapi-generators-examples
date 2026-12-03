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

export const AddTagsToResourceResponseSchema = Type.Object(
  {},
  { ref: 'AddTagsToResourceResponse', description: '<p/>', examples: [{}] },
)

export type AddTagsToResourceResponse = Static<typeof AddTagsToResourceResponseSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A key is the required name of the tag. The string value can be 1-128 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A value is the optional value of the tag. The string value can be 1-256 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the resource for which the tag is created.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>A user-defined key-value pair that describes metadata added to an DMS resource and that is used by operations such as the following:</p> <ul> <li> <p> <code>AddTagsToResource</code> </p> </li> <li> <p> <code>ListTagsForResource</code> </p> </li> <li> <p> <code>RemoveTagsFromResource</code> </p> </li> </ul>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const AddTagsToResourceMessageSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Identifies the DMS resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN).</p> <p>For DMS, you can tag a replication instance, an endpoint, or a replication task.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'One or more tags to be assigned to the resource.' }),
    ]),
  },
  {
    ref: 'AddTagsToResourceMessage',
    description: 'Associates a set of tags with an DMS resource.',
  },
)

export type AddTagsToResourceMessage = Static<typeof AddTagsToResourceMessageSchema>

export const ResourceNotFoundFaultSchema = Type.Any({ ref: 'ResourceNotFoundFault' })

export type ResourceNotFoundFault = Static<typeof ResourceNotFoundFaultSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const PendingMaintenanceActionSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of pending maintenance action that is available for the resource.',
        }),
      ]),
    ),
    AutoAppliedAfterDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date of the maintenance window when the action is to be applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
        }),
      ]),
    ),
    ForcedApplyDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date when the maintenance action will be automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
        }),
      ]),
    ),
    OptInStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of opt-in request that has been received for the resource.',
        }),
      ]),
    ),
    CurrentApplyDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The effective date when the pending maintenance action will be applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API operation, and also the <code>AutoAppliedAfterDate</code> and <code>ForcedApplyDate</code> parameter values. This value is blank if an opt-in request has not been received and nothing has been specified for <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A description providing more detail about the maintenance action.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingMaintenanceAction',
    description:
      'Describes a maintenance action pending for an DMS resource, including when and how it will be applied. This data type is a response element to the <code>DescribePendingMaintenanceActions</code> operation.',
  },
)

export type PendingMaintenanceAction = Static<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = Type.Array(PendingMaintenanceActionSchema, {
  ref: 'PendingMaintenanceActionDetails',
})

export type PendingMaintenanceActionDetails = Static<typeof PendingMaintenanceActionDetailsSchema>

export const ResourcePendingMaintenanceActionsSchema = Type.Object(
  {
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.AWS.ARN.html"> Constructing an Amazon Resource Name (ARN) for DMS</a> in the DMS documentation.',
        }),
      ]),
    ),
    PendingMaintenanceActionDetails: Type.Optional(
      Type.Intersect([
        PendingMaintenanceActionDetailsSchema,
        Type.Any({ description: 'Detailed information about the pending maintenance action.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePendingMaintenanceActions',
    description: 'Identifies an DMS resource and any pending actions for it.',
  },
)

export type ResourcePendingMaintenanceActions = Static<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResponseSchema = Type.Object(
  {
    ResourcePendingMaintenanceActions: Type.Optional(
      Type.Intersect([
        ResourcePendingMaintenanceActionsSchema,
        Type.Any({
          description: 'The DMS resource that the pending maintenance action will be applied to.',
        }),
      ]),
    ),
  },
  { ref: 'ApplyPendingMaintenanceActionResponse', description: '<p/>' },
)

export type ApplyPendingMaintenanceActionResponse = Static<
  typeof ApplyPendingMaintenanceActionResponseSchema
>

export const ApplyPendingMaintenanceActionMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to.',
      }),
    ]),
    ApplyAction: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>os-upgrade</code>, <code>system-update</code>, <code>db-upgrade</code> </p>',
      }),
    ]),
    OptInType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo an opt-in request of type <code>immediate</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'ApplyPendingMaintenanceActionMessage', description: '<p/>' },
)

export type ApplyPendingMaintenanceActionMessage = Static<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const BatchStartRecommendationsErrorEntrySchema = Type.Object(
  {
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the source database.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The information about the error.' })]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code of an error that occurred during the analysis of the source database.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchStartRecommendationsErrorEntry',
    description:
      'Provides information about the errors that occurred during the analysis of the source database.',
  },
)

export type BatchStartRecommendationsErrorEntry = Static<
  typeof BatchStartRecommendationsErrorEntrySchema
>

export const BatchStartRecommendationsErrorEntryListSchema = Type.Array(
  BatchStartRecommendationsErrorEntrySchema,
  { ref: 'BatchStartRecommendationsErrorEntryList' },
)

export type BatchStartRecommendationsErrorEntryList = Static<
  typeof BatchStartRecommendationsErrorEntryListSchema
>

export const BatchStartRecommendationsResponseSchema = Type.Object(
  {
    ErrorEntries: Type.Optional(
      Type.Intersect([
        BatchStartRecommendationsErrorEntryListSchema,
        Type.Any({
          description: 'A list with error details about the analysis of each source database.',
        }),
      ]),
    ),
  },
  { ref: 'BatchStartRecommendationsResponse' },
)

export type BatchStartRecommendationsResponse = Static<
  typeof BatchStartRecommendationsResponseSchema
>

export const RecommendationSettingsSchema = Type.Object(
  {
    InstanceSizingType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The size of your target instance. Fleet Advisor calculates this value based on your data collection type, such as total capacity and resource utilization. Valid values include <code>"total-capacity"</code> and <code>"utilization"</code>.',
      }),
    ]),
    WorkloadType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The deployment option for your target engine. For production databases, Fleet Advisor chooses Multi-AZ deployment. For development or test databases, Fleet Advisor chooses Single-AZ deployment. Valid values include <code>"development"</code> and <code>"production"</code>.',
      }),
    ]),
  },
  {
    ref: 'RecommendationSettings',
    description: 'Provides information about the required target engine settings.',
  },
)

export type RecommendationSettings = Static<typeof RecommendationSettingsSchema>

export const StartRecommendationsRequestEntrySchema = Type.Object(
  {
    DatabaseId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the source database.' }),
    ]),
    Settings: Type.Intersect([
      RecommendationSettingsSchema,
      Type.Any({ description: 'The required target engine settings.' }),
    ]),
  },
  {
    ref: 'StartRecommendationsRequestEntry',
    description:
      'Provides information about the source database to analyze and provide target recommendations according to the specified requirements.',
  },
)

export type StartRecommendationsRequestEntry = Static<typeof StartRecommendationsRequestEntrySchema>

export const StartRecommendationsRequestEntryListSchema = Type.Array(
  StartRecommendationsRequestEntrySchema,
  { ref: 'StartRecommendationsRequestEntryList' },
)

export type StartRecommendationsRequestEntryList = Static<
  typeof StartRecommendationsRequestEntryListSchema
>

export const BatchStartRecommendationsRequestSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        StartRecommendationsRequestEntryListSchema,
        Type.Any({
          description:
            'Provides information about source databases to analyze. After this analysis, Fleet Advisor recommends target engines for each source database.',
        }),
      ]),
    ),
  },
  { ref: 'BatchStartRecommendationsRequest' },
)

export type BatchStartRecommendationsRequest = Static<typeof BatchStartRecommendationsRequestSchema>

export const InvalidResourceStateFaultSchema = Type.Any({ ref: 'InvalidResourceStateFault' })

export type InvalidResourceStateFault = Static<typeof InvalidResourceStateFaultSchema>

export const AccessDeniedFaultSchema = Type.Any({ ref: 'AccessDeniedFault' })

export type AccessDeniedFault = Static<typeof AccessDeniedFaultSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ReplicationTaskAssessmentRunProgressSchema = Type.Object(
  {
    IndividualAssessmentCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of individual assessments that are specified to run.',
        }),
      ]),
    ),
    IndividualAssessmentCompletedCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of individual assessments that have completed, successfully or not.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTaskAssessmentRunProgress',
    description:
      'The progress values reported by the <code>AssessmentProgress</code> response element.',
  },
)

export type ReplicationTaskAssessmentRunProgress = Static<
  typeof ReplicationTaskAssessmentRunProgressSchema
>

export const ReplicationTaskAssessmentRunSchema = Type.Object(
  {
    ReplicationTaskAssessmentRunArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of this assessment run.' }),
      ]),
    ),
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ARN of the migration task associated with this premigration assessment run.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Assessment run status. </p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelling"</code> – The assessment run was canceled by the <code>CancelReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"deleting"</code> – The assessment run was deleted by the <code>DeleteReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"failed"</code> – At least one individual assessment completed with a <code>failed</code> status.</p> </li> <li> <p> <code>"error-provisioning"</code> – An internal error occurred while resources were provisioned (during <code>provisioning</code> status).</p> </li> <li> <p> <code>"error-executing"</code> – An internal error occurred while individual assessments ran (during <code>running</code> status).</p> </li> <li> <p> <code>"invalid state"</code> – The assessment run is in an unknown state.</p> </li> <li> <p> <code>"passed"</code> – All individual assessments have completed, and none has a <code>failed</code> status.</p> </li> <li> <p> <code>"provisioning"</code> – Resources required to run individual assessments are being provisioned.</p> </li> <li> <p> <code>"running"</code> – Individual assessments are being run.</p> </li> <li> <p> <code>"starting"</code> – The assessment run is starting, but resources are not yet being provisioned for individual assessments.</p> </li> </ul>',
        }),
      ]),
    ),
    ReplicationTaskAssessmentRunCreationDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Date on which the assessment run was created using the <code>StartReplicationTaskAssessmentRun</code> operation.',
        }),
      ]),
    ),
    AssessmentProgress: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentRunProgressSchema,
        Type.Any({
          description:
            'Indication of the completion progress for the individual assessments specified to run.',
        }),
      ]),
    ),
    LastFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Last message generated by an individual assessment failure.' }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ARN of the service role used to start the assessment run using the <code>StartReplicationTaskAssessmentRun</code> operation. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    ResultLocationBucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Amazon S3 bucket where DMS stores the results of this assessment run.',
        }),
      ]),
    ),
    ResultLocationFolder: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Folder in an Amazon S3 bucket where DMS stores the results of this assessment run.',
        }),
      ]),
    ),
    ResultEncryptionMode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Encryption mode used to encrypt the assessment run results.' }),
      ]),
    ),
    ResultKmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'ARN of the KMS encryption key used to encrypt the assessment run results.',
        }),
      ]),
    ),
    AssessmentRunName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique name of the assessment run.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTaskAssessmentRun',
    description:
      '<p>Provides information that describes a premigration assessment run that you have started using the <code>StartReplicationTaskAssessmentRun</code> operation.</p> <p>Some of the information appears based on other operations that can return the <code>ReplicationTaskAssessmentRun</code> object.</p>',
  },
)

export type ReplicationTaskAssessmentRun = Static<typeof ReplicationTaskAssessmentRunSchema>

export const CancelReplicationTaskAssessmentRunResponseSchema = Type.Object(
  {
    ReplicationTaskAssessmentRun: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentRunSchema,
        Type.Any({
          description:
            'The <code>ReplicationTaskAssessmentRun</code> object for the canceled assessment run.',
        }),
      ]),
    ),
  },
  { ref: 'CancelReplicationTaskAssessmentRunResponse', description: '<p/>' },
)

export type CancelReplicationTaskAssessmentRunResponse = Static<
  typeof CancelReplicationTaskAssessmentRunResponseSchema
>

export const CancelReplicationTaskAssessmentRunMessageSchema = Type.Object(
  {
    ReplicationTaskAssessmentRunArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the premigration assessment run to be canceled.',
      }),
    ]),
  },
  { ref: 'CancelReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export type CancelReplicationTaskAssessmentRunMessage = Static<
  typeof CancelReplicationTaskAssessmentRunMessageSchema
>

export const ReplicationEndpointTypeValueSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('target')],
  { ref: 'ReplicationEndpointTypeValue' },
)

export type ReplicationEndpointTypeValue = Static<typeof ReplicationEndpointTypeValueSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const DmsSslModeValueSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('require'),
    Type.Literal('verify-ca'),
    Type.Literal('verify-full'),
  ],
  { ref: 'DmsSslModeValue' },
)

export type DmsSslModeValue = Static<typeof DmsSslModeValueSchema>

export const DynamoDbSettingsSchema = Type.Object(
  {
    ServiceAccessRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
      }),
    ]),
  },
  {
    ref: 'DynamoDbSettings',
    description:
      'Provides the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to define an Amazon DynamoDB target endpoint.',
  },
)

export type DynamoDbSettings = Static<typeof DynamoDbSettingsSchema>

export const CompressionTypeValueSchema = Type.Union([Type.Literal('none'), Type.Literal('gzip')], {
  ref: 'CompressionTypeValue',
})

export type CompressionTypeValue = Static<typeof CompressionTypeValueSchema>

export const EncryptionModeValueSchema = Type.Union(
  [Type.Literal('sse-s3'), Type.Literal('sse-kms')],
  { ref: 'EncryptionModeValue' },
)

export type EncryptionModeValue = Static<typeof EncryptionModeValueSchema>

export const DataFormatValueSchema = Type.Union([Type.Literal('csv'), Type.Literal('parquet')], {
  ref: 'DataFormatValue',
})

export type DataFormatValue = Static<typeof DataFormatValueSchema>

export const EncodingTypeValueSchema = Type.Union(
  [Type.Literal('plain'), Type.Literal('plain-dictionary'), Type.Literal('rle-dictionary')],
  { ref: 'EncodingTypeValue' },
)

export type EncodingTypeValue = Static<typeof EncodingTypeValueSchema>

export const ParquetVersionValueSchema = Type.Union(
  [Type.Literal('parquet-1-0'), Type.Literal('parquet-2-0')],
  { ref: 'ParquetVersionValue' },
)

export type ParquetVersionValue = Static<typeof ParquetVersionValueSchema>

export const BooleanOptionalSchema = Type.Boolean({ ref: 'BooleanOptional' })

export type BooleanOptional = Static<typeof BooleanOptionalSchema>

export const DatePartitionSequenceValueSchema = Type.Union(
  [
    Type.Literal('YYYYMMDD'),
    Type.Literal('YYYYMMDDHH'),
    Type.Literal('YYYYMM'),
    Type.Literal('MMYYYYDD'),
    Type.Literal('DDMMYYYY'),
  ],
  { ref: 'DatePartitionSequenceValue' },
)

export type DatePartitionSequenceValue = Static<typeof DatePartitionSequenceValueSchema>

export const DatePartitionDelimiterValueSchema = Type.Union(
  [Type.Literal('SLASH'), Type.Literal('UNDERSCORE'), Type.Literal('DASH'), Type.Literal('NONE')],
  { ref: 'DatePartitionDelimiterValue' },
)

export type DatePartitionDelimiterValue = Static<typeof DatePartitionDelimiterValueSchema>

export const CannedAclForObjectsValueSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('authenticated-read'),
    Type.Literal('aws-exec-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
  ],
  { ref: 'CannedAclForObjectsValue' },
)

export type CannedAclForObjectsValue = Static<typeof CannedAclForObjectsValueSchema>

export const S3SettingsSchema = Type.Object(
  {
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action. It is a required parameter that enables DMS to write and read objects from an S3 bucket.',
        }),
      ]),
    ),
    ExternalTableDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' Specifies how tables are defined in the S3 source files only. ',
        }),
      ]),
    ),
    CsvRowDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The delimiter used to separate rows in the .csv file for both source and target. The default is a carriage return (<code>\\n</code>). ',
        }),
      ]),
    ),
    CsvDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The delimiter used to separate columns in the .csv file for both source and target. The default is a comma. ',
        }),
      ]),
    ),
    BucketFolder: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " An optional parameter to set a folder name in the S3 bucket. If provided, tables are created in the path <code> <i>bucketFolder</i>/<i>schema_name</i>/<i>table_name</i>/</code>. If this parameter isn't specified, then the path used is <code> <i>schema_name</i>/<i>table_name</i>/</code>. ",
        }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The name of the S3 bucket. ' })]),
    ),
    CompressionType: Type.Optional(
      Type.Intersect([
        CompressionTypeValueSchema,
        Type.Any({
          description:
            "An optional parameter to use GZIP to compress the target files. Set to GZIP to compress the target files. Either set this parameter to NONE (the default) or don't use it to leave the files uncompressed. This parameter applies to both .csv and .parquet file formats. ",
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeValueSchema,
        Type.Any({
          description:
            '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, you need an Identity and Access Management (IAM) role with permission to allow <code>"arn:aws:s3:::dms-*"</code> to use the following actions:</p> <ul> <li> <p> <code>s3:CreateBucket</code> </p> </li> <li> <p> <code>s3:ListBucket</code> </p> </li> <li> <p> <code>s3:DeleteBucket</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:GetObject</code> </p> </li> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:DeleteObject</code> </p> </li> <li> <p> <code>s3:GetObjectVersion</code> </p> </li> <li> <p> <code>s3:GetBucketPolicy</code> </p> </li> <li> <p> <code>s3:PutBucketPolicy</code> </p> </li> <li> <p> <code>s3:DeleteBucketPolicy</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ServerSideEncryptionKmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide the KMS key ID. The key that you use needs an attached policy that enables Identity and Access Management (IAM) user permissions and allows use of the key.</p> <p>Here is a CLI example: <code>aws dms create-endpoint --endpoint-identifier <i>value</i> --endpoint-type target --engine-name s3 --s3-settings ServiceAccessRoleArn=<i>value</i>,BucketFolder=<i>value</i>,BucketName=<i>value</i>,EncryptionMode=SSE_KMS,ServerSideEncryptionKmsKeyId=<i>value</i> </code> </p>',
        }),
      ]),
    ),
    DataFormat: Type.Optional(
      Type.Intersect([
        DataFormatValueSchema,
        Type.Any({
          description:
            '<p>The format of the data that you want to use for output. You can choose one of the following: </p> <ul> <li> <p> <code>csv</code> : This is a row-based file format with comma-separated values (.csv). </p> </li> <li> <p> <code>parquet</code> : Apache Parquet (.parquet) is a columnar storage file format that features efficient compression and provides faster query response. </p> </li> </ul>',
        }),
      ]),
    ),
    EncodingType: Type.Optional(
      Type.Intersect([
        EncodingTypeValueSchema,
        Type.Any({
          description:
            "<p>The type of encoding you are using: </p> <ul> <li> <p> <code>RLE_DICTIONARY</code> uses a combination of bit-packing and run-length encoding to store repeated values more efficiently. This is the default.</p> </li> <li> <p> <code>PLAIN</code> doesn't use encoding at all. Values are stored as they are.</p> </li> <li> <p> <code>PLAIN_DICTIONARY</code> builds a dictionary of the values encountered in a given column. The dictionary is stored in a dictionary page for each column chunk.</p> </li> </ul>",
        }),
      ]),
    ),
    DictPageSizeLimit: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum size of an encoded dictionary page of a column. If the dictionary page exceeds this, this column is stored using an encoding type of <code>PLAIN</code>. This parameter defaults to 1024 * 1024 bytes (1 MiB), the maximum size of a dictionary page before it reverts to <code>PLAIN</code> encoding. This size is used for .parquet file format only. ',
        }),
      ]),
    ),
    RowGroupLength: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of rows in a row group. A smaller row group size provides faster reads. But as the number of row groups grows, the slower writes become. This parameter defaults to 10,000 rows. This number is used for .parquet file format only. </p> <p>If you choose a value larger than the maximum, <code>RowGroupLength</code> is set to the max row group length in bytes (64 * 1024 * 1024). </p>',
        }),
      ]),
    ),
    DataPageSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The size of one data page in bytes. This parameter defaults to 1024 * 1024 bytes (1 MiB). This number is used for .parquet file format only. ',
        }),
      ]),
    ),
    ParquetVersion: Type.Optional(
      Type.Intersect([
        ParquetVersionValueSchema,
        Type.Any({
          description:
            'The version of the Apache Parquet format that you want to use: <code>parquet_1_0</code> (the default) or <code>parquet_2_0</code>.',
        }),
      ]),
    ),
    EnableStatistics: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that enables statistics for Parquet pages and row groups. Choose <code>true</code> to enable statistics, <code>false</code> to disable. Statistics include <code>NULL</code>, <code>DISTINCT</code>, <code>MAX</code>, and <code>MIN</code> values. This parameter defaults to <code>true</code>. This value is used for .parquet file format only.',
        }),
      ]),
    ),
    IncludeOpForFullLoad: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that enables a full load to write INSERT operations to the comma-separated value (.csv) output files only to indicate how the rows were added to the source database.</p> <note> <p>DMS supports the <code>IncludeOpForFullLoad</code> parameter in versions 3.1.4 and later.</p> </note> <p>For full load, records can only be inserted. By default (the <code>false</code> setting), no information is recorded in these output files for a full load to indicate that the rows were inserted at the source database. If <code>IncludeOpForFullLoad</code> is set to <code>true</code> or <code>y</code>, the INSERT is recorded as an I annotation in the first field of the .csv file. This allows the format of your target records from a full load to be consistent with the target records from a CDC load.</p> <note> <p>This setting works together with the <code>CdcInsertsOnly</code> and the <code>CdcInsertsAndUpdates</code> parameters for output to .csv files only. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> </note>',
        }),
      ]),
    ),
    CdcInsertsOnly: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that enables a change data capture (CDC) load to write only INSERT operations to .csv or columnar storage (.parquet) output files. By default (the <code>false</code> setting), the first field in a .csv or .parquet record contains the letter I (INSERT), U (UPDATE), or D (DELETE). These values indicate whether the row was inserted, updated, or deleted at the source database for a CDC load to the target.</p> <p>If <code>CdcInsertsOnly</code> is set to <code>true</code> or <code>y</code>, only INSERTs from the source database are migrated to the .csv or .parquet file. For .csv format only, how these INSERTs are recorded depends on the value of <code>IncludeOpForFullLoad</code>. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to I to indicate the INSERT operation at the source. If <code>IncludeOpForFullLoad</code> is set to <code>false</code>, every CDC record is written without a first field to indicate the INSERT operation at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the interaction described preceding between the <code>CdcInsertsOnly</code> and <code>IncludeOpForFullLoad</code> parameters in versions 3.1.4 and later. </p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
        }),
      ]),
    ),
    TimestampColumnName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A value that when nonblank causes DMS to add a column with timestamp information to the endpoint data for an Amazon S3 target.</p> <note> <p>DMS supports the <code>TimestampColumnName</code> parameter in versions 3.1.4 and later.</p> </note> <p>DMS includes an additional <code>STRING</code> column in the .csv or .parquet object files of your migrated data when you set <code>TimestampColumnName</code> to a nonblank value.</p> <p>For a full load, each row of this timestamp column contains a timestamp for when the data was transferred from the source to the target by DMS. </p> <p>For a change data capture (CDC) load, each row of the timestamp column contains the timestamp for the commit of that row in the source database.</p> <p>The string format for this timestamp column value is <code>yyyy-MM-dd HH:mm:ss.SSSSSS</code>. By default, the precision of this value is in microseconds. For a CDC load, the rounding of the precision depends on the commit timestamp supported by DMS for the source database.</p> <p>When the <code>AddColumnName</code> parameter is set to <code>true</code>, DMS also includes a name for the timestamp column that you set with <code>TimestampColumnName</code>.</p>',
        }),
      ]),
    ),
    ParquetTimestampInMillisecond: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the precision of any <code>TIMESTAMP</code> column values that are written to an Amazon S3 object file in .parquet format.</p> <note> <p>DMS supports the <code>ParquetTimestampInMillisecond</code> parameter in versions 3.1.4 and later.</p> </note> <p>When <code>ParquetTimestampInMillisecond</code> is set to <code>true</code> or <code>y</code>, DMS writes all <code>TIMESTAMP</code> columns in a .parquet formatted file with millisecond precision. Otherwise, DMS writes them with microsecond precision.</p> <p>Currently, Amazon Athena and Glue can handle only millisecond precision for <code>TIMESTAMP</code> values. Set this parameter to <code>true</code> for S3 endpoint object files that are .parquet formatted only if you plan to query or process the data with Athena or Glue.</p> <note> <p>DMS writes any <code>TIMESTAMP</code> column values written to an S3 file in .csv format with microsecond precision.</p> <p>Setting <code>ParquetTimestampInMillisecond</code> has no effect on the string format of the timestamp column value that is inserted by setting the <code>TimestampColumnName</code> parameter.</p> </note>',
        }),
      ]),
    ),
    CdcInsertsAndUpdates: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that enables a change data capture (CDC) load to write INSERT and UPDATE operations to .csv or .parquet (columnar storage) output files. The default setting is <code>false</code>, but when <code>CdcInsertsAndUpdates</code> is set to <code>true</code> or <code>y</code>, only INSERTs and UPDATEs from the source database are migrated to the .csv or .parquet file. </p> <p>For .csv file format only, how these INSERTs and UPDATEs are recorded depends on the value of the <code>IncludeOpForFullLoad</code> parameter. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to either <code>I</code> or <code>U</code> to indicate INSERT and UPDATE operations at the source. But if <code>IncludeOpForFullLoad</code> is set to <code>false</code>, CDC records are written without an indication of INSERT or UPDATE operations at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the use of the <code>CdcInsertsAndUpdates</code> parameter in versions 3.3.1 and later.</p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
        }),
      ]),
    ),
    DatePartitionEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, this parameter partitions S3 bucket folders based on transaction commit dates. The default value is <code>false</code>. For more information about date-based folder partitioning, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.DatePartitioning">Using date-based folder partitioning</a>.',
        }),
      ]),
    ),
    DatePartitionSequence: Type.Optional(
      Type.Intersect([
        DatePartitionSequenceValueSchema,
        Type.Any({
          description:
            'Identifies the sequence of the date format to use during folder partitioning. The default value is <code>YYYYMMDD</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
        }),
      ]),
    ),
    DatePartitionDelimiter: Type.Optional(
      Type.Intersect([
        DatePartitionDelimiterValueSchema,
        Type.Any({
          description:
            'Specifies a date separating delimiter to use during folder partitioning. The default value is <code>SLASH</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
        }),
      ]),
    ),
    UseCsvNoSupValue: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>This setting applies if the S3 output files during a change data capture (CDC) load are written in .csv format. If set to <code>true</code> for columns not included in the supplemental log, DMS uses the value specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CsvNoSupValue"> <code>CsvNoSupValue</code> </a>. If not set or set to <code>false</code>, DMS uses the null value for these columns.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
        }),
      ]),
    ),
    CsvNoSupValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This setting only applies if your Amazon S3 output files during a change data capture (CDC) load are written in .csv format. If <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-UseCsvNoSupValue"> <code>UseCsvNoSupValue</code> </a> is set to true, specify a string value that you want DMS to use for all columns not included in the supplemental log. If you do not specify a string value, DMS uses the null value for these columns regardless of the <code>UseCsvNoSupValue</code> setting.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
        }),
      ]),
    ),
    PreserveTransactions: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If set to <code>true</code>, DMS saves the transaction order for a change data capture (CDC) load on the Amazon S3 target specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CdcPath"> <code>CdcPath</code> </a>. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
        }),
      ]),
    ),
    CdcPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the folder path of CDC files. For an S3 source, this setting is required if a task captures change data; otherwise, it\'s optional. If <code>CdcPath</code> is set, DMS reads CDC files from this path and replicates the data changes to the target endpoint. For an S3 target if you set <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-PreserveTransactions"> <code>PreserveTransactions</code> </a> to <code>true</code>, DMS verifies that you have set this parameter to a folder path on your S3 target where DMS can save the transaction order for the CDC load. DMS creates this CDC folder path in either your S3 target working directory or the S3 target location specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketFolder"> <code>BucketFolder</code> </a> and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketName"> <code>BucketName</code> </a>.</p> <p>For example, if you specify <code>CdcPath</code> as <code>MyChangedData</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> but do not specify <code>BucketFolder</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyChangedData</code>.</p> <p>If you specify the same <code>CdcPath</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> and <code>BucketFolder</code> as <code>MyTargetData</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyTargetData/MyChangedData</code>.</p> <p>For more information on CDC including transaction order on an S3 target, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
        }),
      ]),
    ),
    UseTaskStartTimeForFullLoadTimestamp: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>When set to true, this parameter uses the task start time as the timestamp column value instead of the time data is written to target. For full load, when <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>true</code>, each row of the timestamp column contains the task start time. For CDC loads, each row of the timestamp column contains the transaction commit time.</p> <p>When <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>false</code>, the full load timestamp in the timestamp column increments with the time data arrives at the target. </p>',
        }),
      ]),
    ),
    CannedAclForObjects: Type.Optional(
      Type.Intersect([
        CannedAclForObjectsValueSchema,
        Type.Any({
          description:
            '<p>A value that enables DMS to specify a predefined (canned) access control list for objects created in an Amazon S3 bucket as .csv or .parquet files. For more information about Amazon S3 canned ACLs, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 Developer Guide.</i> </p> <p>The default value is NONE. Valid values include NONE, PRIVATE, PUBLIC_READ, PUBLIC_READ_WRITE, AUTHENTICATED_READ, AWS_EXEC_READ, BUCKET_OWNER_READ, and BUCKET_OWNER_FULL_CONTROL.</p>',
        }),
      ]),
    ),
    AddColumnName: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>An optional parameter that, when set to <code>true</code> or <code>y</code>, you can use to add column name information to the .csv output file.</p> <p>The default value is <code>false</code>. Valid values are <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
        }),
      ]),
    ),
    CdcMaxBatchInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Maximum length of the interval, defined in seconds, after which to output a file to Amazon S3.</p> <p>When <code>CdcMaxBatchInterval</code> and <code>CdcMinFileSize</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 60 seconds.</p>',
        }),
      ]),
    ),
    CdcMinFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Minimum file size, defined in kilobytes, to reach for a file output to Amazon S3.</p> <p>When <code>CdcMinFileSize</code> and <code>CdcMaxBatchInterval</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 32 MB.</p>',
        }),
      ]),
    ),
    CsvNullValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional parameter that specifies how DMS treats null values. While handling the null value, you can use this parameter to pass a user-defined string as null when writing to the target. For example, when target columns are not nullable, you can use this option to differentiate between the empty string value and the null value. So, if you set this parameter value to the empty string ("" or \'\'), DMS treats the empty string as the null value instead of <code>NULL</code>.</p> <p>The default value is <code>NULL</code>. Valid values include any valid string.</p>',
        }),
      ]),
    ),
    IgnoreHeaderRows: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>When this value is set to 1, DMS ignores the first row header in a .csv file. A value of 1 turns on the feature; a value of 0 turns off the feature.</p> <p>The default is 0.</p>',
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>A value that specifies the maximum size (in KB) of any .csv file to be created while migrating to an S3 target during full load.</p> <p>The default value is 1,048,576 KB (1 GB). Valid values include 1 to 1,048,576.</p>',
        }),
      ]),
    ),
    Rfc4180: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>For an S3 source, when this value is set to <code>true</code> or <code>y</code>, each leading double quotation mark has to be followed by an ending double quotation mark. This formatting complies with RFC 4180. When this value is set to <code>false</code> or <code>n</code>, string literals are copied to the target as is. In this case, a delimiter (row or column) signals the end of the field. Thus, you can\'t use a delimiter as part of the string, because it signals the end of the value.</p> <p>For an S3 target, an optional parameter used to set behavior to comply with RFC 4180 for data migrated to Amazon S3 using .csv file format only. When this value is set to <code>true</code> or <code>y</code> using Amazon S3 as a target, if the data has quotation marks or newline characters in it, DMS encloses the entire column with an additional pair of double quotation marks ("). Every quotation mark within the data is repeated twice.</p> <p>The default value is <code>true</code>. Valid values include <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
        }),
      ]),
    ),
    DatePartitionTimezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>When creating an S3 target endpoint, set <code>DatePartitionTimezone</code> to convert the current UTC time into a specified time zone. The conversion occurs when a date partition folder is created and a CDC filename is generated. The time zone format is Area/Location. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>, as shown in the following example.</p> <p> <code>s3-settings=\'{"DatePartitionEnabled": true, "DatePartitionSequence": "YYYYMMDDHH", "DatePartitionDelimiter": "SLASH", "DatePartitionTimezone":"<i>Asia/Seoul</i>", "BucketName": "dms-nattarat-test"}\'</code> </p>',
        }),
      ]),
    ),
    AddTrailingPaddingCharacter: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Use the S3 target endpoint setting <code>AddTrailingPaddingCharacter</code> to add padding on string data. The default value is <code>false</code>.',
        }),
      ]),
    ),
    ExpectedBucketOwner: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>To specify a bucket owner and prevent sniping, you can use the <code>ExpectedBucketOwner</code> endpoint setting. </p> <p>Example: <code>--s3-settings=\'{"ExpectedBucketOwner": "<i>AWS_Account_ID</i>"}\'</code> </p> <p>When you make a request to test a connection or perform a migration, S3 checks the account ID of the bucket owner against the specified parameter.</p>',
        }),
      ]),
    ),
    GlueCatalogGeneration: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When true, allows Glue to catalog your S3 bucket. Creating an Glue catalog lets you use Athena to query your data.',
        }),
      ]),
    ),
  },
  { ref: 'S3Settings', description: 'Settings for exporting data to Amazon S3. ' },
)

export type S3Settings = Static<typeof S3SettingsSchema>

export const DmsTransferSettingsSchema = Type.Object(
  {
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The name of the S3 bucket to use. ' }),
      ]),
    ),
  },
  {
    ref: 'DmsTransferSettings',
    description: ' The settings in JSON format for the DMS Transfer type source endpoint. ',
  },
)

export type DmsTransferSettings = Static<typeof DmsTransferSettingsSchema>

export const SecretStringSchema = Type.String({ ref: 'SecretString' })

export type SecretString = Static<typeof SecretStringSchema>

export const AuthTypeValueSchema = Type.Union([Type.Literal('no'), Type.Literal('password')], {
  ref: 'AuthTypeValue',
})

export type AuthTypeValue = Static<typeof AuthTypeValueSchema>

export const AuthMechanismValueSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('mongodb_cr'), Type.Literal('scram_sha_1')],
  { ref: 'AuthMechanismValue' },
)

export type AuthMechanismValue = Static<typeof AuthMechanismValueSchema>

export const NestingLevelValueSchema = Type.Union([Type.Literal('none'), Type.Literal('one')], {
  ref: 'NestingLevelValue',
})

export type NestingLevelValue = Static<typeof NestingLevelValueSchema>

export const MongoDbSettingsSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name you use to access the MongoDB source endpoint. ' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            ' The password for the user account you use to access the MongoDB source endpoint. ',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The name of the server on the MongoDB source endpoint. ' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: ' The port value for the MongoDB source endpoint. ' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The database name on the MongoDB source endpoint. ' }),
      ]),
    ),
    AuthType: Type.Optional(
      Type.Intersect([
        AuthTypeValueSchema,
        Type.Any({
          description:
            '<p> The authentication type you use to access the MongoDB source endpoint.</p> <p>When when set to <code>"no"</code>, user name and password parameters are not used and can be empty. </p>',
        }),
      ]),
    ),
    AuthMechanism: Type.Optional(
      Type.Intersect([
        AuthMechanismValueSchema,
        Type.Any({
          description:
            '<p> The authentication mechanism you use to access the MongoDB source endpoint.</p> <p>For the default value, in MongoDB version 2.x, <code>"default"</code> is <code>"mongodb_cr"</code>. For MongoDB version 3.x or later, <code>"default"</code> is <code>"scram_sha_1"</code>. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>.</p>',
        }),
      ]),
    ),
    NestingLevel: Type.Optional(
      Type.Intersect([
        NestingLevelValueSchema,
        Type.Any({
          description:
            '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
        }),
      ]),
    ),
    ExtractDocId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
        }),
      ]),
    ),
    DocsToInvestigate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
        }),
      ]),
    ),
    AuthSource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The MongoDB database name. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>. </p> <p>The default is <code>"admin"</code>.</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
        }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MongoDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MongoDB endpoint connection details.',
        }),
      ]),
    ),
  },
  { ref: 'MongoDbSettings', description: 'Provides information that defines a MongoDB endpoint.' },
)

export type MongoDbSettings = Static<typeof MongoDbSettingsSchema>

export const MessageFormatValueSchema = Type.Union(
  [Type.Literal('json'), Type.Literal('json-unformatted')],
  { ref: 'MessageFormatValue' },
)

export type MessageFormatValue = Static<typeof MessageFormatValueSchema>

export const KinesisSettingsSchema = Type.Object(
  {
    StreamArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the Amazon Kinesis Data Streams endpoint.',
        }),
      ]),
    ),
    MessageFormat: Type.Optional(
      Type.Intersect([
        MessageFormatValueSchema,
        Type.Any({
          description:
            'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
        }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that DMS uses to write to the Kinesis data stream. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    IncludeTransactionDetails: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludePartitionValue: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Shows the partition value within the Kinesis message output, unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    PartitionIncludeSchemaTable: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kinesis shards. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same shard, which causes throttling. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludeTableAlterOperations: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludeControlDetails: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Shows detailed control information for table definition, column definition, and table and column changes in the Kinesis message output. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludeNullAndEmpty: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
        }),
      ]),
    ),
    NoHexPrefix: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to an Amazon Kinesis target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisSettings',
    description:
      'Provides information that describes an Amazon Kinesis Data Stream endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  },
)

export type KinesisSettings = Static<typeof KinesisSettingsSchema>

export const KafkaSecurityProtocolSchema = Type.Union(
  [
    Type.Literal('plaintext'),
    Type.Literal('ssl-authentication'),
    Type.Literal('ssl-encryption'),
    Type.Literal('sasl-ssl'),
  ],
  { ref: 'KafkaSecurityProtocol' },
)

export type KafkaSecurityProtocol = Static<typeof KafkaSecurityProtocolSchema>

export const KafkaSaslMechanismSchema = Type.Union(
  [Type.Literal('scram-sha-512'), Type.Literal('plain')],
  { ref: 'KafkaSaslMechanism' },
)

export type KafkaSaslMechanism = Static<typeof KafkaSaslMechanismSchema>

export const KafkaSettingsSchema = Type.Object(
  {
    Broker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comma-separated list of one or more broker locations in your Kafka cluster that host your Kafka instance. Specify each broker location in the form <code> <i>broker-hostname-or-ip</i>:<i>port</i> </code>. For example, <code>"ec2-12-345-678-901.compute-1.amazonaws.com:2345"</code>. For more information and examples of specifying a list of broker locations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html">Using Apache Kafka as a target for Database Migration Service</a> in the <i>Database Migration Service User Guide</i>. ',
        }),
      ]),
    ),
    Topic: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The topic to which you migrate the data. If you don\'t specify a topic, DMS specifies <code>"kafka-default-topic"</code> as the migration topic.',
        }),
      ]),
    ),
    MessageFormat: Type.Optional(
      Type.Intersect([
        MessageFormatValueSchema,
        Type.Any({
          description:
            'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
        }),
      ]),
    ),
    IncludeTransactionDetails: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludePartitionValue: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Shows the partition value within the Kafka message output unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    PartitionIncludeSchemaTable: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kafka partitions. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same partition, which causes throttling. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludeTableAlterOperations: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    IncludeControlDetails: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Shows detailed control information for table definition, column definition, and table and column changes in the Kafka message output. The default is <code>false</code>.',
        }),
      ]),
    ),
    MessageMaxBytes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum size in bytes for records created on the endpoint The default is 1,000,000.',
        }),
      ]),
    ),
    IncludeNullAndEmpty: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
        }),
      ]),
    ),
    SecurityProtocol: Type.Optional(
      Type.Intersect([
        KafkaSecurityProtocolSchema,
        Type.Any({
          description:
            'Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options include <code>ssl-encryption</code>, <code>ssl-authentication</code>, and <code>sasl-ssl</code>. <code>sasl-ssl</code> requires <code>SaslUsername</code> and <code>SaslPassword</code>.',
        }),
      ]),
    ),
    SslClientCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the client certificate used to securely connect to a Kafka target endpoint.',
        }),
      ]),
    ),
    SslClientKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the client private key used to securely connect to a Kafka target endpoint.',
        }),
      ]),
    ),
    SslClientKeyPassword: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            ' The password for the client private key used to securely connect to a Kafka target endpoint.',
        }),
      ]),
    ),
    SslCaCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for the private certificate authority (CA) cert that DMS uses to securely connect to your Kafka target endpoint.',
        }),
      ]),
    ),
    SaslUsername: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The secure user name you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
        }),
      ]),
    ),
    SaslPassword: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            'The secure password you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
        }),
      ]),
    ),
    NoHexPrefix: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to a Kafka target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
        }),
      ]),
    ),
    SaslMechanism: Type.Optional(
      Type.Intersect([
        KafkaSaslMechanismSchema,
        Type.Any({
          description:
            'For SASL/SSL authentication, DMS supports the <code>SCRAM-SHA-512</code> mechanism by default. DMS versions 3.5.0 and later also support the <code>PLAIN</code> mechanism. To use the <code>PLAIN</code> mechanism, set this parameter to <code>PLAIN.</code> ',
        }),
      ]),
    ),
  },
  {
    ref: 'KafkaSettings',
    description:
      'Provides information that describes an Apache Kafka endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  },
)

export type KafkaSettings = Static<typeof KafkaSettingsSchema>

export const ElasticsearchSettingsSchema = Type.Object(
  {
    ServiceAccessRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
      }),
    ]),
    EndpointUri: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The endpoint for the OpenSearch cluster. DMS uses HTTPS if a transport protocol (http/https) is not specified.',
      }),
    ]),
    FullLoadErrorPercentage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum percentage of records that can fail to be written before a full load operation stops.</p> <p>To avoid early failure, this counter is only effective after 1000 records are transferred. OpenSearch also has the concept of error monitoring during the last 10 minutes of an Observation Window. If transfer of all records fail in the last 10 minutes, the full load operation stops. </p>',
        }),
      ]),
    ),
    ErrorRetryDuration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of seconds for which DMS retries failed API requests to the OpenSearch cluster.',
        }),
      ]),
    ),
    UseNewMappingType: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this option to <code>true</code> for DMS to migrate documentation using the documentation type <code>_doc</code>. OpenSearch and an Elasticsearch cluster only support the _doc documentation type in versions 7. x and later. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchSettings',
    description: 'Provides information that defines an OpenSearch endpoint.',
  },
)

export type ElasticsearchSettings = Static<typeof ElasticsearchSettingsSchema>

export const NeptuneSettingsSchema = Type.Object(
  {
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service role that you created for the Neptune target endpoint. The role must allow the <code>iam:PassRole</code> action. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.ServiceRole">Creating an IAM Service Role for Accessing Amazon Neptune as a Target</a> in the <i>Database Migration Service User Guide. </i> ',
        }),
      ]),
    ),
    S3BucketName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the Amazon S3 bucket where DMS can temporarily store migrated graph data in .csv files before bulk-loading it to the Neptune target database. DMS maps the SQL source data to graph data before storing it in these .csv files.',
      }),
    ]),
    S3BucketFolder: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A folder path where you want DMS to store migrated graph data in the S3 bucket specified by <code>S3BucketName</code> ',
      }),
    ]),
    ErrorRetryDuration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The number of milliseconds for DMS to wait to retry a bulk-load of migrated graph data to the Neptune target database before raising an error. The default is 250.',
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum size in kilobytes of migrated graph data stored in a .csv file before DMS bulk-loads the data to the Neptune target database. The default is 1,048,576 KB. If the bulk load is successful, DMS clears the bucket, ready to store the next batch of migrated graph data.',
        }),
      ]),
    ),
    MaxRetryCount: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The number of times for DMS to retry a bulk load of migrated graph data to the Neptune target database before raising an error. The default is 5.',
        }),
      ]),
    ),
    IamAuthEnabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If you want Identity and Access Management (IAM) authorization enabled for this endpoint, set this parameter to <code>true</code>. Then attach the appropriate IAM policy document to your service role specified by <code>ServiceAccessRoleArn</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NeptuneSettings',
    description: 'Provides information that defines an Amazon Neptune endpoint.',
  },
)

export type NeptuneSettings = Static<typeof NeptuneSettingsSchema>

export const RedshiftSettingsSchema = Type.Object(
  {
    AcceptAnyDate: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>A value that indicates to allow any date format, including invalid formats such as 00/00/00 00:00:00, to be loaded without generating an error. You can choose <code>true</code> or <code>false</code> (the default).</p> <p>This parameter applies only to TIMESTAMP and DATE columns. Always use ACCEPTANYDATE with the DATEFORMAT parameter. If the date format for the data doesn't match the DATEFORMAT specification, Amazon Redshift inserts a NULL value into that field. </p>",
        }),
      ]),
    ),
    AfterConnectScript: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Code to run after connecting. This parameter should contain the code itself, not the name of a file containing the code.',
        }),
      ]),
    ),
    BucketFolder: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An S3 folder where the comma-separated-value (.csv) files are stored before being uploaded to the target Redshift cluster. </p> <p>For full load mode, DMS converts source records into .csv files and loads them to the <i>BucketFolder/TableID</i> path. DMS uses the Redshift <code>COPY</code> command to upload the .csv files to the target table. The files are deleted once the <code>COPY</code> operation has finished. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">COPY</a> in the <i>Amazon Redshift Database Developer Guide</i>.</p> <p>For change-data-capture (CDC) mode, DMS creates a <i>NetChanges</i> table, and loads the .csv files to this <i>BucketFolder/NetChangesTableID</i> path.</p>',
        }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the intermediate S3 bucket used to store .csv files before uploading data to Redshift.',
        }),
      ]),
    ),
    CaseSensitiveNames: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'If Amazon Redshift is configured to support case sensitive schema names, set <code>CaseSensitiveNames</code> to <code>true</code>. The default is <code>false</code>.',
        }),
      ]),
    ),
    CompUpdate: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "If you set <code>CompUpdate</code> to <code>true</code> Amazon Redshift applies automatic compression if the table is empty. This applies even if the table columns already have encodings other than <code>RAW</code>. If you set <code>CompUpdate</code> to <code>false</code>, automatic compression is disabled and existing column encodings aren't changed. The default is <code>true</code>.",
        }),
      ]),
    ),
    ConnectionTimeout: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'A value that sets the amount of time to wait (in milliseconds) before timing out, beginning from when you initially establish a connection.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon Redshift data warehouse (service) that you are working with.',
        }),
      ]),
    ),
    DateFormat: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The date format that you are using. Valid values are <code>auto</code> (case-sensitive), your date format string enclosed in quotes, or NULL. If this parameter is left unset (NULL), it defaults to a format of 'YYYY-MM-DD'. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a date format string. </p> <p>If your date and time values use formats different from each other, set this to <code>auto</code>. </p>",
        }),
      ]),
    ),
    EmptyAsNull: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies whether DMS should migrate empty CHAR and VARCHAR fields as NULL. A value of <code>true</code> sets empty CHAR and VARCHAR fields to null. The default is <code>false</code>.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeValueSchema,
        Type.Any({
          description:
            '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, create an Identity and Access Management (IAM) role with a policy that allows <code>"arn:aws:s3:::*"</code> to use the following actions: <code>"s3:PutObject", "s3:ListBucket"</code> </p>',
        }),
      ]),
    ),
    ExplicitIds: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'This setting is only valid for a full-load migration task. Set <code>ExplicitIds</code> to <code>true</code> to have tables with <code>IDENTITY</code> columns override their auto-generated values with explicit values loaded from the source data files used to populate the tables. The default is <code>false</code>.',
        }),
      ]),
    ),
    FileTransferUploadStreams: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The number of threads used to upload a single file. This parameter accepts a value from 1 through 64. It defaults to 10.</p> <p>The number of parallel streams used to upload a single .csv file to an S3 bucket using S3 Multipart Upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html">Multipart upload overview</a>. </p> <p> <code>FileTransferUploadStreams</code> accepts a value from 1 through 64. It defaults to 10.</p>',
        }),
      ]),
    ),
    LoadTimeout: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The amount of time to wait (in milliseconds) before timing out of operations performed by DMS on a Redshift cluster, such as Redshift COPY, INSERT, DELETE, and UPDATE.',
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum size (in KB) of any .csv file used to load data on an S3 bucket and transfer data to Amazon Redshift. It defaults to 1048576KB (1 GB).',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description: 'The password for the user named in the <code>username</code> property.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The port number for Amazon Redshift. The default value is 5439.',
        }),
      ]),
    ),
    RemoveQuotes: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies to remove surrounding quotation marks from strings in the incoming data. All characters within the quotation marks, including delimiters, are retained. Choose <code>true</code> to remove quotation marks. The default is <code>false</code>.',
        }),
      ]),
    ),
    ReplaceInvalidChars: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A list of characters that you want to replace. Use with <code>ReplaceChars</code>.',
        }),
      ]),
    ),
    ReplaceChars: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value that specifies to replaces the invalid characters specified in <code>ReplaceInvalidChars</code>, substituting the specified characters instead. The default is <code>"?"</code>.',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Amazon Redshift cluster you are using.' }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that has access to the Amazon Redshift service. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    ServerSideEncryptionKmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The KMS key ID. If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide this key ID. The key that you use needs an attached policy that enables IAM user permissions and allows use of the key.',
        }),
      ]),
    ),
    TimeFormat: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The time format that you want to use. Valid values are <code>auto</code> (case-sensitive), <code>'timeformat_string'</code>, <code>'epochsecs'</code>, or <code>'epochmillisecs'</code>. It defaults to 10. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a time format string. </p> <p>If your date and time values use formats different from each other, set this parameter to <code>auto</code>. </p>",
        }),
      ]),
    ),
    TrimBlanks: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies to remove the trailing white space characters from a VARCHAR string. This parameter applies only to columns with a VARCHAR data type. Choose <code>true</code> to remove unneeded white space. The default is <code>false</code>.',
        }),
      ]),
    ),
    TruncateColumns: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that specifies to truncate data in columns to the appropriate number of characters, so that the data fits in the column. This parameter applies only to columns with a VARCHAR or CHAR data type, and rows with a size of 4 MB or less. Choose <code>true</code> to truncate data. The default is <code>false</code>.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An Amazon Redshift user name for a registered user.' }),
      ]),
    ),
    WriteBufferSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The size (in KB) of the in-memory file write buffer used when generating .csv files on the local disk at the DMS replication instance. The default value is 1000 (buffer size is 1000KB).',
        }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Amazon Redshift endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Amazon Redshift endpoint connection details.',
        }),
      ]),
    ),
    MapBooleanAsBoolean: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When true, lets Redshift migrate the boolean type as boolean. By default, Redshift migrates booleans as <code>varchar(1)</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftSettings',
    description: 'Provides information that defines an Amazon Redshift endpoint.',
  },
)

export type RedshiftSettings = Static<typeof RedshiftSettingsSchema>

export const PluginNameValueSchema = Type.Union(
  [Type.Literal('no-preference'), Type.Literal('test-decoding'), Type.Literal('pglogical')],
  { ref: 'PluginNameValue' },
)

export type PluginNameValue = Static<typeof PluginNameValueSchema>

export const PostgreSQLSettingsSchema = Type.Object(
  {
    AfterConnectScript: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>For use with change data capture (CDC) only, this attribute has DMS bypass foreign keys and user triggers to reduce the time it takes to bulk load data.</p> <p>Example: <code>afterConnectScript=SET session_replication_role='replica'</code> </p>",
        }),
      ]),
    ),
    CaptureDdls: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>To capture DDL events, DMS creates various artifacts in the PostgreSQL database when the task starts. You can later remove these artifacts.</p> <p>If this value is set to <code>N</code>, you don't have to create tables or triggers on the source database.</p>",
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to PostgreSQL.</p> <p>Example: <code>maxFileSize=512</code> </p>',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Database name for the endpoint.' })]),
    ),
    DdlArtifactsSchema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The schema in which the operational DDL database artifacts are created.</p> <p>Example: <code>ddlArtifactsSchema=xyzddlschema;</code> </p>',
        }),
      ]),
    ),
    ExecuteTimeout: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Sets the client statement timeout for the PostgreSQL instance, in seconds. The default value is 60 seconds.</p> <p>Example: <code>executeTimeout=100;</code> </p>',
        }),
      ]),
    ),
    FailTasksOnLobTruncation: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, this value causes a task to fail if the actual size of a LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If task is set to Limited LOB mode and this option is set to true, the task fails instead of truncating the LOB data.</p>',
        }),
      ]),
    ),
    HeartbeatEnable: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'The write-ahead log (WAL) heartbeat feature mimics a dummy transaction. By doing this, it prevents idle logical replication slots from holding onto old WAL logs, which can result in storage full situations on the source. This heartbeat keeps <code>restart_lsn</code> moving and prevents storage full scenarios.',
        }),
      ]),
    ),
    HeartbeatSchema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Sets the schema in which the heartbeat artifacts are created.' }),
      ]),
    ),
    HeartbeatFrequency: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the WAL heartbeat frequency (in minutes).' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Endpoint TCP port. The default is 5432.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    SlotName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Sets the name of a previously created logical replication slot for a change data capture (CDC) load of the PostgreSQL source instance. </p> <p>When used with the <code>CdcStartPosition</code> request parameter for the DMS API , this attribute also makes it possible to use native CDC start points. DMS verifies that the specified logical replication slot exists before starting the CDC load task. It also verifies that the task was created with a valid setting of <code>CdcStartPosition</code>. If the specified slot doesn\'t exist or the task doesn\'t have a valid <code>CdcStartPosition</code> setting, DMS raises an error.</p> <p>For more information about setting the <code>CdcStartPosition</code> request parameter, see <a href="dms/latest/userguide/CHAP_Task.CDC.html#CHAP_Task.CDC.StartPoint.Native">Determining a CDC native start point</a> in the <i>Database Migration Service User Guide</i>. For more information about using <code>CdcStartPosition</code>, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html">CreateReplicationTask</a>, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html">StartReplicationTask</a>, and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html">ModifyReplicationTask</a>.</p>',
        }),
      ]),
    ),
    PluginName: Type.Optional(
      Type.Intersect([
        PluginNameValueSchema,
        Type.Any({ description: 'Specifies the plugin to use to create a replication slot.' }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the PostgreSQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the PostgreSQL endpoint connection details.',
        }),
      ]),
    ),
    TrimSpaceInChar: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
        }),
      ]),
    ),
    MapBooleanAsBoolean: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When true, lets PostgreSQL migrate the boolean type as boolean. By default, PostgreSQL migrates booleans as <code>varchar(5)</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'PostgreSQLSettings',
    description: 'Provides information that defines a PostgreSQL endpoint.',
  },
)

export type PostgreSQLSettings = Static<typeof PostgreSQLSettingsSchema>

export const TargetDbTypeSchema = Type.Union(
  [Type.Literal('specific-database'), Type.Literal('multiple-databases')],
  { ref: 'TargetDbType' },
)

export type TargetDbType = Static<typeof TargetDbTypeSchema>

export const MySQLSettingsSchema = Type.Object(
  {
    AfterConnectScript: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script.</p>',
        }),
      ]),
    ),
    CleanSourceMetadataOnMismatch: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.",
        }),
      ]),
    ),
    EventsPollInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds.</p>',
        }),
      ]),
    ),
    TargetDbType: Type.Optional(
      Type.Intersect([
        TargetDbTypeSchema,
        Type.Any({
          description:
            '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases. If you specify <code>SPECIFIC_DATABASE</code>, specify the database name using the <code>DatabaseName</code> parameter of the <code>Endpoint</code> object.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
        }),
      ]),
    ),
    ParallelLoadThreads: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([IntegerOptionalSchema, Type.Any({ description: 'Endpoint TCP port.' })]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
        }),
      ]),
    ),
    ServerTimezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details.',
        }),
      ]),
    ),
  },
  { ref: 'MySQLSettings', description: 'Provides information that defines a MySQL endpoint.' },
)

export type MySQLSettings = Static<typeof MySQLSettingsSchema>

export const IntegerListSchema = Type.Array(IntegerSchema, { ref: 'IntegerList' })

export type IntegerList = Static<typeof IntegerListSchema>

export const CharLengthSemanticsSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('char'), Type.Literal('byte')],
  { ref: 'CharLengthSemantics' },
)

export type CharLengthSemantics = Static<typeof CharLengthSemanticsSchema>

export const OracleSettingsSchema = Type.Object(
  {
    AddSupplementalLogging: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>Set this attribute to set up table-level supplemental logging for the Oracle database. This attribute enables PRIMARY KEY supplemental logging on all tables selected for a migration task.</p> <p>If you use this option, you still need to enable database-level supplemental logging.</p>',
        }),
      ]),
    ),
    ArchivedLogDestId: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Specifies the ID of the destination for the archived redo logs. This value should be the same as a number in the dest_id column of the v$archived_log view. If you work with an additional redo log destination, use the <code>AdditionalArchivedLogDestId</code> option to specify the additional destination ID. Doing this improves performance by ensuring that the correct logs are accessed from the outset.',
        }),
      ]),
    ),
    AdditionalArchivedLogDestId: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Set this attribute with <code>ArchivedLogDestId</code> in a primary/ standby setup. This attribute is useful in the case of a switchover. In this case, DMS needs to know which destination to get archive redo logs from to read changes. This need arises because the previous primary instance is now a standby instance after switchover.</p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless necessary. For additional information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B">RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
        }),
      ]),
    ),
    ExtraArchivedLogDestIds: Type.Optional(
      Type.Intersect([
        IntegerListSchema,
        Type.Any({
          description:
            '<p>Specifies the IDs of one more destinations for one or more archived redo logs. These IDs are the values of the <code>dest_id</code> column in the <code>v$archived_log</code> view. Use this setting with the <code>archivedLogDestId</code> extra connection attribute in a primary-to-single setup or a primary-to-multiple-standby setup. </p> <p>This setting is useful in a switchover when you use an Oracle Data Guard database as a source. In this case, DMS needs information about what destination to get archive redo logs from to read changes. DMS needs this because after the switchover the previous primary is a standby instance. For example, in a primary-to-single standby setup you might apply the following settings. </p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2]</code> </p> <p>In a primary-to-multiple-standby setup, you might apply the following settings.</p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2,3,4]</code> </p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless it\'s necessary. For more information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B"> RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
        }),
      ]),
    ),
    AllowSelectNestedTables: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to <code>true</code> to enable replication of Oracle tables containing columns that are nested tables or defined types.',
        }),
      ]),
    ),
    ParallelAsmReadThreads: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to change the number of threads that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 2 (the default) and 8 (the maximum). Use this attribute together with the <code>readAheadBlocks</code> attribute.',
        }),
      ]),
    ),
    ReadAheadBlocks: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to change the number of read-ahead blocks that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 1000 (the default) and 200,000 (the maximum).',
        }),
      ]),
    ),
    AccessAlternateDirectly: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to <code>false</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to not access redo logs through any specified path prefix replacement using direct file access.',
        }),
      ]),
    ),
    UseAlternateFolderForOnline: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to <code>true</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to use any specified prefix replacement to access all online redo logs.',
        }),
      ]),
    ),
    OraclePathPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the default Oracle root used to access the redo logs.',
        }),
      ]),
    ),
    UsePathPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the path prefix used to replace the default Oracle root to access the redo logs.',
        }),
      ]),
    ),
    ReplacePathPrefix: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to true in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This setting tells DMS instance to replace the default Oracle root with the specified <code>usePathPrefix</code> setting to access the redo logs.',
        }),
      ]),
    ),
    EnableHomogenousTablespace: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to enable homogenous tablespace replication and create existing tables or indexes under the same tablespace on the target.',
        }),
      ]),
    ),
    DirectPathNoLog: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, this attribute helps to increase the commit rate on the Oracle target database by writing directly to tables and not writing a trail to database logs.',
        }),
      ]),
    ),
    ArchivedLogsOnly: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When this field is set to <code>Y</code>, DMS only accesses the archived redo logs. If the archived redo logs are stored on Automatic Storage Management (ASM) only, the DMS user account needs to be granted ASM privileges.',
        }),
      ]),
    ),
    AsmPassword: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            'For an Oracle source endpoint, your Oracle Automatic Storage Management (ASM) password. You can set this value from the <code> <i>asm_user_password</i> </code> value. You set this value as part of the comma-separated value that you set to the <code>Password</code> request parameter when you create the endpoint to access transaction logs using Binary Reader. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
        }),
      ]),
    ),
    AsmServer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For an Oracle source endpoint, your ASM server address. You can set this value from the <code>asm_server</code> value. You set <code>asm_server</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
        }),
      ]),
    ),
    AsmUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For an Oracle source endpoint, your ASM user name. You can set this value from the <code>asm_user</code> value. You set <code>asm_user</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
        }),
      ]),
    ),
    CharLengthSemantics: Type.Optional(
      Type.Intersect([
        CharLengthSemanticsSchema,
        Type.Any({
          description:
            '<p>Specifies whether the length of a character column is in bytes or in characters. To indicate that the character column length is in characters, set this attribute to <code>CHAR</code>. Otherwise, the character column length is in bytes.</p> <p>Example: <code>charLengthSemantics=CHAR;</code> </p>',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Database name for the endpoint.' })]),
    ),
    DirectPathParallelLoad: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, this attribute specifies a parallel load when <code>useDirectPathFullLoad</code> is set to <code>Y</code>. This attribute also only applies when you use the DMS parallel load feature. Note that the target table cannot have any constraints or indexes.',
        }),
      ]),
    ),
    FailTasksOnLobTruncation: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, this attribute causes a task to fail if the actual size of an LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If a task is set to limited LOB mode and this option is set to <code>true</code>, the task fails instead of truncating the LOB data.</p>',
        }),
      ]),
    ),
    NumberDatatypeScale: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the number scale. You can select a scale up to 38, or you can select FLOAT. By default, the NUMBER data type is converted to precision 38, scale 10.</p> <p>Example: <code>numberDataTypeScale=12</code> </p>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([IntegerOptionalSchema, Type.Any({ description: 'Endpoint TCP port.' })]),
    ),
    ReadTableSpaceName: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, this attribute supports tablespace replication.',
        }),
      ]),
    ),
    RetryInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the number of seconds that the system waits before resending a query.</p> <p>Example: <code>retryInterval=6;</code> </p>',
        }),
      ]),
    ),
    SecurityDbEncryption: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            'For an Oracle source endpoint, the transparent data encryption (TDE) password required by AWM DMS to access Oracle redo logs encrypted by TDE using Binary Reader. It is also the <code> <i>TDE_Password</i> </code> part of the comma-separated value you set to the <code>Password</code> request parameter when you create the endpoint. The <code>SecurityDbEncryptian</code> setting is related to this <code>SecurityDbEncryptionName</code> setting. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>. ',
        }),
      ]),
    ),
    SecurityDbEncryptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For an Oracle source endpoint, the name of a key used for the transparent data encryption (TDE) of the columns and tablespaces in an Oracle source database that is encrypted using TDE. The key value is the value of the <code>SecurityDbEncryption</code> setting. For more information on setting the key name value of <code>SecurityDbEncryptionName</code>, see the information and example for setting the <code>securityDbEncryptionName</code> extra connection attribute in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>.',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Fully qualified domain name of the endpoint.</p> <p>For an Amazon RDS Oracle instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p>',
        }),
      ]),
    ),
    SpatialDataOptionToGeoJsonFunctionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Use this attribute to convert <code>SDO_GEOMETRY</code> to <code>GEOJSON</code> format. By default, DMS calls the <code>SDO2GEOJSON</code> custom function if present and accessible. Or you can create your own custom function that mimics the operation of <code>SDOGEOJSON</code> and set <code>SpatialDataOptionToGeoJsonFunctionName</code> to call it instead. ',
        }),
      ]),
    ),
    StandbyDelayTime: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Use this attribute to specify a time in minutes for the delay in standby sync. If the source is an Oracle Active Data Guard standby database, use this attribute to specify the time lag between primary and standby databases.</p> <p>In DMS, you can create an Oracle CDC task that uses an Active Data Guard standby instance as a source for replicating ongoing changes. Doing this eliminates the need to connect to an active database that might be in production.</p>',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    UseBFile: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to Y to capture change data using the Binary Reader utility. Set <code>UseLogminerReader</code> to N to set this attribute to Y. To use Binary Reader with Amazon RDS for Oracle as the source, you set additional attributes. For more information about using this setting with Oracle Automatic Storage Management (ASM), see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a>.',
        }),
      ]),
    ),
    UseDirectPathFullLoad: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to Y to have DMS use a direct path full load. Specify this value to use the direct path protocol in the Oracle Call Interface (OCI). By using this OCI protocol, you can bulk-load Oracle target tables during a full load.',
        }),
      ]),
    ),
    UseLogminerReader: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Set this attribute to Y to capture change data using the Oracle LogMiner utility (the default). Set this attribute to N if you want to access the redo logs as a binary file. When you set <code>UseLogminerReader</code> to N, also set <code>UseBfile</code> to Y. For more information on this setting and using Oracle ASM, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a> in the <i>DMS User Guide</i>.',
        }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Oracle endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Oracle endpoint connection details.',
        }),
      ]),
    ),
    SecretsManagerOracleAsmAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the <code>SecretsManagerOracleAsmSecret</code>. This <code>SecretsManagerOracleAsmSecret</code> has the secret value that allows access to the Oracle ASM of the endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerOracleAsmSecretId</code>. Or you can specify clear-text values for <code>AsmUserName</code>, <code>AsmPassword</code>, and <code>AsmServerName</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerOracleAsmSecret</code> and the <code>SecretsManagerOracleAsmAccessRoleArn</code> and <code>SecretsManagerOracleAsmSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerOracleAsmSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN, partial ARN, or friendly name of the <code>SecretsManagerOracleAsmSecret</code> that contains the Oracle ASM connection details for the Oracle endpoint.',
        }),
      ]),
    ),
    TrimSpaceInChar: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
        }),
      ]),
    ),
    ConvertTimestampWithZoneToUTC: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When true, converts timestamps with the <code>timezone</code> datatype to their UTC value.',
        }),
      ]),
    ),
  },
  { ref: 'OracleSettings', description: 'Provides information that defines an Oracle endpoint.' },
)

export type OracleSettings = Static<typeof OracleSettingsSchema>

export const SybaseSettingsSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Database name for the endpoint.' })]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Endpoint TCP port. The default is 5000.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Fully qualified domain name of the endpoint.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SAP ASE endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SAP SAE endpoint connection details.',
        }),
      ]),
    ),
  },
  { ref: 'SybaseSettings', description: 'Provides information that defines a SAP ASE endpoint.' },
)

export type SybaseSettings = Static<typeof SybaseSettingsSchema>

export const SafeguardPolicySchema = Type.Union(
  [
    Type.Literal('rely-on-sql-server-replication-agent'),
    Type.Literal('exclusive-automatic-truncation'),
    Type.Literal('shared-automatic-truncation'),
  ],
  { ref: 'SafeguardPolicy' },
)

export type SafeguardPolicy = Static<typeof SafeguardPolicySchema>

export const TlogAccessModeSchema = Type.Union(
  [
    Type.Literal('BackupOnly'),
    Type.Literal('PreferBackup'),
    Type.Literal('PreferTlog'),
    Type.Literal('TlogOnly'),
  ],
  { ref: 'TlogAccessMode' },
)

export type TlogAccessMode = Static<typeof TlogAccessModeSchema>

export const MicrosoftSQLServerSettingsSchema = Type.Object(
  {
    Port: Type.Optional(
      Type.Intersect([IntegerOptionalSchema, Type.Any({ description: 'Endpoint TCP port.' })]),
    ),
    BcpPacketSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum size of the packets (in bytes) used to transfer data using BCP.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Database name for the endpoint.' })]),
    ),
    ControlTablesFileGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies a file group for the DMS internal tables. When the replication task starts, all the internal DMS control tables (awsdms_ apply_exception, awsdms_apply, awsdms_changes) are created for the specified file group.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    QuerySingleAlwaysOnNode: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. An example is a situation where running an alter DDL statement on a table might result in different information about the table cached in the replication instance.',
        }),
      ]),
    ),
    ReadBackupOnly: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "When this attribute is set to <code>Y</code>, DMS only reads changes from transaction log backups and doesn't read from the active transaction log file during ongoing replication. Setting this parameter to <code>Y</code> enables you to control active transaction log file growth during full load and ongoing replication tasks. However, it can add some source latency to ongoing replication.",
        }),
      ]),
    ),
    SafeguardPolicy: Type.Optional(
      Type.Intersect([
        SafeguardPolicySchema,
        Type.Any({
          description:
            "<p>Use this attribute to minimize the need to access the backup log and enable DMS to prevent truncation using one of the following two methods.</p> <p> <i>Start transactions in the database:</i> This is the default method. When this method is used, DMS prevents TLOG truncation by mimicking a transaction in the database. As long as such a transaction is open, changes that appear after the transaction started aren't truncated. If you need Microsoft Replication to be enabled in your database, then you must choose this method.</p> <p> <i>Exclusively use sp_repldone within a single task</i>: When this method is used, DMS reads the changes and then uses sp_repldone to mark the TLOG transactions as ready for truncation. Although this method doesn't involve any transactional activities, it can only be used when Microsoft Replication isn't running. Also, when using this method, only one DMS task can access the database at any given time. Therefore, if you need to run parallel DMS tasks against the same database, use the default method.</p>",
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Fully qualified domain name of the endpoint. For an Amazon RDS SQL Server instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    UseBcpFullLoad: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Use this to attribute to transfer data for full-load operations using BCP. When the target table contains an identity column that does not exist in the source table, you must disable the use BCP for loading table option.',
        }),
      ]),
    ),
    UseThirdPartyBackupDevice: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When this attribute is set to <code>Y</code>, DMS processes third-party transaction log backups if they are created in native format.',
        }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SQL Server endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SQL Server endpoint connection details.',
        }),
      ]),
    ),
    TrimSpaceInChar: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
        }),
      ]),
    ),
    TlogAccessMode: Type.Optional(
      Type.Intersect([
        TlogAccessModeSchema,
        Type.Any({ description: 'Indicates the mode used to fetch CDC data.' }),
      ]),
    ),
    ForceLobLookup: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Forces LOB lookup on inline LOB.' }),
      ]),
    ),
  },
  {
    ref: 'MicrosoftSQLServerSettings',
    description: 'Provides information that defines a Microsoft SQL Server endpoint.',
  },
)

export type MicrosoftSQLServerSettings = Static<typeof MicrosoftSQLServerSettingsSchema>

export const IBMDb2SettingsSchema = Type.Object(
  {
    DatabaseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Database name for the endpoint.' })]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Endpoint TCP port. The default value is 50000.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Fully qualified domain name of the endpoint.' }),
      ]),
    ),
    SetDataCaptureChanges: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'Enables ongoing replication (CDC) as a BOOLEAN value. The default is true.',
        }),
      ]),
    ),
    CurrentLsn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For ongoing replication (CDC), use CurrentLSN to specify a log sequence number (LSN) where you want the replication to start.',
        }),
      ]),
    ),
    MaxKBytesPerRead: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'Maximum number of bytes per read, as a NUMBER value. The default is 64 KB.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Db2 LUW endpoint. </p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Db2 LUW endpoint connection details.',
        }),
      ]),
    ),
  },
  {
    ref: 'IBMDb2Settings',
    description: 'Provides information that defines an IBM Db2 LUW endpoint.',
  },
)

export type IBMDb2Settings = Static<typeof IBMDb2SettingsSchema>

export const DocDbSettingsSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user name you use to access the DocumentDB source endpoint. ',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            ' The password for the user account you use to access the DocumentDB source endpoint. ',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The name of the server on the DocumentDB source endpoint. ' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: ' The port value for the DocumentDB source endpoint. ' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The database name on the DocumentDB source endpoint. ' }),
      ]),
    ),
    NestingLevel: Type.Optional(
      Type.Intersect([
        NestingLevelValueSchema,
        Type.Any({
          description:
            '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
        }),
      ]),
    ),
    ExtractDocId: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
        }),
      ]),
    ),
    DocsToInvestigate: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
        }),
      ]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the DocumentDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the DocumentDB endpoint connection details.',
        }),
      ]),
    ),
  },
  { ref: 'DocDbSettings', description: 'Provides information that defines a DocumentDB endpoint.' },
)

export type DocDbSettings = Static<typeof DocDbSettingsSchema>

export const SslSecurityProtocolValueSchema = Type.Union(
  [Type.Literal('plaintext'), Type.Literal('ssl-encryption')],
  { ref: 'SslSecurityProtocolValue' },
)

export type SslSecurityProtocolValue = Static<typeof SslSecurityProtocolValueSchema>

export const RedisAuthTypeValueSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('auth-role'), Type.Literal('auth-token')],
  { ref: 'RedisAuthTypeValue' },
)

export type RedisAuthTypeValue = Static<typeof RedisAuthTypeValueSchema>

export const RedisSettingsSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Fully qualified domain name of the endpoint.' }),
    ]),
    Port: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Transmission Control Protocol (TCP) port for the endpoint.' }),
    ]),
    SslSecurityProtocol: Type.Optional(
      Type.Intersect([
        SslSecurityProtocolValueSchema,
        Type.Any({
          description:
            "<p>The connection to a Redis target endpoint using Transport Layer Security (TLS). Valid values include <code>plaintext</code> and <code>ssl-encryption</code>. The default is <code>ssl-encryption</code>. The <code>ssl-encryption</code> option makes an encrypted connection. Optionally, you can identify an Amazon Resource Name (ARN) for an SSL certificate authority (CA) using the <code>SslCaCertificateArn </code>setting. If an ARN isn't given for a CA, DMS uses the Amazon root CA.</p> <p>The <code>plaintext</code> option doesn't provide Transport Layer Security (TLS) encryption for traffic between endpoint and database.</p>",
        }),
      ]),
    ),
    AuthType: Type.Optional(
      Type.Intersect([
        RedisAuthTypeValueSchema,
        Type.Any({
          description:
            'The type of authentication to perform when connecting to a Redis target. Options include <code>none</code>, <code>auth-token</code>, and <code>auth-role</code>. The <code>auth-token</code> option requires an <code>AuthPassword</code> value to be provided. The <code>auth-role</code> option requires <code>AuthUserName</code> and <code>AuthPassword</code> values to be provided.',
        }),
      ]),
    ),
    AuthUserName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user name provided with the <code>auth-role</code> option of the <code>AuthType</code> setting for a Redis target endpoint.',
        }),
      ]),
    ),
    AuthPassword: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            'The password provided with the <code>auth-role</code> and <code>auth-token</code> options of the <code>AuthType</code> setting for a Redis target endpoint.',
        }),
      ]),
    ),
    SslCaCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the certificate authority (CA) that DMS uses to connect to your Redis target endpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedisSettings',
    description: 'Provides information that defines a Redis target endpoint.',
  },
)

export type RedisSettings = Static<typeof RedisSettingsSchema>

export const GcpMySQLSettingsSchema = Type.Object(
  {
    AfterConnectScript: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script. </p>',
        }),
      ]),
    ),
    CleanSourceMetadataOnMismatch: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task. ",
        }),
      ]),
    ),
    EventsPollInterval: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds. </p>',
        }),
      ]),
    ),
    TargetDbType: Type.Optional(
      Type.Intersect([
        TargetDbTypeSchema,
        Type.Any({
          description:
            '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
        }),
      ]),
    ),
    MaxFileSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
        }),
      ]),
    ),
    ParallelLoadThreads: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'Endpoint connection password.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([IntegerOptionalSchema, Type.Any({ description: 'Endpoint TCP port.' })]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The MySQL host name.' })]),
    ),
    ServerTimezone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Endpoint connection user name.' })]),
    ),
    SecretsManagerAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret.</code> The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the Database Migration Service User Guide. </p> </note>',
        }),
      ]),
    ),
    SecretsManagerSecretId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GcpMySQLSettings',
    description: 'Settings in JSON format for the source GCP MySQL endpoint.',
  },
)

export type GcpMySQLSettings = Static<typeof GcpMySQLSettingsSchema>

export const EndpointSchema = Type.Object(
  {
    EndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        ReplicationEndpointTypeValueSchema,
        Type.Any({
          description:
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        }),
      ]),
    ),
    EngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
        }),
      ]),
    ),
    EngineDisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name used to connect to the endpoint.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the server at the endpoint.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The port value used to access the endpoint.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the database at the endpoint.' }),
      ]),
    ),
    ExtraConnectionAttributes: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Additional connection attributes used to connect to the endpoint.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the endpoint.' })]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
        }),
      ]),
    ),
    EndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) used for SSL connection to the endpoint.',
        }),
      ]),
    ),
    SslMode: Type.Optional(
      Type.Intersect([
        DmsSslModeValueSchema,
        Type.Any({
          description:
            'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
        }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    ExternalTableDefinition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The external table definition.' })]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Value returned by a call to CreateEndpoint that can be used for cross-account validation. Use it on a subsequent call to CreateEndpoint to create the endpoint with a cross-account. ',
        }),
      ]),
    ),
    DynamoDbSettings: Type.Optional(
      Type.Intersect([
        DynamoDbSettingsSchema,
        Type.Any({
          description:
            'The settings for the DynamoDB target endpoint. For more information, see the <code>DynamoDBSettings</code> structure.',
        }),
      ]),
    ),
    S3Settings: Type.Optional(
      Type.Intersect([
        S3SettingsSchema,
        Type.Any({
          description:
            'The settings for the S3 target endpoint. For more information, see the <code>S3Settings</code> structure.',
        }),
      ]),
    ),
    DmsTransferSettings: Type.Optional(
      Type.Intersect([
        DmsTransferSettingsSchema,
        Type.Any({
          description:
            'The settings for the DMS Transfer type source. For more information, see the DmsTransferSettings structure. ',
        }),
      ]),
    ),
    MongoDbSettings: Type.Optional(
      Type.Intersect([
        MongoDbSettingsSchema,
        Type.Any({
          description:
            'The settings for the MongoDB source endpoint. For more information, see the <code>MongoDbSettings</code> structure.',
        }),
      ]),
    ),
    KinesisSettings: Type.Optional(
      Type.Intersect([
        KinesisSettingsSchema,
        Type.Any({
          description:
            'The settings for the Amazon Kinesis target endpoint. For more information, see the <code>KinesisSettings</code> structure.',
        }),
      ]),
    ),
    KafkaSettings: Type.Optional(
      Type.Intersect([
        KafkaSettingsSchema,
        Type.Any({
          description:
            'The settings for the Apache Kafka target endpoint. For more information, see the <code>KafkaSettings</code> structure.',
        }),
      ]),
    ),
    ElasticsearchSettings: Type.Optional(
      Type.Intersect([
        ElasticsearchSettingsSchema,
        Type.Any({
          description:
            'The settings for the OpenSearch source endpoint. For more information, see the <code>ElasticsearchSettings</code> structure.',
        }),
      ]),
    ),
    NeptuneSettings: Type.Optional(
      Type.Intersect([
        NeptuneSettingsSchema,
        Type.Any({
          description:
            'The settings for the Amazon Neptune target endpoint. For more information, see the <code>NeptuneSettings</code> structure.',
        }),
      ]),
    ),
    RedshiftSettings: Type.Optional(
      Type.Intersect([
        RedshiftSettingsSchema,
        Type.Any({ description: 'Settings for the Amazon Redshift endpoint.' }),
      ]),
    ),
    PostgreSQLSettings: Type.Optional(
      Type.Intersect([
        PostgreSQLSettingsSchema,
        Type.Any({
          description:
            'The settings for the PostgreSQL source and target endpoint. For more information, see the <code>PostgreSQLSettings</code> structure.',
        }),
      ]),
    ),
    MySQLSettings: Type.Optional(
      Type.Intersect([
        MySQLSettingsSchema,
        Type.Any({
          description:
            'The settings for the MySQL source and target endpoint. For more information, see the <code>MySQLSettings</code> structure.',
        }),
      ]),
    ),
    OracleSettings: Type.Optional(
      Type.Intersect([
        OracleSettingsSchema,
        Type.Any({
          description:
            'The settings for the Oracle source and target endpoint. For more information, see the <code>OracleSettings</code> structure.',
        }),
      ]),
    ),
    SybaseSettings: Type.Optional(
      Type.Intersect([
        SybaseSettingsSchema,
        Type.Any({
          description:
            'The settings for the SAP ASE source and target endpoint. For more information, see the <code>SybaseSettings</code> structure.',
        }),
      ]),
    ),
    MicrosoftSQLServerSettings: Type.Optional(
      Type.Intersect([
        MicrosoftSQLServerSettingsSchema,
        Type.Any({
          description:
            'The settings for the Microsoft SQL Server source and target endpoint. For more information, see the <code>MicrosoftSQLServerSettings</code> structure.',
        }),
      ]),
    ),
    IBMDb2Settings: Type.Optional(
      Type.Intersect([
        IBMDb2SettingsSchema,
        Type.Any({
          description:
            'The settings for the IBM Db2 LUW source endpoint. For more information, see the <code>IBMDb2Settings</code> structure. ',
        }),
      ]),
    ),
    DocDbSettings: Type.Optional(DocDbSettingsSchema),
    RedisSettings: Type.Optional(
      Type.Intersect([
        RedisSettingsSchema,
        Type.Any({
          description:
            'The settings for the Redis target endpoint. For more information, see the <code>RedisSettings</code> structure.',
        }),
      ]),
    ),
    GcpMySQLSettings: Type.Optional(
      Type.Intersect([
        GcpMySQLSettingsSchema,
        Type.Any({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      '<p>Describes an endpoint of a database instance in response to operations such as the following:</p> <ul> <li> <p> <code>CreateEndpoint</code> </p> </li> <li> <p> <code>DescribeEndpoint</code> </p> </li> <li> <p> <code>ModifyEndpoint</code> </p> </li> </ul>',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const CreateEndpointResponseSchema = Type.Object(
  {
    Endpoint: Type.Optional(
      Type.Intersect([EndpointSchema, Type.Any({ description: 'The endpoint that was created.' })]),
    ),
  },
  {
    ref: 'CreateEndpointResponse',
    description: '<p/>',
    examples: [
      {
        Endpoint: {
          EndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:RAAR3R22XSH46S3PWLC3NJAWKM',
          EndpointIdentifier: 'test-endpoint-1',
          EndpointType: 'source',
          EngineName: 'mysql',
          KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
          Port: 3306,
          ServerName: 'mydb.cx1llnox7iyx.us-west-2.rds.amazonaws.com',
          Status: 'active',
          Username: 'username',
        },
      },
    ],
  },
)

export type CreateEndpointResponse = Static<typeof CreateEndpointResponseSchema>

export const CreateEndpointMessageSchema = Type.Object(
  {
    EndpointIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive hyphens.",
      }),
    ]),
    EndpointType: Type.Intersect([
      ReplicationEndpointTypeValueSchema,
      Type.Any({
        description:
          'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
      }),
    ]),
    EngineName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of engine for the endpoint. Valid values, depending on the <code>EndpointType</code> value, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"opensearch"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"docdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
      }),
    ]),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name to be used to log in to the endpoint database.' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'The password to be used to log in to the endpoint database.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the server where the endpoint database resides.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The port used by the endpoint database.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName. To migrate to a specific database, use this setting and <code>targetDbType</code>.',
        }),
      ]),
    ),
    ExtraConnectionAttributes: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Additional attributes associated with the connection. Each attribute is specified as a name-value pair associated by an equal sign (=). Multiple attributes are separated by a semicolon (;) with no additional white space. For information on the attributes available for connecting your source or target endpoint, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Endpoints.html">Working with DMS Endpoints</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tags to be assigned to the endpoint.' }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the certificate.' }),
      ]),
    ),
    SslMode: Type.Optional(
      Type.Intersect([
        DmsSslModeValueSchema,
        Type.Any({
          description:
            'The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is <code>none</code> ',
        }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for the service access role that you want to use to create the endpoint. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    ExternalTableDefinition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The external table definition. ' })]),
    ),
    DynamoDbSettings: Type.Optional(
      Type.Intersect([
        DynamoDbSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    S3Settings: Type.Optional(
      Type.Intersect([
        S3SettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    DmsTransferSettings: Type.Optional(
      Type.Intersect([
        DmsTransferSettingsSchema,
        Type.Any({
          description:
            '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Possible settings include the following:</p> <ul> <li> <p> <code>ServiceAccessRoleArn</code> - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p> <code>BucketName</code> - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string", } </code> </p>',
        }),
      ]),
    ),
    MongoDbSettings: Type.Optional(
      Type.Intersect([
        MongoDbSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    KinesisSettings: Type.Optional(
      Type.Intersect([
        KinesisSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    KafkaSettings: Type.Optional(
      Type.Intersect([
        KafkaSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    ElasticsearchSettings: Type.Optional(
      Type.Intersect([
        ElasticsearchSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide</i>.',
        }),
      ]),
    ),
    NeptuneSettings: Type.Optional(
      Type.Intersect([
        NeptuneSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    RedshiftSettings: Type.Optional(RedshiftSettingsSchema),
    PostgreSQLSettings: Type.Optional(
      Type.Intersect([
        PostgreSQLSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    MySQLSettings: Type.Optional(
      Type.Intersect([
        MySQLSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    OracleSettings: Type.Optional(
      Type.Intersect([
        OracleSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    SybaseSettings: Type.Optional(
      Type.Intersect([
        SybaseSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    MicrosoftSQLServerSettings: Type.Optional(
      Type.Intersect([
        MicrosoftSQLServerSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    IBMDb2Settings: Type.Optional(
      Type.Intersect([
        IBMDb2SettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
        }),
      ]),
    ),
    DocDbSettings: Type.Optional(DocDbSettingsSchema),
    RedisSettings: Type.Optional(
      Type.Intersect([
        RedisSettingsSchema,
        Type.Any({ description: 'Settings in JSON format for the target Redis endpoint.' }),
      ]),
    ),
    GcpMySQLSettings: Type.Optional(
      Type.Intersect([
        GcpMySQLSettingsSchema,
        Type.Any({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointMessage', description: '<p/>' },
)

export type CreateEndpointMessage = Static<typeof CreateEndpointMessageSchema>

export const KMSKeyNotAccessibleFaultSchema = Type.Any({ ref: 'KMSKeyNotAccessibleFault' })

export type KMSKeyNotAccessibleFault = Static<typeof KMSKeyNotAccessibleFaultSchema>

export const ResourceAlreadyExistsFaultSchema = Type.Any({ ref: 'ResourceAlreadyExistsFault' })

export type ResourceAlreadyExistsFault = Static<typeof ResourceAlreadyExistsFaultSchema>

export const ResourceQuotaExceededFaultSchema = Type.Any({ ref: 'ResourceQuotaExceededFault' })

export type ResourceQuotaExceededFault = Static<typeof ResourceQuotaExceededFaultSchema>

export const S3AccessDeniedFaultSchema = Type.Any({ ref: 'S3AccessDeniedFault' })

export type S3AccessDeniedFault = Static<typeof S3AccessDeniedFaultSchema>

export const SourceIdsListSchema = Type.Array(StringSchema, { ref: 'SourceIdsList' })

export type SourceIdsList = Static<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = Type.Array(StringSchema, { ref: 'EventCategoriesList' })

export type EventCategoriesList = Static<typeof EventCategoriesListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const EventSubscriptionSchema = Type.Object(
  {
    CustomerAwsId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services customer account associated with the DMS event notification subscription.',
        }),
      ]),
    ),
    CustSubscriptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The DMS event notification subscription Id.' }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The topic ARN of the DMS event notification subscription.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the DMS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that DMS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
        }),
      ]),
    ),
    SubscriptionCreationTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the DMS event notification subscription was created.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
        }),
      ]),
    ),
    SourceIdsList: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({ description: 'A list of source Ids for the event subscription.' }),
      ]),
    ),
    EventCategoriesList: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'A lists of event categories.' }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates if the event subscription is enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventSubscription',
    description:
      'Describes an event notification subscription created by the <code>CreateEventSubscription</code> operation.',
  },
)

export type EventSubscription = Static<typeof EventSubscriptionSchema>

export const CreateEventSubscriptionResponseSchema = Type.Object(
  {
    EventSubscription: Type.Optional(
      Type.Intersect([
        EventSubscriptionSchema,
        Type.Any({ description: 'The event subscription that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateEventSubscriptionResponse', description: '<p/>' },
)

export type CreateEventSubscriptionResponse = Static<typeof CreateEventSubscriptionResponseSchema>

export const CreateEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the DMS event notification subscription. This name must be less than 255 characters.',
      }),
    ]),
    SnsTopicArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it. ',
      }),
    ]),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> The type of DMS resource that generates the events. For example, if you want to be notified of events generated by a replication instance, you set this parameter to <code>replication-instance</code>. If this value isn't specified, all events are returned. </p> <p>Valid values: <code>replication-instance</code> | <code>replication-task</code> </p>",
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            'A list of event categories for a source type that you want to subscribe to. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    SourceIds: Type.Optional(
      Type.Intersect([
        SourceIdsListSchema,
        Type.Any({
          description:
            "<p>A list of identifiers for which DMS provides notification events.</p> <p>If you don't specify a value, notifications are provided for all sources.</p> <p>If you specify multiple values, they must be of the same type. For example, if you specify a database instance ID, then all of the other values must be database instance IDs.</p>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' A Boolean value; set to <code>true</code> to activate the subscription, or set to <code>false</code> to create the subscription but not activate it. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tags to be assigned to the event subscription.' }),
      ]),
    ),
  },
  { ref: 'CreateEventSubscriptionMessage', description: '<p/>' },
)

export type CreateEventSubscriptionMessage = Static<typeof CreateEventSubscriptionMessageSchema>

export const SNSInvalidTopicFaultSchema = Type.Any({ ref: 'SNSInvalidTopicFault' })

export type SNSInvalidTopicFault = Static<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = Type.Any({ ref: 'SNSNoAuthorizationFault' })

export type SNSNoAuthorizationFault = Static<typeof SNSNoAuthorizationFaultSchema>

export const KMSAccessDeniedFaultSchema = Type.Any({ ref: 'KMSAccessDeniedFault' })

export type KMSAccessDeniedFault = Static<typeof KMSAccessDeniedFaultSchema>

export const KMSDisabledFaultSchema = Type.Any({ ref: 'KMSDisabledFault' })

export type KMSDisabledFault = Static<typeof KMSDisabledFaultSchema>

export const KMSInvalidStateFaultSchema = Type.Any({ ref: 'KMSInvalidStateFault' })

export type KMSInvalidStateFault = Static<typeof KMSInvalidStateFaultSchema>

export const KMSNotFoundFaultSchema = Type.Any({ ref: 'KMSNotFoundFault' })

export type KMSNotFoundFault = Static<typeof KMSNotFoundFaultSchema>

export const KMSThrottlingFaultSchema = Type.Any({ ref: 'KMSThrottlingFault' })

export type KMSThrottlingFault = Static<typeof KMSThrottlingFaultSchema>

export const CreateFleetAdvisorCollectorResponseSchema = Type.Object(
  {
    CollectorReferencedId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique ID of the new Fleet Advisor collector, for example: <code>22fda70c-40d5-4acf-b233-a495bd8eb7f5</code> ',
        }),
      ]),
    ),
    CollectorName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the new Fleet Advisor collector.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A summary description of the Fleet Advisor collector.' }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon S3 bucket that the collector uses to store inventory metadata.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFleetAdvisorCollectorResponse' },
)

export type CreateFleetAdvisorCollectorResponse = Static<
  typeof CreateFleetAdvisorCollectorResponseSchema
>

export const CreateFleetAdvisorCollectorRequestSchema = Type.Object(
  {
    CollectorName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of your Fleet Advisor collector (for example, <code>sample-collector</code>).',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A summary description of your Fleet Advisor collector.' }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
      }),
    ]),
    S3BucketName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
      }),
    ]),
  },
  { ref: 'CreateFleetAdvisorCollectorRequest' },
)

export type CreateFleetAdvisorCollectorRequest = Static<
  typeof CreateFleetAdvisorCollectorRequestSchema
>

export const S3ResourceNotFoundFaultSchema = Type.Any({ ref: 'S3ResourceNotFoundFault' })

export type S3ResourceNotFoundFault = Static<typeof S3ResourceNotFoundFaultSchema>

export const VpcSecurityGroupMembershipSchema = Type.Object(
  {
    VpcSecurityGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The VPC security group ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the VPC security group.' }),
      ]),
    ),
  },
  {
    ref: 'VpcSecurityGroupMembership',
    description:
      'Describes the status of a security group associated with the virtual private cloud (VPC) hosting your replication and DB instances.',
  },
)

export type VpcSecurityGroupMembership = Static<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = Type.Array(VpcSecurityGroupMembershipSchema, {
  ref: 'VpcSecurityGroupMembershipList',
})

export type VpcSecurityGroupMembershipList = Static<typeof VpcSecurityGroupMembershipListSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Availability Zone.' }),
      ]),
    ),
  },
  {
    ref: 'AvailabilityZone',
    description:
      'The name of an Availability Zone for use during database migration. <code>AvailabilityZone</code> is an optional parameter to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html"> <code>CreateReplicationInstance</code> </a> operation, and it’s value relates to the Amazon Web Services Region of an endpoint. For example, the availability zone of an endpoint in the us-east-1 region might be us-east-1a, us-east-1b, us-east-1c, or us-east-1d.',
  },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const SubnetSchema = Type.Object(
  {
    SubnetIdentifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The subnet identifier.' })]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'The Availability Zone of the subnet.' }),
      ]),
    ),
    SubnetStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the subnet.' })]),
    ),
  },
  {
    ref: 'Subnet',
    description:
      'In response to a request by the <code>DescribeReplicationSubnetGroups</code> operation, this object identifies a subnet by its given Availability Zone, subnet identifier, and status.',
  },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(SubnetSchema, { ref: 'SubnetList' })

export type SubnetList = Static<typeof SubnetListSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ReplicationSubnetGroupSchema = Type.Object(
  {
    ReplicationSubnetGroupIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the replication instance subnet group.' }),
      ]),
    ),
    ReplicationSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description for the replication subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the VPC.' })]),
    ),
    SubnetGroupStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the subnet group.' })]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({ description: 'The subnets that are in the subnet group.' }),
      ]),
    ),
    SupportedNetworkTypes: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationSubnetGroup',
    description:
      'Describes a subnet group in response to a request by the <code>DescribeReplicationSubnetGroups</code> operation.',
  },
)

export type ReplicationSubnetGroup = Static<typeof ReplicationSubnetGroupSchema>

export const ReplicationPendingModifiedValuesSchema = Type.Object(
  {
    ReplicationInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The engine version number of the replication instance.' }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationPendingModifiedValues',
    description:
      'Provides information about the values of pending modifications to a replication instance. This data type is an object of the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ReplicationInstance.html"> <code>ReplicationInstance</code> </a> user-defined data type. ',
  },
)

export type ReplicationPendingModifiedValues = Static<typeof ReplicationPendingModifiedValuesSchema>

export const ReplicationInstancePublicIpAddressListSchema = Type.Array(StringSchema, {
  ref: 'ReplicationInstancePublicIpAddressList',
})

export type ReplicationInstancePublicIpAddressList = Static<
  typeof ReplicationInstancePublicIpAddressListSchema
>

export const ReplicationInstancePrivateIpAddressListSchema = Type.Array(StringSchema, {
  ref: 'ReplicationInstancePrivateIpAddressList',
})

export type ReplicationInstancePrivateIpAddressList = Static<
  typeof ReplicationInstancePrivateIpAddressListSchema
>

export const ReplicationInstanceIpv6AddressListSchema = Type.Array(StringSchema, {
  ref: 'ReplicationInstanceIpv6AddressList',
})

export type ReplicationInstanceIpv6AddressList = Static<
  typeof ReplicationInstanceIpv6AddressListSchema
>

export const ReplicationInstanceSchema = Type.Object(
  {
    ReplicationInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>',
        }),
      ]),
    ),
    ReplicationInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        }),
      ]),
    ),
    ReplicationInstanceStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>"available"</code> </p> </li> <li> <p> <code>"creating"</code> </p> </li> <li> <p> <code>"deleted"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"modifying"</code> </p> </li> <li> <p> <code>"upgrading"</code> </p> </li> <li> <p> <code>"rebooting"</code> </p> </li> <li> <p> <code>"resetting-master-credentials"</code> </p> </li> <li> <p> <code>"storage-full"</code> </p> </li> <li> <p> <code>"incompatible-credentials"</code> </p> </li> <li> <p> <code>"incompatible-network"</code> </p> </li> <li> <p> <code>"maintenance"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
        }),
      ]),
    ),
    InstanceCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time the replication instance was created.' }),
      ]),
    ),
    VpcSecurityGroups: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupMembershipListSchema,
        Type.Any({ description: 'The VPC security group for the instance.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone for the instance.' }),
      ]),
    ),
    ReplicationSubnetGroup: Type.Optional(
      Type.Intersect([
        ReplicationSubnetGroupSchema,
        Type.Any({ description: 'The subnet group for the replication instance.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.',
        }),
      ]),
    ),
    PendingModifiedValues: Type.Optional(
      Type.Intersect([
        ReplicationPendingModifiedValuesSchema,
        Type.Any({ description: 'The pending modification values.' }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean value indicating if minor version upgrades will be automatically applied to the instance.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
        }),
      ]),
    ),
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      ]),
    ),
    ReplicationInstancePublicIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The public IP address of the replication instance.',
          deprecated: true,
        }),
      ]),
    ),
    ReplicationInstancePrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The private IP address of the replication instance.',
          deprecated: true,
        }),
      ]),
    ),
    ReplicationInstancePublicIpAddresses: Type.Optional(
      Type.Intersect([
        ReplicationInstancePublicIpAddressListSchema,
        Type.Any({ description: 'One or more public IP addresses for the replication instance.' }),
      ]),
    ),
    ReplicationInstancePrivateIpAddresses: Type.Optional(
      Type.Intersect([
        ReplicationInstancePrivateIpAddressListSchema,
        Type.Any({ description: 'One or more private IP addresses for the replication instance.' }),
      ]),
    ),
    ReplicationInstanceIpv6Addresses: Type.Optional(
      Type.Intersect([
        ReplicationInstanceIpv6AddressListSchema,
        Type.Any({ description: 'One or more IPv6 addresses for the replication instance.' }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
        }),
      ]),
    ),
    SecondaryAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Availability Zone of the standby replication instance in a Multi-AZ deployment.',
        }),
      ]),
    ),
    FreeUntil: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            ' The expiration date of the free replication instance that is part of the Free DMS program. ',
        }),
      ]),
    ),
    DnsNameServers: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DNS name servers supported for the replication instance to access your on-premise source or target database.',
        }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationInstance',
    description: 'Provides information that defines a replication instance.',
  },
)

export type ReplicationInstance = Static<typeof ReplicationInstanceSchema>

export const CreateReplicationInstanceResponseSchema = Type.Object(
  {
    ReplicationInstance: Type.Optional(
      Type.Intersect([
        ReplicationInstanceSchema,
        Type.Any({ description: 'The replication instance that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateReplicationInstanceResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationInstance: {
          AllocatedStorage: 5,
          AutoMinorVersionUpgrade: true,
          EngineVersion: '1.5.0',
          KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
          PendingModifiedValues: {},
          PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
          PubliclyAccessible: true,
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationInstanceClass: 'dms.t2.micro',
          ReplicationInstanceIdentifier: 'test-rep-1',
          ReplicationInstanceStatus: 'creating',
          ReplicationSubnetGroup: {
            ReplicationSubnetGroupDescription: 'default',
            ReplicationSubnetGroupIdentifier: 'default',
            SubnetGroupStatus: 'Complete',
            Subnets: [
              {
                SubnetAvailabilityZone: { Name: 'us-east-1d' },
                SubnetIdentifier: 'subnet-f6dd91af',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1b' },
                SubnetIdentifier: 'subnet-3605751d',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1c' },
                SubnetIdentifier: 'subnet-c2daefb5',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1e' },
                SubnetIdentifier: 'subnet-85e90cb8',
                SubnetStatus: 'Active',
              },
            ],
            VpcId: 'vpc-6741a603',
          },
        },
      },
    ],
  },
)

export type CreateReplicationInstanceResponse = Static<
  typeof CreateReplicationInstanceResponseSchema
>

export const VpcSecurityGroupIdListSchema = Type.Array(StringSchema, {
  ref: 'VpcSecurityGroupIdList',
})

export type VpcSecurityGroupIdList = Static<typeof VpcSecurityGroupIdListSchema>

export const CreateReplicationInstanceMessageSchema = Type.Object(
  {
    ReplicationInstanceIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The replication instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
      }),
    ]),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The amount of storage (in gigabytes) to be initially allocated for the replication instance.',
        }),
      ]),
    ),
    ReplicationInstanceClass: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
      }),
    ]),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Availability Zone where the replication instance will be created. The default value is a random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for example: <code>us-east-1d</code> ",
        }),
      ]),
    ),
    ReplicationSubnetGroupIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A subnet group to associate with the replication instance.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Default: A 30-minute window selected at random from an 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p>',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>A value that indicates whether minor engine upgrades are applied automatically to the replication instance during the maintenance window. This parameter defaults to <code>true</code>.</p> <p>Default: <code>true</code> </p> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you create a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you create a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter. </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tags to be assigned to the replication instance.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
        }),
      ]),
    ),
    DnsNameServers: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A list of custom DNS name servers supported for the replication instance to access your on-premise source or target database. This list overrides the default name servers supported by the replication instance. You can specify a comma-separated list of internet addresses for up to four on-premise DNS name servers. For example: <code>"1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4"</code> ',
        }),
      ]),
    ),
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
        }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
        }),
      ]),
    ),
  },
  { ref: 'CreateReplicationInstanceMessage', description: '<p/>' },
)

export type CreateReplicationInstanceMessage = Static<typeof CreateReplicationInstanceMessageSchema>

export const InsufficientResourceCapacityFaultSchema = Type.Any({
  ref: 'InsufficientResourceCapacityFault',
})

export type InsufficientResourceCapacityFault = Static<
  typeof InsufficientResourceCapacityFaultSchema
>

export const StorageQuotaExceededFaultSchema = Type.Any({ ref: 'StorageQuotaExceededFault' })

export type StorageQuotaExceededFault = Static<typeof StorageQuotaExceededFaultSchema>

export const ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema = Type.Any({
  ref: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
})

export type ReplicationSubnetGroupDoesNotCoverEnoughAZs = Static<
  typeof ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const InvalidSubnetSchema = Type.Any({ ref: 'InvalidSubnet' })

export type InvalidSubnet = Static<typeof InvalidSubnetSchema>

export const CreateReplicationSubnetGroupResponseSchema = Type.Object(
  {
    ReplicationSubnetGroup: Type.Optional(
      Type.Intersect([
        ReplicationSubnetGroupSchema,
        Type.Any({ description: 'The replication subnet group that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateReplicationSubnetGroupResponse',
    description: '<p/>',
    examples: [{ ReplicationSubnetGroup: {} }],
  },
)

export type CreateReplicationSubnetGroupResponse = Static<
  typeof CreateReplicationSubnetGroupResponseSchema
>

export const SubnetIdentifierListSchema = Type.Array(StringSchema, { ref: 'SubnetIdentifierList' })

export type SubnetIdentifierList = Static<typeof SubnetIdentifierListSchema>

export const CreateReplicationSubnetGroupMessageSchema = Type.Object(
  {
    ReplicationSubnetGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the replication subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters, periods, spaces, underscores, or hyphens. Must not be "default".</p> <p>Example: <code>mySubnetgroup</code> </p>',
      }),
    ]),
    ReplicationSubnetGroupDescription: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The description for the subnet group.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'One or more subnet IDs to be assigned to the subnet group.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tags to be assigned to the subnet group.' }),
      ]),
    ),
  },
  { ref: 'CreateReplicationSubnetGroupMessage', description: '<p/>' },
)

export type CreateReplicationSubnetGroupMessage = Static<
  typeof CreateReplicationSubnetGroupMessageSchema
>

export const MigrationTypeValueSchema = Type.Union(
  [Type.Literal('full-load'), Type.Literal('cdc'), Type.Literal('full-load-and-cdc')],
  { ref: 'MigrationTypeValue' },
)

export type MigrationTypeValue = Static<typeof MigrationTypeValueSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ReplicationTaskStatsSchema = Type.Object(
  {
    FullLoadProgressPercent: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The percent complete for the full load migration task.' }),
      ]),
    ),
    ElapsedTimeMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The elapsed time of the task, in milliseconds.' }),
      ]),
    ),
    TablesLoaded: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of tables loaded for this task.' }),
      ]),
    ),
    TablesLoading: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of tables currently loading for this task.' }),
      ]),
    ),
    TablesQueued: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of tables queued for this task.' }),
      ]),
    ),
    TablesErrored: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of errors that have occurred during this task.' }),
      ]),
    ),
    FreshStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date the replication task was started either with a fresh start or a target reload.',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date the replication task was started either with a fresh start or a resume. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html#DMS-StartReplicationTask-request-StartReplicationTaskType">StartReplicationTaskType</a>.',
        }),
      ]),
    ),
    StopDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the replication task was stopped.' }),
      ]),
    ),
    FullLoadStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the replication task full load was started.' }),
      ]),
    ),
    FullLoadFinishDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the replication task full load was completed.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTaskStats',
    description:
      'In response to a request by the <code>DescribeReplicationTasks</code> operation, this object provides a collection of statistics about a replication task.',
  },
)

export type ReplicationTaskStats = Static<typeof ReplicationTaskStatsSchema>

export const ReplicationTaskSchema = Type.Object(
  {
    ReplicationTaskIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The user-assigned replication task identifier or name.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    SourceEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that uniquely identifies the endpoint.',
        }),
      ]),
    ),
    TargetEndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN that uniquely identifies the endpoint.' }),
      ]),
    ),
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the replication instance.' }),
      ]),
    ),
    MigrationType: Type.Optional(
      Type.Intersect([
        MigrationTypeValueSchema,
        Type.Any({ description: 'The type of migration.' }),
      ]),
    ),
    TableMappings: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Table mappings specified in the task.' }),
      ]),
    ),
    ReplicationTaskSettings: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The settings for the replication task.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the replication task. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"moving"</code> – The task is being moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"creating"</code> – The task is being created in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html"> <code>CreateReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"deleting"</code> – The task is being deleted in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed"</code> – The task failed to successfully complete the database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed-move"</code> – The task failed to move in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"modifying"</code> – The task definition is being modified in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html"> <code>ModifyReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"ready"</code> – The task is in a <code>ready</code> state where it can respond to other task operations, such as <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> or <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a>. </p> </li> <li> <p> <code>"running"</code> – The task is performing a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"starting"</code> – The task is preparing to perform a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopped"</code> – The task has stopped in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopping"</code> – The task is preparing to stop in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"testing"</code> – The database migration specified for this task is being tested in response to running either the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> or the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation.</p> <note> <p> <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> is an improved premigration task assessment operation. The <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation assesses data type compatibility only between the source and target database of a given migration task. In contrast, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> enables you to specify a variety of premigration task assessments in addition to data type compatibility. These assessments include ones for the validity of primary key definitions and likely issues with database migration performance, among others.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    LastFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The last error (failure) message generated for the replication task.',
        }),
      ]),
    ),
    StopReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The reason the replication task was stopped. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"Stop Reason NORMAL"</code> </p> </li> <li> <p> <code>"Stop Reason RECOVERABLE_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FATAL_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FULL_LOAD_ONLY_FINISHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_FULL_LOAD"</code> – Full load completed, with cached changes not applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_CACHED_EVENTS"</code> – Full load completed, with cached changes applied</p> </li> <li> <p> <code>"Stop Reason EXPRESS_LICENSE_LIMITS_REACHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_DDL_APPLY"</code> – User-defined stop task after DDL applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_MEMORY"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_DISK"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_SERVER_TIME"</code> – User-defined server time for stopping task</p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_COMMIT_TIME"</code> – User-defined commit time for stopping task</p> </li> <li> <p> <code>"Stop Reason RECONFIGURATION_RESTART"</code> </p> </li> <li> <p> <code>"Stop Reason RECYCLE_TASK"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ReplicationTaskCreationDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the replication task was created.' }),
      ]),
    ),
    ReplicationTaskStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the replication task is scheduled to start.' }),
      ]),
    ),
    CdcStartPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either <code>CdcStartPosition</code> or <code>CdcStartTime</code> to specify when you want the CDC operation to start. Specifying both values results in an error.</p> <p>The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p>',
        }),
      ]),
    ),
    CdcStopPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
        }),
      ]),
    ),
    RecoveryCheckpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You can provide this value to the <code>CdcStartPosition</code> parameter to start a CDC operation that begins at that checkpoint.',
        }),
      ]),
    ),
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      ]),
    ),
    ReplicationTaskStats: Type.Optional(
      Type.Intersect([
        ReplicationTaskStatsSchema,
        Type.Any({
          description:
            'The statistics for the task, including elapsed time, tables loaded, and table errors.',
        }),
      ]),
    ),
    TaskData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    TargetReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the replication instance to which this task is moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation. Otherwise, this response parameter isn\'t a member of the <code>ReplicationTask</code> object.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTask',
    description:
      'Provides information that describes a replication task created by the <code>CreateReplicationTask</code> operation.',
  },
)

export type ReplicationTask = Static<typeof ReplicationTaskSchema>

export const CreateReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The replication task that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateReplicationTaskResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationTask: {
          MigrationType: 'full-load',
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
          ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
          ReplicationTaskIdentifier: 'task1',
          ReplicationTaskSettings:
            '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
          SourceEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
          Status: 'creating',
          TableMappings: 'file://mappingfile.json',
          TargetEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
        },
      },
    ],
  },
)

export type CreateReplicationTaskResponse = Static<typeof CreateReplicationTaskResponseSchema>

export const CreateReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>An identifier for the replication task.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    SourceEndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'An Amazon Resource Name (ARN) that uniquely identifies the source endpoint.',
      }),
    ]),
    TargetEndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'An Amazon Resource Name (ARN) that uniquely identifies the target endpoint.',
      }),
    ]),
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of a replication instance.' }),
    ]),
    MigrationType: Type.Intersect([
      MigrationTypeValueSchema,
      Type.Any({
        description:
          'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
      }),
    ]),
    TableMappings: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The table mappings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html">Using Table Mapping to Specify Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
      }),
    ]),
    ReplicationTaskSettings: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Overall settings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.html">Specifying Task Settings for Database Migration Service Tasks</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    CdcStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
        }),
      ]),
    ),
    CdcStartPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
        }),
      ]),
    ),
    CdcStopPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more tags to be assigned to the replication task.' }),
      ]),
    ),
    TaskData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
        }),
      ]),
    ),
  },
  { ref: 'CreateReplicationTaskMessage', description: '<p/>' },
)

export type CreateReplicationTaskMessage = Static<typeof CreateReplicationTaskMessageSchema>

export const CertificateWalletSchema = Type.String({ ref: 'CertificateWallet' })

export type CertificateWallet = Static<typeof CertificateWalletSchema>

export const CertificateSchema = Type.Object(
  {
    CertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
        }),
      ]),
    ),
    CertificateCreationDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date that the certificate was created.' }),
      ]),
    ),
    CertificatePem: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
        }),
      ]),
    ),
    CertificateWallet: Type.Optional(
      Type.Intersect([
        CertificateWalletSchema,
        Type.Any({
          description:
            'The location of an imported Oracle Wallet certificate for use with SSL. Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> ',
        }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the certificate.' }),
      ]),
    ),
    CertificateOwner: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The owner of the certificate.' })]),
    ),
    ValidFromDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The beginning date that the certificate is valid.' }),
      ]),
    ),
    ValidToDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The final date that the certificate is valid.' }),
      ]),
    ),
    SigningAlgorithm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The signing algorithm for the certificate.' }),
      ]),
    ),
    KeyLength: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The key length of the cryptographic algorithm being used.' }),
      ]),
    ),
  },
  {
    ref: 'Certificate',
    description:
      'The SSL certificate that can be used to encrypt connections between the endpoints and the replication instance.',
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const DeleteCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({ description: 'The Secure Sockets Layer (SSL) certificate.' }),
      ]),
    ),
  },
  { ref: 'DeleteCertificateResponse', examples: [{ Certificate: {} }] },
)

export type DeleteCertificateResponse = Static<typeof DeleteCertificateResponseSchema>

export const DeleteCertificateMessageSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
    ]),
  },
  { ref: 'DeleteCertificateMessage' },
)

export type DeleteCertificateMessage = Static<typeof DeleteCertificateMessageSchema>

export const ConnectionSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the replication instance.' }),
      ]),
    ),
    EndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN string that uniquely identifies the endpoint.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The connection status. This parameter can return one of the following values:</p> <ul> <li> <p> <code>"successful"</code> </p> </li> <li> <p> <code>"testing"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    LastFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message when the connection last failed.' }),
      ]),
    ),
    EndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The identifier of the endpoint. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
        }),
      ]),
    ),
    ReplicationInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The replication instance identifier. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
  },
  {
    ref: 'Connection',
    description:
      'Status of the connection between an endpoint and a replication instance, including Amazon Resource Names (ARNs) and the last error message issued.',
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const DeleteConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([
        ConnectionSchema,
        Type.Any({ description: 'The connection that is being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteConnectionResponse', description: '<p/>', examples: [{ Connection: {} }] },
)

export type DeleteConnectionResponse = Static<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
  },
  { ref: 'DeleteConnectionMessage', description: '<p/>' },
)

export type DeleteConnectionMessage = Static<typeof DeleteConnectionMessageSchema>

export const DeleteEndpointResponseSchema = Type.Object(
  {
    Endpoint: Type.Optional(
      Type.Intersect([EndpointSchema, Type.Any({ description: 'The endpoint that was deleted.' })]),
    ),
  },
  {
    ref: 'DeleteEndpointResponse',
    description: '<p/>',
    examples: [
      {
        Endpoint: {
          EndpointArn: 'arn:aws:dms:us-east-1:123456789012:endpoint:RAAR3R22XSH46S3PWLC3NJAWKM',
          EndpointIdentifier: 'test-endpoint-1',
          EndpointType: 'source',
          EngineName: 'mysql',
          KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
          Port: 3306,
          ServerName: 'mydb.cx1llnox7iyx.us-west-2.rds.amazonaws.com',
          Status: 'active',
          Username: 'username',
        },
      },
    ],
  },
)

export type DeleteEndpointResponse = Static<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
  },
  { ref: 'DeleteEndpointMessage', description: '<p/>' },
)

export type DeleteEndpointMessage = Static<typeof DeleteEndpointMessageSchema>

export const DeleteEventSubscriptionResponseSchema = Type.Object(
  {
    EventSubscription: Type.Optional(
      Type.Intersect([
        EventSubscriptionSchema,
        Type.Any({ description: 'The event subscription that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteEventSubscriptionResponse', description: '<p/>' },
)

export type DeleteEventSubscriptionResponse = Static<typeof DeleteEventSubscriptionResponseSchema>

export const DeleteEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the DMS event notification subscription to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteEventSubscriptionMessage', description: '<p/>' },
)

export type DeleteEventSubscriptionMessage = Static<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteCollectorRequestSchema = Type.Object(
  {
    CollectorReferencedId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The reference ID of the Fleet Advisor collector to delete.' }),
    ]),
  },
  { ref: 'DeleteCollectorRequest' },
)

export type DeleteCollectorRequest = Static<typeof DeleteCollectorRequestSchema>

export const CollectorNotFoundFaultSchema = Type.Any({ ref: 'CollectorNotFoundFault' })

export type CollectorNotFoundFault = Static<typeof CollectorNotFoundFaultSchema>

export const DeleteFleetAdvisorDatabasesResponseSchema = Type.Object(
  {
    DatabaseIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The IDs of the databases that the operation deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteFleetAdvisorDatabasesResponse' },
)

export type DeleteFleetAdvisorDatabasesResponse = Static<
  typeof DeleteFleetAdvisorDatabasesResponseSchema
>

export const DeleteFleetAdvisorDatabasesRequestSchema = Type.Object(
  {
    DatabaseIds: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The IDs of the Fleet Advisor collector databases to delete.' }),
    ]),
  },
  { ref: 'DeleteFleetAdvisorDatabasesRequest' },
)

export type DeleteFleetAdvisorDatabasesRequest = Static<
  typeof DeleteFleetAdvisorDatabasesRequestSchema
>

export const InvalidOperationFaultSchema = Type.Any({ ref: 'InvalidOperationFault' })

export type InvalidOperationFault = Static<typeof InvalidOperationFaultSchema>

export const DeleteReplicationInstanceResponseSchema = Type.Object(
  {
    ReplicationInstance: Type.Optional(
      Type.Intersect([
        ReplicationInstanceSchema,
        Type.Any({ description: 'The replication instance that was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteReplicationInstanceResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationInstance: {
          AllocatedStorage: 5,
          AutoMinorVersionUpgrade: true,
          EngineVersion: '1.5.0',
          KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
          PendingModifiedValues: {},
          PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
          PubliclyAccessible: true,
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationInstanceClass: 'dms.t2.micro',
          ReplicationInstanceIdentifier: 'test-rep-1',
          ReplicationInstanceStatus: 'creating',
          ReplicationSubnetGroup: {
            ReplicationSubnetGroupDescription: 'default',
            ReplicationSubnetGroupIdentifier: 'default',
            SubnetGroupStatus: 'Complete',
            Subnets: [
              {
                SubnetAvailabilityZone: { Name: 'us-east-1d' },
                SubnetIdentifier: 'subnet-f6dd91af',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1b' },
                SubnetIdentifier: 'subnet-3605751d',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1c' },
                SubnetIdentifier: 'subnet-c2daefb5',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1e' },
                SubnetIdentifier: 'subnet-85e90cb8',
                SubnetStatus: 'Active',
              },
            ],
            VpcId: 'vpc-6741a603',
          },
        },
      },
    ],
  },
)

export type DeleteReplicationInstanceResponse = Static<
  typeof DeleteReplicationInstanceResponseSchema
>

export const DeleteReplicationInstanceMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the replication instance to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteReplicationInstanceMessage', description: '<p/>' },
)

export type DeleteReplicationInstanceMessage = Static<typeof DeleteReplicationInstanceMessageSchema>

export const DeleteReplicationSubnetGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteReplicationSubnetGroupResponse', description: '<p/>', examples: [{}] },
)

export type DeleteReplicationSubnetGroupResponse = Static<
  typeof DeleteReplicationSubnetGroupResponseSchema
>

export const DeleteReplicationSubnetGroupMessageSchema = Type.Object(
  {
    ReplicationSubnetGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The subnet group name of the replication instance.' }),
    ]),
  },
  { ref: 'DeleteReplicationSubnetGroupMessage', description: '<p/>' },
)

export type DeleteReplicationSubnetGroupMessage = Static<
  typeof DeleteReplicationSubnetGroupMessageSchema
>

export const DeleteReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The deleted replication task.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteReplicationTaskResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationTask: {
          MigrationType: 'full-load',
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
          ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
          ReplicationTaskIdentifier: 'task1',
          ReplicationTaskSettings:
            '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
          SourceEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
          Status: 'creating',
          TableMappings: 'file://mappingfile.json',
          TargetEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
        },
      },
    ],
  },
)

export type DeleteReplicationTaskResponse = Static<typeof DeleteReplicationTaskResponseSchema>

export const DeleteReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the replication task to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteReplicationTaskMessage', description: '<p/>' },
)

export type DeleteReplicationTaskMessage = Static<typeof DeleteReplicationTaskMessageSchema>

export const DeleteReplicationTaskAssessmentRunResponseSchema = Type.Object(
  {
    ReplicationTaskAssessmentRun: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentRunSchema,
        Type.Any({
          description:
            'The <code>ReplicationTaskAssessmentRun</code> object for the deleted assessment run.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteReplicationTaskAssessmentRunResponse', description: '<p/>' },
)

export type DeleteReplicationTaskAssessmentRunResponse = Static<
  typeof DeleteReplicationTaskAssessmentRunResponseSchema
>

export const DeleteReplicationTaskAssessmentRunMessageSchema = Type.Object(
  {
    ReplicationTaskAssessmentRunArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Amazon Resource Name (ARN) of the premigration assessment run to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export type DeleteReplicationTaskAssessmentRunMessage = Static<
  typeof DeleteReplicationTaskAssessmentRunMessageSchema
>

export const AccountQuotaSchema = Type.Object(
  {
    AccountQuotaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the DMS quota for this Amazon Web Services account.',
        }),
      ]),
    ),
    Used: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The amount currently used toward the quota maximum.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The maximum allowed value for the quota.' }),
      ]),
    ),
  },
  {
    ref: 'AccountQuota',
    description:
      'Describes a quota for an Amazon Web Services account, for example the number of replication instances allowed.',
  },
)

export type AccountQuota = Static<typeof AccountQuotaSchema>

export const AccountQuotaListSchema = Type.Array(AccountQuotaSchema, { ref: 'AccountQuotaList' })

export type AccountQuotaList = Static<typeof AccountQuotaListSchema>

export const DescribeAccountAttributesResponseSchema = Type.Object(
  {
    AccountQuotas: Type.Optional(
      Type.Intersect([
        AccountQuotaListSchema,
        Type.Any({ description: 'Account quota information.' }),
      ]),
    ),
    UniqueAccountIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A unique DMS identifier for an account in a particular Amazon Web Services Region. The value of this identifier has the following format: <code>c99999999999</code>. DMS uses this identifier to name artifacts. For example, DMS uses this identifier to name the default Amazon S3 bucket for storing task assessment reports in a given Amazon Web Services Region. The format of this S3 bucket name is the following: <code>dms-<i>AccountNumber</i>-<i>UniqueAccountIdentifier</i>.</code> Here is an example name for this default S3 bucket: <code>dms-111122223333-c44445555666</code>.</p> <note> <p>DMS supports the <code>UniqueAccountIdentifier</code> parameter in versions 3.1.4 and later.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccountAttributesResponse',
    description: '<p/>',
    examples: [
      {
        AccountQuotas: [
          { AccountQuotaName: 'ReplicationInstances', Max: 20, Used: 0 },
          { AccountQuotaName: 'AllocatedStorage', Max: 20, Used: 0 },
          { AccountQuotaName: 'Endpoints', Max: 20, Used: 0 },
        ],
      },
    ],
  },
)

export type DescribeAccountAttributesResponse = Static<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesMessageSchema = Type.Object(
  {},
  { ref: 'DescribeAccountAttributesMessage', description: '<p/>' },
)

export type DescribeAccountAttributesMessage = Static<typeof DescribeAccountAttributesMessageSchema>

export const IndividualAssessmentNameListSchema = Type.Array(StringSchema, {
  ref: 'IndividualAssessmentNameList',
})

export type IndividualAssessmentNameList = Static<typeof IndividualAssessmentNameListSchema>

export const DescribeApplicableIndividualAssessmentsResponseSchema = Type.Object(
  {
    IndividualAssessmentNames: Type.Optional(
      Type.Intersect([
        IndividualAssessmentNameListSchema,
        Type.Any({
          description:
            'List of names for the individual assessments supported by the premigration assessment run that you start based on the specified request parameters. For more information on the available individual assessments, including compatibility with different migration task configurations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Working with premigration assessment runs</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeApplicableIndividualAssessmentsResponse', description: '<p/>' },
)

export type DescribeApplicableIndividualAssessmentsResponse = Static<
  typeof DescribeApplicableIndividualAssessmentsResponseSchema
>

export const DescribeApplicableIndividualAssessmentsMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
        }),
      ]),
    ),
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ARN of a replication instance on which you want to base the default list of individual assessments.',
        }),
      ]),
    ),
    SourceEngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Name of a database engine that the specified replication instance supports as a source.',
        }),
      ]),
    ),
    TargetEngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Name of a database engine that the specified replication instance supports as a target.',
        }),
      ]),
    ),
    MigrationType: Type.Optional(
      Type.Intersect([
        MigrationTypeValueSchema,
        Type.Any({
          description:
            'Name of the migration type that each provided individual assessment must support.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeApplicableIndividualAssessmentsMessage', description: '<p/>' },
)

export type DescribeApplicableIndividualAssessmentsMessage = Static<
  typeof DescribeApplicableIndividualAssessmentsMessageSchema
>

export const CertificateListSchema = Type.Array(CertificateSchema, { ref: 'CertificateList' })

export type CertificateList = Static<typeof CertificateListSchema>

export const DescribeCertificatesResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The pagination token.' })]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({
          description:
            'The Secure Sockets Layer (SSL) certificates associated with the replication instance.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCertificatesResponse', examples: [{ Certificates: [], Marker: '' }] },
)

export type DescribeCertificatesResponse = Static<typeof DescribeCertificatesResponseSchema>

export const FilterValueListSchema = Type.Array(StringSchema, { ref: 'FilterValueList' })

export type FilterValueList = Static<typeof FilterValueListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the filter as specified for a <code>Describe*</code> or similar operation.',
      }),
    ]),
    Values: Type.Intersect([
      FilterValueListSchema,
      Type.Any({
        description:
          'The filter value, which can specify one or more values used to narrow the returned results.',
      }),
    ]),
  },
  {
    ref: 'Filter',
    description:
      'Identifies the name and value of a filter object. This filter is used to limit the number and type of DMS objects that are returned for a particular <code>Describe*</code> call or similar operation. Filters are used as an optional parameter for certain API operations. ',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList' })

export type FilterList = Static<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 10</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCertificatesMessage' },
)

export type DescribeCertificatesMessage = Static<typeof DescribeCertificatesMessageSchema>

export const ConnectionListSchema = Type.Array(ConnectionSchema, { ref: 'ConnectionList' })

export type ConnectionList = Static<typeof ConnectionListSchema>

export const DescribeConnectionsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionListSchema,
        Type.Any({ description: 'A description of the connections.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeConnectionsResponse',
    description: '<p/>',
    examples: [
      {
        Connections: [
          {
            EndpointArn:
              'arn:aws:dms:us-east-arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
            EndpointIdentifier: 'testsrc1',
            ReplicationInstanceArn:
              'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
            ReplicationInstanceIdentifier: 'test',
            Status: 'successful',
          },
        ],
        Marker: '',
      },
    ],
  },
)

export type DescribeConnectionsResponse = Static<typeof DescribeConnectionsResponseSchema>

export const DescribeConnectionsMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionsMessage', description: '<p/>' },
)

export type DescribeConnectionsMessage = Static<typeof DescribeConnectionsMessageSchema>

export const EndpointSettingTypeValueSchema = Type.Union(
  [Type.Literal('string'), Type.Literal('boolean'), Type.Literal('integer'), Type.Literal('enum')],
  { ref: 'EndpointSettingTypeValue' },
)

export type EndpointSettingTypeValue = Static<typeof EndpointSettingTypeValueSchema>

export const EndpointSettingEnumValuesSchema = Type.Array(StringSchema, {
  ref: 'EndpointSettingEnumValues',
})

export type EndpointSettingEnumValues = Static<typeof EndpointSettingEnumValuesSchema>

export const EndpointSettingSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name that you want to give the endpoint settings.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EndpointSettingTypeValueSchema,
        Type.Any({
          description:
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        }),
      ]),
    ),
    EnumValues: Type.Optional(
      Type.Intersect([
        EndpointSettingEnumValuesSchema,
        Type.Any({ description: 'Enumerated values to use for this endpoint.' }),
      ]),
    ),
    Sensitive: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'A value that marks this endpoint setting as sensitive.' }),
      ]),
    ),
    Units: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unit of measure for this endpoint setting.' }),
      ]),
    ),
    Applicability: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The relevance or validity of an endpoint setting for an engine name and its endpoint type.',
        }),
      ]),
    ),
    IntValueMin: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The minimum value of an endpoint setting that is of type <code>int</code>.',
        }),
      ]),
    ),
    IntValueMax: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The maximum value of an endpoint setting that is of type <code>int</code>.',
        }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The default value of the endpoint setting if no value is specified using <code>CreateEndpoint</code> or <code>ModifyEndpoint</code>.',
        }),
      ]),
    ),
  },
  { ref: 'EndpointSetting', description: 'Endpoint settings.' },
)

export type EndpointSetting = Static<typeof EndpointSettingSchema>

export const EndpointSettingsListSchema = Type.Array(EndpointSettingSchema, {
  ref: 'EndpointSettingsList',
})

export type EndpointSettingsList = Static<typeof EndpointSettingsListSchema>

export const DescribeEndpointSettingsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    EndpointSettings: Type.Optional(
      Type.Intersect([
        EndpointSettingsListSchema,
        Type.Any({
          description:
            'Descriptions of the endpoint settings available for your source or target database engine.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointSettingsResponse' },
)

export type DescribeEndpointSettingsResponse = Static<typeof DescribeEndpointSettingsResponseSchema>

export const DescribeEndpointSettingsMessageSchema = Type.Object(
  {
    EngineName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The databse engine used for your source or target endpoint.' }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointSettingsMessage' },
)

export type DescribeEndpointSettingsMessage = Static<typeof DescribeEndpointSettingsMessageSchema>

export const SupportedEndpointTypeSchema = Type.Object(
  {
    EngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
        }),
      ]),
    ),
    SupportsCDC: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates if change data capture (CDC) is supported.' }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        ReplicationEndpointTypeValueSchema,
        Type.Any({
          description:
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        }),
      ]),
    ),
    ReplicationInstanceEngineMinimumVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The earliest DMS engine version that supports this endpoint engine. Note that endpoint engines released with DMS versions earlier than 3.1.1 do not return a value for this parameter.',
        }),
      ]),
    ),
    EngineDisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
        }),
      ]),
    ),
  },
  {
    ref: 'SupportedEndpointType',
    description:
      'Provides information about types of supported endpoints in response to a request by the <code>DescribeEndpointTypes</code> operation. This information includes the type of endpoint, the database engine name, and whether change data capture (CDC) is supported.',
  },
)

export type SupportedEndpointType = Static<typeof SupportedEndpointTypeSchema>

export const SupportedEndpointTypeListSchema = Type.Array(SupportedEndpointTypeSchema, {
  ref: 'SupportedEndpointTypeList',
})

export type SupportedEndpointTypeList = Static<typeof SupportedEndpointTypeListSchema>

export const DescribeEndpointTypesResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    SupportedEndpointTypes: Type.Optional(
      Type.Intersect([
        SupportedEndpointTypeListSchema,
        Type.Any({ description: 'The types of endpoints that are supported.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEndpointTypesResponse',
    description: '<p/>',
    examples: [{ Marker: '', SupportedEndpointTypes: [] }],
  },
)

export type DescribeEndpointTypesResponse = Static<typeof DescribeEndpointTypesResponseSchema>

export const DescribeEndpointTypesMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointTypesMessage', description: '<p/>' },
)

export type DescribeEndpointTypesMessage = Static<typeof DescribeEndpointTypesMessageSchema>

export const EndpointListSchema = Type.Array(EndpointSchema, { ref: 'EndpointList' })

export type EndpointList = Static<typeof EndpointListSchema>

export const DescribeEndpointsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([EndpointListSchema, Type.Any({ description: 'Endpoint description.' })]),
    ),
  },
  {
    ref: 'DescribeEndpointsResponse',
    description: '<p/>',
    examples: [{ Endpoints: [], Marker: '' }],
  },
)

export type DescribeEndpointsResponse = Static<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointsMessage', description: '<p/>' },
)

export type DescribeEndpointsMessage = Static<typeof DescribeEndpointsMessageSchema>

export const EventCategoryGroupSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description: " A list of event categories from a source type that you've chosen.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventCategoryGroup',
    description:
      'Lists categories of events subscribed to, and generated by, the applicable DMS resource type. This data type appears in response to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_EventCategoryGroup.html"> <code>DescribeEventCategories</code> </a> action.',
  },
)

export type EventCategoryGroup = Static<typeof EventCategoryGroupSchema>

export const EventCategoryGroupListSchema = Type.Array(EventCategoryGroupSchema, {
  ref: 'EventCategoryGroupList',
})

export type EventCategoryGroupList = Static<typeof EventCategoryGroupListSchema>

export const DescribeEventCategoriesResponseSchema = Type.Object(
  {
    EventCategoryGroupList: Type.Optional(
      Type.Intersect([
        EventCategoryGroupListSchema,
        Type.Any({ description: 'A list of event categories.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventCategoriesResponse', description: '<p/>' },
)

export type DescribeEventCategoriesResponse = Static<typeof DescribeEventCategoriesResponseSchema>

export const DescribeEventCategoriesMessageSchema = Type.Object(
  {
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-task</p>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'Filters applied to the event categories.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventCategoriesMessage', description: '<p/>' },
)

export type DescribeEventCategoriesMessage = Static<typeof DescribeEventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = Type.Array(EventSubscriptionSchema, {
  ref: 'EventSubscriptionsList',
})

export type EventSubscriptionsList = Static<typeof EventSubscriptionsListSchema>

export const DescribeEventSubscriptionsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    EventSubscriptionsList: Type.Optional(
      Type.Intersect([
        EventSubscriptionsListSchema,
        Type.Any({ description: 'A list of event subscriptions.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventSubscriptionsResponse', description: '<p/>' },
)

export type DescribeEventSubscriptionsResponse = Static<
  typeof DescribeEventSubscriptionsResponseSchema
>

export const DescribeEventSubscriptionsMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the DMS event subscription to be described.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventSubscriptionsMessage', description: '<p/>' },
)

export type DescribeEventSubscriptionsMessage = Static<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const SourceTypeSchema = Type.Literal('replication-instance', { ref: 'SourceType' })

export type SourceType = Static<typeof SourceTypeSchema>

export const EventSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The identifier of an event source.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | endpoint | replication-task</p>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The event message.' })]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({ description: 'The event categories available for the specified source type.' }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([TStampSchema, Type.Any({ description: 'The date of the event.' })]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Describes an identifiable significant activity that affects a replication instance or task. This object can provide the message, the available event categories, the date and source of the event, and the DMS resource type.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const DescribeEventsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([EventListSchema, Type.Any({ description: 'The events described.' })]),
    ),
  },
  { ref: 'DescribeEventsResponse', description: '<p/>' },
)

export type DescribeEventsResponse = Static<typeof DescribeEventsResponseSchema>

export const DescribeEventsMessageSchema = Type.Object(
  {
    SourceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The identifier of an event source.' }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The start time for the events to be listed.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The end time for the events to be listed.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The duration of the events to be listed.' }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description: "A list of event categories for the source type that you've chosen.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsMessage', description: '<p/>' },
)

export type DescribeEventsMessage = Static<typeof DescribeEventsMessageSchema>

export const VersionStatusSchema = Type.Union(
  [Type.Literal('UP_TO_DATE'), Type.Literal('OUTDATED'), Type.Literal('UNSUPPORTED')],
  { ref: 'VersionStatus' },
)

export type VersionStatus = Static<typeof VersionStatusSchema>

export const CollectorStatusSchema = Type.Union(
  [Type.Literal('UNREGISTERED'), Type.Literal('ACTIVE')],
  { ref: 'CollectorStatus' },
)

export type CollectorStatus = Static<typeof CollectorStatusSchema>

export const CollectorHealthCheckSchema = Type.Object(
  {
    CollectorStatus: Type.Optional(
      Type.Intersect([
        CollectorStatusSchema,
        Type.Any({ description: 'The status of the Fleet Advisor collector.' }),
      ]),
    ),
    LocalCollectorS3Access: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Whether the local collector can access its Amazon S3 bucket.' }),
      ]),
    ),
    WebCollectorS3Access: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({ description: 'Whether the web collector can access its Amazon S3 bucket.' }),
      ]),
    ),
    WebCollectorGrantedRoleBasedAccess: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'Whether the role that you provided when creating the Fleet Advisor collector has sufficient permissions to access the Fleet Advisor web collector.',
        }),
      ]),
    ),
  },
  {
    ref: 'CollectorHealthCheck',
    description: 'Describes the last Fleet Advisor collector health check.',
  },
)

export type CollectorHealthCheck = Static<typeof CollectorHealthCheckSchema>

export const InventoryDataSchema = Type.Object(
  {
    NumberOfDatabases: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of databases in the Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    NumberOfSchemas: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description: 'The number of schemas in the Fleet Advisor collector inventory.',
        }),
      ]),
    ),
  },
  { ref: 'InventoryData', description: 'Describes a Fleet Advisor collector inventory.' },
)

export type InventoryData = Static<typeof InventoryDataSchema>

export const CollectorResponseSchema = Type.Object(
  {
    CollectorReferencedId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reference ID of the Fleet Advisor collector.' }),
      ]),
    ),
    CollectorName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Fleet Advisor collector .' }),
      ]),
    ),
    CollectorVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of your Fleet Advisor collector, in semantic versioning format, for example <code>1.0.2</code> ',
        }),
      ]),
    ),
    VersionStatus: Type.Optional(
      Type.Intersect([
        VersionStatusSchema,
        Type.Any({ description: 'Whether the collector version is up to date.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A summary description of the Fleet Advisor collector.' }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
        }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
        }),
      ]),
    ),
    CollectorHealthCheck: Type.Optional(CollectorHealthCheckSchema),
    LastDataReceived: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp of the last time the collector received data, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
        }),
      ]),
    ),
    RegisteredDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp when DMS registered the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp when you created the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
        }),
      ]),
    ),
    ModifiedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp when DMS last modified the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
        }),
      ]),
    ),
    InventoryData: Type.Optional(InventoryDataSchema),
  },
  { ref: 'CollectorResponse', description: 'Describes a Fleet Advisor collector.' },
)

export type CollectorResponse = Static<typeof CollectorResponseSchema>

export const CollectorResponsesSchema = Type.Array(CollectorResponseSchema, {
  ref: 'CollectorResponses',
})

export type CollectorResponses = Static<typeof CollectorResponsesSchema>

export const DescribeFleetAdvisorCollectorsResponseSchema = Type.Object(
  {
    Collectors: Type.Optional(
      Type.Intersect([
        CollectorResponsesSchema,
        Type.Any({
          description:
            "Provides descriptions of the Fleet Advisor collectors, including the collectors' name and ID, and the latest inventory data. ",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorCollectorsResponse' },
)

export type DescribeFleetAdvisorCollectorsResponse = Static<
  typeof DescribeFleetAdvisorCollectorsResponseSchema
>

export const DescribeFleetAdvisorCollectorsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the maximum number of records returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorCollectorsRequest' },
)

export type DescribeFleetAdvisorCollectorsRequest = Static<
  typeof DescribeFleetAdvisorCollectorsRequestSchema
>

export const LongOptionalSchema = Type.Integer({ ref: 'LongOptional' })

export type LongOptional = Static<typeof LongOptionalSchema>

export const ServerShortInfoResponseSchema = Type.Object(
  {
    ServerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a server in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address of a server in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name address of a server in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServerShortInfoResponse',
    description: 'Describes a server in a Fleet Advisor collector inventory.',
  },
)

export type ServerShortInfoResponse = Static<typeof ServerShortInfoResponseSchema>

export const DatabaseInstanceSoftwareDetailsResponseSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine of a database in a Fleet Advisor collector inventory, for example <code>Microsoft SQL Server</code>.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine version of a database in a Fleet Advisor collector inventory, for example <code>2019</code>.',
        }),
      ]),
    ),
    EngineEdition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine edition of a database in a Fleet Advisor collector inventory, for example <code>Express</code>.',
        }),
      ]),
    ),
    ServicePack: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The service pack level of the database.' }),
      ]),
    ),
    SupportLevel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support level of the database, for example <code>Mainstream support</code>.',
        }),
      ]),
    ),
    OsArchitecture: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The operating system architecture of the database.' }),
      ]),
    ),
    Tooltip: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Information about the database engine software, for example <code>Mainstream support ends on November 14th, 2024</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatabaseInstanceSoftwareDetailsResponse',
    description: 'Describes an inventory database instance for a Fleet Advisor collector.',
  },
)

export type DatabaseInstanceSoftwareDetailsResponse = Static<
  typeof DatabaseInstanceSoftwareDetailsResponseSchema
>

export const CollectorShortInfoResponseSchema = Type.Object(
  {
    CollectorReferencedId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reference ID of the Fleet Advisor collector.' }),
      ]),
    ),
    CollectorName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Fleet Advisor collector.' }),
      ]),
    ),
  },
  {
    ref: 'CollectorShortInfoResponse',
    description: 'Briefly describes a Fleet Advisor collector.',
  },
)

export type CollectorShortInfoResponse = Static<typeof CollectorShortInfoResponseSchema>

export const CollectorsListSchema = Type.Array(CollectorShortInfoResponseSchema, {
  ref: 'CollectorsList',
})

export type CollectorsList = Static<typeof CollectorsListSchema>

export const DatabaseResponseSchema = Type.Object(
  {
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of a database in a Fleet Advisor collector inventory. ',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address of a database in a Fleet Advisor collector inventory. ',
        }),
      ]),
    ),
    NumberOfSchemas: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description: 'The number of schemas in a Fleet Advisor collector inventory database. ',
        }),
      ]),
    ),
    Server: Type.Optional(
      Type.Intersect([
        ServerShortInfoResponseSchema,
        Type.Any({
          description: 'The server name of a database in a Fleet Advisor collector inventory. ',
        }),
      ]),
    ),
    SoftwareDetails: Type.Optional(
      Type.Intersect([
        DatabaseInstanceSoftwareDetailsResponseSchema,
        Type.Any({
          description:
            'The software details of a database in a Fleet Advisor collector inventory, such as database engine and version.',
        }),
      ]),
    ),
    Collectors: Type.Optional(
      Type.Intersect([
        CollectorsListSchema,
        Type.Any({ description: 'A list of collectors associated with the database.' }),
      ]),
    ),
  },
  {
    ref: 'DatabaseResponse',
    description: 'Describes a database in a Fleet Advisor collector inventory.',
  },
)

export type DatabaseResponse = Static<typeof DatabaseResponseSchema>

export const DatabaseListSchema = Type.Array(DatabaseResponseSchema, { ref: 'DatabaseList' })

export type DatabaseList = Static<typeof DatabaseListSchema>

export const DescribeFleetAdvisorDatabasesResponseSchema = Type.Object(
  {
    Databases: Type.Optional(
      Type.Intersect([
        DatabaseListSchema,
        Type.Any({
          description:
            "Provides descriptions of the Fleet Advisor collector databases, including the database's collector, ID, and name.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorDatabasesResponse' },
)

export type DescribeFleetAdvisorDatabasesResponse = Static<
  typeof DescribeFleetAdvisorDatabasesResponseSchema
>

export const DescribeFleetAdvisorDatabasesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name="database-id",Values="45"</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the maximum number of records returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorDatabasesRequest' },
)

export type DescribeFleetAdvisorDatabasesRequest = Static<
  typeof DescribeFleetAdvisorDatabasesRequestSchema
>

export const FleetAdvisorLsaAnalysisResponseSchema = Type.Object(
  {
    LsaAnalysisId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of an LSA analysis run by a Fleet Advisor collector.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The status of an LSA analysis run by a Fleet Advisor collector.',
        }),
      ]),
    ),
  },
  {
    ref: 'FleetAdvisorLsaAnalysisResponse',
    description:
      'Describes a large-scale assessment (LSA) analysis run by a Fleet Advisor collector.',
  },
)

export type FleetAdvisorLsaAnalysisResponse = Static<typeof FleetAdvisorLsaAnalysisResponseSchema>

export const FleetAdvisorLsaAnalysisResponseListSchema = Type.Array(
  FleetAdvisorLsaAnalysisResponseSchema,
  { ref: 'FleetAdvisorLsaAnalysisResponseList' },
)

export type FleetAdvisorLsaAnalysisResponseList = Static<
  typeof FleetAdvisorLsaAnalysisResponseListSchema
>

export const DescribeFleetAdvisorLsaAnalysisResponseSchema = Type.Object(
  {
    Analysis: Type.Optional(
      Type.Intersect([
        FleetAdvisorLsaAnalysisResponseListSchema,
        Type.Any({
          description: 'A list of <code>FleetAdvisorLsaAnalysisResponse</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorLsaAnalysisResponse' },
)

export type DescribeFleetAdvisorLsaAnalysisResponse = Static<
  typeof DescribeFleetAdvisorLsaAnalysisResponseSchema
>

export const DescribeFleetAdvisorLsaAnalysisRequestSchema = Type.Object(
  {
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the maximum number of records returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorLsaAnalysisRequest' },
)

export type DescribeFleetAdvisorLsaAnalysisRequest = Static<
  typeof DescribeFleetAdvisorLsaAnalysisRequestSchema
>

export const FleetAdvisorSchemaObjectResponseSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of a schema object in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    ObjectType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of the schema object, as reported by the database engine. Examples include the following:</p> <ul> <li> <p> <code>function</code> </p> </li> <li> <p> <code>trigger</code> </p> </li> <li> <p> <code>SYSTEM_TABLE</code> </p> </li> <li> <p> <code>QUEUE</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NumberOfObjects: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The number of objects in a schema object in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    CodeLineCount: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The number of lines of code in a schema object in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The size level of the code in a schema object in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
  },
  {
    ref: 'FleetAdvisorSchemaObjectResponse',
    description: 'Describes a schema object in a Fleet Advisor collector inventory.',
  },
)

export type FleetAdvisorSchemaObjectResponse = Static<typeof FleetAdvisorSchemaObjectResponseSchema>

export const FleetAdvisorSchemaObjectListSchema = Type.Array(
  FleetAdvisorSchemaObjectResponseSchema,
  { ref: 'FleetAdvisorSchemaObjectList' },
)

export type FleetAdvisorSchemaObjectList = Static<typeof FleetAdvisorSchemaObjectListSchema>

export const DescribeFleetAdvisorSchemaObjectSummaryResponseSchema = Type.Object(
  {
    FleetAdvisorSchemaObjects: Type.Optional(
      Type.Intersect([
        FleetAdvisorSchemaObjectListSchema,
        Type.Any({
          description: 'A collection of <code>FleetAdvisorSchemaObjectResponse</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorSchemaObjectSummaryResponse' },
)

export type DescribeFleetAdvisorSchemaObjectSummaryResponse = Static<
  typeof DescribeFleetAdvisorSchemaObjectSummaryResponseSchema
>

export const DescribeFleetAdvisorSchemaObjectSummaryRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the maximum number of records returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorSchemaObjectSummaryRequest' },
)

export type DescribeFleetAdvisorSchemaObjectSummaryRequest = Static<
  typeof DescribeFleetAdvisorSchemaObjectSummaryRequestSchema
>

export const DatabaseShortInfoResponseSchema = Type.Object(
  {
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a database in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address of a database in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    DatabaseEngine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine of a database in a Fleet Advisor collector inventory, for example <code>PostgreSQL</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatabaseShortInfoResponse',
    description: 'Describes a database in a Fleet Advisor collector inventory.',
  },
)

export type DatabaseShortInfoResponse = Static<typeof DatabaseShortInfoResponseSchema>

export const SchemaShortInfoResponseSchema = Type.Object(
  {
    SchemaId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a schema in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a schema in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a database in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    DatabaseIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The IP address of a database in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
  },
  {
    ref: 'SchemaShortInfoResponse',
    description: 'Describes a schema in a Fleet Advisor collector inventory.',
  },
)

export type SchemaShortInfoResponse = Static<typeof SchemaShortInfoResponseSchema>

export const DoubleOptionalSchema = Type.Number({ ref: 'DoubleOptional' })

export type DoubleOptional = Static<typeof DoubleOptionalSchema>

export const SchemaResponseSchema = Type.Object(
  {
    CodeLineCount: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The number of lines of code in a schema in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The size level of the code in a schema in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    Complexity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The complexity level of the code in a schema in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    Server: Type.Optional(
      Type.Intersect([
        ServerShortInfoResponseSchema,
        Type.Any({
          description: 'The database server for a schema in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    DatabaseInstance: Type.Optional(
      Type.Intersect([
        DatabaseShortInfoResponseSchema,
        Type.Any({
          description: 'The database for a schema in a Fleet Advisor collector inventory.',
        }),
      ]),
    ),
    SchemaId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a schema in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a schema in a Fleet Advisor collector inventory.' }),
      ]),
    ),
    OriginalSchema: Type.Optional(SchemaShortInfoResponseSchema),
    Similarity: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'The similarity value for a schema in a Fleet Advisor collector inventory. A higher similarity value indicates that a schema is likely to be a duplicate.',
        }),
      ]),
    ),
  },
  {
    ref: 'SchemaResponse',
    description: 'Describes a schema in a Fleet Advisor collector inventory.',
  },
)

export type SchemaResponse = Static<typeof SchemaResponseSchema>

export const FleetAdvisorSchemaListSchema = Type.Array(SchemaResponseSchema, {
  ref: 'FleetAdvisorSchemaList',
})

export type FleetAdvisorSchemaList = Static<typeof FleetAdvisorSchemaListSchema>

export const DescribeFleetAdvisorSchemasResponseSchema = Type.Object(
  {
    FleetAdvisorSchemas: Type.Optional(
      Type.Intersect([
        FleetAdvisorSchemaListSchema,
        Type.Any({ description: 'A collection of <code>SchemaResponse</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorSchemasResponse' },
)

export type DescribeFleetAdvisorSchemasResponse = Static<
  typeof DescribeFleetAdvisorSchemasResponseSchema
>

export const DescribeFleetAdvisorSchemasRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'Sets the maximum number of records returned in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAdvisorSchemasRequest' },
)

export type DescribeFleetAdvisorSchemasRequest = Static<
  typeof DescribeFleetAdvisorSchemasRequestSchema
>

export const AvailabilityZonesListSchema = Type.Array(StringSchema, {
  ref: 'AvailabilityZonesList',
})

export type AvailabilityZonesList = Static<typeof AvailabilityZonesListSchema>

export const ReleaseStatusValuesSchema = Type.Union([Type.Literal('beta'), Type.Literal('prod')], {
  ref: 'ReleaseStatusValues',
})

export type ReleaseStatusValues = Static<typeof ReleaseStatusValuesSchema>

export const OrderableReplicationInstanceSchema = Type.Object(
  {
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the replication engine.' }),
      ]),
    ),
    ReplicationInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type of storage used by the replication instance.' }),
      ]),
    ),
    MinAllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
        }),
      ]),
    ),
    MaxAllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
        }),
      ]),
    ),
    DefaultAllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The default amount of storage (in gigabytes) that is allocated for the replication instance.',
        }),
      ]),
    ),
    IncludedAllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesListSchema,
        Type.Any({ description: 'List of Availability Zones for this replication instance.' }),
      ]),
    ),
    ReleaseStatus: Type.Optional(
      Type.Intersect([
        ReleaseStatusValuesSchema,
        Type.Any({
          description:
            '<p>The value returned when the specified <code>EngineVersion</code> of the replication instance is in Beta or test mode. This indicates some features might not work as expected.</p> <note> <p>DMS supports the <code>ReleaseStatus</code> parameter in versions 3.1.4 and later.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'OrderableReplicationInstance',
    description:
      "In response to the <code>DescribeOrderableReplicationInstances</code> operation, this object describes an available replication instance. This description includes the replication instance's type, engine version, and allocated storage.",
  },
)

export type OrderableReplicationInstance = Static<typeof OrderableReplicationInstanceSchema>

export const OrderableReplicationInstanceListSchema = Type.Array(
  OrderableReplicationInstanceSchema,
  { ref: 'OrderableReplicationInstanceList' },
)

export type OrderableReplicationInstanceList = Static<typeof OrderableReplicationInstanceListSchema>

export const DescribeOrderableReplicationInstancesResponseSchema = Type.Object(
  {
    OrderableReplicationInstances: Type.Optional(
      Type.Intersect([
        OrderableReplicationInstanceListSchema,
        Type.Any({ description: 'The order-able replication instances available.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOrderableReplicationInstancesResponse',
    description: '<p/>',
    examples: [{ Marker: '', OrderableReplicationInstances: [] }],
  },
)

export type DescribeOrderableReplicationInstancesResponse = Static<
  typeof DescribeOrderableReplicationInstancesResponseSchema
>

export const DescribeOrderableReplicationInstancesMessageSchema = Type.Object(
  {
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrderableReplicationInstancesMessage', description: '<p/>' },
)

export type DescribeOrderableReplicationInstancesMessage = Static<
  typeof DescribeOrderableReplicationInstancesMessageSchema
>

export const PendingMaintenanceActionsSchema = Type.Array(ResourcePendingMaintenanceActionsSchema, {
  ref: 'PendingMaintenanceActions',
})

export type PendingMaintenanceActions = Static<typeof PendingMaintenanceActionsSchema>

export const DescribePendingMaintenanceActionsResponseSchema = Type.Object(
  {
    PendingMaintenanceActions: Type.Optional(
      Type.Intersect([
        PendingMaintenanceActionsSchema,
        Type.Any({ description: 'The pending maintenance action.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribePendingMaintenanceActionsResponse', description: '<p/>' },
)

export type DescribePendingMaintenanceActionsResponse = Static<
  typeof DescribePendingMaintenanceActionsResponseSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      ]),
    ),
    Filters: Type.Optional(Type.Intersect([FilterListSchema, Type.Any({ description: '<p/>' })])),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribePendingMaintenanceActionsMessage', description: '<p/>' },
)

export type DescribePendingMaintenanceActionsMessage = Static<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const LimitationSchema = Type.Object(
  {
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the source database.' }),
      ]),
    ),
    EngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the target engine that Fleet Advisor should use in the target engine recommendation. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the limitation. Describes unsupported database features, migration action items, and other limitations.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of the limitation. Provides additional information about the limitation, and includes recommended actions that you can take to address or avoid this limitation.',
        }),
      ]),
    ),
    Impact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The impact of the limitation. You can use this parameter to prioritize limitations that you want to address. Valid values include <code>"Blocker"</code>, <code>"High"</code>, <code>"Medium"</code>, and <code>"Low"</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the limitation, such as action required, upgrade required, and limited feature.',
        }),
      ]),
    ),
  },
  {
    ref: 'Limitation',
    description:
      "<p>Provides information about the limitations of target Amazon Web Services engines.</p> <p>Your source database might include features that the target Amazon Web Services engine doesn't support. Fleet Advisor lists these features as limitations. You should consider these limitations during database migration. For each limitation, Fleet Advisor recommends an action that you can take to address or avoid this limitation.</p>",
  },
)

export type Limitation = Static<typeof LimitationSchema>

export const LimitationListSchema = Type.Array(LimitationSchema, { ref: 'LimitationList' })

export type LimitationList = Static<typeof LimitationListSchema>

export const DescribeRecommendationLimitationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        }),
      ]),
    ),
    Limitations: Type.Optional(
      Type.Intersect([
        LimitationListSchema,
        Type.Any({
          description:
            'The list of limitations for recommendations of target Amazon Web Services engines.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationLimitationsResponse' },
)

export type DescribeRecommendationLimitationsResponse = Static<
  typeof DescribeRecommendationLimitationsResponseSchema
>

export const DescribeRecommendationLimitationsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Filters applied to the limitations described in the form of key-value pairs.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationLimitationsRequest' },
)

export type DescribeRecommendationLimitationsRequest = Static<
  typeof DescribeRecommendationLimitationsRequestSchema
>

export const RdsRequirementsSchema = Type.Object(
  {
    EngineEdition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The required target Amazon RDS engine edition.' }),
      ]),
    ),
    InstanceVcpu: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description: 'The required number of virtual CPUs (vCPU) on the Amazon RDS DB instance.',
        }),
      ]),
    ),
    InstanceMemory: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({ description: 'The required memory on the Amazon RDS DB instance.' }),
      ]),
    ),
    StorageSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The required Amazon RDS DB instance storage size.' }),
      ]),
    ),
    StorageIops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The required number of I/O operations completed each second (IOPS) on your Amazon RDS DB instance.',
        }),
      ]),
    ),
    DeploymentOption: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The required deployment option for the Amazon RDS DB instance. Valid values include <code>"MULTI_AZ"</code> for Multi-AZ deployments and <code>"SINGLE_AZ"</code> for Single-AZ deployments.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsRequirements',
    description:
      'Provides information that describes the requirements to the target engine on Amazon RDS.',
  },
)

export type RdsRequirements = Static<typeof RdsRequirementsSchema>

export const RdsConfigurationSchema = Type.Object(
  {
    EngineEdition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the recommended target Amazon RDS engine edition.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the recommended target Amazon RDS instance type.' }),
      ]),
    ),
    InstanceVcpu: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'Describes the number of virtual CPUs (vCPU) on the recommended Amazon RDS DB instance that meets your requirements.',
        }),
      ]),
    ),
    InstanceMemory: Type.Optional(
      Type.Intersect([
        DoubleOptionalSchema,
        Type.Any({
          description:
            'Describes the memory on the recommended Amazon RDS DB instance that meets your requirements.',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Describes the storage type of the recommended Amazon RDS DB instance that meets your requirements.</p> <p>Amazon RDS provides three storage types: General Purpose SSD (also known as gp2 and gp3), Provisioned IOPS SSD (also known as io1), and magnetic (also known as standard).</p>',
        }),
      ]),
    ),
    StorageSize: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Describes the storage size of the recommended Amazon RDS DB instance that meets your requirements.',
        }),
      ]),
    ),
    StorageIops: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'Describes the number of I/O operations completed each second (IOPS) on the recommended Amazon RDS DB instance that meets your requirements.',
        }),
      ]),
    ),
    DeploymentOption: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the deployment option for the recommended Amazon RDS DB instance. The deployment options include Multi-AZ and Single-AZ deployments. Valid values include <code>"MULTI_AZ"</code> and <code>"SINGLE_AZ"</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsConfiguration',
    description:
      'Provides information that describes the configuration of the recommended target engine on Amazon RDS.',
  },
)

export type RdsConfiguration = Static<typeof RdsConfigurationSchema>

export const RdsRecommendationSchema = Type.Object(
  {
    RequirementsToTarget: Type.Optional(
      Type.Intersect([
        RdsRequirementsSchema,
        Type.Any({
          description:
            'Supplemental information about the requirements to the recommended target database on Amazon RDS.',
        }),
      ]),
    ),
    TargetConfiguration: Type.Optional(
      Type.Intersect([
        RdsConfigurationSchema,
        Type.Any({
          description:
            'Supplemental information about the configuration of the recommended target database on Amazon RDS.',
        }),
      ]),
    ),
  },
  {
    ref: 'RdsRecommendation',
    description:
      'Provides information that describes a recommendation of a target engine on Amazon RDS.',
  },
)

export type RdsRecommendation = Static<typeof RdsRecommendationSchema>

export const RecommendationDataSchema = Type.Object(
  {
    RdsEngine: Type.Optional(
      Type.Intersect([
        RdsRecommendationSchema,
        Type.Any({ description: 'The recommendation of a target Amazon RDS database engine.' }),
      ]),
    ),
  },
  {
    ref: 'RecommendationData',
    description: 'Provides information about the target engine for the specified source database.',
  },
)

export type RecommendationData = Static<typeof RecommendationDataSchema>

export const RecommendationSchema = Type.Object(
  {
    DatabaseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the source database for which Fleet Advisor provided this recommendation.',
        }),
      ]),
    ),
    EngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the target engine. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date when Fleet Advisor created the target engine recommendation.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the target engine recommendation. Valid values include <code>"alternate"</code>, <code>"in-progress"</code>, <code>"not-viable"</code>, and <code>"recommended"</code>.',
        }),
      ]),
    ),
    Preferred: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: 'Indicates that this target is the rightsized migration destination.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        RecommendationSettingsSchema,
        Type.Any({
          description:
            'The settings in JSON format for the preferred target engine parameters. These parameters include capacity, resource utilization, and the usage type (production, development, or testing).',
        }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        RecommendationDataSchema,
        Type.Any({
          description: 'The recommendation of a target engine for the specified source database.',
        }),
      ]),
    ),
  },
  {
    ref: 'Recommendation',
    description:
      '<p>Provides information that describes a recommendation of a target engine.</p> <p>A <i>recommendation</i> is a set of possible Amazon Web Services target engines that you can choose to migrate your source on-premises database. In this set, Fleet Advisor suggests a single target engine as the right sized migration destination. To determine this rightsized migration destination, Fleet Advisor uses the inventory metadata and metrics from data collector. You can use recommendations before the start of migration to save costs and reduce risks.</p> <p>With recommendations, you can explore different target options and compare metrics, so you can make an informed decision when you choose the migration target.</p>',
  },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RecommendationListSchema = Type.Array(RecommendationSchema, {
  ref: 'RecommendationList',
})

export type RecommendationList = Static<typeof RecommendationListSchema>

export const DescribeRecommendationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        }),
      ]),
    ),
    Recommendations: Type.Optional(
      Type.Intersect([
        RecommendationListSchema,
        Type.Any({
          description:
            'The list of recommendations of target engines that Fleet Advisor created for the source database.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationsResponse' },
)

export type DescribeRecommendationsResponse = Static<typeof DescribeRecommendationsResponseSchema>

export const DescribeRecommendationsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Filters applied to the target engine recommendations described in the form of key-value pairs.',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationsRequest' },
)

export type DescribeRecommendationsRequest = Static<typeof DescribeRecommendationsRequestSchema>

export const RefreshSchemasStatusTypeValueSchema = Type.Union(
  [Type.Literal('successful'), Type.Literal('failed'), Type.Literal('refreshing')],
  { ref: 'RefreshSchemasStatusTypeValue' },
)

export type RefreshSchemasStatusTypeValue = Static<typeof RefreshSchemasStatusTypeValueSchema>

export const RefreshSchemasStatusSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
      ]),
    ),
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RefreshSchemasStatusTypeValueSchema,
        Type.Any({ description: 'The status of the schema.' }),
      ]),
    ),
    LastRefreshDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the schema was last refreshed.' }),
      ]),
    ),
    LastFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last failure message for the schema.' }),
      ]),
    ),
  },
  {
    ref: 'RefreshSchemasStatus',
    description:
      'Provides information that describes status of a schema at an endpoint specified by the <code>DescribeRefreshSchemaStatus</code> operation.',
  },
)

export type RefreshSchemasStatus = Static<typeof RefreshSchemasStatusSchema>

export const DescribeRefreshSchemasStatusResponseSchema = Type.Object(
  {
    RefreshSchemasStatus: Type.Optional(
      Type.Intersect([
        RefreshSchemasStatusSchema,
        Type.Any({ description: 'The status of the schema.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeRefreshSchemasStatusResponse',
    description: '<p/>',
    examples: [{ RefreshSchemasStatus: {} }],
  },
)

export type DescribeRefreshSchemasStatusResponse = Static<
  typeof DescribeRefreshSchemasStatusResponseSchema
>

export const DescribeRefreshSchemasStatusMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
  },
  { ref: 'DescribeRefreshSchemasStatusMessage', description: '<p/>' },
)

export type DescribeRefreshSchemasStatusMessage = Static<
  typeof DescribeRefreshSchemasStatusMessageSchema
>

export const ReplicationInstanceTaskLogSchema = Type.Object(
  {
    ReplicationTaskName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the replication task.' }),
      ]),
    ),
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      ]),
    ),
    ReplicationInstanceTaskLogSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size, in bytes, of the replication task log.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationInstanceTaskLog',
    description: 'Contains metadata for a replication instance task log.',
  },
)

export type ReplicationInstanceTaskLog = Static<typeof ReplicationInstanceTaskLogSchema>

export const ReplicationInstanceTaskLogsListSchema = Type.Array(ReplicationInstanceTaskLogSchema, {
  ref: 'ReplicationInstanceTaskLogsList',
})

export type ReplicationInstanceTaskLogsList = Static<typeof ReplicationInstanceTaskLogsListSchema>

export const DescribeReplicationInstanceTaskLogsResponseSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      ]),
    ),
    ReplicationInstanceTaskLogs: Type.Optional(
      Type.Intersect([
        ReplicationInstanceTaskLogsListSchema,
        Type.Any({
          description:
            'An array of replication task log metadata. Each member of the array contains the replication task name, ARN, and task log size (in bytes). ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationInstanceTaskLogsResponse' },
)

export type DescribeReplicationInstanceTaskLogsResponse = Static<
  typeof DescribeReplicationInstanceTaskLogsResponseSchema
>

export const DescribeReplicationInstanceTaskLogsMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationInstanceTaskLogsMessage' },
)

export type DescribeReplicationInstanceTaskLogsMessage = Static<
  typeof DescribeReplicationInstanceTaskLogsMessageSchema
>

export const ReplicationInstanceListSchema = Type.Array(ReplicationInstanceSchema, {
  ref: 'ReplicationInstanceList',
})

export type ReplicationInstanceList = Static<typeof ReplicationInstanceListSchema>

export const DescribeReplicationInstancesResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    ReplicationInstances: Type.Optional(
      Type.Intersect([
        ReplicationInstanceListSchema,
        Type.Any({ description: 'The replication instances described.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeReplicationInstancesResponse',
    description: '<p/>',
    examples: [{ Marker: '', ReplicationInstances: [] }],
  },
)

export type DescribeReplicationInstancesResponse = Static<
  typeof DescribeReplicationInstancesResponseSchema
>

export const DescribeReplicationInstancesMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationInstancesMessage', description: '<p/>' },
)

export type DescribeReplicationInstancesMessage = Static<
  typeof DescribeReplicationInstancesMessageSchema
>

export const ReplicationSubnetGroupsSchema = Type.Array(ReplicationSubnetGroupSchema, {
  ref: 'ReplicationSubnetGroups',
})

export type ReplicationSubnetGroups = Static<typeof ReplicationSubnetGroupsSchema>

export const DescribeReplicationSubnetGroupsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    ReplicationSubnetGroups: Type.Optional(
      Type.Intersect([
        ReplicationSubnetGroupsSchema,
        Type.Any({ description: 'A description of the replication subnet groups.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeReplicationSubnetGroupsResponse',
    description: '<p/>',
    examples: [{ Marker: '', ReplicationSubnetGroups: [] }],
  },
)

export type DescribeReplicationSubnetGroupsResponse = Static<
  typeof DescribeReplicationSubnetGroupsResponseSchema
>

export const DescribeReplicationSubnetGroupsMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationSubnetGroupsMessage', description: '<p/>' },
)

export type DescribeReplicationSubnetGroupsMessage = Static<
  typeof DescribeReplicationSubnetGroupsMessageSchema
>

export const ReplicationTaskAssessmentResultSchema = Type.Object(
  {
    ReplicationTaskIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The replication task identifier of the task on which the task assessment was run. ',
        }),
      ]),
    ),
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
      ]),
    ),
    ReplicationTaskLastAssessmentDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date the task assessment was completed. ' }),
      ]),
    ),
    AssessmentStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The status of the task assessment. ' }),
      ]),
    ),
    AssessmentResultsFile: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The file containing the results of the task assessment. ' }),
      ]),
    ),
    AssessmentResults: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The task assessment results in JSON format. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
        }),
      ]),
    ),
    S3ObjectUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The URL of the S3 object containing the task assessment results. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTaskAssessmentResult',
    description: ' The task assessment report in JSON format. ',
  },
)

export type ReplicationTaskAssessmentResult = Static<typeof ReplicationTaskAssessmentResultSchema>

export const ReplicationTaskAssessmentResultListSchema = Type.Array(
  ReplicationTaskAssessmentResultSchema,
  { ref: 'ReplicationTaskAssessmentResultList' },
)

export type ReplicationTaskAssessmentResultList = Static<
  typeof ReplicationTaskAssessmentResultListSchema
>

export const DescribeReplicationTaskAssessmentResultsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: '- The Amazon S3 bucket where the task assessment report is located. ',
        }),
      ]),
    ),
    ReplicationTaskAssessmentResults: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentResultListSchema,
        Type.Any({ description: ' The task assessment report. ' }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskAssessmentResultsResponse', description: '<p/>' },
)

export type DescribeReplicationTaskAssessmentResultsResponse = Static<
  typeof DescribeReplicationTaskAssessmentResultsResponseSchema
>

export const DescribeReplicationTaskAssessmentResultsMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskAssessmentResultsMessage', description: '<p/>' },
)

export type DescribeReplicationTaskAssessmentResultsMessage = Static<
  typeof DescribeReplicationTaskAssessmentResultsMessageSchema
>

export const ReplicationTaskAssessmentRunListSchema = Type.Array(
  ReplicationTaskAssessmentRunSchema,
  { ref: 'ReplicationTaskAssessmentRunList' },
)

export type ReplicationTaskAssessmentRunList = Static<typeof ReplicationTaskAssessmentRunListSchema>

export const DescribeReplicationTaskAssessmentRunsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    ReplicationTaskAssessmentRuns: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentRunListSchema,
        Type.Any({
          description:
            'One or more premigration assessment runs as specified by <code>Filters</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskAssessmentRunsResponse', description: '<p/>' },
)

export type DescribeReplicationTaskAssessmentRunsResponse = Static<
  typeof DescribeReplicationTaskAssessmentRunsResponseSchema
>

export const DescribeReplicationTaskAssessmentRunsMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskAssessmentRunsMessage', description: '<p/>' },
)

export type DescribeReplicationTaskAssessmentRunsMessage = Static<
  typeof DescribeReplicationTaskAssessmentRunsMessageSchema
>

export const ReplicationTaskIndividualAssessmentSchema = Type.Object(
  {
    ReplicationTaskIndividualAssessmentArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of this individual assessment.' }),
      ]),
    ),
    ReplicationTaskAssessmentRunArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ARN of the premigration assessment run that is created to run this individual assessment.',
        }),
      ]),
    ),
    IndividualAssessmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Name of this individual assessment.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Individual assessment status.</p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelled"</code> </p> </li> <li> <p> <code>"error"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"passed"</code> </p> </li> <li> <p> <code>"pending"</code> </p> </li> <li> <p> <code>"running"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ReplicationTaskIndividualAssessmentStartDate: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'Date when this individual assessment was started as part of running the <code>StartReplicationTaskAssessmentRun</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationTaskIndividualAssessment',
    description:
      'Provides information that describes an individual assessment from a premigration assessment run.',
  },
)

export type ReplicationTaskIndividualAssessment = Static<
  typeof ReplicationTaskIndividualAssessmentSchema
>

export const ReplicationTaskIndividualAssessmentListSchema = Type.Array(
  ReplicationTaskIndividualAssessmentSchema,
  { ref: 'ReplicationTaskIndividualAssessmentList' },
)

export type ReplicationTaskIndividualAssessmentList = Static<
  typeof ReplicationTaskIndividualAssessmentListSchema
>

export const DescribeReplicationTaskIndividualAssessmentsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
        }),
      ]),
    ),
    ReplicationTaskIndividualAssessments: Type.Optional(
      Type.Intersect([
        ReplicationTaskIndividualAssessmentListSchema,
        Type.Any({
          description: 'One or more individual assessments as specified by <code>Filters</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskIndividualAssessmentsResponse', description: '<p/>' },
)

export type DescribeReplicationTaskIndividualAssessmentsResponse = Static<
  typeof DescribeReplicationTaskIndividualAssessmentsResponseSchema
>

export const DescribeReplicationTaskIndividualAssessmentsMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTaskIndividualAssessmentsMessage', description: '<p/>' },
)

export type DescribeReplicationTaskIndividualAssessmentsMessage = Static<
  typeof DescribeReplicationTaskIndividualAssessmentsMessageSchema
>

export const ReplicationTaskListSchema = Type.Array(ReplicationTaskSchema, {
  ref: 'ReplicationTaskList',
})

export type ReplicationTaskList = Static<typeof ReplicationTaskListSchema>

export const DescribeReplicationTasksResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    ReplicationTasks: Type.Optional(
      Type.Intersect([
        ReplicationTaskListSchema,
        Type.Any({ description: 'A description of the replication tasks.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeReplicationTasksResponse',
    description: '<p/>',
    examples: [{ Marker: '', ReplicationTasks: [] }],
  },
)

export type DescribeReplicationTasksResponse = Static<typeof DescribeReplicationTasksResponseSchema>

export const DescribeReplicationTasksMessageSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
        }),
      ]),
    ),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    WithoutSettings: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationTasksMessage', description: '<p/>' },
)

export type DescribeReplicationTasksMessage = Static<typeof DescribeReplicationTasksMessageSchema>

export const SchemaListSchema = Type.Array(StringSchema, { ref: 'SchemaList' })

export type SchemaList = Static<typeof SchemaListSchema>

export const DescribeSchemasResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    Schemas: Type.Optional(
      Type.Intersect([SchemaListSchema, Type.Any({ description: 'The described schema.' })]),
    ),
  },
  { ref: 'DescribeSchemasResponse', description: '<p/>', examples: [{ Marker: '', Schemas: [] }] },
)

export type DescribeSchemasResponse = Static<typeof DescribeSchemasResponseSchema>

export const DescribeSchemasMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSchemasMessage', description: '<p/>' },
)

export type DescribeSchemasMessage = Static<typeof DescribeSchemasMessageSchema>

export const TableStatisticsSchema = Type.Object(
  {
    SchemaName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The schema name.' })]),
    ),
    TableName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
    Inserts: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of insert actions performed on a table.' }),
      ]),
    ),
    Deletes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of delete actions performed on a table.' }),
      ]),
    ),
    Updates: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of update actions performed on a table.' }),
      ]),
    ),
    Ddls: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data definition language (DDL) used to build and modify the structure of your tables.',
        }),
      ]),
    ),
    AppliedInserts: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({ description: 'The number of insert actions applied on a target table.' }),
      ]),
    ),
    AppliedDeletes: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({ description: 'The number of delete actions applied on a target table.' }),
      ]),
    ),
    AppliedUpdates: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({ description: 'The number of update actions applied on a target table.' }),
      ]),
    ),
    AppliedDdls: Type.Optional(
      Type.Intersect([
        LongOptionalSchema,
        Type.Any({
          description:
            'The number of data definition language (DDL) statements used to build and modify the structure of your tables applied on the target.',
        }),
      ]),
    ),
    FullLoadRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of rows added during the full load operation.' }),
      ]),
    ),
    FullLoadCondtnlChkFailedRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of rows that failed conditional checks during the full load operation (valid only for migrations where DynamoDB is the target).',
        }),
      ]),
    ),
    FullLoadErrorRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of rows that failed to load during the full load operation (valid only for migrations where DynamoDB is the target).',
        }),
      ]),
    ),
    FullLoadStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time when the full load operation started.' }),
      ]),
    ),
    FullLoadEndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time when the full load operation completed.' }),
      ]),
    ),
    FullLoadReloaded: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'A value that indicates if the table was reloaded (<code>true</code>) or loaded as part of a new full load operation (<code>false</code>).',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The last time a table was updated.' }),
      ]),
    ),
    TableState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The state of the tables described.</p> <p>Valid states: Table does not exist | Before load | Full load | Table completed | Table cancelled | Table error | Table is being reloaded</p>',
        }),
      ]),
    ),
    ValidationPendingRecords: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of records that have yet to be validated.' }),
      ]),
    ),
    ValidationFailedRecords: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of records that failed validation.' }),
      ]),
    ),
    ValidationSuspendedRecords: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: "The number of records that couldn't be validated." }),
      ]),
    ),
    ValidationState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The validation state of the table.</p> <p>This parameter can have the following values:</p> <ul> <li> <p>Not enabled – Validation isn't enabled for the table in the migration task.</p> </li> <li> <p>Pending records – Some records in the table are waiting for validation.</p> </li> <li> <p>Mismatched records – Some records in the table don't match between the source and target.</p> </li> <li> <p>Suspended records – Some records in the table couldn't be validated.</p> </li> <li> <p>No primary key –The table couldn't be validated because it has no primary key.</p> </li> <li> <p>Table error – The table wasn't validated because it's in an error state and some data wasn't migrated.</p> </li> <li> <p>Validated – All rows in the table are validated. If the table is updated, the status can change from Validated.</p> </li> <li> <p>Error – The table couldn't be validated because of an unexpected error.</p> </li> <li> <p>Pending validation – The table is waiting validation.</p> </li> <li> <p>Preparing table – Preparing the table enabled in the migration task for validation.</p> </li> <li> <p>Pending revalidation – All rows in the table are pending validation after the table was updated.</p> </li> </ul>",
        }),
      ]),
    ),
    ValidationStateDetails: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Additional details about the state of validation.' }),
      ]),
    ),
  },
  {
    ref: 'TableStatistics',
    description:
      'Provides a collection of table statistics in response to a request by the <code>DescribeTableStatistics</code> operation.',
  },
)

export type TableStatistics = Static<typeof TableStatisticsSchema>

export const TableStatisticsListSchema = Type.Array(TableStatisticsSchema, {
  ref: 'TableStatisticsList',
})

export type TableStatisticsList = Static<typeof TableStatisticsListSchema>

export const DescribeTableStatisticsResponseSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      ]),
    ),
    TableStatistics: Type.Optional(
      Type.Intersect([
        TableStatisticsListSchema,
        Type.Any({ description: 'The table statistics.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTableStatisticsResponse',
    description: '<p/>',
    examples: [{ Marker: '', ReplicationTaskArn: '', TableStatistics: [] }],
  },
)

export type DescribeTableStatisticsResponse = Static<typeof DescribeTableStatisticsResponseSchema>

export const DescribeTableStatisticsMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
    ]),
    MaxRecords: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 500.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTableStatisticsMessage', description: '<p/>' },
)

export type DescribeTableStatisticsMessage = Static<typeof DescribeTableStatisticsMessageSchema>

export const ImportCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({ description: 'The certificate to be uploaded.' }),
      ]),
    ),
  },
  { ref: 'ImportCertificateResponse', examples: [{ Certificate: {} }] },
)

export type ImportCertificateResponse = Static<typeof ImportCertificateResponseSchema>

export const ImportCertificateMessageSchema = Type.Object(
  {
    CertificateIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
      }),
    ]),
    CertificatePem: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({
          description:
            'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
        }),
      ]),
    ),
    CertificateWallet: Type.Optional(
      Type.Intersect([
        CertificateWalletSchema,
        Type.Any({
          description:
            '<p>The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a <code>.sso</code> file using the <code>fileb://</code> prefix. You can\'t provide the certificate inline.</p> <p>Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the certificate.' }),
      ]),
    ),
  },
  { ref: 'ImportCertificateMessage' },
)

export type ImportCertificateMessage = Static<typeof ImportCertificateMessageSchema>

export const InvalidCertificateFaultSchema = Type.Any({ ref: 'InvalidCertificateFault' })

export type InvalidCertificateFault = Static<typeof InvalidCertificateFaultSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags for the resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', description: '<p/>', examples: [{ TagList: [] }] },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = Type.Array(StringSchema, { ref: 'ArnList' })

export type ArnList = Static<typeof ArnListSchema>

export const ListTagsForResourceMessageSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags for. This returns a list of keys (names of tags) created for the resource and their associated tag values.',
        }),
      ]),
    ),
    ResourceArnList: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            "List of ARNs that identify multiple DMS resources that you want to list tags for. This returns a list of keys (tag names) and their associated tag values. It also returns each tag's associated <code>ResourceArn</code> value, which is the ARN of the resource for which each listed tag is created. ",
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceMessage', description: '<p/>' },
)

export type ListTagsForResourceMessage = Static<typeof ListTagsForResourceMessageSchema>

export const ModifyEndpointResponseSchema = Type.Object(
  {
    Endpoint: Type.Optional(
      Type.Intersect([EndpointSchema, Type.Any({ description: 'The modified endpoint.' })]),
    ),
  },
  { ref: 'ModifyEndpointResponse', description: '<p/>', examples: [{ Endpoint: {} }] },
)

export type ModifyEndpointResponse = Static<typeof ModifyEndpointResponseSchema>

export const ModifyEndpointMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
    EndpointIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        ReplicationEndpointTypeValueSchema,
        Type.Any({
          description:
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        }),
      ]),
    ),
    EngineName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user name to be used to login to the endpoint database.' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SecretStringSchema,
        Type.Any({ description: 'The password to be used to login to the endpoint database.' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the server where the endpoint database resides.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The port used by the endpoint database.' }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName.',
        }),
      ]),
    ),
    ExtraConnectionAttributes: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Additional attributes associated with the connection. To reset this parameter, pass the empty string ("") as an argument.',
        }),
      ]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the certificate used for SSL connection.',
        }),
      ]),
    ),
    SslMode: Type.Optional(
      Type.Intersect([
        DmsSslModeValueSchema,
        Type.Any({
          description:
            'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
        }),
      ]),
    ),
    ServiceAccessRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The role must allow the <code>iam:PassRole</code> action.',
        }),
      ]),
    ),
    ExternalTableDefinition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The external table definition.' })]),
    ),
    DynamoDbSettings: Type.Optional(
      Type.Intersect([
        DynamoDbSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    S3Settings: Type.Optional(
      Type.Intersect([
        S3SettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    DmsTransferSettings: Type.Optional(
      Type.Intersect([
        DmsTransferSettingsSchema,
        Type.Any({
          description:
            '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Attributes include the following:</p> <ul> <li> <p>serviceAccessRoleArn - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p>BucketName - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string ,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string"} </code> </p>',
        }),
      ]),
    ),
    MongoDbSettings: Type.Optional(
      Type.Intersect([
        MongoDbSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    KinesisSettings: Type.Optional(
      Type.Intersect([
        KinesisSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    KafkaSettings: Type.Optional(
      Type.Intersect([
        KafkaSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    ElasticsearchSettings: Type.Optional(
      Type.Intersect([
        ElasticsearchSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    NeptuneSettings: Type.Optional(
      Type.Intersect([
        NeptuneSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    RedshiftSettings: Type.Optional(RedshiftSettingsSchema),
    PostgreSQLSettings: Type.Optional(
      Type.Intersect([
        PostgreSQLSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    MySQLSettings: Type.Optional(
      Type.Intersect([
        MySQLSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    OracleSettings: Type.Optional(
      Type.Intersect([
        OracleSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    SybaseSettings: Type.Optional(
      Type.Intersect([
        SybaseSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    MicrosoftSQLServerSettings: Type.Optional(
      Type.Intersect([
        MicrosoftSQLServerSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    IBMDb2Settings: Type.Optional(
      Type.Intersect([
        IBMDb2SettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    DocDbSettings: Type.Optional(
      Type.Intersect([
        DocDbSettingsSchema,
        Type.Any({
          description:
            'Settings in JSON format for the source DocumentDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DocumentDB.html"> Using DocumentDB as a Target for Database Migration Service </a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
    RedisSettings: Type.Optional(
      Type.Intersect([
        RedisSettingsSchema,
        Type.Any({ description: 'Settings in JSON format for the Redis target endpoint.' }),
      ]),
    ),
    ExactSettings: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            '<p>If this attribute is Y, the current call to <code>ModifyEndpoint</code> replaces all existing endpoint settings with the exact settings that you specify in this call. If this attribute is N, the current call to <code>ModifyEndpoint</code> does two things: </p> <ul> <li> <p>It replaces any endpoint settings that already exist with new values, for settings with the same names.</p> </li> <li> <p>It creates new endpoint settings that you specify in the call, for settings with different names. </p> </li> </ul> <p>For example, if you call <code>create-endpoint ... --endpoint-settings \'{"a":1}\' ...</code>, the endpoint has the following endpoint settings: <code>\'{"a":1}\'</code>. If you then call <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' ...</code> for the same endpoint, the endpoint has the following settings: <code>\'{"a":1,"b":2}\'</code>. </p> <p>However, suppose that you follow this with a call to <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' --exact-settings ...</code> for that same endpoint again. Then the endpoint has the following settings: <code>\'{"b":2}\'</code>. All existing settings are replaced with the exact settings that you specify. </p>',
        }),
      ]),
    ),
    GcpMySQLSettings: Type.Optional(
      Type.Intersect([
        GcpMySQLSettingsSchema,
        Type.Any({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      ]),
    ),
  },
  { ref: 'ModifyEndpointMessage', description: '<p/>' },
)

export type ModifyEndpointMessage = Static<typeof ModifyEndpointMessageSchema>

export const ModifyEventSubscriptionResponseSchema = Type.Object(
  {
    EventSubscription: Type.Optional(
      Type.Intersect([
        EventSubscriptionSchema,
        Type.Any({ description: 'The modified event subscription.' }),
      ]),
    ),
  },
  { ref: 'ModifyEventSubscriptionResponse', description: '<p/>' },
)

export type ModifyEventSubscriptionResponse = Static<typeof ModifyEventSubscriptionResponseSchema>

export const ModifyEventSubscriptionMessageSchema = Type.Object(
  {
    SubscriptionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the DMS event notification subscription to be modified.',
      }),
    ]),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The type of DMS resource that generates the events you want to subscribe to. </p> <p>Valid values: replication-instance | replication-task</p>',
        }),
      ]),
    ),
    EventCategories: Type.Optional(
      Type.Intersect([
        EventCategoriesListSchema,
        Type.Any({
          description:
            ' A list of event categories for a source type that you want to subscribe to. Use the <code>DescribeEventCategories</code> action to see a list of event categories. ',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description: ' A Boolean value; set to <b>true</b> to activate the subscription. ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyEventSubscriptionMessage', description: '<p/>' },
)

export type ModifyEventSubscriptionMessage = Static<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyReplicationInstanceResponseSchema = Type.Object(
  {
    ReplicationInstance: Type.Optional(
      Type.Intersect([
        ReplicationInstanceSchema,
        Type.Any({ description: 'The modified replication instance.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyReplicationInstanceResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationInstance: {
          AllocatedStorage: 5,
          AutoMinorVersionUpgrade: true,
          EngineVersion: '1.5.0',
          KmsKeyId: 'arn:aws:kms:us-east-1:123456789012:key/4c1731d6-5435-ed4d-be13-d53411a7cfbd',
          PendingModifiedValues: {},
          PreferredMaintenanceWindow: 'sun:06:00-sun:14:00',
          PubliclyAccessible: true,
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationInstanceClass: 'dms.t2.micro',
          ReplicationInstanceIdentifier: 'test-rep-1',
          ReplicationInstanceStatus: 'available',
          ReplicationSubnetGroup: {
            ReplicationSubnetGroupDescription: 'default',
            ReplicationSubnetGroupIdentifier: 'default',
            SubnetGroupStatus: 'Complete',
            Subnets: [
              {
                SubnetAvailabilityZone: { Name: 'us-east-1d' },
                SubnetIdentifier: 'subnet-f6dd91af',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1b' },
                SubnetIdentifier: 'subnet-3605751d',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1c' },
                SubnetIdentifier: 'subnet-c2daefb5',
                SubnetStatus: 'Active',
              },
              {
                SubnetAvailabilityZone: { Name: 'us-east-1e' },
                SubnetIdentifier: 'subnet-85e90cb8',
                SubnetStatus: 'Active',
              },
            ],
            VpcId: 'vpc-6741a603',
          },
        },
      },
    ],
  },
)

export type ModifyReplicationInstanceResponse = Static<
  typeof ModifyReplicationInstanceResponseSchema
>

export const ModifyReplicationInstanceMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
    AllocatedStorage: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The amount of storage (in gigabytes) to be allocated for the replication instance.',
        }),
      ]),
    ),
    ApplyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the changes should be applied immediately or during the next maintenance window.',
        }),
      ]),
    ),
    ReplicationInstanceClass: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        }),
      ]),
    ),
    VpcSecurityGroupIds: Type.Optional(
      Type.Intersect([
        VpcSecurityGroupIdListSchema,
        Type.Any({
          description:
            ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter does not result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>',
        }),
      ]),
    ),
    MultiAZ: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The engine version number of the replication instance.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    AllowMajorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates that major version upgrades are allowed. Changing this parameter does not result in an outage, and the change is asynchronously applied as soon as possible.</p> <p>This parameter must be set to <code>true</code> when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the replication instance's current version.</p>",
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "<p>A value that indicates that minor version upgrades are applied automatically to the replication instance during the maintenance window. Changing this parameter doesn't result in an outage, except in the case described following. The change is asynchronously applied as soon as possible. </p> <p>An outage does result if these factors apply: </p> <ul> <li> <p>This parameter is set to <code>true</code> during the maintenance window.</p> </li> <li> <p>A newer minor version is available. </p> </li> <li> <p>DMS has enabled automatic patching for the given engine version. </p> </li> </ul> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you modify a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you modify a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter.</p>",
        }),
      ]),
    ),
    ReplicationInstanceIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The replication instance identifier. This parameter is stored as a lowercase string.',
        }),
      ]),
    ),
    NetworkType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyReplicationInstanceMessage', description: '<p/>' },
)

export type ModifyReplicationInstanceMessage = Static<typeof ModifyReplicationInstanceMessageSchema>

export const UpgradeDependencyFailureFaultSchema = Type.Any({
  ref: 'UpgradeDependencyFailureFault',
})

export type UpgradeDependencyFailureFault = Static<typeof UpgradeDependencyFailureFaultSchema>

export const ModifyReplicationSubnetGroupResponseSchema = Type.Object(
  {
    ReplicationSubnetGroup: Type.Optional(
      Type.Intersect([
        ReplicationSubnetGroupSchema,
        Type.Any({ description: 'The modified replication subnet group.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyReplicationSubnetGroupResponse',
    description: '<p/>',
    examples: [{ ReplicationSubnetGroup: {} }],
  },
)

export type ModifyReplicationSubnetGroupResponse = Static<
  typeof ModifyReplicationSubnetGroupResponseSchema
>

export const ModifyReplicationSubnetGroupMessageSchema = Type.Object(
  {
    ReplicationSubnetGroupIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the replication instance subnet group.' }),
    ]),
    ReplicationSubnetGroupDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description for the replication instance subnet group.' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'A list of subnet IDs.' }),
    ]),
  },
  { ref: 'ModifyReplicationSubnetGroupMessage', description: '<p/>' },
)

export type ModifyReplicationSubnetGroupMessage = Static<
  typeof ModifyReplicationSubnetGroupMessageSchema
>

export const SubnetAlreadyInUseSchema = Type.Any({ ref: 'SubnetAlreadyInUse' })

export type SubnetAlreadyInUse = Static<typeof SubnetAlreadyInUseSchema>

export const ModifyReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The replication task that was modified.' }),
      ]),
    ),
  },
  { ref: 'ModifyReplicationTaskResponse', description: '<p/>' },
)

export type ModifyReplicationTaskResponse = Static<typeof ModifyReplicationTaskResponseSchema>

export const ModifyReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
    ]),
    ReplicationTaskIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The replication task identifier.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
      ]),
    ),
    MigrationType: Type.Optional(
      Type.Intersect([
        MigrationTypeValueSchema,
        Type.Any({
          description:
            'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
        }),
      ]),
    ),
    TableMappings: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'When using the CLI or boto3, provide the path of the JSON file that contains the table mappings. Precede the path with <code>file://</code>. For example, <code>--table-mappings file://mappingfile.json</code>. When working with the DMS API, provide the JSON as the parameter value. ',
        }),
      ]),
    ),
    ReplicationTaskSettings: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'JSON file that contains settings for the task, such as task metadata settings.',
        }),
      ]),
    ),
    CdcStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
        }),
      ]),
    ),
    CdcStartPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
        }),
      ]),
    ),
    CdcStopPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
        }),
      ]),
    ),
    TaskData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
      ]),
    ),
  },
  { ref: 'ModifyReplicationTaskMessage', description: '<p/>' },
)

export type ModifyReplicationTaskMessage = Static<typeof ModifyReplicationTaskMessageSchema>

export const MoveReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The replication task that was moved.' }),
      ]),
    ),
  },
  { ref: 'MoveReplicationTaskResponse', description: '<p/>' },
)

export type MoveReplicationTaskResponse = Static<typeof MoveReplicationTaskResponseSchema>

export const MoveReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the task that you want to move.',
      }),
    ]),
    TargetReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The ARN of the replication instance where you want to move the task to.',
      }),
    ]),
  },
  { ref: 'MoveReplicationTaskMessage', description: '<p/>' },
)

export type MoveReplicationTaskMessage = Static<typeof MoveReplicationTaskMessageSchema>

export const RebootReplicationInstanceResponseSchema = Type.Object(
  {
    ReplicationInstance: Type.Optional(
      Type.Intersect([
        ReplicationInstanceSchema,
        Type.Any({ description: 'The replication instance that is being rebooted. ' }),
      ]),
    ),
  },
  { ref: 'RebootReplicationInstanceResponse' },
)

export type RebootReplicationInstanceResponse = Static<
  typeof RebootReplicationInstanceResponseSchema
>

export const RebootReplicationInstanceMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
    ForceFailover: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "If this parameter is <code>true</code>, the reboot is conducted through a Multi-AZ failover. If the instance isn't configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        }),
      ]),
    ),
    ForcePlannedFailover: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            "If this parameter is <code>true</code>, the reboot is conducted through a planned Multi-AZ failover where resources are released and cleaned up prior to conducting the failover. If the instance isn''t configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        }),
      ]),
    ),
  },
  { ref: 'RebootReplicationInstanceMessage' },
)

export type RebootReplicationInstanceMessage = Static<typeof RebootReplicationInstanceMessageSchema>

export const RefreshSchemasResponseSchema = Type.Object(
  {
    RefreshSchemasStatus: Type.Optional(
      Type.Intersect([
        RefreshSchemasStatusSchema,
        Type.Any({ description: 'The status of the refreshed schema.' }),
      ]),
    ),
  },
  { ref: 'RefreshSchemasResponse', description: '<p/>', examples: [{ RefreshSchemasStatus: {} }] },
)

export type RefreshSchemasResponse = Static<typeof RefreshSchemasResponseSchema>

export const RefreshSchemasMessageSchema = Type.Object(
  {
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
  },
  { ref: 'RefreshSchemasMessage', description: '<p/>' },
)

export type RefreshSchemasMessage = Static<typeof RefreshSchemasMessageSchema>

export const ReloadTablesResponseSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
      ]),
    ),
  },
  { ref: 'ReloadTablesResponse' },
)

export type ReloadTablesResponse = Static<typeof ReloadTablesResponseSchema>

export const TableToReloadSchema = Type.Object(
  {
    SchemaName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The schema name of the table to be reloaded.' }),
    ]),
    TableName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The table name of the table to be reloaded.' }),
    ]),
  },
  {
    ref: 'TableToReload',
    description: 'Provides the name of the schema and table to be reloaded.',
  },
)

export type TableToReload = Static<typeof TableToReloadSchema>

export const TableListToReloadSchema = Type.Array(TableToReloadSchema, { ref: 'TableListToReload' })

export type TableListToReload = Static<typeof TableListToReloadSchema>

export const ReloadOptionValueSchema = Type.Union(
  [Type.Literal('data-reload'), Type.Literal('validate-only')],
  { ref: 'ReloadOptionValue' },
)

export type ReloadOptionValue = Static<typeof ReloadOptionValueSchema>

export const ReloadTablesMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
    ]),
    TablesToReload: Type.Intersect([
      TableListToReloadSchema,
      Type.Any({ description: 'The name and schema of the table to be reloaded. ' }),
    ]),
    ReloadOption: Type.Optional(
      Type.Intersect([
        ReloadOptionValueSchema,
        Type.Any({
          description:
            '<p>Options for reload. Specify <code>data-reload</code> to reload the data and re-validate it if validation is enabled. Specify <code>validate-only</code> to re-validate the table. This option applies only when validation is enabled for the task. </p> <p>Valid values: data-reload, validate-only</p> <p>Default value is data-reload.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ReloadTablesMessage' },
)

export type ReloadTablesMessage = Static<typeof ReloadTablesMessageSchema>

export const RemoveTagsFromResourceResponseSchema = Type.Object(
  {},
  { ref: 'RemoveTagsFromResourceResponse', description: '<p/>', examples: [{}] },
)

export type RemoveTagsFromResourceResponse = Static<typeof RemoveTagsFromResourceResponseSchema>

export const KeyListSchema = Type.Array(StringSchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const RemoveTagsFromResourceMessageSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon Resource Name (ARN).',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({ description: 'The tag key (name) of the tag to be removed.' }),
    ]),
  },
  {
    ref: 'RemoveTagsFromResourceMessage',
    description: 'Removes one or more tags from an DMS resource.',
  },
)

export type RemoveTagsFromResourceMessage = Static<typeof RemoveTagsFromResourceMessageSchema>

export const RunFleetAdvisorLsaAnalysisResponseSchema = Type.Object(
  {
    LsaAnalysisId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the LSA analysis run.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The status of the LSA analysis, for example <code>COMPLETED</code>.',
        }),
      ]),
    ),
  },
  { ref: 'RunFleetAdvisorLsaAnalysisResponse' },
)

export type RunFleetAdvisorLsaAnalysisResponse = Static<
  typeof RunFleetAdvisorLsaAnalysisResponseSchema
>

export const StartRecommendationsRequestSchema = Type.Object(
  {
    DatabaseId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the source database to analyze and provide recommendations for.',
      }),
    ]),
    Settings: Type.Intersect([
      RecommendationSettingsSchema,
      Type.Any({
        description:
          'The settings in JSON format that Fleet Advisor uses to determine target engine recommendations. These parameters include target instance sizing and availability and durability settings. For target instance sizing, Fleet Advisor supports the following two options: total capacity and resource utilization. For availability and durability, Fleet Advisor supports the following two options: production (Multi-AZ deployments) and Dev/Test (Single-AZ deployments).',
      }),
    ]),
  },
  { ref: 'StartRecommendationsRequest' },
)

export type StartRecommendationsRequest = Static<typeof StartRecommendationsRequestSchema>

export const StartReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The replication task started.' }),
      ]),
    ),
  },
  {
    ref: 'StartReplicationTaskResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationTask: {
          MigrationType: 'full-load',
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
          ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
          ReplicationTaskIdentifier: 'task1',
          ReplicationTaskSettings:
            '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
          SourceEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
          Status: 'creating',
          TableMappings: 'file://mappingfile.json',
          TargetEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
        },
      },
    ],
  },
)

export type StartReplicationTaskResponse = Static<typeof StartReplicationTaskResponseSchema>

export const StartReplicationTaskTypeValueSchema = Type.Union(
  [
    Type.Literal('start-replication'),
    Type.Literal('resume-processing'),
    Type.Literal('reload-target'),
  ],
  { ref: 'StartReplicationTaskTypeValue' },
)

export type StartReplicationTaskTypeValue = Static<typeof StartReplicationTaskTypeValueSchema>

export const StartReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the replication task to be started.',
      }),
    ]),
    StartReplicationTaskType: Type.Intersect([
      StartReplicationTaskTypeValueSchema,
      Type.Any({
        description:
          "<p>The type of replication task to start.</p> <p>When the migration type is <code>full-load</code> or <code>full-load-and-cdc</code>, the only valid value for the first run of the task is <code>start-replication</code>. This option will start the migration.</p> <p>You can also use <a>ReloadTables</a> to reload specific tables that failed during migration instead of restarting the task.</p> <p>The <code>resume-processing</code> option isn't applicable for a full-load task, because you can't resume partially loaded tables during the full load phase.</p> <p>For a <code>full-load-and-cdc</code> task, DMS migrates table data, and then applies data changes that occur on the source. To load all the tables again, and start capturing source changes, use <code>reload-target</code>. Otherwise use <code>resume-processing</code>, to replicate the changes from the last stop position.</p>",
      }),
    ]),
    CdcStartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
        }),
      ]),
    ),
    CdcStartPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
        }),
      ]),
    ),
    CdcStopPosition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartReplicationTaskMessage', description: '<p/>' },
)

export type StartReplicationTaskMessage = Static<typeof StartReplicationTaskMessageSchema>

export const StartReplicationTaskAssessmentResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: ' The assessed replication task. ' }),
      ]),
    ),
  },
  { ref: 'StartReplicationTaskAssessmentResponse', description: '<p/>' },
)

export type StartReplicationTaskAssessmentResponse = Static<
  typeof StartReplicationTaskAssessmentResponseSchema
>

export const StartReplicationTaskAssessmentMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) of the replication task. ' }),
    ]),
  },
  { ref: 'StartReplicationTaskAssessmentMessage', description: '<p/>' },
)

export type StartReplicationTaskAssessmentMessage = Static<
  typeof StartReplicationTaskAssessmentMessageSchema
>

export const StartReplicationTaskAssessmentRunResponseSchema = Type.Object(
  {
    ReplicationTaskAssessmentRun: Type.Optional(
      Type.Intersect([
        ReplicationTaskAssessmentRunSchema,
        Type.Any({ description: 'The premigration assessment run that was started.' }),
      ]),
    ),
  },
  { ref: 'StartReplicationTaskAssessmentRunResponse', description: '<p/>' },
)

export type StartReplicationTaskAssessmentRunResponse = Static<
  typeof StartReplicationTaskAssessmentRunResponseSchema
>

export const IncludeTestListSchema = Type.Array(StringSchema, { ref: 'IncludeTestList' })

export type IncludeTestList = Static<typeof IncludeTestListSchema>

export const ExcludeTestListSchema = Type.Array(StringSchema, { ref: 'ExcludeTestList' })

export type ExcludeTestList = Static<typeof ExcludeTestListSchema>

export const StartReplicationTaskAssessmentRunMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the migration task associated with the premigration assessment run that you want to start.',
      }),
    ]),
    ServiceAccessRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'ARN of the service role needed to start the assessment run. The role must allow the <code>iam:PassRole</code> action.',
      }),
    ]),
    ResultLocationBucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon S3 bucket where you want DMS to store the results of this assessment run.',
      }),
    ]),
    ResultLocationFolder: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment run.',
        }),
      ]),
    ),
    ResultEncryptionMode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Encryption mode that you can specify to encrypt the results of this assessment run. If you don\'t specify this request parameter, DMS stores the assessment run results without encryption. You can specify one of the options following:</p> <ul> <li> <p> <code>"SSE_S3"</code> – The server-side encryption provided as a default by Amazon S3.</p> </li> <li> <p> <code>"SSE_KMS"</code> – Key Management Service (KMS) encryption. This encryption can use either a custom KMS encryption key that you specify or the default KMS encryption key that DMS provides.</p> </li> </ul>',
        }),
      ]),
    ),
    ResultKmsKeyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ARN of a custom KMS encryption key that you specify when you set <code>ResultEncryptionMode</code> to <code>"SSE_KMS</code>".',
        }),
      ]),
    ),
    AssessmentRunName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Unique name to identify the assessment run.' }),
    ]),
    IncludeOnly: Type.Optional(
      Type.Intersect([
        IncludeTestListSchema,
        Type.Any({
          description:
            "<p>Space-separated list of names for specific individual assessments that you want to include. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>IncludeOnly</code> if you also set a value for <code>Exclude</code> in the API operation. </p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
        }),
      ]),
    ),
    Exclude: Type.Optional(
      Type.Intersect([
        ExcludeTestListSchema,
        Type.Any({
          description:
            "<p>Space-separated list of names for specific individual assessments that you want to exclude. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>Exclude</code> if you also set a value for <code>IncludeOnly</code> in the API operation.</p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'StartReplicationTaskAssessmentRunMessage', description: '<p/>' },
)

export type StartReplicationTaskAssessmentRunMessage = Static<
  typeof StartReplicationTaskAssessmentRunMessageSchema
>

export const KMSFaultSchema = Type.Any({ ref: 'KMSFault' })

export type KMSFault = Static<typeof KMSFaultSchema>

export const StopReplicationTaskResponseSchema = Type.Object(
  {
    ReplicationTask: Type.Optional(
      Type.Intersect([
        ReplicationTaskSchema,
        Type.Any({ description: 'The replication task stopped.' }),
      ]),
    ),
  },
  {
    ref: 'StopReplicationTaskResponse',
    description: '<p/>',
    examples: [
      {
        ReplicationTask: {
          MigrationType: 'full-load',
          ReplicationInstanceArn:
            'arn:aws:dms:us-east-1:123456789012:rep:6UTDJGBOUS3VI3SUWA66XFJCJQ',
          ReplicationTaskArn: 'arn:aws:dms:us-east-1:123456789012:task:OEAMB3NXSTZ6LFYZFEPPBBXPYM',
          ReplicationTaskCreationDate: '2016-12-14T18:25:43Z',
          ReplicationTaskIdentifier: 'task1',
          ReplicationTaskSettings:
            '{"TargetMetadata":{"TargetSchema":"","SupportLobs":true,"FullLobMode":true,"LobChunkSize":64,"LimitedSizeLobMode":false,"LobMaxSize":0},"FullLoadSettings":{"FullLoadEnabled":true,"ApplyChangesEnabled":false,"TargetTablePrepMode":"DROP_AND_CREATE","CreatePkAfterFullLoad":false,"StopTaskCachedChangesApplied":false,"StopTaskCachedChangesNotApplied":false,"ResumeEnabled":false,"ResumeMinTableSize":100000,"ResumeOnlyClusteredPKTables":true,"MaxFullLoadSubTasks":8,"TransactionConsistencyTimeout":600,"CommitRate":10000},"Logging":{"EnableLogging":false}}',
          SourceEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ZW5UAN6P4E77EC7YWHK4RZZ3BE',
          Status: 'creating',
          TableMappings: 'file://mappingfile.json',
          TargetEndpointArn:
            'arn:aws:dms:us-east-1:123456789012:endpoint:ASXWXJZLNWNT5HTWCGV2BUJQ7E',
        },
      },
    ],
  },
)

export type StopReplicationTaskResponse = Static<typeof StopReplicationTaskResponseSchema>

export const StopReplicationTaskMessageSchema = Type.Object(
  {
    ReplicationTaskArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name(ARN) of the replication task to be stopped.',
      }),
    ]),
  },
  { ref: 'StopReplicationTaskMessage', description: '<p/>' },
)

export type StopReplicationTaskMessage = Static<typeof StopReplicationTaskMessageSchema>

export const TestConnectionResponseSchema = Type.Object(
  {
    Connection: Type.Optional(
      Type.Intersect([ConnectionSchema, Type.Any({ description: 'The connection tested.' })]),
    ),
  },
  { ref: 'TestConnectionResponse', description: '<p/>', examples: [{ Connection: {} }] },
)

export type TestConnectionResponse = Static<typeof TestConnectionResponseSchema>

export const TestConnectionMessageSchema = Type.Object(
  {
    ReplicationInstanceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ]),
    EndpointArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
      }),
    ]),
  },
  { ref: 'TestConnectionMessage', description: '<p/>' },
)

export type TestConnectionMessage = Static<typeof TestConnectionMessageSchema>

export const UpdateSubscriptionsToEventBridgeResponseSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A string that indicates how many event subscriptions were migrated and how many remain to be migrated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSubscriptionsToEventBridgeResponse', description: '<p/>' },
)

export type UpdateSubscriptionsToEventBridgeResponse = Static<
  typeof UpdateSubscriptionsToEventBridgeResponseSchema
>

export const UpdateSubscriptionsToEventBridgeMessageSchema = Type.Object(
  {
    ForceMove: Type.Optional(
      Type.Intersect([
        BooleanOptionalSchema,
        Type.Any({
          description:
            'When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no matter what your replication instance version is. If not set or set to false, this operation runs only when all your replication instances are from DMS version 3.4.6 or higher. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSubscriptionsToEventBridgeMessage', description: '<p/>' },
)

export type UpdateSubscriptionsToEventBridgeMessage = Static<
  typeof UpdateSubscriptionsToEventBridgeMessageSchema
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
