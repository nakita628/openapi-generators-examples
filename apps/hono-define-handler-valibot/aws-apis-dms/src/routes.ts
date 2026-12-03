import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddTagsToResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
  v.metadata({ examples: [{}] }),
)

export type AddTagsToResourceResponse = v.InferOutput<typeof AddTagsToResourceResponseSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key is the required name of the tag. The string value can be 1-128 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value is the optional value of the tag. The string value can be 1-256 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          ),
        ),
      ]),
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the resource for which the tag is created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A user-defined key-value pair that describes metadata added to an DMS resource and that is used by operations such as the following:</p> <ul> <li> <p> <code>AddTagsToResource</code> </p> </li> <li> <p> <code>ListTagsForResource</code> </p> </li> <li> <p> <code>RemoveTagsFromResource</code> </p> </li> </ul>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToResourceMessageSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Identifies the DMS resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN).</p> <p>For DMS, you can tag a replication instance, an endpoint, or a replication task.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('One or more tags to be assigned to the resource.')),
    ]),
  }),
  v.description('Associates a set of tags with an DMS resource.'),
)

export type AddTagsToResourceMessage = v.InferOutput<typeof AddTagsToResourceMessageSchema>

export const ResourceNotFoundFaultSchema = v.any()

export type ResourceNotFoundFault = v.InferOutput<typeof ResourceNotFoundFaultSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const PendingMaintenanceActionSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of pending maintenance action that is available for the resource.',
          ),
        ),
      ]),
      AutoAppliedAfterDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date of the maintenance window when the action is to be applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
          ),
        ),
      ]),
      ForcedApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the maintenance action will be automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
          ),
        ),
      ]),
      OptInStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The type of opt-in request that has been received for the resource.'),
        ),
      ]),
      CurrentApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The effective date when the pending maintenance action will be applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API operation, and also the <code>AutoAppliedAfterDate</code> and <code>ForcedApplyDate</code> parameter values. This value is blank if an opt-in request has not been received and nothing has been specified for <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A description providing more detail about the maintenance action.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a maintenance action pending for an DMS resource, including when and how it will be applied. This data type is a response element to the <code>DescribePendingMaintenanceActions</code> operation.',
  ),
)

export type PendingMaintenanceAction = v.InferOutput<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = v.array(PendingMaintenanceActionSchema)

export type PendingMaintenanceActionDetails = v.InferOutput<
  typeof PendingMaintenanceActionDetailsSchema
>

export const ResourcePendingMaintenanceActionsSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.AWS.ARN.html"> Constructing an Amazon Resource Name (ARN) for DMS</a> in the DMS documentation.',
          ),
        ),
      ]),
      PendingMaintenanceActionDetails: v.intersect([
        PendingMaintenanceActionDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information about the pending maintenance action.'),
        ),
      ]),
    }),
  ),
  v.description('Identifies an DMS resource and any pending actions for it.'),
)

export type ResourcePendingMaintenanceActions = v.InferOutput<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourcePendingMaintenanceActions: v.intersect([
        ResourcePendingMaintenanceActionsSchema,
        v.pipe(
          v.any(),
          v.description('The DMS resource that the pending maintenance action will be applied to.'),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ApplyPendingMaintenanceActionResponse = v.InferOutput<
  typeof ApplyPendingMaintenanceActionResponseSchema
>

export const ApplyPendingMaintenanceActionMessageSchema = v.pipe(
  v.object({
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to.',
        ),
      ),
    ]),
    ApplyAction: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>os-upgrade</code>, <code>system-update</code>, <code>db-upgrade</code> </p>',
        ),
      ),
    ]),
    OptInType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo an opt-in request of type <code>immediate</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type ApplyPendingMaintenanceActionMessage = v.InferOutput<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const BatchStartRecommendationsErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the source database.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The information about the error.')),
      ]),
      Code: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code of an error that occurred during the analysis of the source database.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the errors that occurred during the analysis of the source database.',
  ),
)

export type BatchStartRecommendationsErrorEntry = v.InferOutput<
  typeof BatchStartRecommendationsErrorEntrySchema
>

export const BatchStartRecommendationsErrorEntryListSchema = v.array(
  BatchStartRecommendationsErrorEntrySchema,
)

export type BatchStartRecommendationsErrorEntryList = v.InferOutput<
  typeof BatchStartRecommendationsErrorEntryListSchema
>

export const BatchStartRecommendationsResponseSchema = v.partial(
  v.object({
    ErrorEntries: v.intersect([
      BatchStartRecommendationsErrorEntryListSchema,
      v.pipe(
        v.any(),
        v.description('A list with error details about the analysis of each source database.'),
      ),
    ]),
  }),
)

export type BatchStartRecommendationsResponse = v.InferOutput<
  typeof BatchStartRecommendationsResponseSchema
>

export const RecommendationSettingsSchema = v.pipe(
  v.object({
    InstanceSizingType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The size of your target instance. Fleet Advisor calculates this value based on your data collection type, such as total capacity and resource utilization. Valid values include <code>"total-capacity"</code> and <code>"utilization"</code>.',
        ),
      ),
    ]),
    WorkloadType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The deployment option for your target engine. For production databases, Fleet Advisor chooses Multi-AZ deployment. For development or test databases, Fleet Advisor chooses Single-AZ deployment. Valid values include <code>"development"</code> and <code>"production"</code>.',
        ),
      ),
    ]),
  }),
  v.description('Provides information about the required target engine settings.'),
)

export type RecommendationSettings = v.InferOutput<typeof RecommendationSettingsSchema>

export const StartRecommendationsRequestEntrySchema = v.pipe(
  v.object({
    DatabaseId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the source database.')),
    ]),
    Settings: v.intersect([
      RecommendationSettingsSchema,
      v.pipe(v.any(), v.description('The required target engine settings.')),
    ]),
  }),
  v.description(
    'Provides information about the source database to analyze and provide target recommendations according to the specified requirements.',
  ),
)

export type StartRecommendationsRequestEntry = v.InferOutput<
  typeof StartRecommendationsRequestEntrySchema
>

export const StartRecommendationsRequestEntryListSchema = v.array(
  StartRecommendationsRequestEntrySchema,
)

export type StartRecommendationsRequestEntryList = v.InferOutput<
  typeof StartRecommendationsRequestEntryListSchema
>

export const BatchStartRecommendationsRequestSchema = v.partial(
  v.object({
    Data: v.intersect([
      StartRecommendationsRequestEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides information about source databases to analyze. After this analysis, Fleet Advisor recommends target engines for each source database.',
        ),
      ),
    ]),
  }),
)

export type BatchStartRecommendationsRequest = v.InferOutput<
  typeof BatchStartRecommendationsRequestSchema
>

export const InvalidResourceStateFaultSchema = v.any()

export type InvalidResourceStateFault = v.InferOutput<typeof InvalidResourceStateFaultSchema>

export const AccessDeniedFaultSchema = v.any()

export type AccessDeniedFault = v.InferOutput<typeof AccessDeniedFaultSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ReplicationTaskAssessmentRunProgressSchema = v.pipe(
  v.partial(
    v.object({
      IndividualAssessmentCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of individual assessments that are specified to run.'),
        ),
      ]),
      IndividualAssessmentCompletedCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of individual assessments that have completed, successfully or not.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The progress values reported by the <code>AssessmentProgress</code> response element.',
  ),
)

export type ReplicationTaskAssessmentRunProgress = v.InferOutput<
  typeof ReplicationTaskAssessmentRunProgressSchema
>

export const ReplicationTaskAssessmentRunSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskAssessmentRunArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of this assessment run.')),
      ]),
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the migration task associated with this premigration assessment run.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Assessment run status. </p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelling"</code> – The assessment run was canceled by the <code>CancelReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"deleting"</code> – The assessment run was deleted by the <code>DeleteReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"failed"</code> – At least one individual assessment completed with a <code>failed</code> status.</p> </li> <li> <p> <code>"error-provisioning"</code> – An internal error occurred while resources were provisioned (during <code>provisioning</code> status).</p> </li> <li> <p> <code>"error-executing"</code> – An internal error occurred while individual assessments ran (during <code>running</code> status).</p> </li> <li> <p> <code>"invalid state"</code> – The assessment run is in an unknown state.</p> </li> <li> <p> <code>"passed"</code> – All individual assessments have completed, and none has a <code>failed</code> status.</p> </li> <li> <p> <code>"provisioning"</code> – Resources required to run individual assessments are being provisioned.</p> </li> <li> <p> <code>"running"</code> – Individual assessments are being run.</p> </li> <li> <p> <code>"starting"</code> – The assessment run is starting, but resources are not yet being provisioned for individual assessments.</p> </li> </ul>',
          ),
        ),
      ]),
      ReplicationTaskAssessmentRunCreationDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date on which the assessment run was created using the <code>StartReplicationTaskAssessmentRun</code> operation.',
          ),
        ),
      ]),
      AssessmentProgress: v.intersect([
        ReplicationTaskAssessmentRunProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indication of the completion progress for the individual assessments specified to run.',
          ),
        ),
      ]),
      LastFailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Last message generated by an individual assessment failure.'),
        ),
      ]),
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the service role used to start the assessment run using the <code>StartReplicationTaskAssessmentRun</code> operation. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
      ResultLocationBucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Amazon S3 bucket where DMS stores the results of this assessment run.'),
        ),
      ]),
      ResultLocationFolder: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Folder in an Amazon S3 bucket where DMS stores the results of this assessment run.',
          ),
        ),
      ]),
      ResultEncryptionMode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Encryption mode used to encrypt the assessment run results.'),
        ),
      ]),
      ResultKmsKeyArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the KMS encryption key used to encrypt the assessment run results.',
          ),
        ),
      ]),
      AssessmentRunName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique name of the assessment run.')),
      ]),
    }),
  ),
  v.description(
    '<p>Provides information that describes a premigration assessment run that you have started using the <code>StartReplicationTaskAssessmentRun</code> operation.</p> <p>Some of the information appears based on other operations that can return the <code>ReplicationTaskAssessmentRun</code> object.</p>',
  ),
)

export type ReplicationTaskAssessmentRun = v.InferOutput<typeof ReplicationTaskAssessmentRunSchema>

export const CancelReplicationTaskAssessmentRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskAssessmentRun: v.intersect([
        ReplicationTaskAssessmentRunSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ReplicationTaskAssessmentRun</code> object for the canceled assessment run.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type CancelReplicationTaskAssessmentRunResponse = v.InferOutput<
  typeof CancelReplicationTaskAssessmentRunResponseSchema
>

export const CancelReplicationTaskAssessmentRunMessageSchema = v.pipe(
  v.object({
    ReplicationTaskAssessmentRunArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the premigration assessment run to be canceled.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type CancelReplicationTaskAssessmentRunMessage = v.InferOutput<
  typeof CancelReplicationTaskAssessmentRunMessageSchema
>

export const ReplicationEndpointTypeValueSchema = v.picklist(['source', 'target'])

export type ReplicationEndpointTypeValue = v.InferOutput<typeof ReplicationEndpointTypeValueSchema>

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptional = v.InferOutput<typeof IntegerOptionalSchema>

export const DmsSslModeValueSchema = v.picklist(['none', 'require', 'verify-ca', 'verify-full'])

export type DmsSslModeValue = v.InferOutput<typeof DmsSslModeValueSchema>

export const DynamoDbSettingsSchema = v.pipe(
  v.object({
    ServiceAccessRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to define an Amazon DynamoDB target endpoint.',
  ),
)

export type DynamoDbSettings = v.InferOutput<typeof DynamoDbSettingsSchema>

export const CompressionTypeValueSchema = v.picklist(['none', 'gzip'])

export type CompressionTypeValue = v.InferOutput<typeof CompressionTypeValueSchema>

export const EncryptionModeValueSchema = v.picklist(['sse-s3', 'sse-kms'])

export type EncryptionModeValue = v.InferOutput<typeof EncryptionModeValueSchema>

export const DataFormatValueSchema = v.picklist(['csv', 'parquet'])

export type DataFormatValue = v.InferOutput<typeof DataFormatValueSchema>

export const EncodingTypeValueSchema = v.picklist(['plain', 'plain-dictionary', 'rle-dictionary'])

export type EncodingTypeValue = v.InferOutput<typeof EncodingTypeValueSchema>

export const ParquetVersionValueSchema = v.picklist(['parquet-1-0', 'parquet-2-0'])

export type ParquetVersionValue = v.InferOutput<typeof ParquetVersionValueSchema>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptional = v.InferOutput<typeof BooleanOptionalSchema>

export const DatePartitionSequenceValueSchema = v.picklist([
  'YYYYMMDD',
  'YYYYMMDDHH',
  'YYYYMM',
  'MMYYYYDD',
  'DDMMYYYY',
])

export type DatePartitionSequenceValue = v.InferOutput<typeof DatePartitionSequenceValueSchema>

export const DatePartitionDelimiterValueSchema = v.picklist(['SLASH', 'UNDERSCORE', 'DASH', 'NONE'])

export type DatePartitionDelimiterValue = v.InferOutput<typeof DatePartitionDelimiterValueSchema>

export const CannedAclForObjectsValueSchema = v.picklist([
  'none',
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
  'aws-exec-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type CannedAclForObjectsValue = v.InferOutput<typeof CannedAclForObjectsValueSchema>

export const S3SettingsSchema = v.pipe(
  v.partial(
    v.object({
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action. It is a required parameter that enables DMS to write and read objects from an S3 bucket.',
          ),
        ),
      ]),
      ExternalTableDefinition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies how tables are defined in the S3 source files only. '),
        ),
      ]),
      CsvRowDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The delimiter used to separate rows in the .csv file for both source and target. The default is a carriage return (<code>\\n</code>). ',
          ),
        ),
      ]),
      CsvDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The delimiter used to separate columns in the .csv file for both source and target. The default is a comma. ',
          ),
        ),
      ]),
      BucketFolder: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " An optional parameter to set a folder name in the S3 bucket. If provided, tables are created in the path <code> <i>bucketFolder</i>/<i>schema_name</i>/<i>table_name</i>/</code>. If this parameter isn't specified, then the path used is <code> <i>schema_name</i>/<i>table_name</i>/</code>. ",
          ),
        ),
      ]),
      BucketName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the S3 bucket. ')),
      ]),
      CompressionType: v.intersect([
        CompressionTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional parameter to use GZIP to compress the target files. Set to GZIP to compress the target files. Either set this parameter to NONE (the default) or don't use it to leave the files uncompressed. This parameter applies to both .csv and .parquet file formats. ",
          ),
        ),
      ]),
      EncryptionMode: v.intersect([
        EncryptionModeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, you need an Identity and Access Management (IAM) role with permission to allow <code>"arn:aws:s3:::dms-*"</code> to use the following actions:</p> <ul> <li> <p> <code>s3:CreateBucket</code> </p> </li> <li> <p> <code>s3:ListBucket</code> </p> </li> <li> <p> <code>s3:DeleteBucket</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:GetObject</code> </p> </li> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:DeleteObject</code> </p> </li> <li> <p> <code>s3:GetObjectVersion</code> </p> </li> <li> <p> <code>s3:GetBucketPolicy</code> </p> </li> <li> <p> <code>s3:PutBucketPolicy</code> </p> </li> <li> <p> <code>s3:DeleteBucketPolicy</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ServerSideEncryptionKmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide the KMS key ID. The key that you use needs an attached policy that enables Identity and Access Management (IAM) user permissions and allows use of the key.</p> <p>Here is a CLI example: <code>aws dms create-endpoint --endpoint-identifier <i>value</i> --endpoint-type target --engine-name s3 --s3-settings ServiceAccessRoleArn=<i>value</i>,BucketFolder=<i>value</i>,BucketName=<i>value</i>,EncryptionMode=SSE_KMS,ServerSideEncryptionKmsKeyId=<i>value</i> </code> </p>',
          ),
        ),
      ]),
      DataFormat: v.intersect([
        DataFormatValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the data that you want to use for output. You can choose one of the following: </p> <ul> <li> <p> <code>csv</code> : This is a row-based file format with comma-separated values (.csv). </p> </li> <li> <p> <code>parquet</code> : Apache Parquet (.parquet) is a columnar storage file format that features efficient compression and provides faster query response. </p> </li> </ul>',
          ),
        ),
      ]),
      EncodingType: v.intersect([
        EncodingTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of encoding you are using: </p> <ul> <li> <p> <code>RLE_DICTIONARY</code> uses a combination of bit-packing and run-length encoding to store repeated values more efficiently. This is the default.</p> </li> <li> <p> <code>PLAIN</code> doesn't use encoding at all. Values are stored as they are.</p> </li> <li> <p> <code>PLAIN_DICTIONARY</code> builds a dictionary of the values encountered in a given column. The dictionary is stored in a dictionary page for each column chunk.</p> </li> </ul>",
          ),
        ),
      ]),
      DictPageSizeLimit: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size of an encoded dictionary page of a column. If the dictionary page exceeds this, this column is stored using an encoding type of <code>PLAIN</code>. This parameter defaults to 1024 * 1024 bytes (1 MiB), the maximum size of a dictionary page before it reverts to <code>PLAIN</code> encoding. This size is used for .parquet file format only. ',
          ),
        ),
      ]),
      RowGroupLength: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of rows in a row group. A smaller row group size provides faster reads. But as the number of row groups grows, the slower writes become. This parameter defaults to 10,000 rows. This number is used for .parquet file format only. </p> <p>If you choose a value larger than the maximum, <code>RowGroupLength</code> is set to the max row group length in bytes (64 * 1024 * 1024). </p>',
          ),
        ),
      ]),
      DataPageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of one data page in bytes. This parameter defaults to 1024 * 1024 bytes (1 MiB). This number is used for .parquet file format only. ',
          ),
        ),
      ]),
      ParquetVersion: v.intersect([
        ParquetVersionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the Apache Parquet format that you want to use: <code>parquet_1_0</code> (the default) or <code>parquet_2_0</code>.',
          ),
        ),
      ]),
      EnableStatistics: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that enables statistics for Parquet pages and row groups. Choose <code>true</code> to enable statistics, <code>false</code> to disable. Statistics include <code>NULL</code>, <code>DISTINCT</code>, <code>MAX</code>, and <code>MIN</code> values. This parameter defaults to <code>true</code>. This value is used for .parquet file format only.',
          ),
        ),
      ]),
      IncludeOpForFullLoad: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables a full load to write INSERT operations to the comma-separated value (.csv) output files only to indicate how the rows were added to the source database.</p> <note> <p>DMS supports the <code>IncludeOpForFullLoad</code> parameter in versions 3.1.4 and later.</p> </note> <p>For full load, records can only be inserted. By default (the <code>false</code> setting), no information is recorded in these output files for a full load to indicate that the rows were inserted at the source database. If <code>IncludeOpForFullLoad</code> is set to <code>true</code> or <code>y</code>, the INSERT is recorded as an I annotation in the first field of the .csv file. This allows the format of your target records from a full load to be consistent with the target records from a CDC load.</p> <note> <p>This setting works together with the <code>CdcInsertsOnly</code> and the <code>CdcInsertsAndUpdates</code> parameters for output to .csv files only. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> </note>',
          ),
        ),
      ]),
      CdcInsertsOnly: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables a change data capture (CDC) load to write only INSERT operations to .csv or columnar storage (.parquet) output files. By default (the <code>false</code> setting), the first field in a .csv or .parquet record contains the letter I (INSERT), U (UPDATE), or D (DELETE). These values indicate whether the row was inserted, updated, or deleted at the source database for a CDC load to the target.</p> <p>If <code>CdcInsertsOnly</code> is set to <code>true</code> or <code>y</code>, only INSERTs from the source database are migrated to the .csv or .parquet file. For .csv format only, how these INSERTs are recorded depends on the value of <code>IncludeOpForFullLoad</code>. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to I to indicate the INSERT operation at the source. If <code>IncludeOpForFullLoad</code> is set to <code>false</code>, every CDC record is written without a first field to indicate the INSERT operation at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the interaction described preceding between the <code>CdcInsertsOnly</code> and <code>IncludeOpForFullLoad</code> parameters in versions 3.1.4 and later. </p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
          ),
        ),
      ]),
      TimestampColumnName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that when nonblank causes DMS to add a column with timestamp information to the endpoint data for an Amazon S3 target.</p> <note> <p>DMS supports the <code>TimestampColumnName</code> parameter in versions 3.1.4 and later.</p> </note> <p>DMS includes an additional <code>STRING</code> column in the .csv or .parquet object files of your migrated data when you set <code>TimestampColumnName</code> to a nonblank value.</p> <p>For a full load, each row of this timestamp column contains a timestamp for when the data was transferred from the source to the target by DMS. </p> <p>For a change data capture (CDC) load, each row of the timestamp column contains the timestamp for the commit of that row in the source database.</p> <p>The string format for this timestamp column value is <code>yyyy-MM-dd HH:mm:ss.SSSSSS</code>. By default, the precision of this value is in microseconds. For a CDC load, the rounding of the precision depends on the commit timestamp supported by DMS for the source database.</p> <p>When the <code>AddColumnName</code> parameter is set to <code>true</code>, DMS also includes a name for the timestamp column that you set with <code>TimestampColumnName</code>.</p>',
          ),
        ),
      ]),
      ParquetTimestampInMillisecond: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that specifies the precision of any <code>TIMESTAMP</code> column values that are written to an Amazon S3 object file in .parquet format.</p> <note> <p>DMS supports the <code>ParquetTimestampInMillisecond</code> parameter in versions 3.1.4 and later.</p> </note> <p>When <code>ParquetTimestampInMillisecond</code> is set to <code>true</code> or <code>y</code>, DMS writes all <code>TIMESTAMP</code> columns in a .parquet formatted file with millisecond precision. Otherwise, DMS writes them with microsecond precision.</p> <p>Currently, Amazon Athena and Glue can handle only millisecond precision for <code>TIMESTAMP</code> values. Set this parameter to <code>true</code> for S3 endpoint object files that are .parquet formatted only if you plan to query or process the data with Athena or Glue.</p> <note> <p>DMS writes any <code>TIMESTAMP</code> column values written to an S3 file in .csv format with microsecond precision.</p> <p>Setting <code>ParquetTimestampInMillisecond</code> has no effect on the string format of the timestamp column value that is inserted by setting the <code>TimestampColumnName</code> parameter.</p> </note>',
          ),
        ),
      ]),
      CdcInsertsAndUpdates: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables a change data capture (CDC) load to write INSERT and UPDATE operations to .csv or .parquet (columnar storage) output files. The default setting is <code>false</code>, but when <code>CdcInsertsAndUpdates</code> is set to <code>true</code> or <code>y</code>, only INSERTs and UPDATEs from the source database are migrated to the .csv or .parquet file. </p> <p>For .csv file format only, how these INSERTs and UPDATEs are recorded depends on the value of the <code>IncludeOpForFullLoad</code> parameter. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to either <code>I</code> or <code>U</code> to indicate INSERT and UPDATE operations at the source. But if <code>IncludeOpForFullLoad</code> is set to <code>false</code>, CDC records are written without an indication of INSERT or UPDATE operations at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the use of the <code>CdcInsertsAndUpdates</code> parameter in versions 3.3.1 and later.</p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
          ),
        ),
      ]),
      DatePartitionEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, this parameter partitions S3 bucket folders based on transaction commit dates. The default value is <code>false</code>. For more information about date-based folder partitioning, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.DatePartitioning">Using date-based folder partitioning</a>.',
          ),
        ),
      ]),
      DatePartitionSequence: v.intersect([
        DatePartitionSequenceValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the sequence of the date format to use during folder partitioning. The default value is <code>YYYYMMDD</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
          ),
        ),
      ]),
      DatePartitionDelimiter: v.intersect([
        DatePartitionDelimiterValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a date separating delimiter to use during folder partitioning. The default value is <code>SLASH</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
          ),
        ),
      ]),
      UseCsvNoSupValue: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This setting applies if the S3 output files during a change data capture (CDC) load are written in .csv format. If set to <code>true</code> for columns not included in the supplemental log, DMS uses the value specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CsvNoSupValue"> <code>CsvNoSupValue</code> </a>. If not set or set to <code>false</code>, DMS uses the null value for these columns.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
          ),
        ),
      ]),
      CsvNoSupValue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This setting only applies if your Amazon S3 output files during a change data capture (CDC) load are written in .csv format. If <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-UseCsvNoSupValue"> <code>UseCsvNoSupValue</code> </a> is set to true, specify a string value that you want DMS to use for all columns not included in the supplemental log. If you do not specify a string value, DMS uses the null value for these columns regardless of the <code>UseCsvNoSupValue</code> setting.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
          ),
        ),
      ]),
      PreserveTransactions: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set to <code>true</code>, DMS saves the transaction order for a change data capture (CDC) load on the Amazon S3 target specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CdcPath"> <code>CdcPath</code> </a>. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
          ),
        ),
      ]),
      CdcPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the folder path of CDC files. For an S3 source, this setting is required if a task captures change data; otherwise, it\'s optional. If <code>CdcPath</code> is set, DMS reads CDC files from this path and replicates the data changes to the target endpoint. For an S3 target if you set <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-PreserveTransactions"> <code>PreserveTransactions</code> </a> to <code>true</code>, DMS verifies that you have set this parameter to a folder path on your S3 target where DMS can save the transaction order for the CDC load. DMS creates this CDC folder path in either your S3 target working directory or the S3 target location specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketFolder"> <code>BucketFolder</code> </a> and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketName"> <code>BucketName</code> </a>.</p> <p>For example, if you specify <code>CdcPath</code> as <code>MyChangedData</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> but do not specify <code>BucketFolder</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyChangedData</code>.</p> <p>If you specify the same <code>CdcPath</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> and <code>BucketFolder</code> as <code>MyTargetData</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyTargetData/MyChangedData</code>.</p> <p>For more information on CDC including transaction order on an S3 target, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
          ),
        ),
      ]),
      UseTaskStartTimeForFullLoadTimestamp: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to true, this parameter uses the task start time as the timestamp column value instead of the time data is written to target. For full load, when <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>true</code>, each row of the timestamp column contains the task start time. For CDC loads, each row of the timestamp column contains the transaction commit time.</p> <p>When <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>false</code>, the full load timestamp in the timestamp column increments with the time data arrives at the target. </p>',
          ),
        ),
      ]),
      CannedAclForObjects: v.intersect([
        CannedAclForObjectsValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that enables DMS to specify a predefined (canned) access control list for objects created in an Amazon S3 bucket as .csv or .parquet files. For more information about Amazon S3 canned ACLs, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 Developer Guide.</i> </p> <p>The default value is NONE. Valid values include NONE, PRIVATE, PUBLIC_READ, PUBLIC_READ_WRITE, AUTHENTICATED_READ, AWS_EXEC_READ, BUCKET_OWNER_READ, and BUCKET_OWNER_FULL_CONTROL.</p>',
          ),
        ),
      ]),
      AddColumnName: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that, when set to <code>true</code> or <code>y</code>, you can use to add column name information to the .csv output file.</p> <p>The default value is <code>false</code>. Valid values are <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
          ),
        ),
      ]),
      CdcMaxBatchInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Maximum length of the interval, defined in seconds, after which to output a file to Amazon S3.</p> <p>When <code>CdcMaxBatchInterval</code> and <code>CdcMinFileSize</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 60 seconds.</p>',
          ),
        ),
      ]),
      CdcMinFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Minimum file size, defined in kilobytes, to reach for a file output to Amazon S3.</p> <p>When <code>CdcMinFileSize</code> and <code>CdcMaxBatchInterval</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 32 MB.</p>',
          ),
        ),
      ]),
      CsvNullValue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that specifies how DMS treats null values. While handling the null value, you can use this parameter to pass a user-defined string as null when writing to the target. For example, when target columns are not nullable, you can use this option to differentiate between the empty string value and the null value. So, if you set this parameter value to the empty string ("" or \'\'), DMS treats the empty string as the null value instead of <code>NULL</code>.</p> <p>The default value is <code>NULL</code>. Valid values include any valid string.</p>',
          ),
        ),
      ]),
      IgnoreHeaderRows: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When this value is set to 1, DMS ignores the first row header in a .csv file. A value of 1 turns on the feature; a value of 0 turns off the feature.</p> <p>The default is 0.</p>',
          ),
        ),
      ]),
      MaxFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that specifies the maximum size (in KB) of any .csv file to be created while migrating to an S3 target during full load.</p> <p>The default value is 1,048,576 KB (1 GB). Valid values include 1 to 1,048,576.</p>',
          ),
        ),
      ]),
      Rfc4180: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For an S3 source, when this value is set to <code>true</code> or <code>y</code>, each leading double quotation mark has to be followed by an ending double quotation mark. This formatting complies with RFC 4180. When this value is set to <code>false</code> or <code>n</code>, string literals are copied to the target as is. In this case, a delimiter (row or column) signals the end of the field. Thus, you can\'t use a delimiter as part of the string, because it signals the end of the value.</p> <p>For an S3 target, an optional parameter used to set behavior to comply with RFC 4180 for data migrated to Amazon S3 using .csv file format only. When this value is set to <code>true</code> or <code>y</code> using Amazon S3 as a target, if the data has quotation marks or newline characters in it, DMS encloses the entire column with an additional pair of double quotation marks ("). Every quotation mark within the data is repeated twice.</p> <p>The default value is <code>true</code>. Valid values include <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
          ),
        ),
      ]),
      DatePartitionTimezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When creating an S3 target endpoint, set <code>DatePartitionTimezone</code> to convert the current UTC time into a specified time zone. The conversion occurs when a date partition folder is created and a CDC filename is generated. The time zone format is Area/Location. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>, as shown in the following example.</p> <p> <code>s3-settings=\'{"DatePartitionEnabled": true, "DatePartitionSequence": "YYYYMMDDHH", "DatePartitionDelimiter": "SLASH", "DatePartitionTimezone":"<i>Asia/Seoul</i>", "BucketName": "dms-nattarat-test"}\'</code> </p>',
          ),
        ),
      ]),
      AddTrailingPaddingCharacter: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the S3 target endpoint setting <code>AddTrailingPaddingCharacter</code> to add padding on string data. The default value is <code>false</code>.',
          ),
        ),
      ]),
      ExpectedBucketOwner: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To specify a bucket owner and prevent sniping, you can use the <code>ExpectedBucketOwner</code> endpoint setting. </p> <p>Example: <code>--s3-settings=\'{"ExpectedBucketOwner": "<i>AWS_Account_ID</i>"}\'</code> </p> <p>When you make a request to test a connection or perform a migration, S3 checks the account ID of the bucket owner against the specified parameter.</p>',
          ),
        ),
      ]),
      GlueCatalogGeneration: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, allows Glue to catalog your S3 bucket. Creating an Glue catalog lets you use Athena to query your data.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings for exporting data to Amazon S3. '),
)

export type S3Settings = v.InferOutput<typeof S3SettingsSchema>

export const DmsTransferSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
      BucketName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the S3 bucket to use. ')),
      ]),
    }),
  ),
  v.description(' The settings in JSON format for the DMS Transfer type source endpoint. '),
)

export type DmsTransferSettings = v.InferOutput<typeof DmsTransferSettingsSchema>

export const SecretStringSchema = v.string()

export type SecretString = v.InferOutput<typeof SecretStringSchema>

export const AuthTypeValueSchema = v.picklist(['no', 'password'])

export type AuthTypeValue = v.InferOutput<typeof AuthTypeValueSchema>

export const AuthMechanismValueSchema = v.picklist(['default', 'mongodb_cr', 'scram_sha_1'])

export type AuthMechanismValue = v.InferOutput<typeof AuthMechanismValueSchema>

export const NestingLevelValueSchema = v.picklist(['none', 'one'])

export type NestingLevelValue = v.InferOutput<typeof NestingLevelValueSchema>

export const MongoDbSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user name you use to access the MongoDB source endpoint. '),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The password for the user account you use to access the MongoDB source endpoint. ',
          ),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The name of the server on the MongoDB source endpoint. ')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description(' The port value for the MongoDB source endpoint. ')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The database name on the MongoDB source endpoint. ')),
      ]),
      AuthType: v.intersect([
        AuthTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The authentication type you use to access the MongoDB source endpoint.</p> <p>When when set to <code>"no"</code>, user name and password parameters are not used and can be empty. </p>',
          ),
        ),
      ]),
      AuthMechanism: v.intersect([
        AuthMechanismValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The authentication mechanism you use to access the MongoDB source endpoint.</p> <p>For the default value, in MongoDB version 2.x, <code>"default"</code> is <code>"mongodb_cr"</code>. For MongoDB version 3.x or later, <code>"default"</code> is <code>"scram_sha_1"</code>. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>.</p>',
          ),
        ),
      ]),
      NestingLevel: v.intersect([
        NestingLevelValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
          ),
        ),
      ]),
      ExtractDocId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
          ),
        ),
      ]),
      DocsToInvestigate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
          ),
        ),
      ]),
      AuthSource: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The MongoDB database name. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>. </p> <p>The default is <code>"admin"</code>.</p>',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
          ),
        ),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MongoDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MongoDB endpoint connection details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a MongoDB endpoint.'),
)

export type MongoDbSettings = v.InferOutput<typeof MongoDbSettingsSchema>

export const MessageFormatValueSchema = v.picklist(['json', 'json-unformatted'])

export type MessageFormatValue = v.InferOutput<typeof MessageFormatValueSchema>

export const KinesisSettingsSchema = v.pipe(
  v.partial(
    v.object({
      StreamArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the Amazon Kinesis Data Streams endpoint.',
          ),
        ),
      ]),
      MessageFormat: v.intersect([
        MessageFormatValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
          ),
        ),
      ]),
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that DMS uses to write to the Kinesis data stream. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
      IncludeTransactionDetails: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludePartitionValue: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the partition value within the Kinesis message output, unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      PartitionIncludeSchemaTable: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kinesis shards. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same shard, which causes throttling. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludeTableAlterOperations: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludeControlDetails: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows detailed control information for table definition, column definition, and table and column changes in the Kinesis message output. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludeNullAndEmpty: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
          ),
        ),
      ]),
      NoHexPrefix: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to an Amazon Kinesis target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes an Amazon Kinesis Data Stream endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  ),
)

export type KinesisSettings = v.InferOutput<typeof KinesisSettingsSchema>

export const KafkaSecurityProtocolSchema = v.picklist([
  'plaintext',
  'ssl-authentication',
  'ssl-encryption',
  'sasl-ssl',
])

export type KafkaSecurityProtocol = v.InferOutput<typeof KafkaSecurityProtocolSchema>

export const KafkaSaslMechanismSchema = v.picklist(['scram-sha-512', 'plain'])

export type KafkaSaslMechanism = v.InferOutput<typeof KafkaSaslMechanismSchema>

export const KafkaSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Broker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comma-separated list of one or more broker locations in your Kafka cluster that host your Kafka instance. Specify each broker location in the form <code> <i>broker-hostname-or-ip</i>:<i>port</i> </code>. For example, <code>"ec2-12-345-678-901.compute-1.amazonaws.com:2345"</code>. For more information and examples of specifying a list of broker locations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html">Using Apache Kafka as a target for Database Migration Service</a> in the <i>Database Migration Service User Guide</i>. ',
          ),
        ),
      ]),
      Topic: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The topic to which you migrate the data. If you don\'t specify a topic, DMS specifies <code>"kafka-default-topic"</code> as the migration topic.',
          ),
        ),
      ]),
      MessageFormat: v.intersect([
        MessageFormatValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
          ),
        ),
      ]),
      IncludeTransactionDetails: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludePartitionValue: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows the partition value within the Kafka message output unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      PartitionIncludeSchemaTable: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kafka partitions. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same partition, which causes throttling. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludeTableAlterOperations: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      IncludeControlDetails: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Shows detailed control information for table definition, column definition, and table and column changes in the Kafka message output. The default is <code>false</code>.',
          ),
        ),
      ]),
      MessageMaxBytes: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size in bytes for records created on the endpoint The default is 1,000,000.',
          ),
        ),
      ]),
      IncludeNullAndEmpty: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
          ),
        ),
      ]),
      SecurityProtocol: v.intersect([
        KafkaSecurityProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options include <code>ssl-encryption</code>, <code>ssl-authentication</code>, and <code>sasl-ssl</code>. <code>sasl-ssl</code> requires <code>SaslUsername</code> and <code>SaslPassword</code>.',
          ),
        ),
      ]),
      SslClientCertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the client certificate used to securely connect to a Kafka target endpoint.',
          ),
        ),
      ]),
      SslClientKeyArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the client private key used to securely connect to a Kafka target endpoint.',
          ),
        ),
      ]),
      SslClientKeyPassword: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The password for the client private key used to securely connect to a Kafka target endpoint.',
          ),
        ),
      ]),
      SslCaCertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for the private certificate authority (CA) cert that DMS uses to securely connect to your Kafka target endpoint.',
          ),
        ),
      ]),
      SaslUsername: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The secure user name you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
          ),
        ),
      ]),
      SaslPassword: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The secure password you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
          ),
        ),
      ]),
      NoHexPrefix: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to a Kafka target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
          ),
        ),
      ]),
      SaslMechanism: v.intersect([
        KafkaSaslMechanismSchema,
        v.pipe(
          v.any(),
          v.description(
            'For SASL/SSL authentication, DMS supports the <code>SCRAM-SHA-512</code> mechanism by default. DMS versions 3.5.0 and later also support the <code>PLAIN</code> mechanism. To use the <code>PLAIN</code> mechanism, set this parameter to <code>PLAIN.</code> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes an Apache Kafka endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  ),
)

export type KafkaSettings = v.InferOutput<typeof KafkaSettingsSchema>

export const ElasticsearchSettingsSchema = v.pipe(
  v.object({
    ServiceAccessRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
        ),
      ),
    ]),
    EndpointUri: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The endpoint for the OpenSearch cluster. DMS uses HTTPS if a transport protocol (http/https) is not specified.',
        ),
      ),
    ]),
    FullLoadErrorPercentage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum percentage of records that can fail to be written before a full load operation stops.</p> <p>To avoid early failure, this counter is only effective after 1000 records are transferred. OpenSearch also has the concept of error monitoring during the last 10 minutes of an Observation Window. If transfer of all records fail in the last 10 minutes, the full load operation stops. </p>',
          ),
        ),
      ]),
    ),
    ErrorRetryDuration: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of seconds for which DMS retries failed API requests to the OpenSearch cluster.',
          ),
        ),
      ]),
    ),
    UseNewMappingType: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this option to <code>true</code> for DMS to migrate documentation using the documentation type <code>_doc</code>. OpenSearch and an Elasticsearch cluster only support the _doc documentation type in versions 7. x and later. The default value is <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information that defines an OpenSearch endpoint.'),
)

export type ElasticsearchSettings = v.InferOutput<typeof ElasticsearchSettingsSchema>

export const NeptuneSettingsSchema = v.pipe(
  v.object({
    ServiceAccessRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the service role that you created for the Neptune target endpoint. The role must allow the <code>iam:PassRole</code> action. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.ServiceRole">Creating an IAM Service Role for Accessing Amazon Neptune as a Target</a> in the <i>Database Migration Service User Guide. </i> ',
          ),
        ),
      ]),
    ),
    S3BucketName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon S3 bucket where DMS can temporarily store migrated graph data in .csv files before bulk-loading it to the Neptune target database. DMS maps the SQL source data to graph data before storing it in these .csv files.',
        ),
      ),
    ]),
    S3BucketFolder: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A folder path where you want DMS to store migrated graph data in the S3 bucket specified by <code>S3BucketName</code> ',
        ),
      ),
    ]),
    ErrorRetryDuration: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds for DMS to wait to retry a bulk-load of migrated graph data to the Neptune target database before raising an error. The default is 250.',
          ),
        ),
      ]),
    ),
    MaxFileSize: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size in kilobytes of migrated graph data stored in a .csv file before DMS bulk-loads the data to the Neptune target database. The default is 1,048,576 KB. If the bulk load is successful, DMS clears the bucket, ready to store the next batch of migrated graph data.',
          ),
        ),
      ]),
    ),
    MaxRetryCount: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of times for DMS to retry a bulk load of migrated graph data to the Neptune target database before raising an error. The default is 5.',
          ),
        ),
      ]),
    ),
    IamAuthEnabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you want Identity and Access Management (IAM) authorization enabled for this endpoint, set this parameter to <code>true</code>. Then attach the appropriate IAM policy document to your service role specified by <code>ServiceAccessRoleArn</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information that defines an Amazon Neptune endpoint.'),
)

export type NeptuneSettings = v.InferOutput<typeof NeptuneSettingsSchema>

export const RedshiftSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AcceptAnyDate: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates to allow any date format, including invalid formats such as 00/00/00 00:00:00, to be loaded without generating an error. You can choose <code>true</code> or <code>false</code> (the default).</p> <p>This parameter applies only to TIMESTAMP and DATE columns. Always use ACCEPTANYDATE with the DATEFORMAT parameter. If the date format for the data doesn't match the DATEFORMAT specification, Amazon Redshift inserts a NULL value into that field. </p>",
          ),
        ),
      ]),
      AfterConnectScript: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Code to run after connecting. This parameter should contain the code itself, not the name of a file containing the code.',
          ),
        ),
      ]),
      BucketFolder: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An S3 folder where the comma-separated-value (.csv) files are stored before being uploaded to the target Redshift cluster. </p> <p>For full load mode, DMS converts source records into .csv files and loads them to the <i>BucketFolder/TableID</i> path. DMS uses the Redshift <code>COPY</code> command to upload the .csv files to the target table. The files are deleted once the <code>COPY</code> operation has finished. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">COPY</a> in the <i>Amazon Redshift Database Developer Guide</i>.</p> <p>For change-data-capture (CDC) mode, DMS creates a <i>NetChanges</i> table, and loads the .csv files to this <i>BucketFolder/NetChangesTableID</i> path.</p>',
          ),
        ),
      ]),
      BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the intermediate S3 bucket used to store .csv files before uploading data to Redshift.',
          ),
        ),
      ]),
      CaseSensitiveNames: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If Amazon Redshift is configured to support case sensitive schema names, set <code>CaseSensitiveNames</code> to <code>true</code>. The default is <code>false</code>.',
          ),
        ),
      ]),
      CompUpdate: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "If you set <code>CompUpdate</code> to <code>true</code> Amazon Redshift applies automatic compression if the table is empty. This applies even if the table columns already have encodings other than <code>RAW</code>. If you set <code>CompUpdate</code> to <code>false</code>, automatic compression is disabled and existing column encodings aren't changed. The default is <code>true</code>.",
          ),
        ),
      ]),
      ConnectionTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that sets the amount of time to wait (in milliseconds) before timing out, beginning from when you initially establish a connection.',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Redshift data warehouse (service) that you are working with.',
          ),
        ),
      ]),
      DateFormat: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The date format that you are using. Valid values are <code>auto</code> (case-sensitive), your date format string enclosed in quotes, or NULL. If this parameter is left unset (NULL), it defaults to a format of 'YYYY-MM-DD'. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a date format string. </p> <p>If your date and time values use formats different from each other, set this to <code>auto</code>. </p>",
          ),
        ),
      ]),
      EmptyAsNull: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies whether DMS should migrate empty CHAR and VARCHAR fields as NULL. A value of <code>true</code> sets empty CHAR and VARCHAR fields to null. The default is <code>false</code>.',
          ),
        ),
      ]),
      EncryptionMode: v.intersect([
        EncryptionModeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, create an Identity and Access Management (IAM) role with a policy that allows <code>"arn:aws:s3:::*"</code> to use the following actions: <code>"s3:PutObject", "s3:ListBucket"</code> </p>',
          ),
        ),
      ]),
      ExplicitIds: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'This setting is only valid for a full-load migration task. Set <code>ExplicitIds</code> to <code>true</code> to have tables with <code>IDENTITY</code> columns override their auto-generated values with explicit values loaded from the source data files used to populate the tables. The default is <code>false</code>.',
          ),
        ),
      ]),
      FileTransferUploadStreams: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of threads used to upload a single file. This parameter accepts a value from 1 through 64. It defaults to 10.</p> <p>The number of parallel streams used to upload a single .csv file to an S3 bucket using S3 Multipart Upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html">Multipart upload overview</a>. </p> <p> <code>FileTransferUploadStreams</code> accepts a value from 1 through 64. It defaults to 10.</p>',
          ),
        ),
      ]),
      LoadTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time to wait (in milliseconds) before timing out of operations performed by DMS on a Redshift cluster, such as Redshift COPY, INSERT, DELETE, and UPDATE.',
          ),
        ),
      ]),
      MaxFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size (in KB) of any .csv file used to load data on an S3 bucket and transfer data to Amazon Redshift. It defaults to 1048576KB (1 GB).',
          ),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description('The password for the user named in the <code>username</code> property.'),
        ),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The port number for Amazon Redshift. The default value is 5439.'),
        ),
      ]),
      RemoveQuotes: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies to remove surrounding quotation marks from strings in the incoming data. All characters within the quotation marks, including delimiters, are retained. Choose <code>true</code> to remove quotation marks. The default is <code>false</code>.',
          ),
        ),
      ]),
      ReplaceInvalidChars: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of characters that you want to replace. Use with <code>ReplaceChars</code>.',
          ),
        ),
      ]),
      ReplaceChars: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies to replaces the invalid characters specified in <code>ReplaceInvalidChars</code>, substituting the specified characters instead. The default is <code>"?"</code>.',
          ),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Redshift cluster you are using.')),
      ]),
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that has access to the Amazon Redshift service. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
      ServerSideEncryptionKmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The KMS key ID. If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide this key ID. The key that you use needs an attached policy that enables IAM user permissions and allows use of the key.',
          ),
        ),
      ]),
      TimeFormat: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time format that you want to use. Valid values are <code>auto</code> (case-sensitive), <code>'timeformat_string'</code>, <code>'epochsecs'</code>, or <code>'epochmillisecs'</code>. It defaults to 10. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a time format string. </p> <p>If your date and time values use formats different from each other, set this parameter to <code>auto</code>. </p>",
          ),
        ),
      ]),
      TrimBlanks: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies to remove the trailing white space characters from a VARCHAR string. This parameter applies only to columns with a VARCHAR data type. Choose <code>true</code> to remove unneeded white space. The default is <code>false</code>.',
          ),
        ),
      ]),
      TruncateColumns: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies to truncate data in columns to the appropriate number of characters, so that the data fits in the column. This parameter applies only to columns with a VARCHAR or CHAR data type, and rows with a size of 4 MB or less. Choose <code>true</code> to truncate data. The default is <code>false</code>.',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('An Amazon Redshift user name for a registered user.')),
      ]),
      WriteBufferSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size (in KB) of the in-memory file write buffer used when generating .csv files on the local disk at the DMS replication instance. The default value is 1000 (buffer size is 1000KB).',
          ),
        ),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Amazon Redshift endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Amazon Redshift endpoint connection details.',
          ),
        ),
      ]),
      MapBooleanAsBoolean: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, lets Redshift migrate the boolean type as boolean. By default, Redshift migrates booleans as <code>varchar(1)</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines an Amazon Redshift endpoint.'),
)

export type RedshiftSettings = v.InferOutput<typeof RedshiftSettingsSchema>

export const PluginNameValueSchema = v.picklist(['no-preference', 'test-decoding', 'pglogical'])

export type PluginNameValue = v.InferOutput<typeof PluginNameValueSchema>

export const PostgreSQLSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AfterConnectScript: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For use with change data capture (CDC) only, this attribute has DMS bypass foreign keys and user triggers to reduce the time it takes to bulk load data.</p> <p>Example: <code>afterConnectScript=SET session_replication_role='replica'</code> </p>",
          ),
        ),
      ]),
      CaptureDdls: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>To capture DDL events, DMS creates various artifacts in the PostgreSQL database when the task starts. You can later remove these artifacts.</p> <p>If this value is set to <code>N</code>, you don't have to create tables or triggers on the source database.</p>",
          ),
        ),
      ]),
      MaxFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to PostgreSQL.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Database name for the endpoint.')),
      ]),
      DdlArtifactsSchema: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schema in which the operational DDL database artifacts are created.</p> <p>Example: <code>ddlArtifactsSchema=xyzddlschema;</code> </p>',
          ),
        ),
      ]),
      ExecuteTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets the client statement timeout for the PostgreSQL instance, in seconds. The default value is 60 seconds.</p> <p>Example: <code>executeTimeout=100;</code> </p>',
          ),
        ),
      ]),
      FailTasksOnLobTruncation: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, this value causes a task to fail if the actual size of a LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If task is set to Limited LOB mode and this option is set to true, the task fails instead of truncating the LOB data.</p>',
          ),
        ),
      ]),
      HeartbeatEnable: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The write-ahead log (WAL) heartbeat feature mimics a dummy transaction. By doing this, it prevents idle logical replication slots from holding onto old WAL logs, which can result in storage full situations on the source. This heartbeat keeps <code>restart_lsn</code> moving and prevents storage full scenarios.',
          ),
        ),
      ]),
      HeartbeatSchema: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Sets the schema in which the heartbeat artifacts are created.'),
        ),
      ]),
      HeartbeatFrequency: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Sets the WAL heartbeat frequency (in minutes).')),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port. The default is 5432.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      SlotName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets the name of a previously created logical replication slot for a change data capture (CDC) load of the PostgreSQL source instance. </p> <p>When used with the <code>CdcStartPosition</code> request parameter for the DMS API , this attribute also makes it possible to use native CDC start points. DMS verifies that the specified logical replication slot exists before starting the CDC load task. It also verifies that the task was created with a valid setting of <code>CdcStartPosition</code>. If the specified slot doesn\'t exist or the task doesn\'t have a valid <code>CdcStartPosition</code> setting, DMS raises an error.</p> <p>For more information about setting the <code>CdcStartPosition</code> request parameter, see <a href="dms/latest/userguide/CHAP_Task.CDC.html#CHAP_Task.CDC.StartPoint.Native">Determining a CDC native start point</a> in the <i>Database Migration Service User Guide</i>. For more information about using <code>CdcStartPosition</code>, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html">CreateReplicationTask</a>, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html">StartReplicationTask</a>, and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html">ModifyReplicationTask</a>.</p>',
          ),
        ),
      ]),
      PluginName: v.intersect([
        PluginNameValueSchema,
        v.pipe(v.any(), v.description('Specifies the plugin to use to create a replication slot.')),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the PostgreSQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the PostgreSQL endpoint connection details.',
          ),
        ),
      ]),
      TrimSpaceInChar: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          ),
        ),
      ]),
      MapBooleanAsBoolean: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, lets PostgreSQL migrate the boolean type as boolean. By default, PostgreSQL migrates booleans as <code>varchar(5)</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a PostgreSQL endpoint.'),
)

export type PostgreSQLSettings = v.InferOutput<typeof PostgreSQLSettingsSchema>

export const TargetDbTypeSchema = v.picklist(['specific-database', 'multiple-databases'])

export type TargetDbType = v.InferOutput<typeof TargetDbTypeSchema>

export const MySQLSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AfterConnectScript: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script.</p>',
          ),
        ),
      ]),
      CleanSourceMetadataOnMismatch: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.",
          ),
        ),
      ]),
      EventsPollInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds.</p>',
          ),
        ),
      ]),
      TargetDbType: v.intersect([
        TargetDbTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases. If you specify <code>SPECIFIC_DATABASE</code>, specify the database name using the <code>DatabaseName</code> parameter of the <code>Endpoint</code> object.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
          ),
        ),
      ]),
      MaxFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          ),
        ),
      ]),
      ParallelLoadThreads: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
          ),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
          ),
        ),
      ]),
      ServerTimezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a MySQL endpoint.'),
)

export type MySQLSettings = v.InferOutput<typeof MySQLSettingsSchema>

export const IntegerListSchema = v.array(IntegerSchema)

export type IntegerList = v.InferOutput<typeof IntegerListSchema>

export const CharLengthSemanticsSchema = v.picklist(['default', 'char', 'byte'])

export type CharLengthSemantics = v.InferOutput<typeof CharLengthSemanticsSchema>

export const OracleSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AddSupplementalLogging: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set this attribute to set up table-level supplemental logging for the Oracle database. This attribute enables PRIMARY KEY supplemental logging on all tables selected for a migration task.</p> <p>If you use this option, you still need to enable database-level supplemental logging.</p>',
          ),
        ),
      ]),
      ArchivedLogDestId: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID of the destination for the archived redo logs. This value should be the same as a number in the dest_id column of the v$archived_log view. If you work with an additional redo log destination, use the <code>AdditionalArchivedLogDestId</code> option to specify the additional destination ID. Doing this improves performance by ensuring that the correct logs are accessed from the outset.',
          ),
        ),
      ]),
      AdditionalArchivedLogDestId: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set this attribute with <code>ArchivedLogDestId</code> in a primary/ standby setup. This attribute is useful in the case of a switchover. In this case, DMS needs to know which destination to get archive redo logs from to read changes. This need arises because the previous primary instance is now a standby instance after switchover.</p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless necessary. For additional information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B">RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
          ),
        ),
      ]),
      ExtraArchivedLogDestIds: v.intersect([
        IntegerListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the IDs of one more destinations for one or more archived redo logs. These IDs are the values of the <code>dest_id</code> column in the <code>v$archived_log</code> view. Use this setting with the <code>archivedLogDestId</code> extra connection attribute in a primary-to-single setup or a primary-to-multiple-standby setup. </p> <p>This setting is useful in a switchover when you use an Oracle Data Guard database as a source. In this case, DMS needs information about what destination to get archive redo logs from to read changes. DMS needs this because after the switchover the previous primary is a standby instance. For example, in a primary-to-single standby setup you might apply the following settings. </p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2]</code> </p> <p>In a primary-to-multiple-standby setup, you might apply the following settings.</p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2,3,4]</code> </p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless it\'s necessary. For more information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B"> RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
          ),
        ),
      ]),
      AllowSelectNestedTables: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to <code>true</code> to enable replication of Oracle tables containing columns that are nested tables or defined types.',
          ),
        ),
      ]),
      ParallelAsmReadThreads: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to change the number of threads that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 2 (the default) and 8 (the maximum). Use this attribute together with the <code>readAheadBlocks</code> attribute.',
          ),
        ),
      ]),
      ReadAheadBlocks: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to change the number of read-ahead blocks that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 1000 (the default) and 200,000 (the maximum).',
          ),
        ),
      ]),
      AccessAlternateDirectly: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to <code>false</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to not access redo logs through any specified path prefix replacement using direct file access.',
          ),
        ),
      ]),
      UseAlternateFolderForOnline: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to <code>true</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to use any specified prefix replacement to access all online redo logs.',
          ),
        ),
      ]),
      OraclePathPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the default Oracle root used to access the redo logs.',
          ),
        ),
      ]),
      UsePathPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the path prefix used to replace the default Oracle root to access the redo logs.',
          ),
        ),
      ]),
      ReplacePathPrefix: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to true in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This setting tells DMS instance to replace the default Oracle root with the specified <code>usePathPrefix</code> setting to access the redo logs.',
          ),
        ),
      ]),
      EnableHomogenousTablespace: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to enable homogenous tablespace replication and create existing tables or indexes under the same tablespace on the target.',
          ),
        ),
      ]),
      DirectPathNoLog: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, this attribute helps to increase the commit rate on the Oracle target database by writing directly to tables and not writing a trail to database logs.',
          ),
        ),
      ]),
      ArchivedLogsOnly: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this field is set to <code>Y</code>, DMS only accesses the archived redo logs. If the archived redo logs are stored on Automatic Storage Management (ASM) only, the DMS user account needs to be granted ASM privileges.',
          ),
        ),
      ]),
      AsmPassword: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Oracle source endpoint, your Oracle Automatic Storage Management (ASM) password. You can set this value from the <code> <i>asm_user_password</i> </code> value. You set this value as part of the comma-separated value that you set to the <code>Password</code> request parameter when you create the endpoint to access transaction logs using Binary Reader. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          ),
        ),
      ]),
      AsmServer: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Oracle source endpoint, your ASM server address. You can set this value from the <code>asm_server</code> value. You set <code>asm_server</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          ),
        ),
      ]),
      AsmUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Oracle source endpoint, your ASM user name. You can set this value from the <code>asm_user</code> value. You set <code>asm_user</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          ),
        ),
      ]),
      CharLengthSemantics: v.intersect([
        CharLengthSemanticsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the length of a character column is in bytes or in characters. To indicate that the character column length is in characters, set this attribute to <code>CHAR</code>. Otherwise, the character column length is in bytes.</p> <p>Example: <code>charLengthSemantics=CHAR;</code> </p>',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Database name for the endpoint.')),
      ]),
      DirectPathParallelLoad: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, this attribute specifies a parallel load when <code>useDirectPathFullLoad</code> is set to <code>Y</code>. This attribute also only applies when you use the DMS parallel load feature. Note that the target table cannot have any constraints or indexes.',
          ),
        ),
      ]),
      FailTasksOnLobTruncation: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When set to <code>true</code>, this attribute causes a task to fail if the actual size of an LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If a task is set to limited LOB mode and this option is set to <code>true</code>, the task fails instead of truncating the LOB data.</p>',
          ),
        ),
      ]),
      NumberDatatypeScale: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the number scale. You can select a scale up to 38, or you can select FLOAT. By default, the NUMBER data type is converted to precision 38, scale 10.</p> <p>Example: <code>numberDataTypeScale=12</code> </p>',
          ),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port.')),
      ]),
      ReadTableSpaceName: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to <code>true</code>, this attribute supports tablespace replication.',
          ),
        ),
      ]),
      RetryInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the number of seconds that the system waits before resending a query.</p> <p>Example: <code>retryInterval=6;</code> </p>',
          ),
        ),
      ]),
      SecurityDbEncryption: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Oracle source endpoint, the transparent data encryption (TDE) password required by AWM DMS to access Oracle redo logs encrypted by TDE using Binary Reader. It is also the <code> <i>TDE_Password</i> </code> part of the comma-separated value you set to the <code>Password</code> request parameter when you create the endpoint. The <code>SecurityDbEncryptian</code> setting is related to this <code>SecurityDbEncryptionName</code> setting. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>. ',
          ),
        ),
      ]),
      SecurityDbEncryptionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an Oracle source endpoint, the name of a key used for the transparent data encryption (TDE) of the columns and tablespaces in an Oracle source database that is encrypted using TDE. The key value is the value of the <code>SecurityDbEncryption</code> setting. For more information on setting the key name value of <code>SecurityDbEncryptionName</code>, see the information and example for setting the <code>securityDbEncryptionName</code> extra connection attribute in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>.',
          ),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Fully qualified domain name of the endpoint.</p> <p>For an Amazon RDS Oracle instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p>',
          ),
        ),
      ]),
      SpatialDataOptionToGeoJsonFunctionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this attribute to convert <code>SDO_GEOMETRY</code> to <code>GEOJSON</code> format. By default, DMS calls the <code>SDO2GEOJSON</code> custom function if present and accessible. Or you can create your own custom function that mimics the operation of <code>SDOGEOJSON</code> and set <code>SpatialDataOptionToGeoJsonFunctionName</code> to call it instead. ',
          ),
        ),
      ]),
      StandbyDelayTime: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use this attribute to specify a time in minutes for the delay in standby sync. If the source is an Oracle Active Data Guard standby database, use this attribute to specify the time lag between primary and standby databases.</p> <p>In DMS, you can create an Oracle CDC task that uses an Active Data Guard standby instance as a source for replicating ongoing changes. Doing this eliminates the need to connect to an active database that might be in production.</p>',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      UseBFile: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to Y to capture change data using the Binary Reader utility. Set <code>UseLogminerReader</code> to N to set this attribute to Y. To use Binary Reader with Amazon RDS for Oracle as the source, you set additional attributes. For more information about using this setting with Oracle Automatic Storage Management (ASM), see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a>.',
          ),
        ),
      ]),
      UseDirectPathFullLoad: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to Y to have DMS use a direct path full load. Specify this value to use the direct path protocol in the Oracle Call Interface (OCI). By using this OCI protocol, you can bulk-load Oracle target tables during a full load.',
          ),
        ),
      ]),
      UseLogminerReader: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this attribute to Y to capture change data using the Oracle LogMiner utility (the default). Set this attribute to N if you want to access the redo logs as a binary file. When you set <code>UseLogminerReader</code> to N, also set <code>UseBfile</code> to Y. For more information on this setting and using Oracle ASM, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a> in the <i>DMS User Guide</i>.',
          ),
        ),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Oracle endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Oracle endpoint connection details.',
          ),
        ),
      ]),
      SecretsManagerOracleAsmAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the <code>SecretsManagerOracleAsmSecret</code>. This <code>SecretsManagerOracleAsmSecret</code> has the secret value that allows access to the Oracle ASM of the endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerOracleAsmSecretId</code>. Or you can specify clear-text values for <code>AsmUserName</code>, <code>AsmPassword</code>, and <code>AsmServerName</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerOracleAsmSecret</code> and the <code>SecretsManagerOracleAsmAccessRoleArn</code> and <code>SecretsManagerOracleAsmSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerOracleAsmSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN, partial ARN, or friendly name of the <code>SecretsManagerOracleAsmSecret</code> that contains the Oracle ASM connection details for the Oracle endpoint.',
          ),
        ),
      ]),
      TrimSpaceInChar: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          ),
        ),
      ]),
      ConvertTimestampWithZoneToUTC: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, converts timestamps with the <code>timezone</code> datatype to their UTC value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines an Oracle endpoint.'),
)

export type OracleSettings = v.InferOutput<typeof OracleSettingsSchema>

export const SybaseSettingsSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Database name for the endpoint.')),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port. The default is 5000.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Fully qualified domain name of the endpoint.')),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SAP ASE endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SAP SAE endpoint connection details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a SAP ASE endpoint.'),
)

export type SybaseSettings = v.InferOutput<typeof SybaseSettingsSchema>

export const SafeguardPolicySchema = v.picklist([
  'rely-on-sql-server-replication-agent',
  'exclusive-automatic-truncation',
  'shared-automatic-truncation',
])

export type SafeguardPolicy = v.InferOutput<typeof SafeguardPolicySchema>

export const TlogAccessModeSchema = v.picklist([
  'BackupOnly',
  'PreferBackup',
  'PreferTlog',
  'TlogOnly',
])

export type TlogAccessMode = v.InferOutput<typeof TlogAccessModeSchema>

export const MicrosoftSQLServerSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port.')),
      ]),
      BcpPacketSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size of the packets (in bytes) used to transfer data using BCP.',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Database name for the endpoint.')),
      ]),
      ControlTablesFileGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a file group for the DMS internal tables. When the replication task starts, all the internal DMS control tables (awsdms_ apply_exception, awsdms_apply, awsdms_changes) are created for the specified file group.',
          ),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      QuerySingleAlwaysOnNode: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. An example is a situation where running an alter DDL statement on a table might result in different information about the table cached in the replication instance.',
          ),
        ),
      ]),
      ReadBackupOnly: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "When this attribute is set to <code>Y</code>, DMS only reads changes from transaction log backups and doesn't read from the active transaction log file during ongoing replication. Setting this parameter to <code>Y</code> enables you to control active transaction log file growth during full load and ongoing replication tasks. However, it can add some source latency to ongoing replication.",
          ),
        ),
      ]),
      SafeguardPolicy: v.intersect([
        SafeguardPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Use this attribute to minimize the need to access the backup log and enable DMS to prevent truncation using one of the following two methods.</p> <p> <i>Start transactions in the database:</i> This is the default method. When this method is used, DMS prevents TLOG truncation by mimicking a transaction in the database. As long as such a transaction is open, changes that appear after the transaction started aren't truncated. If you need Microsoft Replication to be enabled in your database, then you must choose this method.</p> <p> <i>Exclusively use sp_repldone within a single task</i>: When this method is used, DMS reads the changes and then uses sp_repldone to mark the TLOG transactions as ready for truncation. Although this method doesn't involve any transactional activities, it can only be used when Microsoft Replication isn't running. Also, when using this method, only one DMS task can access the database at any given time. Therefore, if you need to run parallel DMS tasks against the same database, use the default method.</p>",
          ),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Fully qualified domain name of the endpoint. For an Amazon RDS SQL Server instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      UseBcpFullLoad: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this to attribute to transfer data for full-load operations using BCP. When the target table contains an identity column that does not exist in the source table, you must disable the use BCP for loading table option.',
          ),
        ),
      ]),
      UseThirdPartyBackupDevice: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this attribute is set to <code>Y</code>, DMS processes third-party transaction log backups if they are created in native format.',
          ),
        ),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SQL Server endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SQL Server endpoint connection details.',
          ),
        ),
      ]),
      TrimSpaceInChar: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          ),
        ),
      ]),
      TlogAccessMode: v.intersect([
        TlogAccessModeSchema,
        v.pipe(v.any(), v.description('Indicates the mode used to fetch CDC data.')),
      ]),
      ForceLobLookup: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('Forces LOB lookup on inline LOB.')),
      ]),
    }),
  ),
  v.description('Provides information that defines a Microsoft SQL Server endpoint.'),
)

export type MicrosoftSQLServerSettings = v.InferOutput<typeof MicrosoftSQLServerSettingsSchema>

export const IBMDb2SettingsSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Database name for the endpoint.')),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port. The default value is 50000.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Fully qualified domain name of the endpoint.')),
      ]),
      SetDataCaptureChanges: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables ongoing replication (CDC) as a BOOLEAN value. The default is true.',
          ),
        ),
      ]),
      CurrentLsn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For ongoing replication (CDC), use CurrentLSN to specify a log sequence number (LSN) where you want the replication to start.',
          ),
        ),
      ]),
      MaxKBytesPerRead: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of bytes per read, as a NUMBER value. The default is 64 KB.',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Db2 LUW endpoint. </p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Db2 LUW endpoint connection details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines an IBM Db2 LUW endpoint.'),
)

export type IBMDb2Settings = v.InferOutput<typeof IBMDb2SettingsSchema>

export const DocDbSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user name you use to access the DocumentDB source endpoint. '),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The password for the user account you use to access the DocumentDB source endpoint. ',
          ),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the server on the DocumentDB source endpoint. '),
        ),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description(' The port value for the DocumentDB source endpoint. ')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The database name on the DocumentDB source endpoint. ')),
      ]),
      NestingLevel: v.intersect([
        NestingLevelValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
          ),
        ),
      ]),
      ExtractDocId: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
          ),
        ),
      ]),
      DocsToInvestigate: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
          ),
        ),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the DocumentDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the DocumentDB endpoint connection details.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a DocumentDB endpoint.'),
)

export type DocDbSettings = v.InferOutput<typeof DocDbSettingsSchema>

export const SslSecurityProtocolValueSchema = v.picklist(['plaintext', 'ssl-encryption'])

export type SslSecurityProtocolValue = v.InferOutput<typeof SslSecurityProtocolValueSchema>

export const RedisAuthTypeValueSchema = v.picklist(['none', 'auth-role', 'auth-token'])

export type RedisAuthTypeValue = v.InferOutput<typeof RedisAuthTypeValueSchema>

export const RedisSettingsSchema = v.pipe(
  v.object({
    ServerName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Fully qualified domain name of the endpoint.')),
    ]),
    Port: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('Transmission Control Protocol (TCP) port for the endpoint.')),
    ]),
    SslSecurityProtocol: v.optional(
      v.intersect([
        SslSecurityProtocolValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The connection to a Redis target endpoint using Transport Layer Security (TLS). Valid values include <code>plaintext</code> and <code>ssl-encryption</code>. The default is <code>ssl-encryption</code>. The <code>ssl-encryption</code> option makes an encrypted connection. Optionally, you can identify an Amazon Resource Name (ARN) for an SSL certificate authority (CA) using the <code>SslCaCertificateArn </code>setting. If an ARN isn't given for a CA, DMS uses the Amazon root CA.</p> <p>The <code>plaintext</code> option doesn't provide Transport Layer Security (TLS) encryption for traffic between endpoint and database.</p>",
          ),
        ),
      ]),
    ),
    AuthType: v.optional(
      v.intersect([
        RedisAuthTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication to perform when connecting to a Redis target. Options include <code>none</code>, <code>auth-token</code>, and <code>auth-role</code>. The <code>auth-token</code> option requires an <code>AuthPassword</code> value to be provided. The <code>auth-role</code> option requires <code>AuthUserName</code> and <code>AuthPassword</code> values to be provided.',
          ),
        ),
      ]),
    ),
    AuthUserName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user name provided with the <code>auth-role</code> option of the <code>AuthType</code> setting for a Redis target endpoint.',
          ),
        ),
      ]),
    ),
    AuthPassword: v.optional(
      v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password provided with the <code>auth-role</code> and <code>auth-token</code> options of the <code>AuthType</code> setting for a Redis target endpoint.',
          ),
        ),
      ]),
    ),
    SslCaCertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the certificate authority (CA) that DMS uses to connect to your Redis target endpoint.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides information that defines a Redis target endpoint.'),
)

export type RedisSettings = v.InferOutput<typeof RedisSettingsSchema>

export const GcpMySQLSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AfterConnectScript: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script. </p>',
          ),
        ),
      ]),
      CleanSourceMetadataOnMismatch: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task. ",
          ),
        ),
      ]),
      EventsPollInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds. </p>',
          ),
        ),
      ]),
      TargetDbType: v.intersect([
        TargetDbTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
          ),
        ),
      ]),
      MaxFileSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          ),
        ),
      ]),
      ParallelLoadThreads: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
          ),
        ),
      ]),
      Password: v.intersect([
        SecretStringSchema,
        v.pipe(v.any(), v.description('Endpoint connection password.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Endpoint TCP port.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The MySQL host name.')),
      ]),
      ServerTimezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Endpoint connection user name.')),
      ]),
      SecretsManagerAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret.</code> The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the Database Migration Service User Guide. </p> </note>',
          ),
        ),
      ]),
      SecretsManagerSecretId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings in JSON format for the source GCP MySQL endpoint.'),
)

export type GcpMySQLSettings = v.InferOutput<typeof GcpMySQLSettingsSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      EndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          ),
        ),
      ]),
      EndpointType: v.intersect([
        ReplicationEndpointTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          ),
        ),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          ),
        ),
      ]),
      EngineDisplayName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
          ),
        ),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user name used to connect to the endpoint.')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the server at the endpoint.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The port value used to access the endpoint.')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the database at the endpoint.')),
      ]),
      ExtraConnectionAttributes: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Additional connection attributes used to connect to the endpoint.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the endpoint.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          ),
        ),
      ]),
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) used for SSL connection to the endpoint.'),
        ),
      ]),
      SslMode: v.intersect([
        DmsSslModeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
          ),
        ),
      ]),
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
      ExternalTableDefinition: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The external table definition.')),
      ]),
      ExternalId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Value returned by a call to CreateEndpoint that can be used for cross-account validation. Use it on a subsequent call to CreateEndpoint to create the endpoint with a cross-account. ',
          ),
        ),
      ]),
      DynamoDbSettings: v.intersect([
        DynamoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the DynamoDB target endpoint. For more information, see the <code>DynamoDBSettings</code> structure.',
          ),
        ),
      ]),
      S3Settings: v.intersect([
        S3SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the S3 target endpoint. For more information, see the <code>S3Settings</code> structure.',
          ),
        ),
      ]),
      DmsTransferSettings: v.intersect([
        DmsTransferSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the DMS Transfer type source. For more information, see the DmsTransferSettings structure. ',
          ),
        ),
      ]),
      MongoDbSettings: v.intersect([
        MongoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the MongoDB source endpoint. For more information, see the <code>MongoDbSettings</code> structure.',
          ),
        ),
      ]),
      KinesisSettings: v.intersect([
        KinesisSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Amazon Kinesis target endpoint. For more information, see the <code>KinesisSettings</code> structure.',
          ),
        ),
      ]),
      KafkaSettings: v.intersect([
        KafkaSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Apache Kafka target endpoint. For more information, see the <code>KafkaSettings</code> structure.',
          ),
        ),
      ]),
      ElasticsearchSettings: v.intersect([
        ElasticsearchSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the OpenSearch source endpoint. For more information, see the <code>ElasticsearchSettings</code> structure.',
          ),
        ),
      ]),
      NeptuneSettings: v.intersect([
        NeptuneSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Amazon Neptune target endpoint. For more information, see the <code>NeptuneSettings</code> structure.',
          ),
        ),
      ]),
      RedshiftSettings: v.intersect([
        RedshiftSettingsSchema,
        v.pipe(v.any(), v.description('Settings for the Amazon Redshift endpoint.')),
      ]),
      PostgreSQLSettings: v.intersect([
        PostgreSQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the PostgreSQL source and target endpoint. For more information, see the <code>PostgreSQLSettings</code> structure.',
          ),
        ),
      ]),
      MySQLSettings: v.intersect([
        MySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the MySQL source and target endpoint. For more information, see the <code>MySQLSettings</code> structure.',
          ),
        ),
      ]),
      OracleSettings: v.intersect([
        OracleSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Oracle source and target endpoint. For more information, see the <code>OracleSettings</code> structure.',
          ),
        ),
      ]),
      SybaseSettings: v.intersect([
        SybaseSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the SAP ASE source and target endpoint. For more information, see the <code>SybaseSettings</code> structure.',
          ),
        ),
      ]),
      MicrosoftSQLServerSettings: v.intersect([
        MicrosoftSQLServerSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Microsoft SQL Server source and target endpoint. For more information, see the <code>MicrosoftSQLServerSettings</code> structure.',
          ),
        ),
      ]),
      IBMDb2Settings: v.intersect([
        IBMDb2SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the IBM Db2 LUW source endpoint. For more information, see the <code>IBMDb2Settings</code> structure. ',
          ),
        ),
      ]),
      DocDbSettings: DocDbSettingsSchema,
      RedisSettings: v.intersect([
        RedisSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for the Redis target endpoint. For more information, see the <code>RedisSettings</code> structure.',
          ),
        ),
      ]),
      GcpMySQLSettings: v.intersect([
        GcpMySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Settings in JSON format for the source GCP MySQL endpoint.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an endpoint of a database instance in response to operations such as the following:</p> <ul> <li> <p> <code>CreateEndpoint</code> </p> </li> <li> <p> <code>DescribeEndpoint</code> </p> </li> <li> <p> <code>ModifyEndpoint</code> </p> </li> </ul>',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const CreateEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('The endpoint that was created.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type CreateEndpointResponse = v.InferOutput<typeof CreateEndpointResponseSchema>

export const CreateEndpointMessageSchema = v.pipe(
  v.object({
    EndpointIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive hyphens.",
        ),
      ),
    ]),
    EndpointType: v.intersect([
      ReplicationEndpointTypeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        ),
      ),
    ]),
    EngineName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of engine for the endpoint. Valid values, depending on the <code>EndpointType</code> value, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"opensearch"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"docdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
        ),
      ),
    ]),
    Username: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user name to be used to log in to the endpoint database.'),
        ),
      ]),
    ),
    Password: v.optional(
      v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description('The password to be used to log in to the endpoint database.'),
        ),
      ]),
    ),
    ServerName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the server where the endpoint database resides.'),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The port used by the endpoint database.')),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName. To migrate to a specific database, use this setting and <code>targetDbType</code>.',
          ),
        ),
      ]),
    ),
    ExtraConnectionAttributes: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional attributes associated with the connection. Each attribute is specified as a name-value pair associated by an equal sign (=). Multiple attributes are separated by a semicolon (;) with no additional white space. For information on the attributes available for connecting your source or target endpoint, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Endpoints.html">Working with DMS Endpoints</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('One or more tags to be assigned to the endpoint.')),
      ]),
    ),
    CertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the certificate.')),
      ]),
    ),
    SslMode: v.optional(
      v.intersect([
        DmsSslModeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is <code>none</code> ',
          ),
        ),
      ]),
    ),
    ServiceAccessRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for the service access role that you want to use to create the endpoint. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
    ),
    ExternalTableDefinition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The external table definition. ')),
      ]),
    ),
    DynamoDbSettings: v.optional(
      v.intersect([
        DynamoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    S3Settings: v.optional(
      v.intersect([
        S3SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    DmsTransferSettings: v.optional(
      v.intersect([
        DmsTransferSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Possible settings include the following:</p> <ul> <li> <p> <code>ServiceAccessRoleArn</code> - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p> <code>BucketName</code> - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string", } </code> </p>',
          ),
        ),
      ]),
    ),
    MongoDbSettings: v.optional(
      v.intersect([
        MongoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    KinesisSettings: v.optional(
      v.intersect([
        KinesisSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    KafkaSettings: v.optional(
      v.intersect([
        KafkaSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    ElasticsearchSettings: v.optional(
      v.intersect([
        ElasticsearchSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide</i>.',
          ),
        ),
      ]),
    ),
    NeptuneSettings: v.optional(
      v.intersect([
        NeptuneSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    RedshiftSettings: v.optional(RedshiftSettingsSchema),
    PostgreSQLSettings: v.optional(
      v.intersect([
        PostgreSQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    MySQLSettings: v.optional(
      v.intersect([
        MySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    OracleSettings: v.optional(
      v.intersect([
        OracleSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    SybaseSettings: v.optional(
      v.intersect([
        SybaseSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    MicrosoftSQLServerSettings: v.optional(
      v.intersect([
        MicrosoftSQLServerSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    IBMDb2Settings: v.optional(
      v.intersect([
        IBMDb2SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    ResourceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          ),
        ),
      ]),
    ),
    DocDbSettings: v.optional(DocDbSettingsSchema),
    RedisSettings: v.optional(
      v.intersect([
        RedisSettingsSchema,
        v.pipe(v.any(), v.description('Settings in JSON format for the target Redis endpoint.')),
      ]),
    ),
    GcpMySQLSettings: v.optional(
      v.intersect([
        GcpMySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Settings in JSON format for the source GCP MySQL endpoint.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateEndpointMessage = v.InferOutput<typeof CreateEndpointMessageSchema>

export const KMSKeyNotAccessibleFaultSchema = v.any()

export type KMSKeyNotAccessibleFault = v.InferOutput<typeof KMSKeyNotAccessibleFaultSchema>

export const ResourceAlreadyExistsFaultSchema = v.any()

export type ResourceAlreadyExistsFault = v.InferOutput<typeof ResourceAlreadyExistsFaultSchema>

export const ResourceQuotaExceededFaultSchema = v.any()

export type ResourceQuotaExceededFault = v.InferOutput<typeof ResourceQuotaExceededFaultSchema>

export const S3AccessDeniedFaultSchema = v.any()

export type S3AccessDeniedFault = v.InferOutput<typeof S3AccessDeniedFaultSchema>

export const SourceIdsListSchema = v.array(StringSchema)

export type SourceIdsList = v.InferOutput<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = v.array(StringSchema)

export type EventCategoriesList = v.InferOutput<typeof EventCategoriesListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const EventSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      CustomerAwsId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services customer account associated with the DMS event notification subscription.',
          ),
        ),
      ]),
      CustSubscriptionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DMS event notification subscription Id.')),
      ]),
      SnsTopicArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The topic ARN of the DMS event notification subscription.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the DMS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that DMS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          ),
        ),
      ]),
      SubscriptionCreationTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time the DMS event notification subscription was created.'),
        ),
      ]),
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
          ),
        ),
      ]),
      SourceIdsList: v.intersect([
        SourceIdsListSchema,
        v.pipe(v.any(), v.description('A list of source Ids for the event subscription.')),
      ]),
      EventCategoriesList: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('A lists of event categories.')),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Boolean value that indicates if the event subscription is enabled.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an event notification subscription created by the <code>CreateEventSubscription</code> operation.',
  ),
)

export type EventSubscription = v.InferOutput<typeof EventSubscriptionSchema>

export const CreateEventSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventSubscription: v.intersect([
        EventSubscriptionSchema,
        v.pipe(v.any(), v.description('The event subscription that was created.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type CreateEventSubscriptionResponse = v.InferOutput<
  typeof CreateEventSubscriptionResponseSchema
>

export const CreateEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DMS event notification subscription. This name must be less than 255 characters.',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it. ',
        ),
      ),
    ]),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The type of DMS resource that generates the events. For example, if you want to be notified of events generated by a replication instance, you set this parameter to <code>replication-instance</code>. If this value isn't specified, all events are returned. </p> <p>Valid values: <code>replication-instance</code> | <code>replication-task</code> </p>",
          ),
        ),
      ]),
    ),
    EventCategories: v.optional(
      v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of event categories for a source type that you want to subscribe to. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    SourceIds: v.optional(
      v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of identifiers for which DMS provides notification events.</p> <p>If you don't specify a value, notifications are provided for all sources.</p> <p>If you specify multiple values, they must be of the same type. For example, if you specify a database instance ID, then all of the other values must be database instance IDs.</p>",
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A Boolean value; set to <code>true</code> to activate the subscription, or set to <code>false</code> to create the subscription but not activate it. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('One or more tags to be assigned to the event subscription.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateEventSubscriptionMessage = v.InferOutput<
  typeof CreateEventSubscriptionMessageSchema
>

export const SNSInvalidTopicFaultSchema = v.any()

export type SNSInvalidTopicFault = v.InferOutput<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = v.any()

export type SNSNoAuthorizationFault = v.InferOutput<typeof SNSNoAuthorizationFaultSchema>

export const KMSAccessDeniedFaultSchema = v.any()

export type KMSAccessDeniedFault = v.InferOutput<typeof KMSAccessDeniedFaultSchema>

export const KMSDisabledFaultSchema = v.any()

export type KMSDisabledFault = v.InferOutput<typeof KMSDisabledFaultSchema>

export const KMSInvalidStateFaultSchema = v.any()

export type KMSInvalidStateFault = v.InferOutput<typeof KMSInvalidStateFaultSchema>

export const KMSNotFoundFaultSchema = v.any()

export type KMSNotFoundFault = v.InferOutput<typeof KMSNotFoundFaultSchema>

export const KMSThrottlingFaultSchema = v.any()

export type KMSThrottlingFault = v.InferOutput<typeof KMSThrottlingFaultSchema>

export const CreateFleetAdvisorCollectorResponseSchema = v.partial(
  v.object({
    CollectorReferencedId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique ID of the new Fleet Advisor collector, for example: <code>22fda70c-40d5-4acf-b233-a495bd8eb7f5</code> ',
        ),
      ),
    ]),
    CollectorName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the new Fleet Advisor collector.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A summary description of the Fleet Advisor collector.')),
    ]),
    ServiceAccessRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
        ),
      ),
    ]),
    S3BucketName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 bucket that the collector uses to store inventory metadata.'),
      ),
    ]),
  }),
)

export type CreateFleetAdvisorCollectorResponse = v.InferOutput<
  typeof CreateFleetAdvisorCollectorResponseSchema
>

export const CreateFleetAdvisorCollectorRequestSchema = v.object({
  CollectorName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of your Fleet Advisor collector (for example, <code>sample-collector</code>).',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A summary description of your Fleet Advisor collector.')),
    ]),
  ),
  ServiceAccessRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
      ),
    ),
  ]),
})

export type CreateFleetAdvisorCollectorRequest = v.InferOutput<
  typeof CreateFleetAdvisorCollectorRequestSchema
>

export const S3ResourceNotFoundFaultSchema = v.any()

export type S3ResourceNotFoundFault = v.InferOutput<typeof S3ResourceNotFoundFaultSchema>

export const VpcSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      VpcSecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC security group ID.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the VPC security group.')),
      ]),
    }),
  ),
  v.description(
    'Describes the status of a security group associated with the virtual private cloud (VPC) hosting your replication and DB instances.',
  ),
)

export type VpcSecurityGroupMembership = v.InferOutput<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = v.array(VpcSecurityGroupMembershipSchema)

export type VpcSecurityGroupMembershipList = v.InferOutput<
  typeof VpcSecurityGroupMembershipListSchema
>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Availability Zone.')),
      ]),
    }),
  ),
  v.description(
    'The name of an Availability Zone for use during database migration. <code>AvailabilityZone</code> is an optional parameter to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html"> <code>CreateReplicationInstance</code> </a> operation, and it’s value relates to the Amazon Web Services Region of an endpoint. For example, the availability zone of an endpoint in the us-east-1 region might be us-east-1a, us-east-1b, us-east-1c, or us-east-1d.',
  ),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subnet identifier.')),
      ]),
      SubnetAvailabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(v.any(), v.description('The Availability Zone of the subnet.')),
      ]),
      SubnetStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the subnet.')),
      ]),
    }),
  ),
  v.description(
    'In response to a request by the <code>DescribeReplicationSubnetGroups</code> operation, this object identifies a subnet by its given Availability Zone, subnet identifier, and status.',
  ),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(SubnetSchema)

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const ReplicationSubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationSubnetGroupIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the replication instance subnet group.')),
      ]),
      ReplicationSubnetGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description for the replication subnet group.')),
      ]),
      VpcId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the VPC.'))]),
      SubnetGroupStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the subnet group.')),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(v.any(), v.description('The subnets that are in the subnet group.')),
      ]),
      SupportedNetworkTypes: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a subnet group in response to a request by the <code>DescribeReplicationSubnetGroups</code> operation.',
  ),
)

export type ReplicationSubnetGroup = v.InferOutput<typeof ReplicationSubnetGroupSchema>

export const ReplicationPendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine version number of the replication instance.')),
      ]),
      NetworkType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about the values of pending modifications to a replication instance. This data type is an object of the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ReplicationInstance.html"> <code>ReplicationInstance</code> </a> user-defined data type. ',
  ),
)

export type ReplicationPendingModifiedValues = v.InferOutput<
  typeof ReplicationPendingModifiedValuesSchema
>

export const ReplicationInstancePublicIpAddressListSchema = v.array(StringSchema)

export type ReplicationInstancePublicIpAddressList = v.InferOutput<
  typeof ReplicationInstancePublicIpAddressListSchema
>

export const ReplicationInstancePrivateIpAddressListSchema = v.array(StringSchema)

export type ReplicationInstancePrivateIpAddressList = v.InferOutput<
  typeof ReplicationInstancePrivateIpAddressListSchema
>

export const ReplicationInstanceIpv6AddressListSchema = v.array(StringSchema)

export type ReplicationInstanceIpv6AddressList = v.InferOutput<
  typeof ReplicationInstanceIpv6AddressListSchema
>

export const ReplicationInstanceSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>',
          ),
        ),
      ]),
      ReplicationInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          ),
        ),
      ]),
      ReplicationInstanceStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>"available"</code> </p> </li> <li> <p> <code>"creating"</code> </p> </li> <li> <p> <code>"deleted"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"modifying"</code> </p> </li> <li> <p> <code>"upgrading"</code> </p> </li> <li> <p> <code>"rebooting"</code> </p> </li> <li> <p> <code>"resetting-master-credentials"</code> </p> </li> <li> <p> <code>"storage-full"</code> </p> </li> <li> <p> <code>"incompatible-credentials"</code> </p> </li> <li> <p> <code>"incompatible-network"</code> </p> </li> <li> <p> <code>"maintenance"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          ),
        ),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time the replication instance was created.')),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(v.any(), v.description('The VPC security group for the instance.')),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone for the instance.')),
      ]),
      ReplicationSubnetGroup: v.intersect([
        ReplicationSubnetGroupSchema,
        v.pipe(v.any(), v.description('The subnet group for the replication instance.')),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        ReplicationPendingModifiedValuesSchema,
        v.pipe(v.any(), v.description('The pending modification values.')),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value indicating if minor version upgrades will be automatically applied to the instance.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
      ]),
      ReplicationInstancePublicIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The public IP address of the replication instance.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      ReplicationInstancePrivateIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The private IP address of the replication instance.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      ReplicationInstancePublicIpAddresses: v.intersect([
        ReplicationInstancePublicIpAddressListSchema,
        v.pipe(
          v.any(),
          v.description('One or more public IP addresses for the replication instance.'),
        ),
      ]),
      ReplicationInstancePrivateIpAddresses: v.intersect([
        ReplicationInstancePrivateIpAddressListSchema,
        v.pipe(
          v.any(),
          v.description('One or more private IP addresses for the replication instance.'),
        ),
      ]),
      ReplicationInstanceIpv6Addresses: v.intersect([
        ReplicationInstanceIpv6AddressListSchema,
        v.pipe(v.any(), v.description('One or more IPv6 addresses for the replication instance.')),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
          ),
        ),
      ]),
      SecondaryAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone of the standby replication instance in a Multi-AZ deployment.',
          ),
        ),
      ]),
      FreeUntil: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The expiration date of the free replication instance that is part of the Free DMS program. ',
          ),
        ),
      ]),
      DnsNameServers: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS name servers supported for the replication instance to access your on-premise source or target database.',
          ),
        ),
      ]),
      NetworkType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information that defines a replication instance.'),
)

export type ReplicationInstance = v.InferOutput<typeof ReplicationInstanceSchema>

export const CreateReplicationInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstance: v.intersect([
        ReplicationInstanceSchema,
        v.pipe(v.any(), v.description('The replication instance that was created.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type CreateReplicationInstanceResponse = v.InferOutput<
  typeof CreateReplicationInstanceResponseSchema
>

export const VpcSecurityGroupIdListSchema = v.array(StringSchema)

export type VpcSecurityGroupIdList = v.InferOutput<typeof VpcSecurityGroupIdListSchema>

export const CreateReplicationInstanceMessageSchema = v.pipe(
  v.object({
    ReplicationInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The replication instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
        ),
      ),
    ]),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of storage (in gigabytes) to be initially allocated for the replication instance.',
          ),
        ),
      ]),
    ),
    ReplicationInstanceClass: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        ),
      ),
    ]),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
          ),
        ),
      ]),
    ),
    AvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Availability Zone where the replication instance will be created. The default value is a random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for example: <code>us-east-1d</code> ",
          ),
        ),
      ]),
    ),
    ReplicationSubnetGroupIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A subnet group to associate with the replication instance.'),
        ),
      ]),
    ),
    PreferredMaintenanceWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Default: A 30-minute window selected at random from an 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          ),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p>',
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether minor engine upgrades are applied automatically to the replication instance during the maintenance window. This parameter defaults to <code>true</code>.</p> <p>Default: <code>true</code> </p> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you create a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you create a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter. </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('One or more tags to be assigned to the replication instance.'),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
    ),
    PubliclyAccessible: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
          ),
        ),
      ]),
    ),
    DnsNameServers: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom DNS name servers supported for the replication instance to access your on-premise source or target database. This list overrides the default name servers supported by the replication instance. You can specify a comma-separated list of internet addresses for up to four on-premise DNS name servers. For example: <code>"1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4"</code> ',
          ),
        ),
      ]),
    ),
    ResourceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateReplicationInstanceMessage = v.InferOutput<
  typeof CreateReplicationInstanceMessageSchema
>

export const InsufficientResourceCapacityFaultSchema = v.any()

export type InsufficientResourceCapacityFault = v.InferOutput<
  typeof InsufficientResourceCapacityFaultSchema
>

export const StorageQuotaExceededFaultSchema = v.any()

export type StorageQuotaExceededFault = v.InferOutput<typeof StorageQuotaExceededFaultSchema>

export const ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema = v.any()

export type ReplicationSubnetGroupDoesNotCoverEnoughAZs = v.InferOutput<
  typeof ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const InvalidSubnetSchema = v.any()

export type InvalidSubnet = v.InferOutput<typeof InvalidSubnetSchema>

export const CreateReplicationSubnetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationSubnetGroup: v.intersect([
        ReplicationSubnetGroupSchema,
        v.pipe(v.any(), v.description('The replication subnet group that was created.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ ReplicationSubnetGroup: {} }] }),
)

export type CreateReplicationSubnetGroupResponse = v.InferOutput<
  typeof CreateReplicationSubnetGroupResponseSchema
>

export const SubnetIdentifierListSchema = v.array(StringSchema)

export type SubnetIdentifierList = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateReplicationSubnetGroupMessageSchema = v.pipe(
  v.object({
    ReplicationSubnetGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the replication subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters, periods, spaces, underscores, or hyphens. Must not be "default".</p> <p>Example: <code>mySubnetgroup</code> </p>',
        ),
      ),
    ]),
    ReplicationSubnetGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the subnet group.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('One or more subnet IDs to be assigned to the subnet group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('One or more tags to be assigned to the subnet group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateReplicationSubnetGroupMessage = v.InferOutput<
  typeof CreateReplicationSubnetGroupMessageSchema
>

export const MigrationTypeValueSchema = v.picklist(['full-load', 'cdc', 'full-load-and-cdc'])

export type MigrationTypeValue = v.InferOutput<typeof MigrationTypeValueSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ReplicationTaskStatsSchema = v.pipe(
  v.partial(
    v.object({
      FullLoadProgressPercent: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The percent complete for the full load migration task.')),
      ]),
      ElapsedTimeMillis: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The elapsed time of the task, in milliseconds.')),
      ]),
      TablesLoaded: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of tables loaded for this task.')),
      ]),
      TablesLoading: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of tables currently loading for this task.')),
      ]),
      TablesQueued: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of tables queued for this task.')),
      ]),
      TablesErrored: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of errors that have occurred during this task.')),
      ]),
      FreshStartDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the replication task was started either with a fresh start or a target reload.',
          ),
        ),
      ]),
      StartDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the replication task was started either with a fresh start or a resume. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html#DMS-StartReplicationTask-request-StartReplicationTaskType">StartReplicationTaskType</a>.',
          ),
        ),
      ]),
      StopDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the replication task was stopped.')),
      ]),
      FullLoadStartDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the replication task full load was started.')),
      ]),
      FullLoadFinishDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the replication task full load was completed.')),
      ]),
    }),
  ),
  v.description(
    'In response to a request by the <code>DescribeReplicationTasks</code> operation, this object provides a collection of statistics about a replication task.',
  ),
)

export type ReplicationTaskStats = v.InferOutput<typeof ReplicationTaskStatsSchema>

export const ReplicationTaskSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user-assigned replication task identifier or name.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
      SourceEndpointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that uniquely identifies the endpoint.'),
        ),
      ]),
      TargetEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN that uniquely identifies the endpoint.')),
      ]),
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the replication instance.')),
      ]),
      MigrationType: v.intersect([
        MigrationTypeValueSchema,
        v.pipe(v.any(), v.description('The type of migration.')),
      ]),
      TableMappings: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Table mappings specified in the task.')),
      ]),
      ReplicationTaskSettings: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The settings for the replication task.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the replication task. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"moving"</code> – The task is being moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"creating"</code> – The task is being created in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html"> <code>CreateReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"deleting"</code> – The task is being deleted in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed"</code> – The task failed to successfully complete the database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed-move"</code> – The task failed to move in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"modifying"</code> – The task definition is being modified in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html"> <code>ModifyReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"ready"</code> – The task is in a <code>ready</code> state where it can respond to other task operations, such as <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> or <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a>. </p> </li> <li> <p> <code>"running"</code> – The task is performing a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"starting"</code> – The task is preparing to perform a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopped"</code> – The task has stopped in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopping"</code> – The task is preparing to stop in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"testing"</code> – The database migration specified for this task is being tested in response to running either the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> or the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation.</p> <note> <p> <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> is an improved premigration task assessment operation. The <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation assesses data type compatibility only between the source and target database of a given migration task. In contrast, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> enables you to specify a variety of premigration task assessments in addition to data type compatibility. These assessments include ones for the validity of primary key definitions and likely issues with database migration performance, among others.</p> </note> </li> </ul>',
          ),
        ),
      ]),
      LastFailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The last error (failure) message generated for the replication task.'),
        ),
      ]),
      StopReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reason the replication task was stopped. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"Stop Reason NORMAL"</code> </p> </li> <li> <p> <code>"Stop Reason RECOVERABLE_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FATAL_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FULL_LOAD_ONLY_FINISHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_FULL_LOAD"</code> – Full load completed, with cached changes not applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_CACHED_EVENTS"</code> – Full load completed, with cached changes applied</p> </li> <li> <p> <code>"Stop Reason EXPRESS_LICENSE_LIMITS_REACHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_DDL_APPLY"</code> – User-defined stop task after DDL applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_MEMORY"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_DISK"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_SERVER_TIME"</code> – User-defined server time for stopping task</p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_COMMIT_TIME"</code> – User-defined commit time for stopping task</p> </li> <li> <p> <code>"Stop Reason RECONFIGURATION_RESTART"</code> </p> </li> <li> <p> <code>"Stop Reason RECYCLE_TASK"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ReplicationTaskCreationDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the replication task was created.')),
      ]),
      ReplicationTaskStartDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the replication task is scheduled to start.')),
      ]),
      CdcStartPosition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either <code>CdcStartPosition</code> or <code>CdcStartTime</code> to specify when you want the CDC operation to start. Specifying both values results in an error.</p> <p>The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p>',
          ),
        ),
      ]),
      CdcStopPosition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          ),
        ),
      ]),
      RecoveryCheckpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You can provide this value to the <code>CdcStartPosition</code> parameter to start a CDC operation that begins at that checkpoint.',
          ),
        ),
      ]),
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task.')),
      ]),
      ReplicationTaskStats: v.intersect([
        ReplicationTaskStatsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The statistics for the task, including elapsed time, tables loaded, and table errors.',
          ),
        ),
      ]),
      TaskData: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
      TargetReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the replication instance to which this task is moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation. Otherwise, this response parameter isn\'t a member of the <code>ReplicationTask</code> object.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes a replication task created by the <code>CreateReplicationTask</code> operation.',
  ),
)

export type ReplicationTask = v.InferOutput<typeof ReplicationTaskSchema>

export const CreateReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The replication task that was created.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type CreateReplicationTaskResponse = v.InferOutput<
  typeof CreateReplicationTaskResponseSchema
>

export const CreateReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An identifier for the replication task.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        ),
      ),
    ]),
    SourceEndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) that uniquely identifies the source endpoint.',
        ),
      ),
    ]),
    TargetEndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) that uniquely identifies the target endpoint.',
        ),
      ),
    ]),
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a replication instance.')),
    ]),
    MigrationType: v.intersect([
      MigrationTypeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
        ),
      ),
    ]),
    TableMappings: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The table mappings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html">Using Table Mapping to Specify Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
        ),
      ),
    ]),
    ReplicationTaskSettings: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Overall settings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.html">Specifying Task Settings for Database Migration Service Tasks</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    CdcStartTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          ),
        ),
      ]),
    ),
    CdcStartPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    CdcStopPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('One or more tags to be assigned to the replication task.')),
      ]),
    ),
    TaskData: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    ResourceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateReplicationTaskMessage = v.InferOutput<typeof CreateReplicationTaskMessageSchema>

export const CertificateWalletSchema = v.string()

export type CertificateWallet = v.InferOutput<typeof CertificateWalletSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      CertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          ),
        ),
      ]),
      CertificateCreationDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date that the certificate was created.')),
      ]),
      CertificatePem: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
          ),
        ),
      ]),
      CertificateWallet: v.intersect([
        CertificateWalletSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of an imported Oracle Wallet certificate for use with SSL. Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> ',
          ),
        ),
      ]),
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the certificate.')),
      ]),
      CertificateOwner: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The owner of the certificate.')),
      ]),
      ValidFromDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The beginning date that the certificate is valid.')),
      ]),
      ValidToDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The final date that the certificate is valid.')),
      ]),
      SigningAlgorithm: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The signing algorithm for the certificate.')),
      ]),
      KeyLength: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The key length of the cryptographic algorithm being used.')),
      ]),
    }),
  ),
  v.description(
    'The SSL certificate that can be used to encrypt connections between the endpoints and the replication instance.',
  ),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const DeleteCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      Certificate: v.intersect([
        CertificateSchema,
        v.pipe(v.any(), v.description('The Secure Sockets Layer (SSL) certificate.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ Certificate: {} }] }),
)

export type DeleteCertificateResponse = v.InferOutput<typeof DeleteCertificateResponseSchema>

export const DeleteCertificateMessageSchema = v.object({
  CertificateArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the certificate.')),
  ]),
})

export type DeleteCertificateMessage = v.InferOutput<typeof DeleteCertificateMessageSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the replication instance.')),
      ]),
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN string that uniquely identifies the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The connection status. This parameter can return one of the following values:</p> <ul> <li> <p> <code>"successful"</code> </p> </li> <li> <p> <code>"testing"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      LastFailureMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message when the connection last failed.')),
      ]),
      EndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the endpoint. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          ),
        ),
      ]),
      ReplicationInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The replication instance identifier. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Status of the connection between an endpoint and a replication instance, including Amazon Resource Names (ARNs) and the last error message issued.',
  ),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const DeleteConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('The connection that is being deleted.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Connection: {} }] }),
)

export type DeleteConnectionResponse = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteConnectionMessage = v.InferOutput<typeof DeleteConnectionMessageSchema>

export const DeleteEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('The endpoint that was deleted.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type DeleteEndpointResponse = v.InferOutput<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteEndpointMessage = v.InferOutput<typeof DeleteEndpointMessageSchema>

export const DeleteEventSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventSubscription: v.intersect([
        EventSubscriptionSchema,
        v.pipe(v.any(), v.description('The event subscription that was deleted.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DeleteEventSubscriptionResponse = v.InferOutput<
  typeof DeleteEventSubscriptionResponseSchema
>

export const DeleteEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the DMS event notification subscription to be deleted.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteEventSubscriptionMessage = v.InferOutput<
  typeof DeleteEventSubscriptionMessageSchema
>

export const DeleteCollectorRequestSchema = v.object({
  CollectorReferencedId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The reference ID of the Fleet Advisor collector to delete.')),
  ]),
})

export type DeleteCollectorRequest = v.InferOutput<typeof DeleteCollectorRequestSchema>

export const CollectorNotFoundFaultSchema = v.any()

export type CollectorNotFoundFault = v.InferOutput<typeof CollectorNotFoundFaultSchema>

export const DeleteFleetAdvisorDatabasesResponseSchema = v.partial(
  v.object({
    DatabaseIds: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('The IDs of the databases that the operation deleted.')),
    ]),
  }),
)

export type DeleteFleetAdvisorDatabasesResponse = v.InferOutput<
  typeof DeleteFleetAdvisorDatabasesResponseSchema
>

export const DeleteFleetAdvisorDatabasesRequestSchema = v.object({
  DatabaseIds: v.intersect([
    StringListSchema,
    v.pipe(v.any(), v.description('The IDs of the Fleet Advisor collector databases to delete.')),
  ]),
})

export type DeleteFleetAdvisorDatabasesRequest = v.InferOutput<
  typeof DeleteFleetAdvisorDatabasesRequestSchema
>

export const InvalidOperationFaultSchema = v.any()

export type InvalidOperationFault = v.InferOutput<typeof InvalidOperationFaultSchema>

export const DeleteReplicationInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstance: v.intersect([
        ReplicationInstanceSchema,
        v.pipe(v.any(), v.description('The replication instance that was deleted.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type DeleteReplicationInstanceResponse = v.InferOutput<
  typeof DeleteReplicationInstanceResponseSchema
>

export const DeleteReplicationInstanceMessageSchema = v.pipe(
  v.object({
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the replication instance to be deleted.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteReplicationInstanceMessage = v.InferOutput<
  typeof DeleteReplicationInstanceMessageSchema
>

export const DeleteReplicationSubnetGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
  v.metadata({ examples: [{}] }),
)

export type DeleteReplicationSubnetGroupResponse = v.InferOutput<
  typeof DeleteReplicationSubnetGroupResponseSchema
>

export const DeleteReplicationSubnetGroupMessageSchema = v.pipe(
  v.object({
    ReplicationSubnetGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The subnet group name of the replication instance.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteReplicationSubnetGroupMessage = v.InferOutput<
  typeof DeleteReplicationSubnetGroupMessageSchema
>

export const DeleteReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The deleted replication task.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type DeleteReplicationTaskResponse = v.InferOutput<
  typeof DeleteReplicationTaskResponseSchema
>

export const DeleteReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the replication task to be deleted.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteReplicationTaskMessage = v.InferOutput<typeof DeleteReplicationTaskMessageSchema>

export const DeleteReplicationTaskAssessmentRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskAssessmentRun: v.intersect([
        ReplicationTaskAssessmentRunSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>ReplicationTaskAssessmentRun</code> object for the deleted assessment run.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DeleteReplicationTaskAssessmentRunResponse = v.InferOutput<
  typeof DeleteReplicationTaskAssessmentRunResponseSchema
>

export const DeleteReplicationTaskAssessmentRunMessageSchema = v.pipe(
  v.object({
    ReplicationTaskAssessmentRunArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the premigration assessment run to be deleted.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteReplicationTaskAssessmentRunMessage = v.InferOutput<
  typeof DeleteReplicationTaskAssessmentRunMessageSchema
>

export const AccountQuotaSchema = v.pipe(
  v.partial(
    v.object({
      AccountQuotaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the DMS quota for this Amazon Web Services account.'),
        ),
      ]),
      Used: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The amount currently used toward the quota maximum.')),
      ]),
      Max: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The maximum allowed value for the quota.')),
      ]),
    }),
  ),
  v.description(
    'Describes a quota for an Amazon Web Services account, for example the number of replication instances allowed.',
  ),
)

export type AccountQuota = v.InferOutput<typeof AccountQuotaSchema>

export const AccountQuotaListSchema = v.array(AccountQuotaSchema)

export type AccountQuotaList = v.InferOutput<typeof AccountQuotaListSchema>

export const DescribeAccountAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountQuotas: v.intersect([
        AccountQuotaListSchema,
        v.pipe(v.any(), v.description('Account quota information.')),
      ]),
      UniqueAccountIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique DMS identifier for an account in a particular Amazon Web Services Region. The value of this identifier has the following format: <code>c99999999999</code>. DMS uses this identifier to name artifacts. For example, DMS uses this identifier to name the default Amazon S3 bucket for storing task assessment reports in a given Amazon Web Services Region. The format of this S3 bucket name is the following: <code>dms-<i>AccountNumber</i>-<i>UniqueAccountIdentifier</i>.</code> Here is an example name for this default S3 bucket: <code>dms-111122223333-c44445555666</code>.</p> <note> <p>DMS supports the <code>UniqueAccountIdentifier</code> parameter in versions 3.1.4 and later.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
    examples: [
      {
        AccountQuotas: [
          { AccountQuotaName: 'ReplicationInstances', Max: 20, Used: 0 },
          { AccountQuotaName: 'AllocatedStorage', Max: 20, Used: 0 },
          { AccountQuotaName: 'Endpoints', Max: 20, Used: 0 },
        ],
      },
    ],
  }),
)

export type DescribeAccountAttributesResponse = v.InferOutput<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesMessageSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DescribeAccountAttributesMessage = v.InferOutput<
  typeof DescribeAccountAttributesMessageSchema
>

export const IndividualAssessmentNameListSchema = v.array(StringSchema)

export type IndividualAssessmentNameList = v.InferOutput<typeof IndividualAssessmentNameListSchema>

export const DescribeApplicableIndividualAssessmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      IndividualAssessmentNames: v.intersect([
        IndividualAssessmentNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of names for the individual assessments supported by the premigration assessment run that you start based on the specified request parameters. For more information on the available individual assessments, including compatibility with different migration task configurations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Working with premigration assessment runs</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeApplicableIndividualAssessmentsResponse = v.InferOutput<
  typeof DescribeApplicableIndividualAssessmentsResponseSchema
>

export const DescribeApplicableIndividualAssessmentsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
          ),
        ),
      ]),
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of a replication instance on which you want to base the default list of individual assessments.',
          ),
        ),
      ]),
      SourceEngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of a database engine that the specified replication instance supports as a source.',
          ),
        ),
      ]),
      TargetEngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of a database engine that the specified replication instance supports as a target.',
          ),
        ),
      ]),
      MigrationType: v.intersect([
        MigrationTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the migration type that each provided individual assessment must support.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeApplicableIndividualAssessmentsMessage = v.InferOutput<
  typeof DescribeApplicableIndividualAssessmentsMessageSchema
>

export const CertificateListSchema = v.array(CertificateSchema)

export type CertificateList = v.InferOutput<typeof CertificateListSchema>

export const DescribeCertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([StringSchema, v.pipe(v.any(), v.description('The pagination token.'))]),
      Certificates: v.intersect([
        CertificateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Secure Sockets Layer (SSL) certificates associated with the replication instance.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ Certificates: [], Marker: '' }] }),
)

export type DescribeCertificatesResponse = v.InferOutput<typeof DescribeCertificatesResponseSchema>

export const FilterValueListSchema = v.array(StringSchema)

export type FilterValueList = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter as specified for a <code>Describe*</code> or similar operation.',
        ),
      ),
    ]),
    Values: v.intersect([
      FilterValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filter value, which can specify one or more values used to narrow the returned results.',
        ),
      ),
    ]),
  }),
  v.description(
    'Identifies the name and value of a filter object. This filter is used to limit the number and type of DMS objects that are returned for a particular <code>Describe*</code> call or similar operation. Filters are used as an optional parameter for certain API operations. ',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.array(FilterSchema)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 10</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        ),
      ),
    ]),
  }),
)

export type DescribeCertificatesMessage = v.InferOutput<typeof DescribeCertificatesMessageSchema>

export const ConnectionListSchema = v.array(ConnectionSchema)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const DescribeConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      Connections: v.intersect([
        ConnectionListSchema,
        v.pipe(v.any(), v.description('A description of the connections.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type DescribeConnectionsResponse = v.InferOutput<typeof DescribeConnectionsResponseSchema>

export const DescribeConnectionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeConnectionsMessage = v.InferOutput<typeof DescribeConnectionsMessageSchema>

export const EndpointSettingTypeValueSchema = v.picklist(['string', 'boolean', 'integer', 'enum'])

export type EndpointSettingTypeValue = v.InferOutput<typeof EndpointSettingTypeValueSchema>

export const EndpointSettingEnumValuesSchema = v.array(StringSchema)

export type EndpointSettingEnumValues = v.InferOutput<typeof EndpointSettingEnumValuesSchema>

export const EndpointSettingSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name that you want to give the endpoint settings.')),
      ]),
      Type: v.intersect([
        EndpointSettingTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          ),
        ),
      ]),
      EnumValues: v.intersect([
        EndpointSettingEnumValuesSchema,
        v.pipe(v.any(), v.description('Enumerated values to use for this endpoint.')),
      ]),
      Sensitive: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('A value that marks this endpoint setting as sensitive.')),
      ]),
      Units: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unit of measure for this endpoint setting.')),
      ]),
      Applicability: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relevance or validity of an endpoint setting for an engine name and its endpoint type.',
          ),
        ),
      ]),
      IntValueMin: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum value of an endpoint setting that is of type <code>int</code>.',
          ),
        ),
      ]),
      IntValueMax: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum value of an endpoint setting that is of type <code>int</code>.',
          ),
        ),
      ]),
      DefaultValue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default value of the endpoint setting if no value is specified using <code>CreateEndpoint</code> or <code>ModifyEndpoint</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Endpoint settings.'),
)

export type EndpointSetting = v.InferOutput<typeof EndpointSettingSchema>

export const EndpointSettingsListSchema = v.array(EndpointSettingSchema)

export type EndpointSettingsList = v.InferOutput<typeof EndpointSettingsListSchema>

export const DescribeEndpointSettingsResponseSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    EndpointSettings: v.intersect([
      EndpointSettingsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Descriptions of the endpoint settings available for your source or target database engine.',
        ),
      ),
    ]),
  }),
)

export type DescribeEndpointSettingsResponse = v.InferOutput<
  typeof DescribeEndpointSettingsResponseSchema
>

export const DescribeEndpointSettingsMessageSchema = v.object({
  EngineName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The databse engine used for your source or target endpoint.')),
  ]),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeEndpointSettingsMessage = v.InferOutput<
  typeof DescribeEndpointSettingsMessageSchema
>

export const SupportedEndpointTypeSchema = v.pipe(
  v.partial(
    v.object({
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          ),
        ),
      ]),
      SupportsCDC: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates if change data capture (CDC) is supported.')),
      ]),
      EndpointType: v.intersect([
        ReplicationEndpointTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          ),
        ),
      ]),
      ReplicationInstanceEngineMinimumVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The earliest DMS engine version that supports this endpoint engine. Note that endpoint engines released with DMS versions earlier than 3.1.1 do not return a value for this parameter.',
          ),
        ),
      ]),
      EngineDisplayName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information about types of supported endpoints in response to a request by the <code>DescribeEndpointTypes</code> operation. This information includes the type of endpoint, the database engine name, and whether change data capture (CDC) is supported.',
  ),
)

export type SupportedEndpointType = v.InferOutput<typeof SupportedEndpointTypeSchema>

export const SupportedEndpointTypeListSchema = v.array(SupportedEndpointTypeSchema)

export type SupportedEndpointTypeList = v.InferOutput<typeof SupportedEndpointTypeListSchema>

export const DescribeEndpointTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      SupportedEndpointTypes: v.intersect([
        SupportedEndpointTypeListSchema,
        v.pipe(v.any(), v.description('The types of endpoints that are supported.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', SupportedEndpointTypes: [] }] }),
)

export type DescribeEndpointTypesResponse = v.InferOutput<
  typeof DescribeEndpointTypesResponseSchema
>

export const DescribeEndpointTypesMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEndpointTypesMessage = v.InferOutput<typeof DescribeEndpointTypesMessageSchema>

export const EndpointListSchema = v.array(EndpointSchema)

export type EndpointList = v.InferOutput<typeof EndpointListSchema>

export const DescribeEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      Endpoints: v.intersect([
        EndpointListSchema,
        v.pipe(v.any(), v.description('Endpoint description.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Endpoints: [], Marker: '' }] }),
)

export type DescribeEndpointsResponse = v.InferOutput<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEndpointsMessage = v.InferOutput<typeof DescribeEndpointsMessageSchema>

export const EventCategoryGroupSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
          ),
        ),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(" A list of event categories from a source type that you've chosen."),
        ),
      ]),
    }),
  ),
  v.description(
    'Lists categories of events subscribed to, and generated by, the applicable DMS resource type. This data type appears in response to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_EventCategoryGroup.html"> <code>DescribeEventCategories</code> </a> action.',
  ),
)

export type EventCategoryGroup = v.InferOutput<typeof EventCategoryGroupSchema>

export const EventCategoryGroupListSchema = v.array(EventCategoryGroupSchema)

export type EventCategoryGroupList = v.InferOutput<typeof EventCategoryGroupListSchema>

export const DescribeEventCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventCategoryGroupList: v.intersect([
        EventCategoryGroupListSchema,
        v.pipe(v.any(), v.description('A list of event categories.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventCategoriesResponse = v.InferOutput<
  typeof DescribeEventCategoriesResponseSchema
>

export const DescribeEventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-task</p>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description('Filters applied to the event categories.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventCategoriesMessage = v.InferOutput<
  typeof DescribeEventCategoriesMessageSchema
>

export const EventSubscriptionsListSchema = v.array(EventSubscriptionSchema)

export type EventSubscriptionsList = v.InferOutput<typeof EventSubscriptionsListSchema>

export const DescribeEventSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      EventSubscriptionsList: v.intersect([
        EventSubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of event subscriptions.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventSubscriptionsResponse = v.InferOutput<
  typeof DescribeEventSubscriptionsResponseSchema
>

export const DescribeEventSubscriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DMS event subscription to be described.')),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventSubscriptionsMessage = v.InferOutput<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const SourceTypeSchema = v.literal('replication-instance')

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The identifier of an event source.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | endpoint | replication-task</p>',
          ),
        ),
      ]),
      Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The event message.'))]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description('The event categories available for the specified source type.'),
        ),
      ]),
      Date: v.intersect([TStampSchema, v.pipe(v.any(), v.description('The date of the event.'))]),
    }),
  ),
  v.description(
    'Describes an identifiable significant activity that affects a replication instance or task. This object can provide the message, the available event categories, the date and source of the event, and the DMS resource type.',
  ),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventList = v.InferOutput<typeof EventListSchema>

export const DescribeEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('The events described.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventsResponse = v.InferOutput<typeof DescribeEventsResponseSchema>

export const DescribeEventsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The identifier of an event source.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The start time for the events to be listed.')),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The end time for the events to be listed.')),
      ]),
      Duration: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The duration of the events to be listed.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description("A list of event categories for the source type that you've chosen."),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventsMessage = v.InferOutput<typeof DescribeEventsMessageSchema>

export const VersionStatusSchema = v.picklist(['UP_TO_DATE', 'OUTDATED', 'UNSUPPORTED'])

export type VersionStatus = v.InferOutput<typeof VersionStatusSchema>

export const CollectorStatusSchema = v.picklist(['UNREGISTERED', 'ACTIVE'])

export type CollectorStatus = v.InferOutput<typeof CollectorStatusSchema>

export const CollectorHealthCheckSchema = v.pipe(
  v.partial(
    v.object({
      CollectorStatus: v.intersect([
        CollectorStatusSchema,
        v.pipe(v.any(), v.description('The status of the Fleet Advisor collector.')),
      ]),
      LocalCollectorS3Access: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Whether the local collector can access its Amazon S3 bucket.'),
        ),
      ]),
      WebCollectorS3Access: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Whether the web collector can access its Amazon S3 bucket.'),
        ),
      ]),
      WebCollectorGrantedRoleBasedAccess: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the role that you provided when creating the Fleet Advisor collector has sufficient permissions to access the Fleet Advisor web collector.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the last Fleet Advisor collector health check.'),
)

export type CollectorHealthCheck = v.InferOutput<typeof CollectorHealthCheckSchema>

export const InventoryDataSchema = v.pipe(
  v.partial(
    v.object({
      NumberOfDatabases: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of databases in the Fleet Advisor collector inventory.'),
        ),
      ]),
      NumberOfSchemas: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of schemas in the Fleet Advisor collector inventory.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a Fleet Advisor collector inventory.'),
)

export type InventoryData = v.InferOutput<typeof InventoryDataSchema>

export const CollectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      CollectorReferencedId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reference ID of the Fleet Advisor collector.')),
      ]),
      CollectorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Fleet Advisor collector .')),
      ]),
      CollectorVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of your Fleet Advisor collector, in semantic versioning format, for example <code>1.0.2</code> ',
          ),
        ),
      ]),
      VersionStatus: v.intersect([
        VersionStatusSchema,
        v.pipe(v.any(), v.description('Whether the collector version is up to date.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A summary description of the Fleet Advisor collector.')),
      ]),
      S3BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
          ),
        ),
      ]),
      ServiceAccessRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
          ),
        ),
      ]),
      CollectorHealthCheck: CollectorHealthCheckSchema,
      LastDataReceived: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp of the last time the collector received data, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          ),
        ),
      ]),
      RegisteredDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when DMS registered the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when you created the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          ),
        ),
      ]),
      ModifiedDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when DMS last modified the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          ),
        ),
      ]),
      InventoryData: InventoryDataSchema,
    }),
  ),
  v.description('Describes a Fleet Advisor collector.'),
)

export type CollectorResponse = v.InferOutput<typeof CollectorResponseSchema>

export const CollectorResponsesSchema = v.array(CollectorResponseSchema)

export type CollectorResponses = v.InferOutput<typeof CollectorResponsesSchema>

export const DescribeFleetAdvisorCollectorsResponseSchema = v.partial(
  v.object({
    Collectors: v.intersect([
      CollectorResponsesSchema,
      v.pipe(
        v.any(),
        v.description(
          "Provides descriptions of the Fleet Advisor collectors, including the collectors' name and ID, and the latest inventory data. ",
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorCollectorsResponse = v.InferOutput<
  typeof DescribeFleetAdvisorCollectorsResponseSchema
>

export const DescribeFleetAdvisorCollectorsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('Sets the maximum number of records returned in the response.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorCollectorsRequest = v.InferOutput<
  typeof DescribeFleetAdvisorCollectorsRequestSchema
>

export const LongOptionalSchema = v.pipe(v.number(), v.integer())

export type LongOptional = v.InferOutput<typeof LongOptionalSchema>

export const ServerShortInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a server in a Fleet Advisor collector inventory.'),
        ),
      ]),
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address of a server in a Fleet Advisor collector inventory.'),
        ),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name address of a server in a Fleet Advisor collector inventory.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a server in a Fleet Advisor collector inventory.'),
)

export type ServerShortInfoResponse = v.InferOutput<typeof ServerShortInfoResponseSchema>

export const DatabaseInstanceSoftwareDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine of a database in a Fleet Advisor collector inventory, for example <code>Microsoft SQL Server</code>.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine version of a database in a Fleet Advisor collector inventory, for example <code>2019</code>.',
          ),
        ),
      ]),
      EngineEdition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine edition of a database in a Fleet Advisor collector inventory, for example <code>Express</code>.',
          ),
        ),
      ]),
      ServicePack: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The service pack level of the database.')),
      ]),
      SupportLevel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support level of the database, for example <code>Mainstream support</code>.',
          ),
        ),
      ]),
      OsArchitecture: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The operating system architecture of the database.')),
      ]),
      Tooltip: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the database engine software, for example <code>Mainstream support ends on November 14th, 2024</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an inventory database instance for a Fleet Advisor collector.'),
)

export type DatabaseInstanceSoftwareDetailsResponse = v.InferOutput<
  typeof DatabaseInstanceSoftwareDetailsResponseSchema
>

export const CollectorShortInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      CollectorReferencedId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reference ID of the Fleet Advisor collector.')),
      ]),
      CollectorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Fleet Advisor collector.')),
      ]),
    }),
  ),
  v.description('Briefly describes a Fleet Advisor collector.'),
)

export type CollectorShortInfoResponse = v.InferOutput<typeof CollectorShortInfoResponseSchema>

export const CollectorsListSchema = v.array(CollectorShortInfoResponseSchema)

export type CollectorsList = v.InferOutput<typeof CollectorsListSchema>

export const DatabaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a database in a Fleet Advisor collector inventory. '),
        ),
      ]),
      IpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address of a database in a Fleet Advisor collector inventory. '),
        ),
      ]),
      NumberOfSchemas: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of schemas in a Fleet Advisor collector inventory database. '),
        ),
      ]),
      Server: v.intersect([
        ServerShortInfoResponseSchema,
        v.pipe(
          v.any(),
          v.description('The server name of a database in a Fleet Advisor collector inventory. '),
        ),
      ]),
      SoftwareDetails: v.intersect([
        DatabaseInstanceSoftwareDetailsResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The software details of a database in a Fleet Advisor collector inventory, such as database engine and version.',
          ),
        ),
      ]),
      Collectors: v.intersect([
        CollectorsListSchema,
        v.pipe(v.any(), v.description('A list of collectors associated with the database.')),
      ]),
    }),
  ),
  v.description('Describes a database in a Fleet Advisor collector inventory.'),
)

export type DatabaseResponse = v.InferOutput<typeof DatabaseResponseSchema>

export const DatabaseListSchema = v.array(DatabaseResponseSchema)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const DescribeFleetAdvisorDatabasesResponseSchema = v.partial(
  v.object({
    Databases: v.intersect([
      DatabaseListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Provides descriptions of the Fleet Advisor collector databases, including the database's collector, ID, and name.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorDatabasesResponse = v.InferOutput<
  typeof DescribeFleetAdvisorDatabasesResponseSchema
>

export const DescribeFleetAdvisorDatabasesRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name="database-id",Values="45"</code> </p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('Sets the maximum number of records returned in the response.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorDatabasesRequest = v.InferOutput<
  typeof DescribeFleetAdvisorDatabasesRequestSchema
>

export const FleetAdvisorLsaAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      LsaAnalysisId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of an LSA analysis run by a Fleet Advisor collector.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The status of an LSA analysis run by a Fleet Advisor collector.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a large-scale assessment (LSA) analysis run by a Fleet Advisor collector.',
  ),
)

export type FleetAdvisorLsaAnalysisResponse = v.InferOutput<
  typeof FleetAdvisorLsaAnalysisResponseSchema
>

export const FleetAdvisorLsaAnalysisResponseListSchema = v.array(
  FleetAdvisorLsaAnalysisResponseSchema,
)

export type FleetAdvisorLsaAnalysisResponseList = v.InferOutput<
  typeof FleetAdvisorLsaAnalysisResponseListSchema
>

export const DescribeFleetAdvisorLsaAnalysisResponseSchema = v.partial(
  v.object({
    Analysis: v.intersect([
      FleetAdvisorLsaAnalysisResponseListSchema,
      v.pipe(
        v.any(),
        v.description('A list of <code>FleetAdvisorLsaAnalysisResponse</code> objects.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorLsaAnalysisResponse = v.InferOutput<
  typeof DescribeFleetAdvisorLsaAnalysisResponseSchema
>

export const DescribeFleetAdvisorLsaAnalysisRequestSchema = v.partial(
  v.object({
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('Sets the maximum number of records returned in the response.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorLsaAnalysisRequest = v.InferOutput<
  typeof DescribeFleetAdvisorLsaAnalysisRequestSchema
>

export const FleetAdvisorSchemaObjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a schema object in a Fleet Advisor collector inventory.'),
        ),
      ]),
      ObjectType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the schema object, as reported by the database engine. Examples include the following:</p> <ul> <li> <p> <code>function</code> </p> </li> <li> <p> <code>trigger</code> </p> </li> <li> <p> <code>SYSTEM_TABLE</code> </p> </li> <li> <p> <code>QUEUE</code> </p> </li> </ul>',
          ),
        ),
      ]),
      NumberOfObjects: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of objects in a schema object in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
      CodeLineCount: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of lines of code in a schema object in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
      CodeSize: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size level of the code in a schema object in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a schema object in a Fleet Advisor collector inventory.'),
)

export type FleetAdvisorSchemaObjectResponse = v.InferOutput<
  typeof FleetAdvisorSchemaObjectResponseSchema
>

export const FleetAdvisorSchemaObjectListSchema = v.array(FleetAdvisorSchemaObjectResponseSchema)

export type FleetAdvisorSchemaObjectList = v.InferOutput<typeof FleetAdvisorSchemaObjectListSchema>

export const DescribeFleetAdvisorSchemaObjectSummaryResponseSchema = v.partial(
  v.object({
    FleetAdvisorSchemaObjects: v.intersect([
      FleetAdvisorSchemaObjectListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of <code>FleetAdvisorSchemaObjectResponse</code> objects.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorSchemaObjectSummaryResponse = v.InferOutput<
  typeof DescribeFleetAdvisorSchemaObjectSummaryResponseSchema
>

export const DescribeFleetAdvisorSchemaObjectSummaryRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('Sets the maximum number of records returned in the response.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorSchemaObjectSummaryRequest = v.InferOutput<
  typeof DescribeFleetAdvisorSchemaObjectSummaryRequestSchema
>

export const DatabaseShortInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseEngine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine of a database in a Fleet Advisor collector inventory, for example <code>PostgreSQL</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a database in a Fleet Advisor collector inventory.'),
)

export type DatabaseShortInfoResponse = v.InferOutput<typeof DatabaseShortInfoResponseSchema>

export const SchemaShortInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      SchemaId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      SchemaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP address of a database in a Fleet Advisor collector inventory.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a schema in a Fleet Advisor collector inventory.'),
)

export type SchemaShortInfoResponse = v.InferOutput<typeof SchemaShortInfoResponseSchema>

export const DoubleOptionalSchema = v.number()

export type DoubleOptional = v.InferOutput<typeof DoubleOptionalSchema>

export const SchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeLineCount: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of lines of code in a schema in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
      CodeSize: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size level of the code in a schema in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
      Complexity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The complexity level of the code in a schema in a Fleet Advisor collector inventory.',
          ),
        ),
      ]),
      Server: v.intersect([
        ServerShortInfoResponseSchema,
        v.pipe(
          v.any(),
          v.description('The database server for a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      DatabaseInstance: v.intersect([
        DatabaseShortInfoResponseSchema,
        v.pipe(
          v.any(),
          v.description('The database for a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      SchemaId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      SchemaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of a schema in a Fleet Advisor collector inventory.'),
        ),
      ]),
      OriginalSchema: SchemaShortInfoResponseSchema,
      Similarity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The similarity value for a schema in a Fleet Advisor collector inventory. A higher similarity value indicates that a schema is likely to be a duplicate.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a schema in a Fleet Advisor collector inventory.'),
)

export type SchemaResponse = v.InferOutput<typeof SchemaResponseSchema>

export const FleetAdvisorSchemaListSchema = v.array(SchemaResponseSchema)

export type FleetAdvisorSchemaList = v.InferOutput<typeof FleetAdvisorSchemaListSchema>

export const DescribeFleetAdvisorSchemasResponseSchema = v.partial(
  v.object({
    FleetAdvisorSchemas: v.intersect([
      FleetAdvisorSchemaListSchema,
      v.pipe(v.any(), v.description('A collection of <code>SchemaResponse</code> objects.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorSchemasResponse = v.InferOutput<
  typeof DescribeFleetAdvisorSchemasResponseSchema
>

export const DescribeFleetAdvisorSchemasRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('Sets the maximum number of records returned in the response.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAdvisorSchemasRequest = v.InferOutput<
  typeof DescribeFleetAdvisorSchemasRequestSchema
>

export const AvailabilityZonesListSchema = v.array(StringSchema)

export type AvailabilityZonesList = v.InferOutput<typeof AvailabilityZonesListSchema>

export const ReleaseStatusValuesSchema = v.picklist(['beta', 'prod'])

export type ReleaseStatusValues = v.InferOutput<typeof ReleaseStatusValuesSchema>

export const OrderableReplicationInstanceSchema = v.pipe(
  v.partial(
    v.object({
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the replication engine.')),
      ]),
      ReplicationInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of storage used by the replication instance.')),
      ]),
      MinAllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
          ),
        ),
      ]),
      MaxAllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
          ),
        ),
      ]),
      DefaultAllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default amount of storage (in gigabytes) that is allocated for the replication instance.',
          ),
        ),
      ]),
      IncludedAllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          ),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesListSchema,
        v.pipe(v.any(), v.description('List of Availability Zones for this replication instance.')),
      ]),
      ReleaseStatus: v.intersect([
        ReleaseStatusValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value returned when the specified <code>EngineVersion</code> of the replication instance is in Beta or test mode. This indicates some features might not work as expected.</p> <note> <p>DMS supports the <code>ReleaseStatus</code> parameter in versions 3.1.4 and later.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "In response to the <code>DescribeOrderableReplicationInstances</code> operation, this object describes an available replication instance. This description includes the replication instance's type, engine version, and allocated storage.",
  ),
)

export type OrderableReplicationInstance = v.InferOutput<typeof OrderableReplicationInstanceSchema>

export const OrderableReplicationInstanceListSchema = v.array(OrderableReplicationInstanceSchema)

export type OrderableReplicationInstanceList = v.InferOutput<
  typeof OrderableReplicationInstanceListSchema
>

export const DescribeOrderableReplicationInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      OrderableReplicationInstances: v.intersect([
        OrderableReplicationInstanceListSchema,
        v.pipe(v.any(), v.description('The order-able replication instances available.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', OrderableReplicationInstances: [] }] }),
)

export type DescribeOrderableReplicationInstancesResponse = v.InferOutput<
  typeof DescribeOrderableReplicationInstancesResponseSchema
>

export const DescribeOrderableReplicationInstancesMessageSchema = v.pipe(
  v.partial(
    v.object({
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeOrderableReplicationInstancesMessage = v.InferOutput<
  typeof DescribeOrderableReplicationInstancesMessageSchema
>

export const PendingMaintenanceActionsSchema = v.array(ResourcePendingMaintenanceActionsSchema)

export type PendingMaintenanceActions = v.InferOutput<typeof PendingMaintenanceActionsSchema>

export const DescribePendingMaintenanceActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PendingMaintenanceActions: v.intersect([
        PendingMaintenanceActionsSchema,
        v.pipe(v.any(), v.description('The pending maintenance action.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribePendingMaintenanceActionsResponse = v.InferOutput<
  typeof DescribePendingMaintenanceActionsResponseSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
      ]),
      Filters: v.intersect([FilterListSchema, v.pipe(v.any(), v.description('<p/>'))]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribePendingMaintenanceActionsMessage = v.InferOutput<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const LimitationSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the source database.')),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the target engine that Fleet Advisor should use in the target engine recommendation. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the limitation. Describes unsupported database features, migration action items, and other limitations.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the limitation. Provides additional information about the limitation, and includes recommended actions that you can take to address or avoid this limitation.',
          ),
        ),
      ]),
      Impact: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact of the limitation. You can use this parameter to prioritize limitations that you want to address. Valid values include <code>"Blocker"</code>, <code>"High"</code>, <code>"Medium"</code>, and <code>"Low"</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the limitation, such as action required, upgrade required, and limited feature.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Provides information about the limitations of target Amazon Web Services engines.</p> <p>Your source database might include features that the target Amazon Web Services engine doesn't support. Fleet Advisor lists these features as limitations. You should consider these limitations during database migration. For each limitation, Fleet Advisor recommends an action that you can take to address or avoid this limitation.</p>",
  ),
)

export type Limitation = v.InferOutput<typeof LimitationSchema>

export const LimitationListSchema = v.array(LimitationSchema)

export type LimitationList = v.InferOutput<typeof LimitationListSchema>

export const DescribeRecommendationLimitationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        ),
      ),
    ]),
    Limitations: v.intersect([
      LimitationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of limitations for recommendations of target Amazon Web Services engines.',
        ),
      ),
    ]),
  }),
)

export type DescribeRecommendationLimitationsResponse = v.InferOutput<
  typeof DescribeRecommendationLimitationsResponseSchema
>

export const DescribeRecommendationLimitationsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters applied to the limitations described in the form of key-value pairs.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeRecommendationLimitationsRequest = v.InferOutput<
  typeof DescribeRecommendationLimitationsRequestSchema
>

export const RdsRequirementsSchema = v.pipe(
  v.partial(
    v.object({
      EngineEdition: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The required target Amazon RDS engine edition.')),
      ]),
      InstanceVcpu: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The required number of virtual CPUs (vCPU) on the Amazon RDS DB instance.',
          ),
        ),
      ]),
      InstanceMemory: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('The required memory on the Amazon RDS DB instance.')),
      ]),
      StorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The required Amazon RDS DB instance storage size.')),
      ]),
      StorageIops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The required number of I/O operations completed each second (IOPS) on your Amazon RDS DB instance.',
          ),
        ),
      ]),
      DeploymentOption: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The required deployment option for the Amazon RDS DB instance. Valid values include <code>"MULTI_AZ"</code> for Multi-AZ deployments and <code>"SINGLE_AZ"</code> for Single-AZ deployments.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes the requirements to the target engine on Amazon RDS.',
  ),
)

export type RdsRequirements = v.InferOutput<typeof RdsRequirementsSchema>

export const RdsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      EngineEdition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes the recommended target Amazon RDS engine edition.'),
        ),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes the recommended target Amazon RDS instance type.'),
        ),
      ]),
      InstanceVcpu: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the number of virtual CPUs (vCPU) on the recommended Amazon RDS DB instance that meets your requirements.',
          ),
        ),
      ]),
      InstanceMemory: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the memory on the recommended Amazon RDS DB instance that meets your requirements.',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the storage type of the recommended Amazon RDS DB instance that meets your requirements.</p> <p>Amazon RDS provides three storage types: General Purpose SSD (also known as gp2 and gp3), Provisioned IOPS SSD (also known as io1), and magnetic (also known as standard).</p>',
          ),
        ),
      ]),
      StorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the storage size of the recommended Amazon RDS DB instance that meets your requirements.',
          ),
        ),
      ]),
      StorageIops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the number of I/O operations completed each second (IOPS) on the recommended Amazon RDS DB instance that meets your requirements.',
          ),
        ),
      ]),
      DeploymentOption: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the deployment option for the recommended Amazon RDS DB instance. The deployment options include Multi-AZ and Single-AZ deployments. Valid values include <code>"MULTI_AZ"</code> and <code>"SINGLE_AZ"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes the configuration of the recommended target engine on Amazon RDS.',
  ),
)

export type RdsConfiguration = v.InferOutput<typeof RdsConfigurationSchema>

export const RdsRecommendationSchema = v.pipe(
  v.partial(
    v.object({
      RequirementsToTarget: v.intersect([
        RdsRequirementsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supplemental information about the requirements to the recommended target database on Amazon RDS.',
          ),
        ),
      ]),
      TargetConfiguration: v.intersect([
        RdsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supplemental information about the configuration of the recommended target database on Amazon RDS.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes a recommendation of a target engine on Amazon RDS.',
  ),
)

export type RdsRecommendation = v.InferOutput<typeof RdsRecommendationSchema>

export const RecommendationDataSchema = v.pipe(
  v.partial(
    v.object({
      RdsEngine: v.intersect([
        RdsRecommendationSchema,
        v.pipe(
          v.any(),
          v.description('The recommendation of a target Amazon RDS database engine.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about the target engine for the specified source database.'),
)

export type RecommendationData = v.InferOutput<typeof RecommendationDataSchema>

export const RecommendationSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the source database for which Fleet Advisor provided this recommendation.',
          ),
        ),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the target engine. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date when Fleet Advisor created the target engine recommendation.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the target engine recommendation. Valid values include <code>"alternate"</code>, <code>"in-progress"</code>, <code>"not-viable"</code>, and <code>"recommended"</code>.',
          ),
        ),
      ]),
      Preferred: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that this target is the rightsized migration destination.'),
        ),
      ]),
      Settings: v.intersect([
        RecommendationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings in JSON format for the preferred target engine parameters. These parameters include capacity, resource utilization, and the usage type (production, development, or testing).',
          ),
        ),
      ]),
      Data: v.intersect([
        RecommendationDataSchema,
        v.pipe(
          v.any(),
          v.description('The recommendation of a target engine for the specified source database.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Provides information that describes a recommendation of a target engine.</p> <p>A <i>recommendation</i> is a set of possible Amazon Web Services target engines that you can choose to migrate your source on-premises database. In this set, Fleet Advisor suggests a single target engine as the right sized migration destination. To determine this rightsized migration destination, Fleet Advisor uses the inventory metadata and metrics from data collector. You can use recommendations before the start of migration to save costs and reduce risks.</p> <p>With recommendations, you can explore different target options and compare metrics, so you can make an informed decision when you choose the migration target.</p>',
  ),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RecommendationListSchema = v.array(RecommendationSchema)

export type RecommendationList = v.InferOutput<typeof RecommendationListSchema>

export const DescribeRecommendationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        ),
      ),
    ]),
    Recommendations: v.intersect([
      RecommendationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of recommendations of target engines that Fleet Advisor created for the source database.',
        ),
      ),
    ]),
  }),
)

export type DescribeRecommendationsResponse = v.InferOutput<
  typeof DescribeRecommendationsResponseSchema
>

export const DescribeRecommendationsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters applied to the target engine recommendations described in the form of key-value pairs.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeRecommendationsRequest = v.InferOutput<
  typeof DescribeRecommendationsRequestSchema
>

export const RefreshSchemasStatusTypeValueSchema = v.picklist([
  'successful',
  'failed',
  'refreshing',
])

export type RefreshSchemasStatusTypeValue = v.InferOutput<
  typeof RefreshSchemasStatusTypeValueSchema
>

export const RefreshSchemasStatusSchema = v.pipe(
  v.partial(
    v.object({
      EndpointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          ),
        ),
      ]),
      ReplicationInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
      ]),
      Status: v.intersect([
        RefreshSchemasStatusTypeValueSchema,
        v.pipe(v.any(), v.description('The status of the schema.')),
      ]),
      LastRefreshDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the schema was last refreshed.')),
      ]),
      LastFailureMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The last failure message for the schema.')),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes status of a schema at an endpoint specified by the <code>DescribeRefreshSchemaStatus</code> operation.',
  ),
)

export type RefreshSchemasStatus = v.InferOutput<typeof RefreshSchemasStatusSchema>

export const DescribeRefreshSchemasStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      RefreshSchemasStatus: v.intersect([
        RefreshSchemasStatusSchema,
        v.pipe(v.any(), v.description('The status of the schema.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ RefreshSchemasStatus: {} }] }),
)

export type DescribeRefreshSchemasStatusResponse = v.InferOutput<
  typeof DescribeRefreshSchemasStatusResponseSchema
>

export const DescribeRefreshSchemasStatusMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeRefreshSchemasStatusMessage = v.InferOutput<
  typeof DescribeRefreshSchemasStatusMessageSchema
>

export const ReplicationInstanceTaskLogSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the replication task.')),
      ]),
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task.')),
      ]),
      ReplicationInstanceTaskLogSize: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size, in bytes, of the replication task log.')),
      ]),
    }),
  ),
  v.description('Contains metadata for a replication instance task log.'),
)

export type ReplicationInstanceTaskLog = v.InferOutput<typeof ReplicationInstanceTaskLogSchema>

export const ReplicationInstanceTaskLogsListSchema = v.array(ReplicationInstanceTaskLogSchema)

export type ReplicationInstanceTaskLogsList = v.InferOutput<
  typeof ReplicationInstanceTaskLogsListSchema
>

export const DescribeReplicationInstanceTaskLogsResponseSchema = v.partial(
  v.object({
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
    ]),
    ReplicationInstanceTaskLogs: v.intersect([
      ReplicationInstanceTaskLogsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of replication task log metadata. Each member of the array contains the replication task name, ARN, and task log size (in bytes). ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeReplicationInstanceTaskLogsResponse = v.InferOutput<
  typeof DescribeReplicationInstanceTaskLogsResponseSchema
>

export const DescribeReplicationInstanceTaskLogsMessageSchema = v.object({
  ReplicationInstanceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
  ]),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeReplicationInstanceTaskLogsMessage = v.InferOutput<
  typeof DescribeReplicationInstanceTaskLogsMessageSchema
>

export const ReplicationInstanceListSchema = v.array(ReplicationInstanceSchema)

export type ReplicationInstanceList = v.InferOutput<typeof ReplicationInstanceListSchema>

export const DescribeReplicationInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      ReplicationInstances: v.intersect([
        ReplicationInstanceListSchema,
        v.pipe(v.any(), v.description('The replication instances described.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', ReplicationInstances: [] }] }),
)

export type DescribeReplicationInstancesResponse = v.InferOutput<
  typeof DescribeReplicationInstancesResponseSchema
>

export const DescribeReplicationInstancesMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationInstancesMessage = v.InferOutput<
  typeof DescribeReplicationInstancesMessageSchema
>

export const ReplicationSubnetGroupsSchema = v.array(ReplicationSubnetGroupSchema)

export type ReplicationSubnetGroups = v.InferOutput<typeof ReplicationSubnetGroupsSchema>

export const DescribeReplicationSubnetGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      ReplicationSubnetGroups: v.intersect([
        ReplicationSubnetGroupsSchema,
        v.pipe(v.any(), v.description('A description of the replication subnet groups.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', ReplicationSubnetGroups: [] }] }),
)

export type DescribeReplicationSubnetGroupsResponse = v.InferOutput<
  typeof DescribeReplicationSubnetGroupsResponseSchema
>

export const DescribeReplicationSubnetGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationSubnetGroupsMessage = v.InferOutput<
  typeof DescribeReplicationSubnetGroupsMessageSchema
>

export const ReplicationTaskAssessmentResultSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The replication task identifier of the task on which the task assessment was run. ',
          ),
        ),
      ]),
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task. ')),
      ]),
      ReplicationTaskLastAssessmentDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date the task assessment was completed. ')),
      ]),
      AssessmentStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The status of the task assessment. ')),
      ]),
      AssessmentResultsFile: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The file containing the results of the task assessment. ')),
      ]),
      AssessmentResults: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The task assessment results in JSON format. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
          ),
        ),
      ]),
      S3ObjectUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The URL of the S3 object containing the task assessment results. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The task assessment report in JSON format. '),
)

export type ReplicationTaskAssessmentResult = v.InferOutput<
  typeof ReplicationTaskAssessmentResultSchema
>

export const ReplicationTaskAssessmentResultListSchema = v.array(
  ReplicationTaskAssessmentResultSchema,
)

export type ReplicationTaskAssessmentResultList = v.InferOutput<
  typeof ReplicationTaskAssessmentResultListSchema
>

export const DescribeReplicationTaskAssessmentResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('- The Amazon S3 bucket where the task assessment report is located. '),
        ),
      ]),
      ReplicationTaskAssessmentResults: v.intersect([
        ReplicationTaskAssessmentResultListSchema,
        v.pipe(v.any(), v.description(' The task assessment report. ')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskAssessmentResultsResponse = v.InferOutput<
  typeof DescribeReplicationTaskAssessmentResultsResponseSchema
>

export const DescribeReplicationTaskAssessmentResultsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskAssessmentResultsMessage = v.InferOutput<
  typeof DescribeReplicationTaskAssessmentResultsMessageSchema
>

export const ReplicationTaskAssessmentRunListSchema = v.array(ReplicationTaskAssessmentRunSchema)

export type ReplicationTaskAssessmentRunList = v.InferOutput<
  typeof ReplicationTaskAssessmentRunListSchema
>

export const DescribeReplicationTaskAssessmentRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      ReplicationTaskAssessmentRuns: v.intersect([
        ReplicationTaskAssessmentRunListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more premigration assessment runs as specified by <code>Filters</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskAssessmentRunsResponse = v.InferOutput<
  typeof DescribeReplicationTaskAssessmentRunsResponseSchema
>

export const DescribeReplicationTaskAssessmentRunsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskAssessmentRunsMessage = v.InferOutput<
  typeof DescribeReplicationTaskAssessmentRunsMessageSchema
>

export const ReplicationTaskIndividualAssessmentSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskIndividualAssessmentArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of this individual assessment.')),
      ]),
      ReplicationTaskAssessmentRunArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the premigration assessment run that is created to run this individual assessment.',
          ),
        ),
      ]),
      IndividualAssessmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of this individual assessment.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Individual assessment status.</p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelled"</code> </p> </li> <li> <p> <code>"error"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"passed"</code> </p> </li> <li> <p> <code>"pending"</code> </p> </li> <li> <p> <code>"running"</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ReplicationTaskIndividualAssessmentStartDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date when this individual assessment was started as part of running the <code>StartReplicationTaskAssessmentRun</code> operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information that describes an individual assessment from a premigration assessment run.',
  ),
)

export type ReplicationTaskIndividualAssessment = v.InferOutput<
  typeof ReplicationTaskIndividualAssessmentSchema
>

export const ReplicationTaskIndividualAssessmentListSchema = v.array(
  ReplicationTaskIndividualAssessmentSchema,
)

export type ReplicationTaskIndividualAssessmentList = v.InferOutput<
  typeof ReplicationTaskIndividualAssessmentListSchema
>

export const DescribeReplicationTaskIndividualAssessmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      ReplicationTaskIndividualAssessments: v.intersect([
        ReplicationTaskIndividualAssessmentListSchema,
        v.pipe(
          v.any(),
          v.description('One or more individual assessments as specified by <code>Filters</code>.'),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskIndividualAssessmentsResponse = v.InferOutput<
  typeof DescribeReplicationTaskIndividualAssessmentsResponseSchema
>

export const DescribeReplicationTaskIndividualAssessmentsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTaskIndividualAssessmentsMessage = v.InferOutput<
  typeof DescribeReplicationTaskIndividualAssessmentsMessageSchema
>

export const ReplicationTaskListSchema = v.array(ReplicationTaskSchema)

export type ReplicationTaskList = v.InferOutput<typeof ReplicationTaskListSchema>

export const DescribeReplicationTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      ReplicationTasks: v.intersect([
        ReplicationTaskListSchema,
        v.pipe(v.any(), v.description('A description of the replication tasks.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', ReplicationTasks: [] }] }),
)

export type DescribeReplicationTasksResponse = v.InferOutput<
  typeof DescribeReplicationTasksResponseSchema
>

export const DescribeReplicationTasksMessageSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      WithoutSettings: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReplicationTasksMessage = v.InferOutput<
  typeof DescribeReplicationTasksMessageSchema
>

export const SchemaListSchema = v.array(StringSchema)

export type SchemaList = v.InferOutput<typeof SchemaListSchema>

export const DescribeSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
      Schemas: v.intersect([
        SchemaListSchema,
        v.pipe(v.any(), v.description('The described schema.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', Schemas: [] }] }),
)

export type DescribeSchemasResponse = v.InferOutput<typeof DescribeSchemasResponseSchema>

export const DescribeSchemasMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeSchemasMessage = v.InferOutput<typeof DescribeSchemasMessageSchema>

export const TableStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      SchemaName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The schema name.'))]),
      TableName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the table.')),
      ]),
      Inserts: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of insert actions performed on a table.')),
      ]),
      Deletes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of delete actions performed on a table.')),
      ]),
      Updates: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of update actions performed on a table.')),
      ]),
      Ddls: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data definition language (DDL) used to build and modify the structure of your tables.',
          ),
        ),
      ]),
      AppliedInserts: v.intersect([
        LongOptionalSchema,
        v.pipe(v.any(), v.description('The number of insert actions applied on a target table.')),
      ]),
      AppliedDeletes: v.intersect([
        LongOptionalSchema,
        v.pipe(v.any(), v.description('The number of delete actions applied on a target table.')),
      ]),
      AppliedUpdates: v.intersect([
        LongOptionalSchema,
        v.pipe(v.any(), v.description('The number of update actions applied on a target table.')),
      ]),
      AppliedDdls: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of data definition language (DDL) statements used to build and modify the structure of your tables applied on the target.',
          ),
        ),
      ]),
      FullLoadRows: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows added during the full load operation.')),
      ]),
      FullLoadCondtnlChkFailedRows: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of rows that failed conditional checks during the full load operation (valid only for migrations where DynamoDB is the target).',
          ),
        ),
      ]),
      FullLoadErrorRows: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of rows that failed to load during the full load operation (valid only for migrations where DynamoDB is the target).',
          ),
        ),
      ]),
      FullLoadStartTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time when the full load operation started.')),
      ]),
      FullLoadEndTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time when the full load operation completed.')),
      ]),
      FullLoadReloaded: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates if the table was reloaded (<code>true</code>) or loaded as part of a new full load operation (<code>false</code>).',
          ),
        ),
      ]),
      LastUpdateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The last time a table was updated.')),
      ]),
      TableState: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the tables described.</p> <p>Valid states: Table does not exist | Before load | Full load | Table completed | Table cancelled | Table error | Table is being reloaded</p>',
          ),
        ),
      ]),
      ValidationPendingRecords: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of records that have yet to be validated.')),
      ]),
      ValidationFailedRecords: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of records that failed validation.')),
      ]),
      ValidationSuspendedRecords: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description("The number of records that couldn't be validated.")),
      ]),
      ValidationState: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The validation state of the table.</p> <p>This parameter can have the following values:</p> <ul> <li> <p>Not enabled – Validation isn't enabled for the table in the migration task.</p> </li> <li> <p>Pending records – Some records in the table are waiting for validation.</p> </li> <li> <p>Mismatched records – Some records in the table don't match between the source and target.</p> </li> <li> <p>Suspended records – Some records in the table couldn't be validated.</p> </li> <li> <p>No primary key –The table couldn't be validated because it has no primary key.</p> </li> <li> <p>Table error – The table wasn't validated because it's in an error state and some data wasn't migrated.</p> </li> <li> <p>Validated – All rows in the table are validated. If the table is updated, the status can change from Validated.</p> </li> <li> <p>Error – The table couldn't be validated because of an unexpected error.</p> </li> <li> <p>Pending validation – The table is waiting validation.</p> </li> <li> <p>Preparing table – Preparing the table enabled in the migration task for validation.</p> </li> <li> <p>Pending revalidation – All rows in the table are pending validation after the table was updated.</p> </li> </ul>",
          ),
        ),
      ]),
      ValidationStateDetails: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Additional details about the state of validation.')),
      ]),
    }),
  ),
  v.description(
    'Provides a collection of table statistics in response to a request by the <code>DescribeTableStatistics</code> operation.',
  ),
)

export type TableStatistics = v.InferOutput<typeof TableStatisticsSchema>

export const TableStatisticsListSchema = v.array(TableStatisticsSchema)

export type TableStatisticsList = v.InferOutput<typeof TableStatisticsListSchema>

export const DescribeTableStatisticsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task.')),
      ]),
      TableStatistics: v.intersect([
        TableStatisticsListSchema,
        v.pipe(v.any(), v.description('The table statistics.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Marker: '', ReplicationTaskArn: '', TableStatistics: [] }] }),
)

export type DescribeTableStatisticsResponse = v.InferOutput<
  typeof DescribeTableStatisticsResponseSchema
>

export const DescribeTableStatisticsMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task.')),
    ]),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 500.</p>',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeTableStatisticsMessage = v.InferOutput<
  typeof DescribeTableStatisticsMessageSchema
>

export const ImportCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      Certificate: v.intersect([
        CertificateSchema,
        v.pipe(v.any(), v.description('The certificate to be uploaded.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ Certificate: {} }] }),
)

export type ImportCertificateResponse = v.InferOutput<typeof ImportCertificateResponseSchema>

export const ImportCertificateMessageSchema = v.object({
  CertificateIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
      ),
    ),
  ]),
  CertificatePem: v.optional(
    v.intersect([
      SecretStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
        ),
      ),
    ]),
  ),
  CertificateWallet: v.optional(
    v.intersect([
      CertificateWalletSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a <code>.sso</code> file using the <code>fileb://</code> prefix. You can\'t provide the certificate inline.</p> <p>Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> </p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the certificate.')),
    ]),
  ),
})

export type ImportCertificateMessage = v.InferOutput<typeof ImportCertificateMessageSchema>

export const InvalidCertificateFaultSchema = v.any()

export type InvalidCertificateFault = v.InferOutput<typeof InvalidCertificateFaultSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tags for the resource.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ TagList: [] }] }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = v.array(StringSchema)

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const ListTagsForResourceMessageSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags for. This returns a list of keys (names of tags) created for the resource and their associated tag values.',
          ),
        ),
      ]),
      ResourceArnList: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of ARNs that identify multiple DMS resources that you want to list tags for. This returns a list of keys (tag names) and their associated tag values. It also returns each tag's associated <code>ResourceArn</code> value, which is the ARN of the resource for which each listed tag is created. ",
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListTagsForResourceMessage = v.InferOutput<typeof ListTagsForResourceMessageSchema>

export const ModifyEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('The modified endpoint.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Endpoint: {} }] }),
)

export type ModifyEndpointResponse = v.InferOutput<typeof ModifyEndpointResponseSchema>

export const ModifyEndpointMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
    EndpointIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          ),
        ),
      ]),
    ),
    EndpointType: v.optional(
      v.intersect([
        ReplicationEndpointTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          ),
        ),
      ]),
    ),
    EngineName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          ),
        ),
      ]),
    ),
    Username: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user name to be used to login to the endpoint database.'),
        ),
      ]),
    ),
    Password: v.optional(
      v.intersect([
        SecretStringSchema,
        v.pipe(
          v.any(),
          v.description('The password to be used to login to the endpoint database.'),
        ),
      ]),
    ),
    ServerName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the server where the endpoint database resides.'),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The port used by the endpoint database.')),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName.',
          ),
        ),
      ]),
    ),
    ExtraConnectionAttributes: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional attributes associated with the connection. To reset this parameter, pass the empty string ("") as an argument.',
          ),
        ),
      ]),
    ),
    CertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the certificate used for SSL connection.',
          ),
        ),
      ]),
    ),
    SslMode: v.optional(
      v.intersect([
        DmsSslModeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
          ),
        ),
      ]),
    ),
    ServiceAccessRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The role must allow the <code>iam:PassRole</code> action.',
          ),
        ),
      ]),
    ),
    ExternalTableDefinition: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The external table definition.'))]),
    ),
    DynamoDbSettings: v.optional(
      v.intersect([
        DynamoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    S3Settings: v.optional(
      v.intersect([
        S3SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    DmsTransferSettings: v.optional(
      v.intersect([
        DmsTransferSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Attributes include the following:</p> <ul> <li> <p>serviceAccessRoleArn - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p>BucketName - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string ,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string"} </code> </p>',
          ),
        ),
      ]),
    ),
    MongoDbSettings: v.optional(
      v.intersect([
        MongoDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    KinesisSettings: v.optional(
      v.intersect([
        KinesisSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    KafkaSettings: v.optional(
      v.intersect([
        KafkaSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    ElasticsearchSettings: v.optional(
      v.intersect([
        ElasticsearchSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    NeptuneSettings: v.optional(
      v.intersect([
        NeptuneSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    RedshiftSettings: v.optional(RedshiftSettingsSchema),
    PostgreSQLSettings: v.optional(
      v.intersect([
        PostgreSQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    MySQLSettings: v.optional(
      v.intersect([
        MySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    OracleSettings: v.optional(
      v.intersect([
        OracleSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    SybaseSettings: v.optional(
      v.intersect([
        SybaseSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    MicrosoftSQLServerSettings: v.optional(
      v.intersect([
        MicrosoftSQLServerSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    IBMDb2Settings: v.optional(
      v.intersect([
        IBMDb2SettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    DocDbSettings: v.optional(
      v.intersect([
        DocDbSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Settings in JSON format for the source DocumentDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DocumentDB.html"> Using DocumentDB as a Target for Database Migration Service </a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
    RedisSettings: v.optional(
      v.intersect([
        RedisSettingsSchema,
        v.pipe(v.any(), v.description('Settings in JSON format for the Redis target endpoint.')),
      ]),
    ),
    ExactSettings: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If this attribute is Y, the current call to <code>ModifyEndpoint</code> replaces all existing endpoint settings with the exact settings that you specify in this call. If this attribute is N, the current call to <code>ModifyEndpoint</code> does two things: </p> <ul> <li> <p>It replaces any endpoint settings that already exist with new values, for settings with the same names.</p> </li> <li> <p>It creates new endpoint settings that you specify in the call, for settings with different names. </p> </li> </ul> <p>For example, if you call <code>create-endpoint ... --endpoint-settings \'{"a":1}\' ...</code>, the endpoint has the following endpoint settings: <code>\'{"a":1}\'</code>. If you then call <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' ...</code> for the same endpoint, the endpoint has the following settings: <code>\'{"a":1,"b":2}\'</code>. </p> <p>However, suppose that you follow this with a call to <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' --exact-settings ...</code> for that same endpoint again. Then the endpoint has the following settings: <code>\'{"b":2}\'</code>. All existing settings are replaced with the exact settings that you specify. </p>',
          ),
        ),
      ]),
    ),
    GcpMySQLSettings: v.optional(
      v.intersect([
        GcpMySQLSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Settings in JSON format for the source GCP MySQL endpoint.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyEndpointMessage = v.InferOutput<typeof ModifyEndpointMessageSchema>

export const ModifyEventSubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      EventSubscription: v.intersect([
        EventSubscriptionSchema,
        v.pipe(v.any(), v.description('The modified event subscription.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ModifyEventSubscriptionResponse = v.InferOutput<
  typeof ModifyEventSubscriptionResponseSchema
>

export const ModifyEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the DMS event notification subscription to be modified.'),
      ),
    ]),
    SnsTopicArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
          ),
        ),
      ]),
    ),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The type of DMS resource that generates the events you want to subscribe to. </p> <p>Valid values: replication-instance | replication-task</p>',
          ),
        ),
      ]),
    ),
    EventCategories: v.optional(
      v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of event categories for a source type that you want to subscribe to. Use the <code>DescribeEventCategories</code> action to see a list of event categories. ',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(' A Boolean value; set to <b>true</b> to activate the subscription. '),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyEventSubscriptionMessage = v.InferOutput<
  typeof ModifyEventSubscriptionMessageSchema
>

export const ModifyReplicationInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationInstance: v.intersect([
        ReplicationInstanceSchema,
        v.pipe(v.any(), v.description('The modified replication instance.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type ModifyReplicationInstanceResponse = v.InferOutput<
  typeof ModifyReplicationInstanceResponseSchema
>

export const ModifyReplicationInstanceMessageSchema = v.pipe(
  v.object({
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
    ]),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of storage (in gigabytes) to be allocated for the replication instance.',
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the changes should be applied immediately or during the next maintenance window.',
          ),
        ),
      ]),
    ),
    ReplicationInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          ),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
          ),
        ),
      ]),
    ),
    PreferredMaintenanceWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter does not result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>',
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          ),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The engine version number of the replication instance.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    AllowMajorVersionUpgrade: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates that major version upgrades are allowed. Changing this parameter does not result in an outage, and the change is asynchronously applied as soon as possible.</p> <p>This parameter must be set to <code>true</code> when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the replication instance's current version.</p>",
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates that minor version upgrades are applied automatically to the replication instance during the maintenance window. Changing this parameter doesn't result in an outage, except in the case described following. The change is asynchronously applied as soon as possible. </p> <p>An outage does result if these factors apply: </p> <ul> <li> <p>This parameter is set to <code>true</code> during the maintenance window.</p> </li> <li> <p>A newer minor version is available. </p> </li> <li> <p>DMS has enabled automatic patching for the given engine version. </p> </li> </ul> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you modify a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you modify a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter.</p>",
          ),
        ),
      ]),
    ),
    ReplicationInstanceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The replication instance identifier. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyReplicationInstanceMessage = v.InferOutput<
  typeof ModifyReplicationInstanceMessageSchema
>

export const UpgradeDependencyFailureFaultSchema = v.any()

export type UpgradeDependencyFailureFault = v.InferOutput<
  typeof UpgradeDependencyFailureFaultSchema
>

export const ModifyReplicationSubnetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationSubnetGroup: v.intersect([
        ReplicationSubnetGroupSchema,
        v.pipe(v.any(), v.description('The modified replication subnet group.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ ReplicationSubnetGroup: {} }] }),
)

export type ModifyReplicationSubnetGroupResponse = v.InferOutput<
  typeof ModifyReplicationSubnetGroupResponseSchema
>

export const ModifyReplicationSubnetGroupMessageSchema = v.pipe(
  v.object({
    ReplicationSubnetGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the replication instance subnet group.')),
    ]),
    ReplicationSubnetGroupDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description for the replication instance subnet group.')),
      ]),
    ),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs.')),
    ]),
  }),
  v.description('<p/>'),
)

export type ModifyReplicationSubnetGroupMessage = v.InferOutput<
  typeof ModifyReplicationSubnetGroupMessageSchema
>

export const SubnetAlreadyInUseSchema = v.any()

export type SubnetAlreadyInUse = v.InferOutput<typeof SubnetAlreadyInUseSchema>

export const ModifyReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The replication task that was modified.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ModifyReplicationTaskResponse = v.InferOutput<
  typeof ModifyReplicationTaskResponseSchema
>

export const ModifyReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task.')),
    ]),
    ReplicationTaskIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The replication task identifier.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MigrationType: v.optional(
      v.intersect([
        MigrationTypeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
          ),
        ),
      ]),
    ),
    TableMappings: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When using the CLI or boto3, provide the path of the JSON file that contains the table mappings. Precede the path with <code>file://</code>. For example, <code>--table-mappings file://mappingfile.json</code>. When working with the DMS API, provide the JSON as the parameter value. ',
          ),
        ),
      ]),
    ),
    ReplicationTaskSettings: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'JSON file that contains settings for the task, such as task metadata settings.',
          ),
        ),
      ]),
    ),
    CdcStartTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          ),
        ),
      ]),
    ),
    CdcStartPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    CdcStopPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          ),
        ),
      ]),
    ),
    TaskData: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyReplicationTaskMessage = v.InferOutput<typeof ModifyReplicationTaskMessageSchema>

export const MoveReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The replication task that was moved.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type MoveReplicationTaskResponse = v.InferOutput<typeof MoveReplicationTaskResponseSchema>

export const MoveReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the task that you want to move.'),
      ),
    ]),
    TargetReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the replication instance where you want to move the task to.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type MoveReplicationTaskMessage = v.InferOutput<typeof MoveReplicationTaskMessageSchema>

export const RebootReplicationInstanceResponseSchema = v.partial(
  v.object({
    ReplicationInstance: v.intersect([
      ReplicationInstanceSchema,
      v.pipe(v.any(), v.description('The replication instance that is being rebooted. ')),
    ]),
  }),
)

export type RebootReplicationInstanceResponse = v.InferOutput<
  typeof RebootReplicationInstanceResponseSchema
>

export const RebootReplicationInstanceMessageSchema = v.object({
  ReplicationInstanceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
  ]),
  ForceFailover: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "If this parameter is <code>true</code>, the reboot is conducted through a Multi-AZ failover. If the instance isn't configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        ),
      ),
    ]),
  ),
  ForcePlannedFailover: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "If this parameter is <code>true</code>, the reboot is conducted through a planned Multi-AZ failover where resources are released and cleaned up prior to conducting the failover. If the instance isn''t configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        ),
      ),
    ]),
  ),
})

export type RebootReplicationInstanceMessage = v.InferOutput<
  typeof RebootReplicationInstanceMessageSchema
>

export const RefreshSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      RefreshSchemasStatus: v.intersect([
        RefreshSchemasStatusSchema,
        v.pipe(v.any(), v.description('The status of the refreshed schema.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ RefreshSchemasStatus: {} }] }),
)

export type RefreshSchemasResponse = v.InferOutput<typeof RefreshSchemasResponseSchema>

export const RefreshSchemasMessageSchema = v.pipe(
  v.object({
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
    ]),
  }),
  v.description('<p/>'),
)

export type RefreshSchemasMessage = v.InferOutput<typeof RefreshSchemasMessageSchema>

export const ReloadTablesResponseSchema = v.partial(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task. ')),
    ]),
  }),
)

export type ReloadTablesResponse = v.InferOutput<typeof ReloadTablesResponseSchema>

export const TableToReloadSchema = v.pipe(
  v.object({
    SchemaName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The schema name of the table to be reloaded.')),
    ]),
    TableName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The table name of the table to be reloaded.')),
    ]),
  }),
  v.description('Provides the name of the schema and table to be reloaded.'),
)

export type TableToReload = v.InferOutput<typeof TableToReloadSchema>

export const TableListToReloadSchema = v.array(TableToReloadSchema)

export type TableListToReload = v.InferOutput<typeof TableListToReloadSchema>

export const ReloadOptionValueSchema = v.picklist(['data-reload', 'validate-only'])

export type ReloadOptionValue = v.InferOutput<typeof ReloadOptionValueSchema>

export const ReloadTablesMessageSchema = v.object({
  ReplicationTaskArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication task. ')),
  ]),
  TablesToReload: v.intersect([
    TableListToReloadSchema,
    v.pipe(v.any(), v.description('The name and schema of the table to be reloaded. ')),
  ]),
  ReloadOption: v.optional(
    v.intersect([
      ReloadOptionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Options for reload. Specify <code>data-reload</code> to reload the data and re-validate it if validation is enabled. Specify <code>validate-only</code> to re-validate the table. This option applies only when validation is enabled for the task. </p> <p>Valid values: data-reload, validate-only</p> <p>Default value is data-reload.</p>',
        ),
      ),
    ]),
  ),
})

export type ReloadTablesMessage = v.InferOutput<typeof ReloadTablesMessageSchema>

export const RemoveTagsFromResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
  v.metadata({ examples: [{}] }),
)

export type RemoveTagsFromResourceResponse = v.InferOutput<
  typeof RemoveTagsFromResourceResponseSchema
>

export const KeyListSchema = v.array(StringSchema)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const RemoveTagsFromResourceMessageSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      KeyListSchema,
      v.pipe(v.any(), v.description('The tag key (name) of the tag to be removed.')),
    ]),
  }),
  v.description('Removes one or more tags from an DMS resource.'),
)

export type RemoveTagsFromResourceMessage = v.InferOutput<
  typeof RemoveTagsFromResourceMessageSchema
>

export const RunFleetAdvisorLsaAnalysisResponseSchema = v.partial(
  v.object({
    LsaAnalysisId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the LSA analysis run.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The status of the LSA analysis, for example <code>COMPLETED</code>.'),
      ),
    ]),
  }),
)

export type RunFleetAdvisorLsaAnalysisResponse = v.InferOutput<
  typeof RunFleetAdvisorLsaAnalysisResponseSchema
>

export const StartRecommendationsRequestSchema = v.object({
  DatabaseId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the source database to analyze and provide recommendations for.',
      ),
    ),
  ]),
  Settings: v.intersect([
    RecommendationSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The settings in JSON format that Fleet Advisor uses to determine target engine recommendations. These parameters include target instance sizing and availability and durability settings. For target instance sizing, Fleet Advisor supports the following two options: total capacity and resource utilization. For availability and durability, Fleet Advisor supports the following two options: production (Multi-AZ deployments) and Dev/Test (Single-AZ deployments).',
      ),
    ),
  ]),
})

export type StartRecommendationsRequest = v.InferOutput<typeof StartRecommendationsRequestSchema>

export const StartReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The replication task started.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type StartReplicationTaskResponse = v.InferOutput<typeof StartReplicationTaskResponseSchema>

export const StartReplicationTaskTypeValueSchema = v.picklist([
  'start-replication',
  'resume-processing',
  'reload-target',
])

export type StartReplicationTaskTypeValue = v.InferOutput<
  typeof StartReplicationTaskTypeValueSchema
>

export const StartReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the replication task to be started.'),
      ),
    ]),
    StartReplicationTaskType: v.intersect([
      StartReplicationTaskTypeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of replication task to start.</p> <p>When the migration type is <code>full-load</code> or <code>full-load-and-cdc</code>, the only valid value for the first run of the task is <code>start-replication</code>. This option will start the migration.</p> <p>You can also use <a>ReloadTables</a> to reload specific tables that failed during migration instead of restarting the task.</p> <p>The <code>resume-processing</code> option isn't applicable for a full-load task, because you can't resume partially loaded tables during the full load phase.</p> <p>For a <code>full-load-and-cdc</code> task, DMS migrates table data, and then applies data changes that occur on the source. To load all the tables again, and start capturing source changes, use <code>reload-target</code>. Otherwise use <code>resume-processing</code>, to replicate the changes from the last stop position.</p>",
        ),
      ),
    ]),
    CdcStartTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          ),
        ),
      ]),
    ),
    CdcStartPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    CdcStopPosition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type StartReplicationTaskMessage = v.InferOutput<typeof StartReplicationTaskMessageSchema>

export const StartReplicationTaskAssessmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description(' The assessed replication task. ')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type StartReplicationTaskAssessmentResponse = v.InferOutput<
  typeof StartReplicationTaskAssessmentResponseSchema
>

export const StartReplicationTaskAssessmentMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the replication task. ')),
    ]),
  }),
  v.description('<p/>'),
)

export type StartReplicationTaskAssessmentMessage = v.InferOutput<
  typeof StartReplicationTaskAssessmentMessageSchema
>

export const StartReplicationTaskAssessmentRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTaskAssessmentRun: v.intersect([
        ReplicationTaskAssessmentRunSchema,
        v.pipe(v.any(), v.description('The premigration assessment run that was started.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type StartReplicationTaskAssessmentRunResponse = v.InferOutput<
  typeof StartReplicationTaskAssessmentRunResponseSchema
>

export const IncludeTestListSchema = v.array(StringSchema)

export type IncludeTestList = v.InferOutput<typeof IncludeTestListSchema>

export const ExcludeTestListSchema = v.array(StringSchema)

export type ExcludeTestList = v.InferOutput<typeof ExcludeTestListSchema>

export const StartReplicationTaskAssessmentRunMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the migration task associated with the premigration assessment run that you want to start.',
        ),
      ),
    ]),
    ServiceAccessRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'ARN of the service role needed to start the assessment run. The role must allow the <code>iam:PassRole</code> action.',
        ),
      ),
    ]),
    ResultLocationBucket: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon S3 bucket where you want DMS to store the results of this assessment run.',
        ),
      ),
    ]),
    ResultLocationFolder: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment run.',
          ),
        ),
      ]),
    ),
    ResultEncryptionMode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Encryption mode that you can specify to encrypt the results of this assessment run. If you don\'t specify this request parameter, DMS stores the assessment run results without encryption. You can specify one of the options following:</p> <ul> <li> <p> <code>"SSE_S3"</code> – The server-side encryption provided as a default by Amazon S3.</p> </li> <li> <p> <code>"SSE_KMS"</code> – Key Management Service (KMS) encryption. This encryption can use either a custom KMS encryption key that you specify or the default KMS encryption key that DMS provides.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResultKmsKeyArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of a custom KMS encryption key that you specify when you set <code>ResultEncryptionMode</code> to <code>"SSE_KMS</code>".',
          ),
        ),
      ]),
    ),
    AssessmentRunName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Unique name to identify the assessment run.')),
    ]),
    IncludeOnly: v.optional(
      v.intersect([
        IncludeTestListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Space-separated list of names for specific individual assessments that you want to include. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>IncludeOnly</code> if you also set a value for <code>Exclude</code> in the API operation. </p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
          ),
        ),
      ]),
    ),
    Exclude: v.optional(
      v.intersect([
        ExcludeTestListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Space-separated list of names for specific individual assessments that you want to exclude. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>Exclude</code> if you also set a value for <code>IncludeOnly</code> in the API operation.</p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type StartReplicationTaskAssessmentRunMessage = v.InferOutput<
  typeof StartReplicationTaskAssessmentRunMessageSchema
>

export const KMSFaultSchema = v.any()

export type KMSFault = v.InferOutput<typeof KMSFaultSchema>

export const StopReplicationTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReplicationTask: v.intersect([
        ReplicationTaskSchema,
        v.pipe(v.any(), v.description('The replication task stopped.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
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
  }),
)

export type StopReplicationTaskResponse = v.InferOutput<typeof StopReplicationTaskResponseSchema>

export const StopReplicationTaskMessageSchema = v.pipe(
  v.object({
    ReplicationTaskArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name(ARN) of the replication task to be stopped.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type StopReplicationTaskMessage = v.InferOutput<typeof StopReplicationTaskMessageSchema>

export const TestConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(v.any(), v.description('The connection tested.')),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({ examples: [{ Connection: {} }] }),
)

export type TestConnectionResponse = v.InferOutput<typeof TestConnectionResponseSchema>

export const TestConnectionMessageSchema = v.pipe(
  v.object({
    ReplicationInstanceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the replication instance.')),
    ]),
    EndpointArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type TestConnectionMessage = v.InferOutput<typeof TestConnectionMessageSchema>

export const UpdateSubscriptionsToEventBridgeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Result: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that indicates how many event subscriptions were migrated and how many remain to be migrated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type UpdateSubscriptionsToEventBridgeResponse = v.InferOutput<
  typeof UpdateSubscriptionsToEventBridgeResponseSchema
>

export const UpdateSubscriptionsToEventBridgeMessageSchema = v.pipe(
  v.partial(
    v.object({
      ForceMove: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no matter what your replication instance version is. If not set or set to false, this operation runs only when all your replication instances are from DMS version 3.4.6 or higher. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type UpdateSubscriptionsToEventBridgeMessage = v.InferOutput<
  typeof UpdateSubscriptionsToEventBridgeMessageSchema
>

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

export const postXAmzTargetAmazonDMSv20160101AddTagsToResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.AddTagsToResource'),
  }),
  json: AddTagsToResourceMessageSchema,
  response: AddTagsToResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ApplyPendingMaintenanceAction'),
  }),
  json: ApplyPendingMaintenanceActionMessageSchema,
  response: ApplyPendingMaintenanceActionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101BatchStartRecommendationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.BatchStartRecommendations'),
  }),
  json: BatchStartRecommendationsRequestSchema,
  response: BatchStartRecommendationsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'),
    }),
    json: CancelReplicationTaskAssessmentRunMessageSchema,
    response: CancelReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101CreateEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateEndpoint'),
  }),
  json: CreateEndpointMessageSchema,
  response: CreateEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateEventSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateEventSubscription'),
  }),
  json: CreateEventSubscriptionMessageSchema,
  response: CreateEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateFleetAdvisorCollector'),
  }),
  json: CreateFleetAdvisorCollectorRequestSchema,
  response: CreateFleetAdvisorCollectorResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateReplicationInstance'),
  }),
  json: CreateReplicationInstanceMessageSchema,
  response: CreateReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateReplicationSubnetGroup'),
  }),
  json: CreateReplicationSubnetGroupMessageSchema,
  response: CreateReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.CreateReplicationTask'),
  }),
  json: CreateReplicationTaskMessageSchema,
  response: CreateReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteCertificate'),
  }),
  json: DeleteCertificateMessageSchema,
  response: DeleteCertificateResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteConnection'),
  }),
  json: DeleteConnectionMessageSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteEndpoint'),
  }),
  json: DeleteEndpointMessageSchema,
  response: DeleteEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteEventSubscription'),
  }),
  json: DeleteEventSubscriptionMessageSchema,
  response: DeleteEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteFleetAdvisorCollector'),
  }),
  json: DeleteCollectorRequestSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteFleetAdvisorDatabases'),
  }),
  json: DeleteFleetAdvisorDatabasesRequestSchema,
  response: DeleteFleetAdvisorDatabasesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteReplicationInstance'),
  }),
  json: DeleteReplicationInstanceMessageSchema,
  response: DeleteReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteReplicationSubnetGroup'),
  }),
  json: DeleteReplicationSubnetGroupMessageSchema,
  response: DeleteReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DeleteReplicationTask'),
  }),
  json: DeleteReplicationTaskMessageSchema,
  response: DeleteReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'),
    }),
    json: DeleteReplicationTaskAssessmentRunMessageSchema,
    response: DeleteReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeAccountAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeAccountAttributes'),
  }),
  json: DescribeAccountAttributesMessageSchema,
  response: DescribeAccountAttributesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeApplicableIndividualAssessments'),
    }),
    json: DescribeApplicableIndividualAssessmentsMessageSchema,
    response: DescribeApplicableIndividualAssessmentsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeCertificatesHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeCertificates'),
  }),
  json: DescribeCertificatesMessageSchema,
  response: DescribeCertificatesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeConnectionsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeConnections'),
  }),
  json: DescribeConnectionsMessageSchema,
  response: DescribeConnectionsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEndpointSettings'),
  }),
  json: DescribeEndpointSettingsMessageSchema,
  response: DescribeEndpointSettingsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypesHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEndpointTypes'),
  }),
  json: DescribeEndpointTypesMessageSchema,
  response: DescribeEndpointTypesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEndpoints'),
  }),
  json: DescribeEndpointsMessageSchema,
  response: DescribeEndpointsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventCategoriesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEventCategories'),
  }),
  json: DescribeEventCategoriesMessageSchema,
  response: DescribeEventCategoriesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEventSubscriptions'),
  }),
  json: DescribeEventSubscriptionsMessageSchema,
  response: DescribeEventSubscriptionsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEvents'),
  }),
  json: DescribeEventsMessageSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorCollectors'),
  }),
  json: DescribeFleetAdvisorCollectorsRequestSchema,
  response: DescribeFleetAdvisorCollectorsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorDatabases'),
  }),
  json: DescribeFleetAdvisorDatabasesRequestSchema,
  response: DescribeFleetAdvisorDatabasesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'),
    }),
    json: DescribeFleetAdvisorLsaAnalysisRequestSchema,
    response: DescribeFleetAdvisorLsaAnalysisResponseSchema,
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'),
    }),
    json: DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
    response: DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemas'),
  }),
  json: DescribeFleetAdvisorSchemasRequestSchema,
  response: DescribeFleetAdvisorSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeOrderableReplicationInstances'),
    }),
    json: DescribeOrderableReplicationInstancesMessageSchema,
    response: DescribeOrderableReplicationInstancesResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribePendingMaintenanceActions'),
    }),
    json: DescribePendingMaintenanceActionsMessageSchema,
    response: DescribePendingMaintenanceActionsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeRecommendationLimitations'),
    }),
    json: DescribeRecommendationLimitationsRequestSchema,
    response: DescribeRecommendationLimitationsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeRecommendations'),
  }),
  json: DescribeRecommendationsRequestSchema,
  response: DescribeRecommendationsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeRefreshSchemasStatus'),
  }),
  json: DescribeRefreshSchemasStatusMessageSchema,
  response: DescribeRefreshSchemasStatusResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'),
    }),
    json: DescribeReplicationInstanceTaskLogsMessageSchema,
    response: DescribeReplicationInstanceTaskLogsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationInstances'),
  }),
  json: DescribeReplicationInstancesMessageSchema,
  response: DescribeReplicationInstancesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationSubnetGroups'),
    }),
    json: DescribeReplicationSubnetGroupsMessageSchema,
    response: DescribeReplicationSubnetGroupsResponseSchema,
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'),
    }),
    json: DescribeReplicationTaskAssessmentResultsMessageSchema,
    response: DescribeReplicationTaskAssessmentResultsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'),
    }),
    json: DescribeReplicationTaskAssessmentRunsMessageSchema,
    response: DescribeReplicationTaskAssessmentRunsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'),
    }),
    json: DescribeReplicationTaskIndividualAssessmentsMessageSchema,
    response: DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeReplicationTasks'),
  }),
  json: DescribeReplicationTasksMessageSchema,
  response: DescribeReplicationTasksResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeSchemasHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeSchemas'),
  }),
  json: DescribeSchemasMessageSchema,
  response: DescribeSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeTableStatisticsHandler = defineHandler({
  query: v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.DescribeTableStatistics'),
  }),
  json: DescribeTableStatisticsMessageSchema,
  response: DescribeTableStatisticsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ImportCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ImportCertificate'),
  }),
  json: ImportCertificateMessageSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ListTagsForResource'),
  }),
  json: ListTagsForResourceMessageSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyEndpointHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ModifyEndpoint'),
  }),
  json: ModifyEndpointMessageSchema,
  response: ModifyEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ModifyEventSubscription'),
  }),
  json: ModifyEventSubscriptionMessageSchema,
  response: ModifyEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ModifyReplicationInstance'),
  }),
  json: ModifyReplicationInstanceMessageSchema,
  response: ModifyReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ModifyReplicationSubnetGroup'),
  }),
  json: ModifyReplicationSubnetGroupMessageSchema,
  response: ModifyReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ModifyReplicationTask'),
  }),
  json: ModifyReplicationTaskMessageSchema,
  response: ModifyReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101MoveReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.MoveReplicationTask'),
  }),
  json: MoveReplicationTaskMessageSchema,
  response: MoveReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RebootReplicationInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.RebootReplicationInstance'),
  }),
  json: RebootReplicationInstanceMessageSchema,
  response: RebootReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RefreshSchemasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.RefreshSchemas'),
  }),
  json: RefreshSchemasMessageSchema,
  response: RefreshSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ReloadTablesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.ReloadTables'),
  }),
  json: ReloadTablesMessageSchema,
  response: ReloadTablesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceMessageSchema,
  response: RemoveTagsFromResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'),
  }),
  response: RunFleetAdvisorLsaAnalysisResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartRecommendationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.StartRecommendations'),
  }),
  json: StartRecommendationsRequestSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.StartReplicationTask'),
  }),
  json: StartReplicationTaskMessageSchema,
  response: StartReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.StartReplicationTaskAssessment'),
  }),
  json: StartReplicationTaskAssessmentMessageSchema,
  response: StartReplicationTaskAssessmentResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.StartReplicationTaskAssessmentRun'),
    }),
    json: StartReplicationTaskAssessmentRunMessageSchema,
    response: StartReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101StopReplicationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.StopReplicationTask'),
  }),
  json: StopReplicationTaskMessageSchema,
  response: StopReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101TestConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDMSv20160101.TestConnection'),
  }),
  json: TestConnectionMessageSchema,
  response: TestConnectionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'),
    }),
    json: UpdateSubscriptionsToEventBridgeMessageSchema,
    response: UpdateSubscriptionsToEventBridgeResponseSchema,
  })
