import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddTagsToResourceResponseSchema = type({}).describe('<p/>')

export type AddTagsToResourceResponse = typeof AddTagsToResourceResponseSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(
      "A key is the required name of the tag. The string value can be 1-128 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      "A value is the optional value of the tag. The string value can be 1-256 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the resource for which the tag is created.',
    ),
  ),
}).describe(
  '<p>A user-defined key-value pair that describes metadata added to an DMS resource and that is used by operations such as the following:</p> <ul> <li> <p> <code>AddTagsToResource</code> </p> </li> <li> <p> <code>ListTagsForResource</code> </p> </li> <li> <p> <code>RemoveTagsFromResource</code> </p> </li> </ul>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const AddTagsToResourceMessageSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe(
      '<p>Identifies the DMS resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN).</p> <p>For DMS, you can tag a replication instance, an endpoint, or a replication task.</p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the resource.'),
  ),
}).describe('Associates a set of tags with an DMS resource.')

export type AddTagsToResourceMessage = typeof AddTagsToResourceMessageSchema.infer

export const ResourceNotFoundFaultSchema = type('unknown')

export type ResourceNotFoundFault = typeof ResourceNotFoundFaultSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const PendingMaintenanceActionSchema = type({
  'Action?': type(StringSchema).and(
    type('unknown').describe(
      'The type of pending maintenance action that is available for the resource.',
    ),
  ),
  'AutoAppliedAfterDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date of the maintenance window when the action is to be applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
    ),
  ),
  'ForcedApplyDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date when the maintenance action will be automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
    ),
  ),
  'OptInStatus?': type(StringSchema).and(
    type('unknown').describe('The type of opt-in request that has been received for the resource.'),
  ),
  'CurrentApplyDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The effective date when the pending maintenance action will be applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API operation, and also the <code>AutoAppliedAfterDate</code> and <code>ForcedApplyDate</code> parameter values. This value is blank if an opt-in request has not been received and nothing has been specified for <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description providing more detail about the maintenance action.'),
  ),
}).describe(
  'Describes a maintenance action pending for an DMS resource, including when and how it will be applied. This data type is a response element to the <code>DescribePendingMaintenanceActions</code> operation.',
)

export type PendingMaintenanceAction = typeof PendingMaintenanceActionSchema.infer

export const PendingMaintenanceActionDetailsSchema = type(PendingMaintenanceActionSchema).array()

export type PendingMaintenanceActionDetails = typeof PendingMaintenanceActionDetailsSchema.infer

export const ResourcePendingMaintenanceActionsSchema = type({
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.AWS.ARN.html"> Constructing an Amazon Resource Name (ARN) for DMS</a> in the DMS documentation.',
    ),
  ),
  'PendingMaintenanceActionDetails?': type(PendingMaintenanceActionDetailsSchema).and(
    type('unknown').describe('Detailed information about the pending maintenance action.'),
  ),
}).describe('Identifies an DMS resource and any pending actions for it.')

export type ResourcePendingMaintenanceActions = typeof ResourcePendingMaintenanceActionsSchema.infer

export const ApplyPendingMaintenanceActionResponseSchema = type({
  'ResourcePendingMaintenanceActions?': type(ResourcePendingMaintenanceActionsSchema).and(
    type('unknown').describe(
      'The DMS resource that the pending maintenance action will be applied to.',
    ),
  ),
}).describe('<p/>')

export type ApplyPendingMaintenanceActionResponse =
  typeof ApplyPendingMaintenanceActionResponseSchema.infer

export const ApplyPendingMaintenanceActionMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to.',
    ),
  ),
  ApplyAction: type(StringSchema).and(
    type('unknown').describe(
      '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>os-upgrade</code>, <code>system-update</code>, <code>db-upgrade</code> </p>',
    ),
  ),
  OptInType: type(StringSchema).and(
    type('unknown').describe(
      "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo an opt-in request of type <code>immediate</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
    ),
  ),
}).describe('<p/>')

export type ApplyPendingMaintenanceActionMessage =
  typeof ApplyPendingMaintenanceActionMessageSchema.infer

export const BatchStartRecommendationsErrorEntrySchema = type({
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the source database.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The information about the error.')),
  'Code?': type(StringSchema).and(
    type('unknown').describe(
      'The code of an error that occurred during the analysis of the source database.',
    ),
  ),
}).describe(
  'Provides information about the errors that occurred during the analysis of the source database.',
)

export type BatchStartRecommendationsErrorEntry =
  typeof BatchStartRecommendationsErrorEntrySchema.infer

export const BatchStartRecommendationsErrorEntryListSchema = type(
  BatchStartRecommendationsErrorEntrySchema,
).array()

export type BatchStartRecommendationsErrorEntryList =
  typeof BatchStartRecommendationsErrorEntryListSchema.infer

export const BatchStartRecommendationsResponseSchema = type({
  'ErrorEntries?': type(BatchStartRecommendationsErrorEntryListSchema).and(
    type('unknown').describe(
      'A list with error details about the analysis of each source database.',
    ),
  ),
})

export type BatchStartRecommendationsResponse = typeof BatchStartRecommendationsResponseSchema.infer

export const RecommendationSettingsSchema = type({
  InstanceSizingType: type(StringSchema).and(
    type('unknown').describe(
      'The size of your target instance. Fleet Advisor calculates this value based on your data collection type, such as total capacity and resource utilization. Valid values include <code>"total-capacity"</code> and <code>"utilization"</code>.',
    ),
  ),
  WorkloadType: type(StringSchema).and(
    type('unknown').describe(
      'The deployment option for your target engine. For production databases, Fleet Advisor chooses Multi-AZ deployment. For development or test databases, Fleet Advisor chooses Single-AZ deployment. Valid values include <code>"development"</code> and <code>"production"</code>.',
    ),
  ),
}).describe('Provides information about the required target engine settings.')

export type RecommendationSettings = typeof RecommendationSettingsSchema.infer

export const StartRecommendationsRequestEntrySchema = type({
  DatabaseId: type(StringSchema).and(
    type('unknown').describe('The identifier of the source database.'),
  ),
  Settings: type(RecommendationSettingsSchema).and(
    type('unknown').describe('The required target engine settings.'),
  ),
}).describe(
  'Provides information about the source database to analyze and provide target recommendations according to the specified requirements.',
)

export type StartRecommendationsRequestEntry = typeof StartRecommendationsRequestEntrySchema.infer

export const StartRecommendationsRequestEntryListSchema = type(
  StartRecommendationsRequestEntrySchema,
).array()

export type StartRecommendationsRequestEntryList =
  typeof StartRecommendationsRequestEntryListSchema.infer

export const BatchStartRecommendationsRequestSchema = type({
  'Data?': type(StartRecommendationsRequestEntryListSchema).and(
    type('unknown').describe(
      'Provides information about source databases to analyze. After this analysis, Fleet Advisor recommends target engines for each source database.',
    ),
  ),
})

export type BatchStartRecommendationsRequest = typeof BatchStartRecommendationsRequestSchema.infer

export const InvalidResourceStateFaultSchema = type('unknown')

export type InvalidResourceStateFault = typeof InvalidResourceStateFaultSchema.infer

export const AccessDeniedFaultSchema = type('unknown')

export type AccessDeniedFault = typeof AccessDeniedFaultSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ReplicationTaskAssessmentRunProgressSchema = type({
  'IndividualAssessmentCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of individual assessments that are specified to run.'),
  ),
  'IndividualAssessmentCompletedCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of individual assessments that have completed, successfully or not.',
    ),
  ),
}).describe('The progress values reported by the <code>AssessmentProgress</code> response element.')

export type ReplicationTaskAssessmentRunProgress =
  typeof ReplicationTaskAssessmentRunProgressSchema.infer

export const ReplicationTaskAssessmentRunSchema = type({
  'ReplicationTaskAssessmentRunArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of this assessment run.'),
  ),
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of the migration task associated with this premigration assessment run.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Assessment run status. </p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelling"</code> – The assessment run was canceled by the <code>CancelReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"deleting"</code> – The assessment run was deleted by the <code>DeleteReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"failed"</code> – At least one individual assessment completed with a <code>failed</code> status.</p> </li> <li> <p> <code>"error-provisioning"</code> – An internal error occurred while resources were provisioned (during <code>provisioning</code> status).</p> </li> <li> <p> <code>"error-executing"</code> – An internal error occurred while individual assessments ran (during <code>running</code> status).</p> </li> <li> <p> <code>"invalid state"</code> – The assessment run is in an unknown state.</p> </li> <li> <p> <code>"passed"</code> – All individual assessments have completed, and none has a <code>failed</code> status.</p> </li> <li> <p> <code>"provisioning"</code> – Resources required to run individual assessments are being provisioned.</p> </li> <li> <p> <code>"running"</code> – Individual assessments are being run.</p> </li> <li> <p> <code>"starting"</code> – The assessment run is starting, but resources are not yet being provisioned for individual assessments.</p> </li> </ul>',
    ),
  ),
  'ReplicationTaskAssessmentRunCreationDate?': type(TStampSchema).and(
    type('unknown').describe(
      'Date on which the assessment run was created using the <code>StartReplicationTaskAssessmentRun</code> operation.',
    ),
  ),
  'AssessmentProgress?': type(ReplicationTaskAssessmentRunProgressSchema).and(
    type('unknown').describe(
      'Indication of the completion progress for the individual assessments specified to run.',
    ),
  ),
  'LastFailureMessage?': type(StringSchema).and(
    type('unknown').describe('Last message generated by an individual assessment failure.'),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of the service role used to start the assessment run using the <code>StartReplicationTaskAssessmentRun</code> operation. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'ResultLocationBucket?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon S3 bucket where DMS stores the results of this assessment run.',
    ),
  ),
  'ResultLocationFolder?': type(StringSchema).and(
    type('unknown').describe(
      'Folder in an Amazon S3 bucket where DMS stores the results of this assessment run.',
    ),
  ),
  'ResultEncryptionMode?': type(StringSchema).and(
    type('unknown').describe('Encryption mode used to encrypt the assessment run results.'),
  ),
  'ResultKmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of the KMS encryption key used to encrypt the assessment run results.',
    ),
  ),
  'AssessmentRunName?': type(StringSchema).and(
    type('unknown').describe('Unique name of the assessment run.'),
  ),
}).describe(
  '<p>Provides information that describes a premigration assessment run that you have started using the <code>StartReplicationTaskAssessmentRun</code> operation.</p> <p>Some of the information appears based on other operations that can return the <code>ReplicationTaskAssessmentRun</code> object.</p>',
)

export type ReplicationTaskAssessmentRun = typeof ReplicationTaskAssessmentRunSchema.infer

export const CancelReplicationTaskAssessmentRunResponseSchema = type({
  'ReplicationTaskAssessmentRun?': type(ReplicationTaskAssessmentRunSchema).and(
    type('unknown').describe(
      'The <code>ReplicationTaskAssessmentRun</code> object for the canceled assessment run.',
    ),
  ),
}).describe('<p/>')

export type CancelReplicationTaskAssessmentRunResponse =
  typeof CancelReplicationTaskAssessmentRunResponseSchema.infer

export const CancelReplicationTaskAssessmentRunMessageSchema = type({
  ReplicationTaskAssessmentRunArn: type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the premigration assessment run to be canceled.',
    ),
  ),
}).describe('<p/>')

export type CancelReplicationTaskAssessmentRunMessage =
  typeof CancelReplicationTaskAssessmentRunMessageSchema.infer

export const ReplicationEndpointTypeValueSchema = type("'source' | 'target'")

export type ReplicationEndpointTypeValue = typeof ReplicationEndpointTypeValueSchema.infer

export const IntegerOptionalSchema = type('number.integer')

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const DmsSslModeValueSchema = type("'none' | 'require' | 'verify-ca' | 'verify-full'")

export type DmsSslModeValue = typeof DmsSslModeValueSchema.infer

export const DynamoDbSettingsSchema = type({
  ServiceAccessRoleArn: type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
}).describe(
  'Provides the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to define an Amazon DynamoDB target endpoint.',
)

export type DynamoDbSettings = typeof DynamoDbSettingsSchema.infer

export const CompressionTypeValueSchema = type("'none' | 'gzip'")

export type CompressionTypeValue = typeof CompressionTypeValueSchema.infer

export const EncryptionModeValueSchema = type("'sse-s3' | 'sse-kms'")

export type EncryptionModeValue = typeof EncryptionModeValueSchema.infer

export const DataFormatValueSchema = type("'csv' | 'parquet'")

export type DataFormatValue = typeof DataFormatValueSchema.infer

export const EncodingTypeValueSchema = type("'plain' | 'plain-dictionary' | 'rle-dictionary'")

export type EncodingTypeValue = typeof EncodingTypeValueSchema.infer

export const ParquetVersionValueSchema = type("'parquet-1-0' | 'parquet-2-0'")

export type ParquetVersionValue = typeof ParquetVersionValueSchema.infer

export const BooleanOptionalSchema = type('boolean')

export type BooleanOptional = typeof BooleanOptionalSchema.infer

export const DatePartitionSequenceValueSchema = type(
  "'YYYYMMDD' | 'YYYYMMDDHH' | 'YYYYMM' | 'MMYYYYDD' | 'DDMMYYYY'",
)

export type DatePartitionSequenceValue = typeof DatePartitionSequenceValueSchema.infer

export const DatePartitionDelimiterValueSchema = type("'SLASH' | 'UNDERSCORE' | 'DASH' | 'NONE'")

export type DatePartitionDelimiterValue = typeof DatePartitionDelimiterValueSchema.infer

export const CannedAclForObjectsValueSchema = type(
  "'none' | 'private' | 'public-read' | 'public-read-write' | 'authenticated-read' | 'aws-exec-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
)

export type CannedAclForObjectsValue = typeof CannedAclForObjectsValueSchema.infer

export const S3SettingsSchema = type({
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action. It is a required parameter that enables DMS to write and read objects from an S3 bucket.',
    ),
  ),
  'ExternalTableDefinition?': type(StringSchema).and(
    type('unknown').describe(' Specifies how tables are defined in the S3 source files only. '),
  ),
  'CsvRowDelimiter?': type(StringSchema).and(
    type('unknown').describe(
      ' The delimiter used to separate rows in the .csv file for both source and target. The default is a carriage return (<code>\\n</code>). ',
    ),
  ),
  'CsvDelimiter?': type(StringSchema).and(
    type('unknown').describe(
      ' The delimiter used to separate columns in the .csv file for both source and target. The default is a comma. ',
    ),
  ),
  'BucketFolder?': type(StringSchema).and(
    type('unknown').describe(
      " An optional parameter to set a folder name in the S3 bucket. If provided, tables are created in the path <code> <i>bucketFolder</i>/<i>schema_name</i>/<i>table_name</i>/</code>. If this parameter isn't specified, then the path used is <code> <i>schema_name</i>/<i>table_name</i>/</code>. ",
    ),
  ),
  'BucketName?': type(StringSchema).and(type('unknown').describe(' The name of the S3 bucket. ')),
  'CompressionType?': type(CompressionTypeValueSchema).and(
    type('unknown').describe(
      "An optional parameter to use GZIP to compress the target files. Set to GZIP to compress the target files. Either set this parameter to NONE (the default) or don't use it to leave the files uncompressed. This parameter applies to both .csv and .parquet file formats. ",
    ),
  ),
  'EncryptionMode?': type(EncryptionModeValueSchema).and(
    type('unknown').describe(
      '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, you need an Identity and Access Management (IAM) role with permission to allow <code>"arn:aws:s3:::dms-*"</code> to use the following actions:</p> <ul> <li> <p> <code>s3:CreateBucket</code> </p> </li> <li> <p> <code>s3:ListBucket</code> </p> </li> <li> <p> <code>s3:DeleteBucket</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:GetObject</code> </p> </li> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:DeleteObject</code> </p> </li> <li> <p> <code>s3:GetObjectVersion</code> </p> </li> <li> <p> <code>s3:GetBucketPolicy</code> </p> </li> <li> <p> <code>s3:PutBucketPolicy</code> </p> </li> <li> <p> <code>s3:DeleteBucketPolicy</code> </p> </li> </ul>',
    ),
  ),
  'ServerSideEncryptionKmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide the KMS key ID. The key that you use needs an attached policy that enables Identity and Access Management (IAM) user permissions and allows use of the key.</p> <p>Here is a CLI example: <code>aws dms create-endpoint --endpoint-identifier <i>value</i> --endpoint-type target --engine-name s3 --s3-settings ServiceAccessRoleArn=<i>value</i>,BucketFolder=<i>value</i>,BucketName=<i>value</i>,EncryptionMode=SSE_KMS,ServerSideEncryptionKmsKeyId=<i>value</i> </code> </p>',
    ),
  ),
  'DataFormat?': type(DataFormatValueSchema).and(
    type('unknown').describe(
      '<p>The format of the data that you want to use for output. You can choose one of the following: </p> <ul> <li> <p> <code>csv</code> : This is a row-based file format with comma-separated values (.csv). </p> </li> <li> <p> <code>parquet</code> : Apache Parquet (.parquet) is a columnar storage file format that features efficient compression and provides faster query response. </p> </li> </ul>',
    ),
  ),
  'EncodingType?': type(EncodingTypeValueSchema).and(
    type('unknown').describe(
      "<p>The type of encoding you are using: </p> <ul> <li> <p> <code>RLE_DICTIONARY</code> uses a combination of bit-packing and run-length encoding to store repeated values more efficiently. This is the default.</p> </li> <li> <p> <code>PLAIN</code> doesn't use encoding at all. Values are stored as they are.</p> </li> <li> <p> <code>PLAIN_DICTIONARY</code> builds a dictionary of the values encountered in a given column. The dictionary is stored in a dictionary page for each column chunk.</p> </li> </ul>",
    ),
  ),
  'DictPageSizeLimit?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum size of an encoded dictionary page of a column. If the dictionary page exceeds this, this column is stored using an encoding type of <code>PLAIN</code>. This parameter defaults to 1024 * 1024 bytes (1 MiB), the maximum size of a dictionary page before it reverts to <code>PLAIN</code> encoding. This size is used for .parquet file format only. ',
    ),
  ),
  'RowGroupLength?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of rows in a row group. A smaller row group size provides faster reads. But as the number of row groups grows, the slower writes become. This parameter defaults to 10,000 rows. This number is used for .parquet file format only. </p> <p>If you choose a value larger than the maximum, <code>RowGroupLength</code> is set to the max row group length in bytes (64 * 1024 * 1024). </p>',
    ),
  ),
  'DataPageSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The size of one data page in bytes. This parameter defaults to 1024 * 1024 bytes (1 MiB). This number is used for .parquet file format only. ',
    ),
  ),
  'ParquetVersion?': type(ParquetVersionValueSchema).and(
    type('unknown').describe(
      'The version of the Apache Parquet format that you want to use: <code>parquet_1_0</code> (the default) or <code>parquet_2_0</code>.',
    ),
  ),
  'EnableStatistics?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that enables statistics for Parquet pages and row groups. Choose <code>true</code> to enable statistics, <code>false</code> to disable. Statistics include <code>NULL</code>, <code>DISTINCT</code>, <code>MAX</code>, and <code>MIN</code> values. This parameter defaults to <code>true</code>. This value is used for .parquet file format only.',
    ),
  ),
  'IncludeOpForFullLoad?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that enables a full load to write INSERT operations to the comma-separated value (.csv) output files only to indicate how the rows were added to the source database.</p> <note> <p>DMS supports the <code>IncludeOpForFullLoad</code> parameter in versions 3.1.4 and later.</p> </note> <p>For full load, records can only be inserted. By default (the <code>false</code> setting), no information is recorded in these output files for a full load to indicate that the rows were inserted at the source database. If <code>IncludeOpForFullLoad</code> is set to <code>true</code> or <code>y</code>, the INSERT is recorded as an I annotation in the first field of the .csv file. This allows the format of your target records from a full load to be consistent with the target records from a CDC load.</p> <note> <p>This setting works together with the <code>CdcInsertsOnly</code> and the <code>CdcInsertsAndUpdates</code> parameters for output to .csv files only. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> </note>',
    ),
  ),
  'CdcInsertsOnly?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that enables a change data capture (CDC) load to write only INSERT operations to .csv or columnar storage (.parquet) output files. By default (the <code>false</code> setting), the first field in a .csv or .parquet record contains the letter I (INSERT), U (UPDATE), or D (DELETE). These values indicate whether the row was inserted, updated, or deleted at the source database for a CDC load to the target.</p> <p>If <code>CdcInsertsOnly</code> is set to <code>true</code> or <code>y</code>, only INSERTs from the source database are migrated to the .csv or .parquet file. For .csv format only, how these INSERTs are recorded depends on the value of <code>IncludeOpForFullLoad</code>. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to I to indicate the INSERT operation at the source. If <code>IncludeOpForFullLoad</code> is set to <code>false</code>, every CDC record is written without a first field to indicate the INSERT operation at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the interaction described preceding between the <code>CdcInsertsOnly</code> and <code>IncludeOpForFullLoad</code> parameters in versions 3.1.4 and later. </p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
    ),
  ),
  'TimestampColumnName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A value that when nonblank causes DMS to add a column with timestamp information to the endpoint data for an Amazon S3 target.</p> <note> <p>DMS supports the <code>TimestampColumnName</code> parameter in versions 3.1.4 and later.</p> </note> <p>DMS includes an additional <code>STRING</code> column in the .csv or .parquet object files of your migrated data when you set <code>TimestampColumnName</code> to a nonblank value.</p> <p>For a full load, each row of this timestamp column contains a timestamp for when the data was transferred from the source to the target by DMS. </p> <p>For a change data capture (CDC) load, each row of the timestamp column contains the timestamp for the commit of that row in the source database.</p> <p>The string format for this timestamp column value is <code>yyyy-MM-dd HH:mm:ss.SSSSSS</code>. By default, the precision of this value is in microseconds. For a CDC load, the rounding of the precision depends on the commit timestamp supported by DMS for the source database.</p> <p>When the <code>AddColumnName</code> parameter is set to <code>true</code>, DMS also includes a name for the timestamp column that you set with <code>TimestampColumnName</code>.</p>',
    ),
  ),
  'ParquetTimestampInMillisecond?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the precision of any <code>TIMESTAMP</code> column values that are written to an Amazon S3 object file in .parquet format.</p> <note> <p>DMS supports the <code>ParquetTimestampInMillisecond</code> parameter in versions 3.1.4 and later.</p> </note> <p>When <code>ParquetTimestampInMillisecond</code> is set to <code>true</code> or <code>y</code>, DMS writes all <code>TIMESTAMP</code> columns in a .parquet formatted file with millisecond precision. Otherwise, DMS writes them with microsecond precision.</p> <p>Currently, Amazon Athena and Glue can handle only millisecond precision for <code>TIMESTAMP</code> values. Set this parameter to <code>true</code> for S3 endpoint object files that are .parquet formatted only if you plan to query or process the data with Athena or Glue.</p> <note> <p>DMS writes any <code>TIMESTAMP</code> column values written to an S3 file in .csv format with microsecond precision.</p> <p>Setting <code>ParquetTimestampInMillisecond</code> has no effect on the string format of the timestamp column value that is inserted by setting the <code>TimestampColumnName</code> parameter.</p> </note>',
    ),
  ),
  'CdcInsertsAndUpdates?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that enables a change data capture (CDC) load to write INSERT and UPDATE operations to .csv or .parquet (columnar storage) output files. The default setting is <code>false</code>, but when <code>CdcInsertsAndUpdates</code> is set to <code>true</code> or <code>y</code>, only INSERTs and UPDATEs from the source database are migrated to the .csv or .parquet file. </p> <p>For .csv file format only, how these INSERTs and UPDATEs are recorded depends on the value of the <code>IncludeOpForFullLoad</code> parameter. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to either <code>I</code> or <code>U</code> to indicate INSERT and UPDATE operations at the source. But if <code>IncludeOpForFullLoad</code> is set to <code>false</code>, CDC records are written without an indication of INSERT or UPDATE operations at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the use of the <code>CdcInsertsAndUpdates</code> parameter in versions 3.3.1 and later.</p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
    ),
  ),
  'DatePartitionEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, this parameter partitions S3 bucket folders based on transaction commit dates. The default value is <code>false</code>. For more information about date-based folder partitioning, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.DatePartitioning">Using date-based folder partitioning</a>.',
    ),
  ),
  'DatePartitionSequence?': type(DatePartitionSequenceValueSchema).and(
    type('unknown').describe(
      'Identifies the sequence of the date format to use during folder partitioning. The default value is <code>YYYYMMDD</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
    ),
  ),
  'DatePartitionDelimiter?': type(DatePartitionDelimiterValueSchema).and(
    type('unknown').describe(
      'Specifies a date separating delimiter to use during folder partitioning. The default value is <code>SLASH</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
    ),
  ),
  'UseCsvNoSupValue?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>This setting applies if the S3 output files during a change data capture (CDC) load are written in .csv format. If set to <code>true</code> for columns not included in the supplemental log, DMS uses the value specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CsvNoSupValue"> <code>CsvNoSupValue</code> </a>. If not set or set to <code>false</code>, DMS uses the null value for these columns.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
    ),
  ),
  'CsvNoSupValue?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This setting only applies if your Amazon S3 output files during a change data capture (CDC) load are written in .csv format. If <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-UseCsvNoSupValue"> <code>UseCsvNoSupValue</code> </a> is set to true, specify a string value that you want DMS to use for all columns not included in the supplemental log. If you do not specify a string value, DMS uses the null value for these columns regardless of the <code>UseCsvNoSupValue</code> setting.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
    ),
  ),
  'PreserveTransactions?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If set to <code>true</code>, DMS saves the transaction order for a change data capture (CDC) load on the Amazon S3 target specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CdcPath"> <code>CdcPath</code> </a>. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
    ),
  ),
  'CdcPath?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the folder path of CDC files. For an S3 source, this setting is required if a task captures change data; otherwise, it\'s optional. If <code>CdcPath</code> is set, DMS reads CDC files from this path and replicates the data changes to the target endpoint. For an S3 target if you set <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-PreserveTransactions"> <code>PreserveTransactions</code> </a> to <code>true</code>, DMS verifies that you have set this parameter to a folder path on your S3 target where DMS can save the transaction order for the CDC load. DMS creates this CDC folder path in either your S3 target working directory or the S3 target location specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketFolder"> <code>BucketFolder</code> </a> and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketName"> <code>BucketName</code> </a>.</p> <p>For example, if you specify <code>CdcPath</code> as <code>MyChangedData</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> but do not specify <code>BucketFolder</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyChangedData</code>.</p> <p>If you specify the same <code>CdcPath</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> and <code>BucketFolder</code> as <code>MyTargetData</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyTargetData/MyChangedData</code>.</p> <p>For more information on CDC including transaction order on an S3 target, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
    ),
  ),
  'UseTaskStartTimeForFullLoadTimestamp?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>When set to true, this parameter uses the task start time as the timestamp column value instead of the time data is written to target. For full load, when <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>true</code>, each row of the timestamp column contains the task start time. For CDC loads, each row of the timestamp column contains the transaction commit time.</p> <p>When <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>false</code>, the full load timestamp in the timestamp column increments with the time data arrives at the target. </p>',
    ),
  ),
  'CannedAclForObjects?': type(CannedAclForObjectsValueSchema).and(
    type('unknown').describe(
      '<p>A value that enables DMS to specify a predefined (canned) access control list for objects created in an Amazon S3 bucket as .csv or .parquet files. For more information about Amazon S3 canned ACLs, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 Developer Guide.</i> </p> <p>The default value is NONE. Valid values include NONE, PRIVATE, PUBLIC_READ, PUBLIC_READ_WRITE, AUTHENTICATED_READ, AWS_EXEC_READ, BUCKET_OWNER_READ, and BUCKET_OWNER_FULL_CONTROL.</p>',
    ),
  ),
  'AddColumnName?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that, when set to <code>true</code> or <code>y</code>, you can use to add column name information to the .csv output file.</p> <p>The default value is <code>false</code>. Valid values are <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
    ),
  ),
  'CdcMaxBatchInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Maximum length of the interval, defined in seconds, after which to output a file to Amazon S3.</p> <p>When <code>CdcMaxBatchInterval</code> and <code>CdcMinFileSize</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 60 seconds.</p>',
    ),
  ),
  'CdcMinFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Minimum file size, defined in kilobytes, to reach for a file output to Amazon S3.</p> <p>When <code>CdcMinFileSize</code> and <code>CdcMaxBatchInterval</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 32 MB.</p>',
    ),
  ),
  'CsvNullValue?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional parameter that specifies how DMS treats null values. While handling the null value, you can use this parameter to pass a user-defined string as null when writing to the target. For example, when target columns are not nullable, you can use this option to differentiate between the empty string value and the null value. So, if you set this parameter value to the empty string ("" or \'\'), DMS treats the empty string as the null value instead of <code>NULL</code>.</p> <p>The default value is <code>NULL</code>. Valid values include any valid string.</p>',
    ),
  ),
  'IgnoreHeaderRows?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>When this value is set to 1, DMS ignores the first row header in a .csv file. A value of 1 turns on the feature; a value of 0 turns off the feature.</p> <p>The default is 0.</p>',
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that specifies the maximum size (in KB) of any .csv file to be created while migrating to an S3 target during full load.</p> <p>The default value is 1,048,576 KB (1 GB). Valid values include 1 to 1,048,576.</p>',
    ),
  ),
  'Rfc4180?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>For an S3 source, when this value is set to <code>true</code> or <code>y</code>, each leading double quotation mark has to be followed by an ending double quotation mark. This formatting complies with RFC 4180. When this value is set to <code>false</code> or <code>n</code>, string literals are copied to the target as is. In this case, a delimiter (row or column) signals the end of the field. Thus, you can\'t use a delimiter as part of the string, because it signals the end of the value.</p> <p>For an S3 target, an optional parameter used to set behavior to comply with RFC 4180 for data migrated to Amazon S3 using .csv file format only. When this value is set to <code>true</code> or <code>y</code> using Amazon S3 as a target, if the data has quotation marks or newline characters in it, DMS encloses the entire column with an additional pair of double quotation marks ("). Every quotation mark within the data is repeated twice.</p> <p>The default value is <code>true</code>. Valid values include <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
    ),
  ),
  'DatePartitionTimezone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>When creating an S3 target endpoint, set <code>DatePartitionTimezone</code> to convert the current UTC time into a specified time zone. The conversion occurs when a date partition folder is created and a CDC filename is generated. The time zone format is Area/Location. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>, as shown in the following example.</p> <p> <code>s3-settings=\'{"DatePartitionEnabled": true, "DatePartitionSequence": "YYYYMMDDHH", "DatePartitionDelimiter": "SLASH", "DatePartitionTimezone":"<i>Asia/Seoul</i>", "BucketName": "dms-nattarat-test"}\'</code> </p>',
    ),
  ),
  'AddTrailingPaddingCharacter?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Use the S3 target endpoint setting <code>AddTrailingPaddingCharacter</code> to add padding on string data. The default value is <code>false</code>.',
    ),
  ),
  'ExpectedBucketOwner?': type(StringSchema).and(
    type('unknown').describe(
      '<p>To specify a bucket owner and prevent sniping, you can use the <code>ExpectedBucketOwner</code> endpoint setting. </p> <p>Example: <code>--s3-settings=\'{"ExpectedBucketOwner": "<i>AWS_Account_ID</i>"}\'</code> </p> <p>When you make a request to test a connection or perform a migration, S3 checks the account ID of the bucket owner against the specified parameter.</p>',
    ),
  ),
  'GlueCatalogGeneration?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When true, allows Glue to catalog your S3 bucket. Creating an Glue catalog lets you use Athena to query your data.',
    ),
  ),
}).describe('Settings for exporting data to Amazon S3. ')

export type S3Settings = typeof S3SettingsSchema.infer

export const DmsTransferSettingsSchema = type({
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'BucketName?': type(StringSchema).and(
    type('unknown').describe(' The name of the S3 bucket to use. '),
  ),
}).describe(' The settings in JSON format for the DMS Transfer type source endpoint. ')

export type DmsTransferSettings = typeof DmsTransferSettingsSchema.infer

export const SecretStringSchema = type('string')

export type SecretString = typeof SecretStringSchema.infer

export const AuthTypeValueSchema = type("'no' | 'password'")

export type AuthTypeValue = typeof AuthTypeValueSchema.infer

export const AuthMechanismValueSchema = type("'default' | 'mongodb_cr' | 'scram_sha_1'")

export type AuthMechanismValue = typeof AuthMechanismValueSchema.infer

export const NestingLevelValueSchema = type("'none' | 'one'")

export type NestingLevelValue = typeof NestingLevelValueSchema.infer

export const MongoDbSettingsSchema = type({
  'Username?': type(StringSchema).and(
    type('unknown').describe('The user name you use to access the MongoDB source endpoint. '),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe(
      ' The password for the user account you use to access the MongoDB source endpoint. ',
    ),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(' The name of the server on the MongoDB source endpoint. '),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(' The port value for the MongoDB source endpoint. '),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(' The database name on the MongoDB source endpoint. '),
  ),
  'AuthType?': type(AuthTypeValueSchema).and(
    type('unknown').describe(
      '<p> The authentication type you use to access the MongoDB source endpoint.</p> <p>When when set to <code>"no"</code>, user name and password parameters are not used and can be empty. </p>',
    ),
  ),
  'AuthMechanism?': type(AuthMechanismValueSchema).and(
    type('unknown').describe(
      '<p> The authentication mechanism you use to access the MongoDB source endpoint.</p> <p>For the default value, in MongoDB version 2.x, <code>"default"</code> is <code>"mongodb_cr"</code>. For MongoDB version 3.x or later, <code>"default"</code> is <code>"scram_sha_1"</code>. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>.</p>',
    ),
  ),
  'NestingLevel?': type(NestingLevelValueSchema).and(
    type('unknown').describe(
      '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
    ),
  ),
  'ExtractDocId?': type(StringSchema).and(
    type('unknown').describe(
      '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
    ),
  ),
  'DocsToInvestigate?': type(StringSchema).and(
    type('unknown').describe(
      '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
    ),
  ),
  'AuthSource?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The MongoDB database name. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>. </p> <p>The default is <code>"admin"</code>.</p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
    ),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MongoDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MongoDB endpoint connection details.',
    ),
  ),
}).describe('Provides information that defines a MongoDB endpoint.')

export type MongoDbSettings = typeof MongoDbSettingsSchema.infer

export const MessageFormatValueSchema = type("'json' | 'json-unformatted'")

export type MessageFormatValue = typeof MessageFormatValueSchema.infer

export const KinesisSettingsSchema = type({
  'StreamArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the Amazon Kinesis Data Streams endpoint.',
    ),
  ),
  'MessageFormat?': type(MessageFormatValueSchema).and(
    type('unknown').describe(
      'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
    ),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that DMS uses to write to the Kinesis data stream. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'IncludeTransactionDetails?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
    ),
  ),
  'IncludePartitionValue?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Shows the partition value within the Kinesis message output, unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
    ),
  ),
  'PartitionIncludeSchemaTable?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kinesis shards. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same shard, which causes throttling. The default is <code>false</code>.',
    ),
  ),
  'IncludeTableAlterOperations?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
    ),
  ),
  'IncludeControlDetails?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Shows detailed control information for table definition, column definition, and table and column changes in the Kinesis message output. The default is <code>false</code>.',
    ),
  ),
  'IncludeNullAndEmpty?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
    ),
  ),
  'NoHexPrefix?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to an Amazon Kinesis target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
    ),
  ),
}).describe(
  'Provides information that describes an Amazon Kinesis Data Stream endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
)

export type KinesisSettings = typeof KinesisSettingsSchema.infer

export const KafkaSecurityProtocolSchema = type(
  "'plaintext' | 'ssl-authentication' | 'ssl-encryption' | 'sasl-ssl'",
)

export type KafkaSecurityProtocol = typeof KafkaSecurityProtocolSchema.infer

export const KafkaSaslMechanismSchema = type("'scram-sha-512' | 'plain'")

export type KafkaSaslMechanism = typeof KafkaSaslMechanismSchema.infer

export const KafkaSettingsSchema = type({
  'Broker?': type(StringSchema).and(
    type('unknown').describe(
      'A comma-separated list of one or more broker locations in your Kafka cluster that host your Kafka instance. Specify each broker location in the form <code> <i>broker-hostname-or-ip</i>:<i>port</i> </code>. For example, <code>"ec2-12-345-678-901.compute-1.amazonaws.com:2345"</code>. For more information and examples of specifying a list of broker locations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html">Using Apache Kafka as a target for Database Migration Service</a> in the <i>Database Migration Service User Guide</i>. ',
    ),
  ),
  'Topic?': type(StringSchema).and(
    type('unknown').describe(
      'The topic to which you migrate the data. If you don\'t specify a topic, DMS specifies <code>"kafka-default-topic"</code> as the migration topic.',
    ),
  ),
  'MessageFormat?': type(MessageFormatValueSchema).and(
    type('unknown').describe(
      'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
    ),
  ),
  'IncludeTransactionDetails?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
    ),
  ),
  'IncludePartitionValue?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Shows the partition value within the Kafka message output unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
    ),
  ),
  'PartitionIncludeSchemaTable?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kafka partitions. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same partition, which causes throttling. The default is <code>false</code>.',
    ),
  ),
  'IncludeTableAlterOperations?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
    ),
  ),
  'IncludeControlDetails?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Shows detailed control information for table definition, column definition, and table and column changes in the Kafka message output. The default is <code>false</code>.',
    ),
  ),
  'MessageMaxBytes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum size in bytes for records created on the endpoint The default is 1,000,000.',
    ),
  ),
  'IncludeNullAndEmpty?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
    ),
  ),
  'SecurityProtocol?': type(KafkaSecurityProtocolSchema).and(
    type('unknown').describe(
      'Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options include <code>ssl-encryption</code>, <code>ssl-authentication</code>, and <code>sasl-ssl</code>. <code>sasl-ssl</code> requires <code>SaslUsername</code> and <code>SaslPassword</code>.',
    ),
  ),
  'SslClientCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the client certificate used to securely connect to a Kafka target endpoint.',
    ),
  ),
  'SslClientKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the client private key used to securely connect to a Kafka target endpoint.',
    ),
  ),
  'SslClientKeyPassword?': type(SecretStringSchema).and(
    type('unknown').describe(
      ' The password for the client private key used to securely connect to a Kafka target endpoint.',
    ),
  ),
  'SslCaCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for the private certificate authority (CA) cert that DMS uses to securely connect to your Kafka target endpoint.',
    ),
  ),
  'SaslUsername?': type(StringSchema).and(
    type('unknown').describe(
      ' The secure user name you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
    ),
  ),
  'SaslPassword?': type(SecretStringSchema).and(
    type('unknown').describe(
      'The secure password you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
    ),
  ),
  'NoHexPrefix?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to a Kafka target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
    ),
  ),
  'SaslMechanism?': type(KafkaSaslMechanismSchema).and(
    type('unknown').describe(
      'For SASL/SSL authentication, DMS supports the <code>SCRAM-SHA-512</code> mechanism by default. DMS versions 3.5.0 and later also support the <code>PLAIN</code> mechanism. To use the <code>PLAIN</code> mechanism, set this parameter to <code>PLAIN.</code> ',
    ),
  ),
}).describe(
  'Provides information that describes an Apache Kafka endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
)

export type KafkaSettings = typeof KafkaSettingsSchema.infer

export const ElasticsearchSettingsSchema = type({
  ServiceAccessRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  EndpointUri: type(StringSchema).and(
    type('unknown').describe(
      'The endpoint for the OpenSearch cluster. DMS uses HTTPS if a transport protocol (http/https) is not specified.',
    ),
  ),
  'FullLoadErrorPercentage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum percentage of records that can fail to be written before a full load operation stops.</p> <p>To avoid early failure, this counter is only effective after 1000 records are transferred. OpenSearch also has the concept of error monitoring during the last 10 minutes of an Observation Window. If transfer of all records fail in the last 10 minutes, the full load operation stops. </p>',
    ),
  ),
  'ErrorRetryDuration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of seconds for which DMS retries failed API requests to the OpenSearch cluster.',
    ),
  ),
  'UseNewMappingType?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this option to <code>true</code> for DMS to migrate documentation using the documentation type <code>_doc</code>. OpenSearch and an Elasticsearch cluster only support the _doc documentation type in versions 7. x and later. The default value is <code>false</code>.',
    ),
  ),
}).describe('Provides information that defines an OpenSearch endpoint.')

export type ElasticsearchSettings = typeof ElasticsearchSettingsSchema.infer

export const NeptuneSettingsSchema = type({
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service role that you created for the Neptune target endpoint. The role must allow the <code>iam:PassRole</code> action. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.ServiceRole">Creating an IAM Service Role for Accessing Amazon Neptune as a Target</a> in the <i>Database Migration Service User Guide. </i> ',
    ),
  ),
  S3BucketName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket where DMS can temporarily store migrated graph data in .csv files before bulk-loading it to the Neptune target database. DMS maps the SQL source data to graph data before storing it in these .csv files.',
    ),
  ),
  S3BucketFolder: type(StringSchema).and(
    type('unknown').describe(
      'A folder path where you want DMS to store migrated graph data in the S3 bucket specified by <code>S3BucketName</code> ',
    ),
  ),
  'ErrorRetryDuration?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of milliseconds for DMS to wait to retry a bulk-load of migrated graph data to the Neptune target database before raising an error. The default is 250.',
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum size in kilobytes of migrated graph data stored in a .csv file before DMS bulk-loads the data to the Neptune target database. The default is 1,048,576 KB. If the bulk load is successful, DMS clears the bucket, ready to store the next batch of migrated graph data.',
    ),
  ),
  'MaxRetryCount?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of times for DMS to retry a bulk load of migrated graph data to the Neptune target database before raising an error. The default is 5.',
    ),
  ),
  'IamAuthEnabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If you want Identity and Access Management (IAM) authorization enabled for this endpoint, set this parameter to <code>true</code>. Then attach the appropriate IAM policy document to your service role specified by <code>ServiceAccessRoleArn</code>. The default is <code>false</code>.',
    ),
  ),
}).describe('Provides information that defines an Amazon Neptune endpoint.')

export type NeptuneSettings = typeof NeptuneSettingsSchema.infer

export const RedshiftSettingsSchema = type({
  'AcceptAnyDate?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>A value that indicates to allow any date format, including invalid formats such as 00/00/00 00:00:00, to be loaded without generating an error. You can choose <code>true</code> or <code>false</code> (the default).</p> <p>This parameter applies only to TIMESTAMP and DATE columns. Always use ACCEPTANYDATE with the DATEFORMAT parameter. If the date format for the data doesn't match the DATEFORMAT specification, Amazon Redshift inserts a NULL value into that field. </p>",
    ),
  ),
  'AfterConnectScript?': type(StringSchema).and(
    type('unknown').describe(
      'Code to run after connecting. This parameter should contain the code itself, not the name of a file containing the code.',
    ),
  ),
  'BucketFolder?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An S3 folder where the comma-separated-value (.csv) files are stored before being uploaded to the target Redshift cluster. </p> <p>For full load mode, DMS converts source records into .csv files and loads them to the <i>BucketFolder/TableID</i> path. DMS uses the Redshift <code>COPY</code> command to upload the .csv files to the target table. The files are deleted once the <code>COPY</code> operation has finished. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">COPY</a> in the <i>Amazon Redshift Database Developer Guide</i>.</p> <p>For change-data-capture (CDC) mode, DMS creates a <i>NetChanges</i> table, and loads the .csv files to this <i>BucketFolder/NetChangesTableID</i> path.</p>',
    ),
  ),
  'BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the intermediate S3 bucket used to store .csv files before uploading data to Redshift.',
    ),
  ),
  'CaseSensitiveNames?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'If Amazon Redshift is configured to support case sensitive schema names, set <code>CaseSensitiveNames</code> to <code>true</code>. The default is <code>false</code>.',
    ),
  ),
  'CompUpdate?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "If you set <code>CompUpdate</code> to <code>true</code> Amazon Redshift applies automatic compression if the table is empty. This applies even if the table columns already have encodings other than <code>RAW</code>. If you set <code>CompUpdate</code> to <code>false</code>, automatic compression is disabled and existing column encodings aren't changed. The default is <code>true</code>.",
    ),
  ),
  'ConnectionTimeout?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'A value that sets the amount of time to wait (in milliseconds) before timing out, beginning from when you initially establish a connection.',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Redshift data warehouse (service) that you are working with.',
    ),
  ),
  'DateFormat?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The date format that you are using. Valid values are <code>auto</code> (case-sensitive), your date format string enclosed in quotes, or NULL. If this parameter is left unset (NULL), it defaults to a format of 'YYYY-MM-DD'. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a date format string. </p> <p>If your date and time values use formats different from each other, set this to <code>auto</code>. </p>",
    ),
  ),
  'EmptyAsNull?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies whether DMS should migrate empty CHAR and VARCHAR fields as NULL. A value of <code>true</code> sets empty CHAR and VARCHAR fields to null. The default is <code>false</code>.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeValueSchema).and(
    type('unknown').describe(
      '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, create an Identity and Access Management (IAM) role with a policy that allows <code>"arn:aws:s3:::*"</code> to use the following actions: <code>"s3:PutObject", "s3:ListBucket"</code> </p>',
    ),
  ),
  'ExplicitIds?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'This setting is only valid for a full-load migration task. Set <code>ExplicitIds</code> to <code>true</code> to have tables with <code>IDENTITY</code> columns override their auto-generated values with explicit values loaded from the source data files used to populate the tables. The default is <code>false</code>.',
    ),
  ),
  'FileTransferUploadStreams?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The number of threads used to upload a single file. This parameter accepts a value from 1 through 64. It defaults to 10.</p> <p>The number of parallel streams used to upload a single .csv file to an S3 bucket using S3 Multipart Upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html">Multipart upload overview</a>. </p> <p> <code>FileTransferUploadStreams</code> accepts a value from 1 through 64. It defaults to 10.</p>',
    ),
  ),
  'LoadTimeout?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The amount of time to wait (in milliseconds) before timing out of operations performed by DMS on a Redshift cluster, such as Redshift COPY, INSERT, DELETE, and UPDATE.',
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum size (in KB) of any .csv file used to load data on an S3 bucket and transfer data to Amazon Redshift. It defaults to 1048576KB (1 GB).',
    ),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe(
      'The password for the user named in the <code>username</code> property.',
    ),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port number for Amazon Redshift. The default value is 5439.'),
  ),
  'RemoveQuotes?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies to remove surrounding quotation marks from strings in the incoming data. All characters within the quotation marks, including delimiters, are retained. Choose <code>true</code> to remove quotation marks. The default is <code>false</code>.',
    ),
  ),
  'ReplaceInvalidChars?': type(StringSchema).and(
    type('unknown').describe(
      'A list of characters that you want to replace. Use with <code>ReplaceChars</code>.',
    ),
  ),
  'ReplaceChars?': type(StringSchema).and(
    type('unknown').describe(
      'A value that specifies to replaces the invalid characters specified in <code>ReplaceInvalidChars</code>, substituting the specified characters instead. The default is <code>"?"</code>.',
    ),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon Redshift cluster you are using.'),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that has access to the Amazon Redshift service. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'ServerSideEncryptionKmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The KMS key ID. If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide this key ID. The key that you use needs an attached policy that enables IAM user permissions and allows use of the key.',
    ),
  ),
  'TimeFormat?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The time format that you want to use. Valid values are <code>auto</code> (case-sensitive), <code>'timeformat_string'</code>, <code>'epochsecs'</code>, or <code>'epochmillisecs'</code>. It defaults to 10. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a time format string. </p> <p>If your date and time values use formats different from each other, set this parameter to <code>auto</code>. </p>",
    ),
  ),
  'TrimBlanks?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies to remove the trailing white space characters from a VARCHAR string. This parameter applies only to columns with a VARCHAR data type. Choose <code>true</code> to remove unneeded white space. The default is <code>false</code>.',
    ),
  ),
  'TruncateColumns?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that specifies to truncate data in columns to the appropriate number of characters, so that the data fits in the column. This parameter applies only to columns with a VARCHAR or CHAR data type, and rows with a size of 4 MB or less. Choose <code>true</code> to truncate data. The default is <code>false</code>.',
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('An Amazon Redshift user name for a registered user.'),
  ),
  'WriteBufferSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The size (in KB) of the in-memory file write buffer used when generating .csv files on the local disk at the DMS replication instance. The default value is 1000 (buffer size is 1000KB).',
    ),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Amazon Redshift endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Amazon Redshift endpoint connection details.',
    ),
  ),
  'MapBooleanAsBoolean?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When true, lets Redshift migrate the boolean type as boolean. By default, Redshift migrates booleans as <code>varchar(1)</code>.',
    ),
  ),
}).describe('Provides information that defines an Amazon Redshift endpoint.')

export type RedshiftSettings = typeof RedshiftSettingsSchema.infer

export const PluginNameValueSchema = type("'no-preference' | 'test-decoding' | 'pglogical'")

export type PluginNameValue = typeof PluginNameValueSchema.infer

export const PostgreSQLSettingsSchema = type({
  'AfterConnectScript?': type(StringSchema).and(
    type('unknown').describe(
      "<p>For use with change data capture (CDC) only, this attribute has DMS bypass foreign keys and user triggers to reduce the time it takes to bulk load data.</p> <p>Example: <code>afterConnectScript=SET session_replication_role='replica'</code> </p>",
    ),
  ),
  'CaptureDdls?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>To capture DDL events, DMS creates various artifacts in the PostgreSQL database when the task starts. You can later remove these artifacts.</p> <p>If this value is set to <code>N</code>, you don't have to create tables or triggers on the source database.</p>",
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to PostgreSQL.</p> <p>Example: <code>maxFileSize=512</code> </p>',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('Database name for the endpoint.'),
  ),
  'DdlArtifactsSchema?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The schema in which the operational DDL database artifacts are created.</p> <p>Example: <code>ddlArtifactsSchema=xyzddlschema;</code> </p>',
    ),
  ),
  'ExecuteTimeout?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Sets the client statement timeout for the PostgreSQL instance, in seconds. The default value is 60 seconds.</p> <p>Example: <code>executeTimeout=100;</code> </p>',
    ),
  ),
  'FailTasksOnLobTruncation?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, this value causes a task to fail if the actual size of a LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If task is set to Limited LOB mode and this option is set to true, the task fails instead of truncating the LOB data.</p>',
    ),
  ),
  'HeartbeatEnable?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'The write-ahead log (WAL) heartbeat feature mimics a dummy transaction. By doing this, it prevents idle logical replication slots from holding onto old WAL logs, which can result in storage full situations on the source. This heartbeat keeps <code>restart_lsn</code> moving and prevents storage full scenarios.',
    ),
  ),
  'HeartbeatSchema?': type(StringSchema).and(
    type('unknown').describe('Sets the schema in which the heartbeat artifacts are created.'),
  ),
  'HeartbeatFrequency?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the WAL heartbeat frequency (in minutes).'),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Endpoint TCP port. The default is 5432.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'SlotName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Sets the name of a previously created logical replication slot for a change data capture (CDC) load of the PostgreSQL source instance. </p> <p>When used with the <code>CdcStartPosition</code> request parameter for the DMS API , this attribute also makes it possible to use native CDC start points. DMS verifies that the specified logical replication slot exists before starting the CDC load task. It also verifies that the task was created with a valid setting of <code>CdcStartPosition</code>. If the specified slot doesn\'t exist or the task doesn\'t have a valid <code>CdcStartPosition</code> setting, DMS raises an error.</p> <p>For more information about setting the <code>CdcStartPosition</code> request parameter, see <a href="dms/latest/userguide/CHAP_Task.CDC.html#CHAP_Task.CDC.StartPoint.Native">Determining a CDC native start point</a> in the <i>Database Migration Service User Guide</i>. For more information about using <code>CdcStartPosition</code>, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html">CreateReplicationTask</a>, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html">StartReplicationTask</a>, and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html">ModifyReplicationTask</a>.</p>',
    ),
  ),
  'PluginName?': type(PluginNameValueSchema).and(
    type('unknown').describe('Specifies the plugin to use to create a replication slot.'),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the PostgreSQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the PostgreSQL endpoint connection details.',
    ),
  ),
  'TrimSpaceInChar?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
    ),
  ),
  'MapBooleanAsBoolean?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When true, lets PostgreSQL migrate the boolean type as boolean. By default, PostgreSQL migrates booleans as <code>varchar(5)</code>.',
    ),
  ),
}).describe('Provides information that defines a PostgreSQL endpoint.')

export type PostgreSQLSettings = typeof PostgreSQLSettingsSchema.infer

export const TargetDbTypeSchema = type("'specific-database' | 'multiple-databases'")

export type TargetDbType = typeof TargetDbTypeSchema.infer

export const MySQLSettingsSchema = type({
  'AfterConnectScript?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script.</p>',
    ),
  ),
  'CleanSourceMetadataOnMismatch?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.",
    ),
  ),
  'EventsPollInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds.</p>',
    ),
  ),
  'TargetDbType?': type(TargetDbTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases. If you specify <code>SPECIFIC_DATABASE</code>, specify the database name using the <code>DatabaseName</code> parameter of the <code>Endpoint</code> object.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
    ),
  ),
  'ParallelLoadThreads?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
    ),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(type('unknown').describe('Endpoint TCP port.')),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
    ),
  ),
  'ServerTimezone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details.',
    ),
  ),
}).describe('Provides information that defines a MySQL endpoint.')

export type MySQLSettings = typeof MySQLSettingsSchema.infer

export const IntegerListSchema = type(IntegerSchema).array()

export type IntegerList = typeof IntegerListSchema.infer

export const CharLengthSemanticsSchema = type("'default' | 'char' | 'byte'")

export type CharLengthSemantics = typeof CharLengthSemanticsSchema.infer

export const OracleSettingsSchema = type({
  'AddSupplementalLogging?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>Set this attribute to set up table-level supplemental logging for the Oracle database. This attribute enables PRIMARY KEY supplemental logging on all tables selected for a migration task.</p> <p>If you use this option, you still need to enable database-level supplemental logging.</p>',
    ),
  ),
  'ArchivedLogDestId?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Specifies the ID of the destination for the archived redo logs. This value should be the same as a number in the dest_id column of the v$archived_log view. If you work with an additional redo log destination, use the <code>AdditionalArchivedLogDestId</code> option to specify the additional destination ID. Doing this improves performance by ensuring that the correct logs are accessed from the outset.',
    ),
  ),
  'AdditionalArchivedLogDestId?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Set this attribute with <code>ArchivedLogDestId</code> in a primary/ standby setup. This attribute is useful in the case of a switchover. In this case, DMS needs to know which destination to get archive redo logs from to read changes. This need arises because the previous primary instance is now a standby instance after switchover.</p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless necessary. For additional information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B">RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
    ),
  ),
  'ExtraArchivedLogDestIds?': type(IntegerListSchema).and(
    type('unknown').describe(
      '<p>Specifies the IDs of one more destinations for one or more archived redo logs. These IDs are the values of the <code>dest_id</code> column in the <code>v$archived_log</code> view. Use this setting with the <code>archivedLogDestId</code> extra connection attribute in a primary-to-single setup or a primary-to-multiple-standby setup. </p> <p>This setting is useful in a switchover when you use an Oracle Data Guard database as a source. In this case, DMS needs information about what destination to get archive redo logs from to read changes. DMS needs this because after the switchover the previous primary is a standby instance. For example, in a primary-to-single standby setup you might apply the following settings. </p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2]</code> </p> <p>In a primary-to-multiple-standby setup, you might apply the following settings.</p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2,3,4]</code> </p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless it\'s necessary. For more information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B"> RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
    ),
  ),
  'AllowSelectNestedTables?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to <code>true</code> to enable replication of Oracle tables containing columns that are nested tables or defined types.',
    ),
  ),
  'ParallelAsmReadThreads?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to change the number of threads that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 2 (the default) and 8 (the maximum). Use this attribute together with the <code>readAheadBlocks</code> attribute.',
    ),
  ),
  'ReadAheadBlocks?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to change the number of read-ahead blocks that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 1000 (the default) and 200,000 (the maximum).',
    ),
  ),
  'AccessAlternateDirectly?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to <code>false</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to not access redo logs through any specified path prefix replacement using direct file access.',
    ),
  ),
  'UseAlternateFolderForOnline?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to <code>true</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to use any specified prefix replacement to access all online redo logs.',
    ),
  ),
  'OraclePathPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the default Oracle root used to access the redo logs.',
    ),
  ),
  'UsePathPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the path prefix used to replace the default Oracle root to access the redo logs.',
    ),
  ),
  'ReplacePathPrefix?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to true in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This setting tells DMS instance to replace the default Oracle root with the specified <code>usePathPrefix</code> setting to access the redo logs.',
    ),
  ),
  'EnableHomogenousTablespace?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to enable homogenous tablespace replication and create existing tables or indexes under the same tablespace on the target.',
    ),
  ),
  'DirectPathNoLog?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, this attribute helps to increase the commit rate on the Oracle target database by writing directly to tables and not writing a trail to database logs.',
    ),
  ),
  'ArchivedLogsOnly?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When this field is set to <code>Y</code>, DMS only accesses the archived redo logs. If the archived redo logs are stored on Automatic Storage Management (ASM) only, the DMS user account needs to be granted ASM privileges.',
    ),
  ),
  'AsmPassword?': type(SecretStringSchema).and(
    type('unknown').describe(
      'For an Oracle source endpoint, your Oracle Automatic Storage Management (ASM) password. You can set this value from the <code> <i>asm_user_password</i> </code> value. You set this value as part of the comma-separated value that you set to the <code>Password</code> request parameter when you create the endpoint to access transaction logs using Binary Reader. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
    ),
  ),
  'AsmServer?': type(StringSchema).and(
    type('unknown').describe(
      'For an Oracle source endpoint, your ASM server address. You can set this value from the <code>asm_server</code> value. You set <code>asm_server</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
    ),
  ),
  'AsmUser?': type(StringSchema).and(
    type('unknown').describe(
      'For an Oracle source endpoint, your ASM user name. You can set this value from the <code>asm_user</code> value. You set <code>asm_user</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
    ),
  ),
  'CharLengthSemantics?': type(CharLengthSemanticsSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the length of a character column is in bytes or in characters. To indicate that the character column length is in characters, set this attribute to <code>CHAR</code>. Otherwise, the character column length is in bytes.</p> <p>Example: <code>charLengthSemantics=CHAR;</code> </p>',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('Database name for the endpoint.'),
  ),
  'DirectPathParallelLoad?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, this attribute specifies a parallel load when <code>useDirectPathFullLoad</code> is set to <code>Y</code>. This attribute also only applies when you use the DMS parallel load feature. Note that the target table cannot have any constraints or indexes.',
    ),
  ),
  'FailTasksOnLobTruncation?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, this attribute causes a task to fail if the actual size of an LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If a task is set to limited LOB mode and this option is set to <code>true</code>, the task fails instead of truncating the LOB data.</p>',
    ),
  ),
  'NumberDatatypeScale?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the number scale. You can select a scale up to 38, or you can select FLOAT. By default, the NUMBER data type is converted to precision 38, scale 10.</p> <p>Example: <code>numberDataTypeScale=12</code> </p>',
    ),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(type('unknown').describe('Endpoint TCP port.')),
  'ReadTableSpaceName?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, this attribute supports tablespace replication.',
    ),
  ),
  'RetryInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the number of seconds that the system waits before resending a query.</p> <p>Example: <code>retryInterval=6;</code> </p>',
    ),
  ),
  'SecurityDbEncryption?': type(SecretStringSchema).and(
    type('unknown').describe(
      'For an Oracle source endpoint, the transparent data encryption (TDE) password required by AWM DMS to access Oracle redo logs encrypted by TDE using Binary Reader. It is also the <code> <i>TDE_Password</i> </code> part of the comma-separated value you set to the <code>Password</code> request parameter when you create the endpoint. The <code>SecurityDbEncryptian</code> setting is related to this <code>SecurityDbEncryptionName</code> setting. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>. ',
    ),
  ),
  'SecurityDbEncryptionName?': type(StringSchema).and(
    type('unknown').describe(
      'For an Oracle source endpoint, the name of a key used for the transparent data encryption (TDE) of the columns and tablespaces in an Oracle source database that is encrypted using TDE. The key value is the value of the <code>SecurityDbEncryption</code> setting. For more information on setting the key name value of <code>SecurityDbEncryptionName</code>, see the information and example for setting the <code>securityDbEncryptionName</code> extra connection attribute in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>.',
    ),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Fully qualified domain name of the endpoint.</p> <p>For an Amazon RDS Oracle instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p>',
    ),
  ),
  'SpatialDataOptionToGeoJsonFunctionName?': type(StringSchema).and(
    type('unknown').describe(
      'Use this attribute to convert <code>SDO_GEOMETRY</code> to <code>GEOJSON</code> format. By default, DMS calls the <code>SDO2GEOJSON</code> custom function if present and accessible. Or you can create your own custom function that mimics the operation of <code>SDOGEOJSON</code> and set <code>SpatialDataOptionToGeoJsonFunctionName</code> to call it instead. ',
    ),
  ),
  'StandbyDelayTime?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Use this attribute to specify a time in minutes for the delay in standby sync. If the source is an Oracle Active Data Guard standby database, use this attribute to specify the time lag between primary and standby databases.</p> <p>In DMS, you can create an Oracle CDC task that uses an Active Data Guard standby instance as a source for replicating ongoing changes. Doing this eliminates the need to connect to an active database that might be in production.</p>',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'UseBFile?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to Y to capture change data using the Binary Reader utility. Set <code>UseLogminerReader</code> to N to set this attribute to Y. To use Binary Reader with Amazon RDS for Oracle as the source, you set additional attributes. For more information about using this setting with Oracle Automatic Storage Management (ASM), see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a>.',
    ),
  ),
  'UseDirectPathFullLoad?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to Y to have DMS use a direct path full load. Specify this value to use the direct path protocol in the Oracle Call Interface (OCI). By using this OCI protocol, you can bulk-load Oracle target tables during a full load.',
    ),
  ),
  'UseLogminerReader?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Set this attribute to Y to capture change data using the Oracle LogMiner utility (the default). Set this attribute to N if you want to access the redo logs as a binary file. When you set <code>UseLogminerReader</code> to N, also set <code>UseBfile</code> to Y. For more information on this setting and using Oracle ASM, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a> in the <i>DMS User Guide</i>.',
    ),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Oracle endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Oracle endpoint connection details.',
    ),
  ),
  'SecretsManagerOracleAsmAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the <code>SecretsManagerOracleAsmSecret</code>. This <code>SecretsManagerOracleAsmSecret</code> has the secret value that allows access to the Oracle ASM of the endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerOracleAsmSecretId</code>. Or you can specify clear-text values for <code>AsmUserName</code>, <code>AsmPassword</code>, and <code>AsmServerName</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerOracleAsmSecret</code> and the <code>SecretsManagerOracleAsmAccessRoleArn</code> and <code>SecretsManagerOracleAsmSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerOracleAsmSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN, partial ARN, or friendly name of the <code>SecretsManagerOracleAsmSecret</code> that contains the Oracle ASM connection details for the Oracle endpoint.',
    ),
  ),
  'TrimSpaceInChar?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
    ),
  ),
  'ConvertTimestampWithZoneToUTC?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When true, converts timestamps with the <code>timezone</code> datatype to their UTC value.',
    ),
  ),
}).describe('Provides information that defines an Oracle endpoint.')

export type OracleSettings = typeof OracleSettingsSchema.infer

export const SybaseSettingsSchema = type({
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('Database name for the endpoint.'),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Endpoint TCP port. The default is 5000.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('Fully qualified domain name of the endpoint.'),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SAP ASE endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SAP SAE endpoint connection details.',
    ),
  ),
}).describe('Provides information that defines a SAP ASE endpoint.')

export type SybaseSettings = typeof SybaseSettingsSchema.infer

export const SafeguardPolicySchema = type(
  "'rely-on-sql-server-replication-agent' | 'exclusive-automatic-truncation' | 'shared-automatic-truncation'",
)

export type SafeguardPolicy = typeof SafeguardPolicySchema.infer

export const TlogAccessModeSchema = type(
  "'BackupOnly' | 'PreferBackup' | 'PreferTlog' | 'TlogOnly'",
)

export type TlogAccessMode = typeof TlogAccessModeSchema.infer

export const MicrosoftSQLServerSettingsSchema = type({
  'Port?': type(IntegerOptionalSchema).and(type('unknown').describe('Endpoint TCP port.')),
  'BcpPacketSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum size of the packets (in bytes) used to transfer data using BCP.',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('Database name for the endpoint.'),
  ),
  'ControlTablesFileGroup?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies a file group for the DMS internal tables. When the replication task starts, all the internal DMS control tables (awsdms_ apply_exception, awsdms_apply, awsdms_changes) are created for the specified file group.',
    ),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'QuerySingleAlwaysOnNode?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. An example is a situation where running an alter DDL statement on a table might result in different information about the table cached in the replication instance.',
    ),
  ),
  'ReadBackupOnly?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "When this attribute is set to <code>Y</code>, DMS only reads changes from transaction log backups and doesn't read from the active transaction log file during ongoing replication. Setting this parameter to <code>Y</code> enables you to control active transaction log file growth during full load and ongoing replication tasks. However, it can add some source latency to ongoing replication.",
    ),
  ),
  'SafeguardPolicy?': type(SafeguardPolicySchema).and(
    type('unknown').describe(
      "<p>Use this attribute to minimize the need to access the backup log and enable DMS to prevent truncation using one of the following two methods.</p> <p> <i>Start transactions in the database:</i> This is the default method. When this method is used, DMS prevents TLOG truncation by mimicking a transaction in the database. As long as such a transaction is open, changes that appear after the transaction started aren't truncated. If you need Microsoft Replication to be enabled in your database, then you must choose this method.</p> <p> <i>Exclusively use sp_repldone within a single task</i>: When this method is used, DMS reads the changes and then uses sp_repldone to mark the TLOG transactions as ready for truncation. Although this method doesn't involve any transactional activities, it can only be used when Microsoft Replication isn't running. Also, when using this method, only one DMS task can access the database at any given time. Therefore, if you need to run parallel DMS tasks against the same database, use the default method.</p>",
    ),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(
      'Fully qualified domain name of the endpoint. For an Amazon RDS SQL Server instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'UseBcpFullLoad?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Use this to attribute to transfer data for full-load operations using BCP. When the target table contains an identity column that does not exist in the source table, you must disable the use BCP for loading table option.',
    ),
  ),
  'UseThirdPartyBackupDevice?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When this attribute is set to <code>Y</code>, DMS processes third-party transaction log backups if they are created in native format.',
    ),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SQL Server endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SQL Server endpoint connection details.',
    ),
  ),
  'TrimSpaceInChar?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
    ),
  ),
  'TlogAccessMode?': type(TlogAccessModeSchema).and(
    type('unknown').describe('Indicates the mode used to fetch CDC data.'),
  ),
  'ForceLobLookup?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Forces LOB lookup on inline LOB.'),
  ),
}).describe('Provides information that defines a Microsoft SQL Server endpoint.')

export type MicrosoftSQLServerSettings = typeof MicrosoftSQLServerSettingsSchema.infer

export const IBMDb2SettingsSchema = type({
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('Database name for the endpoint.'),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Endpoint TCP port. The default value is 50000.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('Fully qualified domain name of the endpoint.'),
  ),
  'SetDataCaptureChanges?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Enables ongoing replication (CDC) as a BOOLEAN value. The default is true.',
    ),
  ),
  'CurrentLsn?': type(StringSchema).and(
    type('unknown').describe(
      'For ongoing replication (CDC), use CurrentLSN to specify a log sequence number (LSN) where you want the replication to start.',
    ),
  ),
  'MaxKBytesPerRead?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Maximum number of bytes per read, as a NUMBER value. The default is 64 KB.',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Db2 LUW endpoint. </p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Db2 LUW endpoint connection details.',
    ),
  ),
}).describe('Provides information that defines an IBM Db2 LUW endpoint.')

export type IBMDb2Settings = typeof IBMDb2SettingsSchema.infer

export const DocDbSettingsSchema = type({
  'Username?': type(StringSchema).and(
    type('unknown').describe('The user name you use to access the DocumentDB source endpoint. '),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe(
      ' The password for the user account you use to access the DocumentDB source endpoint. ',
    ),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(' The name of the server on the DocumentDB source endpoint. '),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe(' The port value for the DocumentDB source endpoint. '),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(' The database name on the DocumentDB source endpoint. '),
  ),
  'NestingLevel?': type(NestingLevelValueSchema).and(
    type('unknown').describe(
      '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
    ),
  ),
  'ExtractDocId?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
    ),
  ),
  'DocsToInvestigate?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
    ),
  ),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the DocumentDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the DocumentDB endpoint connection details.',
    ),
  ),
}).describe('Provides information that defines a DocumentDB endpoint.')

export type DocDbSettings = typeof DocDbSettingsSchema.infer

export const SslSecurityProtocolValueSchema = type("'plaintext' | 'ssl-encryption'")

export type SslSecurityProtocolValue = typeof SslSecurityProtocolValueSchema.infer

export const RedisAuthTypeValueSchema = type("'none' | 'auth-role' | 'auth-token'")

export type RedisAuthTypeValue = typeof RedisAuthTypeValueSchema.infer

export const RedisSettingsSchema = type({
  ServerName: type(StringSchema).and(
    type('unknown').describe('Fully qualified domain name of the endpoint.'),
  ),
  Port: type(IntegerSchema).and(
    type('unknown').describe('Transmission Control Protocol (TCP) port for the endpoint.'),
  ),
  'SslSecurityProtocol?': type(SslSecurityProtocolValueSchema).and(
    type('unknown').describe(
      "<p>The connection to a Redis target endpoint using Transport Layer Security (TLS). Valid values include <code>plaintext</code> and <code>ssl-encryption</code>. The default is <code>ssl-encryption</code>. The <code>ssl-encryption</code> option makes an encrypted connection. Optionally, you can identify an Amazon Resource Name (ARN) for an SSL certificate authority (CA) using the <code>SslCaCertificateArn </code>setting. If an ARN isn't given for a CA, DMS uses the Amazon root CA.</p> <p>The <code>plaintext</code> option doesn't provide Transport Layer Security (TLS) encryption for traffic between endpoint and database.</p>",
    ),
  ),
  'AuthType?': type(RedisAuthTypeValueSchema).and(
    type('unknown').describe(
      'The type of authentication to perform when connecting to a Redis target. Options include <code>none</code>, <code>auth-token</code>, and <code>auth-role</code>. The <code>auth-token</code> option requires an <code>AuthPassword</code> value to be provided. The <code>auth-role</code> option requires <code>AuthUserName</code> and <code>AuthPassword</code> values to be provided.',
    ),
  ),
  'AuthUserName?': type(StringSchema).and(
    type('unknown').describe(
      'The user name provided with the <code>auth-role</code> option of the <code>AuthType</code> setting for a Redis target endpoint.',
    ),
  ),
  'AuthPassword?': type(SecretStringSchema).and(
    type('unknown').describe(
      'The password provided with the <code>auth-role</code> and <code>auth-token</code> options of the <code>AuthType</code> setting for a Redis target endpoint.',
    ),
  ),
  'SslCaCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the certificate authority (CA) that DMS uses to connect to your Redis target endpoint.',
    ),
  ),
}).describe('Provides information that defines a Redis target endpoint.')

export type RedisSettings = typeof RedisSettingsSchema.infer

export const GcpMySQLSettingsSchema = type({
  'AfterConnectScript?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script. </p>',
    ),
  ),
  'CleanSourceMetadataOnMismatch?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
    ),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task. ",
    ),
  ),
  'EventsPollInterval?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds. </p>',
    ),
  ),
  'TargetDbType?': type(TargetDbTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
    ),
  ),
  'MaxFileSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
    ),
  ),
  'ParallelLoadThreads?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
    ),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('Endpoint connection password.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(type('unknown').describe('Endpoint TCP port.')),
  'ServerName?': type(StringSchema).and(type('unknown').describe('The MySQL host name.')),
  'ServerTimezone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
    ),
  ),
  'Username?': type(StringSchema).and(type('unknown').describe('Endpoint connection user name.')),
  'SecretsManagerAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret.</code> The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the Database Migration Service User Guide. </p> </note>',
    ),
  ),
  'SecretsManagerSecretId?': type(StringSchema).and(
    type('unknown').describe(
      'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details. ',
    ),
  ),
}).describe('Settings in JSON format for the source GCP MySQL endpoint.')

export type GcpMySQLSettings = typeof GcpMySQLSettingsSchema.infer

export const EndpointSchema = type({
  'EndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
    ),
  ),
  'EndpointType?': type(ReplicationEndpointTypeValueSchema).and(
    type('unknown').describe(
      'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
    ),
  ),
  'EngineName?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
    ),
  ),
  'EngineDisplayName?': type(StringSchema).and(
    type('unknown').describe(
      'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The user name used to connect to the endpoint.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('The name of the server at the endpoint.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port value used to access the endpoint.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of the database at the endpoint.'),
  ),
  'ExtraConnectionAttributes?': type(StringSchema).and(
    type('unknown').describe('Additional connection attributes used to connect to the endpoint.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of the endpoint.')),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
    ),
  ),
  'EndpointArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) used for SSL connection to the endpoint.',
    ),
  ),
  'SslMode?': type(DmsSslModeValueSchema).and(
    type('unknown').describe(
      'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
    ),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'ExternalTableDefinition?': type(StringSchema).and(
    type('unknown').describe('The external table definition.'),
  ),
  'ExternalId?': type(StringSchema).and(
    type('unknown').describe(
      ' Value returned by a call to CreateEndpoint that can be used for cross-account validation. Use it on a subsequent call to CreateEndpoint to create the endpoint with a cross-account. ',
    ),
  ),
  'DynamoDbSettings?': type(DynamoDbSettingsSchema).and(
    type('unknown').describe(
      'The settings for the DynamoDB target endpoint. For more information, see the <code>DynamoDBSettings</code> structure.',
    ),
  ),
  'S3Settings?': type(S3SettingsSchema).and(
    type('unknown').describe(
      'The settings for the S3 target endpoint. For more information, see the <code>S3Settings</code> structure.',
    ),
  ),
  'DmsTransferSettings?': type(DmsTransferSettingsSchema).and(
    type('unknown').describe(
      'The settings for the DMS Transfer type source. For more information, see the DmsTransferSettings structure. ',
    ),
  ),
  'MongoDbSettings?': type(MongoDbSettingsSchema).and(
    type('unknown').describe(
      'The settings for the MongoDB source endpoint. For more information, see the <code>MongoDbSettings</code> structure.',
    ),
  ),
  'KinesisSettings?': type(KinesisSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Amazon Kinesis target endpoint. For more information, see the <code>KinesisSettings</code> structure.',
    ),
  ),
  'KafkaSettings?': type(KafkaSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Apache Kafka target endpoint. For more information, see the <code>KafkaSettings</code> structure.',
    ),
  ),
  'ElasticsearchSettings?': type(ElasticsearchSettingsSchema).and(
    type('unknown').describe(
      'The settings for the OpenSearch source endpoint. For more information, see the <code>ElasticsearchSettings</code> structure.',
    ),
  ),
  'NeptuneSettings?': type(NeptuneSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Amazon Neptune target endpoint. For more information, see the <code>NeptuneSettings</code> structure.',
    ),
  ),
  'RedshiftSettings?': type(RedshiftSettingsSchema).and(
    type('unknown').describe('Settings for the Amazon Redshift endpoint.'),
  ),
  'PostgreSQLSettings?': type(PostgreSQLSettingsSchema).and(
    type('unknown').describe(
      'The settings for the PostgreSQL source and target endpoint. For more information, see the <code>PostgreSQLSettings</code> structure.',
    ),
  ),
  'MySQLSettings?': type(MySQLSettingsSchema).and(
    type('unknown').describe(
      'The settings for the MySQL source and target endpoint. For more information, see the <code>MySQLSettings</code> structure.',
    ),
  ),
  'OracleSettings?': type(OracleSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Oracle source and target endpoint. For more information, see the <code>OracleSettings</code> structure.',
    ),
  ),
  'SybaseSettings?': type(SybaseSettingsSchema).and(
    type('unknown').describe(
      'The settings for the SAP ASE source and target endpoint. For more information, see the <code>SybaseSettings</code> structure.',
    ),
  ),
  'MicrosoftSQLServerSettings?': type(MicrosoftSQLServerSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Microsoft SQL Server source and target endpoint. For more information, see the <code>MicrosoftSQLServerSettings</code> structure.',
    ),
  ),
  'IBMDb2Settings?': type(IBMDb2SettingsSchema).and(
    type('unknown').describe(
      'The settings for the IBM Db2 LUW source endpoint. For more information, see the <code>IBMDb2Settings</code> structure. ',
    ),
  ),
  'DocDbSettings?': DocDbSettingsSchema,
  'RedisSettings?': type(RedisSettingsSchema).and(
    type('unknown').describe(
      'The settings for the Redis target endpoint. For more information, see the <code>RedisSettings</code> structure.',
    ),
  ),
  'GcpMySQLSettings?': type(GcpMySQLSettingsSchema).and(
    type('unknown').describe('Settings in JSON format for the source GCP MySQL endpoint.'),
  ),
}).describe(
  '<p>Describes an endpoint of a database instance in response to operations such as the following:</p> <ul> <li> <p> <code>CreateEndpoint</code> </p> </li> <li> <p> <code>DescribeEndpoint</code> </p> </li> <li> <p> <code>ModifyEndpoint</code> </p> </li> </ul>',
)

export type Endpoint = typeof EndpointSchema.infer

export const CreateEndpointResponseSchema = type({
  'Endpoint?': type(EndpointSchema).and(type('unknown').describe('The endpoint that was created.')),
}).describe('<p/>')

export type CreateEndpointResponse = typeof CreateEndpointResponseSchema.infer

export const CreateEndpointMessageSchema = type({
  EndpointIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive hyphens.",
    ),
  ),
  EndpointType: type(ReplicationEndpointTypeValueSchema).and(
    type('unknown').describe(
      'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
    ),
  ),
  EngineName: type(StringSchema).and(
    type('unknown').describe(
      'The type of engine for the endpoint. Valid values, depending on the <code>EndpointType</code> value, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"opensearch"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"docdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The user name to be used to log in to the endpoint database.'),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('The password to be used to log in to the endpoint database.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('The name of the server where the endpoint database resides.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port used by the endpoint database.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName. To migrate to a specific database, use this setting and <code>targetDbType</code>.',
    ),
  ),
  'ExtraConnectionAttributes?': type(StringSchema).and(
    type('unknown').describe(
      'Additional attributes associated with the connection. Each attribute is specified as a name-value pair associated by an equal sign (=). Multiple attributes are separated by a semicolon (;) with no additional white space. For information on the attributes available for connecting your source or target endpoint, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Endpoints.html">Working with DMS Endpoints</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the endpoint.'),
  ),
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the certificate.'),
  ),
  'SslMode?': type(DmsSslModeValueSchema).and(
    type('unknown').describe(
      'The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is <code>none</code> ',
    ),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for the service access role that you want to use to create the endpoint. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'ExternalTableDefinition?': type(StringSchema).and(
    type('unknown').describe('The external table definition. '),
  ),
  'DynamoDbSettings?': type(DynamoDbSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'S3Settings?': type(S3SettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'DmsTransferSettings?': type(DmsTransferSettingsSchema).and(
    type('unknown').describe(
      '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Possible settings include the following:</p> <ul> <li> <p> <code>ServiceAccessRoleArn</code> - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p> <code>BucketName</code> - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string", } </code> </p>',
    ),
  ),
  'MongoDbSettings?': type(MongoDbSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'KinesisSettings?': type(KinesisSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'KafkaSettings?': type(KafkaSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'ElasticsearchSettings?': type(ElasticsearchSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide</i>.',
    ),
  ),
  'NeptuneSettings?': type(NeptuneSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'RedshiftSettings?': RedshiftSettingsSchema,
  'PostgreSQLSettings?': type(PostgreSQLSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'MySQLSettings?': type(MySQLSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'OracleSettings?': type(OracleSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'SybaseSettings?': type(SybaseSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'MicrosoftSQLServerSettings?': type(MicrosoftSQLServerSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'IBMDb2Settings?': type(IBMDb2SettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
    ),
  ),
  'DocDbSettings?': DocDbSettingsSchema,
  'RedisSettings?': type(RedisSettingsSchema).and(
    type('unknown').describe('Settings in JSON format for the target Redis endpoint.'),
  ),
  'GcpMySQLSettings?': type(GcpMySQLSettingsSchema).and(
    type('unknown').describe('Settings in JSON format for the source GCP MySQL endpoint.'),
  ),
}).describe('<p/>')

export type CreateEndpointMessage = typeof CreateEndpointMessageSchema.infer

export const KMSKeyNotAccessibleFaultSchema = type('unknown')

export type KMSKeyNotAccessibleFault = typeof KMSKeyNotAccessibleFaultSchema.infer

export const ResourceAlreadyExistsFaultSchema = type('unknown')

export type ResourceAlreadyExistsFault = typeof ResourceAlreadyExistsFaultSchema.infer

export const ResourceQuotaExceededFaultSchema = type('unknown')

export type ResourceQuotaExceededFault = typeof ResourceQuotaExceededFaultSchema.infer

export const S3AccessDeniedFaultSchema = type('unknown')

export type S3AccessDeniedFault = typeof S3AccessDeniedFaultSchema.infer

export const SourceIdsListSchema = type(StringSchema).array()

export type SourceIdsList = typeof SourceIdsListSchema.infer

export const EventCategoriesListSchema = type(StringSchema).array()

export type EventCategoriesList = typeof EventCategoriesListSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const EventSubscriptionSchema = type({
  'CustomerAwsId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services customer account associated with the DMS event notification subscription.',
    ),
  ),
  'CustSubscriptionId?': type(StringSchema).and(
    type('unknown').describe('The DMS event notification subscription Id.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe('The topic ARN of the DMS event notification subscription.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the DMS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that DMS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
    ),
  ),
  'SubscriptionCreationTime?': type(StringSchema).and(
    type('unknown').describe('The time the DMS event notification subscription was created.'),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
    ),
  ),
  'SourceIdsList?': type(SourceIdsListSchema).and(
    type('unknown').describe('A list of source Ids for the event subscription.'),
  ),
  'EventCategoriesList?': type(EventCategoriesListSchema).and(
    type('unknown').describe('A lists of event categories.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Boolean value that indicates if the event subscription is enabled.'),
  ),
}).describe(
  'Describes an event notification subscription created by the <code>CreateEventSubscription</code> operation.',
)

export type EventSubscription = typeof EventSubscriptionSchema.infer

export const CreateEventSubscriptionResponseSchema = type({
  'EventSubscription?': type(EventSubscriptionSchema).and(
    type('unknown').describe('The event subscription that was created.'),
  ),
}).describe('<p/>')

export type CreateEventSubscriptionResponse = typeof CreateEventSubscriptionResponseSchema.infer

export const CreateEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the DMS event notification subscription. This name must be less than 255 characters.',
    ),
  ),
  SnsTopicArn: type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it. ',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      "<p> The type of DMS resource that generates the events. For example, if you want to be notified of events generated by a replication instance, you set this parameter to <code>replication-instance</code>. If this value isn't specified, all events are returned. </p> <p>Valid values: <code>replication-instance</code> | <code>replication-task</code> </p>",
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      'A list of event categories for a source type that you want to subscribe to. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'SourceIds?': type(SourceIdsListSchema).and(
    type('unknown').describe(
      "<p>A list of identifiers for which DMS provides notification events.</p> <p>If you don't specify a value, notifications are provided for all sources.</p> <p>If you specify multiple values, they must be of the same type. For example, if you specify a database instance ID, then all of the other values must be database instance IDs.</p>",
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' A Boolean value; set to <code>true</code> to activate the subscription, or set to <code>false</code> to create the subscription but not activate it. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the event subscription.'),
  ),
}).describe('<p/>')

export type CreateEventSubscriptionMessage = typeof CreateEventSubscriptionMessageSchema.infer

export const SNSInvalidTopicFaultSchema = type('unknown')

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFaultSchema.infer

export const SNSNoAuthorizationFaultSchema = type('unknown')

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFaultSchema.infer

export const KMSAccessDeniedFaultSchema = type('unknown')

export type KMSAccessDeniedFault = typeof KMSAccessDeniedFaultSchema.infer

export const KMSDisabledFaultSchema = type('unknown')

export type KMSDisabledFault = typeof KMSDisabledFaultSchema.infer

export const KMSInvalidStateFaultSchema = type('unknown')

export type KMSInvalidStateFault = typeof KMSInvalidStateFaultSchema.infer

export const KMSNotFoundFaultSchema = type('unknown')

export type KMSNotFoundFault = typeof KMSNotFoundFaultSchema.infer

export const KMSThrottlingFaultSchema = type('unknown')

export type KMSThrottlingFault = typeof KMSThrottlingFaultSchema.infer

export const CreateFleetAdvisorCollectorResponseSchema = type({
  'CollectorReferencedId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique ID of the new Fleet Advisor collector, for example: <code>22fda70c-40d5-4acf-b233-a495bd8eb7f5</code> ',
    ),
  ),
  'CollectorName?': type(StringSchema).and(
    type('unknown').describe('The name of the new Fleet Advisor collector.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A summary description of the Fleet Advisor collector.'),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
    ),
  ),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that the collector uses to store inventory metadata.',
    ),
  ),
})

export type CreateFleetAdvisorCollectorResponse =
  typeof CreateFleetAdvisorCollectorResponseSchema.infer

export const CreateFleetAdvisorCollectorRequestSchema = type({
  CollectorName: type(StringSchema).and(
    type('unknown').describe(
      'The name of your Fleet Advisor collector (for example, <code>sample-collector</code>).',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A summary description of your Fleet Advisor collector.'),
  ),
  ServiceAccessRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
    ),
  ),
  S3BucketName: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
    ),
  ),
})

export type CreateFleetAdvisorCollectorRequest =
  typeof CreateFleetAdvisorCollectorRequestSchema.infer

export const S3ResourceNotFoundFaultSchema = type('unknown')

export type S3ResourceNotFoundFault = typeof S3ResourceNotFoundFaultSchema.infer

export const VpcSecurityGroupMembershipSchema = type({
  'VpcSecurityGroupId?': type(StringSchema).and(
    type('unknown').describe('The VPC security group ID.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the VPC security group.'),
  ),
}).describe(
  'Describes the status of a security group associated with the virtual private cloud (VPC) hosting your replication and DB instances.',
)

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembershipSchema.infer

export const VpcSecurityGroupMembershipListSchema = type(VpcSecurityGroupMembershipSchema).array()

export type VpcSecurityGroupMembershipList = typeof VpcSecurityGroupMembershipListSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the Availability Zone.')),
}).describe(
  'The name of an Availability Zone for use during database migration. <code>AvailabilityZone</code> is an optional parameter to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html"> <code>CreateReplicationInstance</code> </a> operation, and it’s value relates to the Amazon Web Services Region of an endpoint. For example, the availability zone of an endpoint in the us-east-1 region might be us-east-1a, us-east-1b, us-east-1c, or us-east-1d.',
)

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(type('unknown').describe('The subnet identifier.')),
  'SubnetAvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone of the subnet.'),
  ),
  'SubnetStatus?': type(StringSchema).and(type('unknown').describe('The status of the subnet.')),
}).describe(
  'In response to a request by the <code>DescribeReplicationSubnetGroups</code> operation, this object identifies a subnet by its given Availability Zone, subnet identifier, and status.',
)

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(SubnetSchema).array()

export type SubnetList = typeof SubnetListSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ReplicationSubnetGroupSchema = type({
  'ReplicationSubnetGroupIdentifier?': type(StringSchema).and(
    type('unknown').describe('The identifier of the replication instance subnet group.'),
  ),
  'ReplicationSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('A description for the replication subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(type('unknown').describe('The ID of the VPC.')),
  'SubnetGroupStatus?': type(StringSchema).and(
    type('unknown').describe('The status of the subnet group.'),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe('The subnets that are in the subnet group.'),
  ),
  'SupportedNetworkTypes?': type(StringListSchema).and(
    type('unknown').describe(
      'The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
    ),
  ),
}).describe(
  'Describes a subnet group in response to a request by the <code>DescribeReplicationSubnetGroups</code> operation.',
)

export type ReplicationSubnetGroup = typeof ReplicationSubnetGroupSchema.infer

export const ReplicationPendingModifiedValuesSchema = type({
  'ReplicationInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) that is allocated for the replication instance.',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The engine version number of the replication instance.'),
  ),
  'NetworkType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
    ),
  ),
}).describe(
  'Provides information about the values of pending modifications to a replication instance. This data type is an object of the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ReplicationInstance.html"> <code>ReplicationInstance</code> </a> user-defined data type. ',
)

export type ReplicationPendingModifiedValues = typeof ReplicationPendingModifiedValuesSchema.infer

export const ReplicationInstancePublicIpAddressListSchema = type(StringSchema).array()

export type ReplicationInstancePublicIpAddressList =
  typeof ReplicationInstancePublicIpAddressListSchema.infer

export const ReplicationInstancePrivateIpAddressListSchema = type(StringSchema).array()

export type ReplicationInstancePrivateIpAddressList =
  typeof ReplicationInstancePrivateIpAddressListSchema.infer

export const ReplicationInstanceIpv6AddressListSchema = type(StringSchema).array()

export type ReplicationInstanceIpv6AddressList =
  typeof ReplicationInstanceIpv6AddressListSchema.infer

export const ReplicationInstanceSchema = type({
  'ReplicationInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>',
    ),
  ),
  'ReplicationInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
    ),
  ),
  'ReplicationInstanceStatus?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>"available"</code> </p> </li> <li> <p> <code>"creating"</code> </p> </li> <li> <p> <code>"deleted"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"modifying"</code> </p> </li> <li> <p> <code>"upgrading"</code> </p> </li> <li> <p> <code>"rebooting"</code> </p> </li> <li> <p> <code>"resetting-master-credentials"</code> </p> </li> <li> <p> <code>"storage-full"</code> </p> </li> <li> <p> <code>"incompatible-credentials"</code> </p> </li> <li> <p> <code>"incompatible-network"</code> </p> </li> <li> <p> <code>"maintenance"</code> </p> </li> </ul>',
    ),
  ),
  'AllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) that is allocated for the replication instance.',
    ),
  ),
  'InstanceCreateTime?': type(TStampSchema).and(
    type('unknown').describe('The time the replication instance was created.'),
  ),
  'VpcSecurityGroups?': type(VpcSecurityGroupMembershipListSchema).and(
    type('unknown').describe('The VPC security group for the instance.'),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone for the instance.'),
  ),
  'ReplicationSubnetGroup?': type(ReplicationSubnetGroupSchema).and(
    type('unknown').describe('The subnet group for the replication instance.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.',
    ),
  ),
  'PendingModifiedValues?': type(ReplicationPendingModifiedValuesSchema).and(
    type('unknown').describe('The pending modification values.'),
  ),
  'MultiAZ?': type(BooleanSchema).and(
    type('unknown').describe(
      " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value indicating if minor version upgrades will be automatically applied to the instance.',
    ),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
    ),
  ),
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'ReplicationInstancePublicIpAddress?': type(StringSchema).and(
    type('unknown').describe('The public IP address of the replication instance.'),
  ),
  'ReplicationInstancePrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe('The private IP address of the replication instance.'),
  ),
  'ReplicationInstancePublicIpAddresses?': type(ReplicationInstancePublicIpAddressListSchema).and(
    type('unknown').describe('One or more public IP addresses for the replication instance.'),
  ),
  'ReplicationInstancePrivateIpAddresses?': type(ReplicationInstancePrivateIpAddressListSchema).and(
    type('unknown').describe('One or more private IP addresses for the replication instance.'),
  ),
  'ReplicationInstanceIpv6Addresses?': type(ReplicationInstanceIpv6AddressListSchema).and(
    type('unknown').describe('One or more IPv6 addresses for the replication instance.'),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
    ),
  ),
  'SecondaryAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone of the standby replication instance in a Multi-AZ deployment.',
    ),
  ),
  'FreeUntil?': type(TStampSchema).and(
    type('unknown').describe(
      ' The expiration date of the free replication instance that is part of the Free DMS program. ',
    ),
  ),
  'DnsNameServers?': type(StringSchema).and(
    type('unknown').describe(
      'The DNS name servers supported for the replication instance to access your on-premise source or target database.',
    ),
  ),
  'NetworkType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
    ),
  ),
}).describe('Provides information that defines a replication instance.')

export type ReplicationInstance = typeof ReplicationInstanceSchema.infer

export const CreateReplicationInstanceResponseSchema = type({
  'ReplicationInstance?': type(ReplicationInstanceSchema).and(
    type('unknown').describe('The replication instance that was created.'),
  ),
}).describe('<p/>')

export type CreateReplicationInstanceResponse = typeof CreateReplicationInstanceResponseSchema.infer

export const VpcSecurityGroupIdListSchema = type(StringSchema).array()

export type VpcSecurityGroupIdList = typeof VpcSecurityGroupIdListSchema.infer

export const CreateReplicationInstanceMessageSchema = type({
  ReplicationInstanceIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "<p>The replication instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
    ),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) to be initially allocated for the replication instance.',
    ),
  ),
  ReplicationInstanceClass: type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      "The Availability Zone where the replication instance will be created. The default value is a random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for example: <code>us-east-1d</code> ",
    ),
  ),
  'ReplicationSubnetGroupIdentifier?': type(StringSchema).and(
    type('unknown').describe('A subnet group to associate with the replication instance.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Default: A 30-minute window selected at random from an 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p>',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>A value that indicates whether minor engine upgrades are applied automatically to the replication instance during the maintenance window. This parameter defaults to <code>true</code>.</p> <p>Default: <code>true</code> </p> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you create a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you create a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter. </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the replication instance.'),
  ),
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
    ),
  ),
  'PubliclyAccessible?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
    ),
  ),
  'DnsNameServers?': type(StringSchema).and(
    type('unknown').describe(
      'A list of custom DNS name servers supported for the replication instance to access your on-premise source or target database. This list overrides the default name servers supported by the replication instance. You can specify a comma-separated list of internet addresses for up to four on-premise DNS name servers. For example: <code>"1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4"</code> ',
    ),
  ),
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
    ),
  ),
  'NetworkType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
    ),
  ),
}).describe('<p/>')

export type CreateReplicationInstanceMessage = typeof CreateReplicationInstanceMessageSchema.infer

export const InsufficientResourceCapacityFaultSchema = type('unknown')

export type InsufficientResourceCapacityFault = typeof InsufficientResourceCapacityFaultSchema.infer

export const StorageQuotaExceededFaultSchema = type('unknown')

export type StorageQuotaExceededFault = typeof StorageQuotaExceededFaultSchema.infer

export const ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema = type('unknown')

export type ReplicationSubnetGroupDoesNotCoverEnoughAZs =
  typeof ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema.infer

export const InvalidSubnetSchema = type('unknown')

export type InvalidSubnet = typeof InvalidSubnetSchema.infer

export const CreateReplicationSubnetGroupResponseSchema = type({
  'ReplicationSubnetGroup?': type(ReplicationSubnetGroupSchema).and(
    type('unknown').describe('The replication subnet group that was created.'),
  ),
}).describe('<p/>')

export type CreateReplicationSubnetGroupResponse =
  typeof CreateReplicationSubnetGroupResponseSchema.infer

export const SubnetIdentifierListSchema = type(StringSchema).array()

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateReplicationSubnetGroupMessageSchema = type({
  ReplicationSubnetGroupIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the replication subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters, periods, spaces, underscores, or hyphens. Must not be "default".</p> <p>Example: <code>mySubnetgroup</code> </p>',
    ),
  ),
  ReplicationSubnetGroupDescription: type(StringSchema).and(
    type('unknown').describe('The description for the subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('One or more subnet IDs to be assigned to the subnet group.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the subnet group.'),
  ),
}).describe('<p/>')

export type CreateReplicationSubnetGroupMessage =
  typeof CreateReplicationSubnetGroupMessageSchema.infer

export const MigrationTypeValueSchema = type("'full-load' | 'cdc' | 'full-load-and-cdc'")

export type MigrationTypeValue = typeof MigrationTypeValueSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ReplicationTaskStatsSchema = type({
  'FullLoadProgressPercent?': type(IntegerSchema).and(
    type('unknown').describe('The percent complete for the full load migration task.'),
  ),
  'ElapsedTimeMillis?': type(LongSchema).and(
    type('unknown').describe('The elapsed time of the task, in milliseconds.'),
  ),
  'TablesLoaded?': type(IntegerSchema).and(
    type('unknown').describe('The number of tables loaded for this task.'),
  ),
  'TablesLoading?': type(IntegerSchema).and(
    type('unknown').describe('The number of tables currently loading for this task.'),
  ),
  'TablesQueued?': type(IntegerSchema).and(
    type('unknown').describe('The number of tables queued for this task.'),
  ),
  'TablesErrored?': type(IntegerSchema).and(
    type('unknown').describe('The number of errors that have occurred during this task.'),
  ),
  'FreshStartDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date the replication task was started either with a fresh start or a target reload.',
    ),
  ),
  'StartDate?': type(TStampSchema).and(
    type('unknown').describe(
      'The date the replication task was started either with a fresh start or a resume. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html#DMS-StartReplicationTask-request-StartReplicationTaskType">StartReplicationTaskType</a>.',
    ),
  ),
  'StopDate?': type(TStampSchema).and(
    type('unknown').describe('The date the replication task was stopped.'),
  ),
  'FullLoadStartDate?': type(TStampSchema).and(
    type('unknown').describe('The date the replication task full load was started.'),
  ),
  'FullLoadFinishDate?': type(TStampSchema).and(
    type('unknown').describe('The date the replication task full load was completed.'),
  ),
}).describe(
  'In response to a request by the <code>DescribeReplicationTasks</code> operation, this object provides a collection of statistics about a replication task.',
)

export type ReplicationTaskStats = typeof ReplicationTaskStatsSchema.infer

export const ReplicationTaskSchema = type({
  'ReplicationTaskIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The user-assigned replication task identifier or name.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'SourceEndpointArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that uniquely identifies the endpoint.',
    ),
  ),
  'TargetEndpointArn?': type(StringSchema).and(
    type('unknown').describe('The ARN that uniquely identifies the endpoint.'),
  ),
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the replication instance.'),
  ),
  'MigrationType?': type(MigrationTypeValueSchema).and(
    type('unknown').describe('The type of migration.'),
  ),
  'TableMappings?': type(StringSchema).and(
    type('unknown').describe('Table mappings specified in the task.'),
  ),
  'ReplicationTaskSettings?': type(StringSchema).and(
    type('unknown').describe('The settings for the replication task.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the replication task. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"moving"</code> – The task is being moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"creating"</code> – The task is being created in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html"> <code>CreateReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"deleting"</code> – The task is being deleted in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed"</code> – The task failed to successfully complete the database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed-move"</code> – The task failed to move in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"modifying"</code> – The task definition is being modified in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html"> <code>ModifyReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"ready"</code> – The task is in a <code>ready</code> state where it can respond to other task operations, such as <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> or <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a>. </p> </li> <li> <p> <code>"running"</code> – The task is performing a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"starting"</code> – The task is preparing to perform a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopped"</code> – The task has stopped in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopping"</code> – The task is preparing to stop in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"testing"</code> – The database migration specified for this task is being tested in response to running either the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> or the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation.</p> <note> <p> <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> is an improved premigration task assessment operation. The <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation assesses data type compatibility only between the source and target database of a given migration task. In contrast, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> enables you to specify a variety of premigration task assessments in addition to data type compatibility. These assessments include ones for the validity of primary key definitions and likely issues with database migration performance, among others.</p> </note> </li> </ul>',
    ),
  ),
  'LastFailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The last error (failure) message generated for the replication task.',
    ),
  ),
  'StopReason?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The reason the replication task was stopped. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"Stop Reason NORMAL"</code> </p> </li> <li> <p> <code>"Stop Reason RECOVERABLE_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FATAL_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FULL_LOAD_ONLY_FINISHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_FULL_LOAD"</code> – Full load completed, with cached changes not applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_CACHED_EVENTS"</code> – Full load completed, with cached changes applied</p> </li> <li> <p> <code>"Stop Reason EXPRESS_LICENSE_LIMITS_REACHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_DDL_APPLY"</code> – User-defined stop task after DDL applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_MEMORY"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_DISK"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_SERVER_TIME"</code> – User-defined server time for stopping task</p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_COMMIT_TIME"</code> – User-defined commit time for stopping task</p> </li> <li> <p> <code>"Stop Reason RECONFIGURATION_RESTART"</code> </p> </li> <li> <p> <code>"Stop Reason RECYCLE_TASK"</code> </p> </li> </ul>',
    ),
  ),
  'ReplicationTaskCreationDate?': type(TStampSchema).and(
    type('unknown').describe('The date the replication task was created.'),
  ),
  'ReplicationTaskStartDate?': type(TStampSchema).and(
    type('unknown').describe('The date the replication task is scheduled to start.'),
  ),
  'CdcStartPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to start. Use either <code>CdcStartPosition</code> or <code>CdcStartTime</code> to specify when you want the CDC operation to start. Specifying both values results in an error.</p> <p>The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p>',
    ),
  ),
  'CdcStopPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
    ),
  ),
  'RecoveryCheckpoint?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You can provide this value to the <code>CdcStartPosition</code> parameter to start a CDC operation that begins at that checkpoint.',
    ),
  ),
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
  ),
  'ReplicationTaskStats?': type(ReplicationTaskStatsSchema).and(
    type('unknown').describe(
      'The statistics for the task, including elapsed time, tables loaded, and table errors.',
    ),
  ),
  'TaskData?': type(StringSchema).and(
    type('unknown').describe(
      'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'TargetReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the replication instance to which this task is moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation. Otherwise, this response parameter isn\'t a member of the <code>ReplicationTask</code> object.',
    ),
  ),
}).describe(
  'Provides information that describes a replication task created by the <code>CreateReplicationTask</code> operation.',
)

export type ReplicationTask = typeof ReplicationTaskSchema.infer

export const CreateReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The replication task that was created.'),
  ),
}).describe('<p/>')

export type CreateReplicationTaskResponse = typeof CreateReplicationTaskResponseSchema.infer

export const CreateReplicationTaskMessageSchema = type({
  ReplicationTaskIdentifier: type(StringSchema).and(
    type('unknown').describe(
      '<p>An identifier for the replication task.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  SourceEndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the source endpoint.',
    ),
  ),
  TargetEndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) that uniquely identifies the target endpoint.',
    ),
  ),
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a replication instance.'),
  ),
  MigrationType: type(MigrationTypeValueSchema).and(
    type('unknown').describe(
      'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
    ),
  ),
  TableMappings: type(StringSchema).and(
    type('unknown').describe(
      'The table mappings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html">Using Table Mapping to Specify Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'ReplicationTaskSettings?': type(StringSchema).and(
    type('unknown').describe(
      'Overall settings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.html">Specifying Task Settings for Database Migration Service Tasks</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'CdcStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
    ),
  ),
  'CdcStartPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
    ),
  ),
  'CdcStopPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tags to be assigned to the replication task.'),
  ),
  'TaskData?': type(StringSchema).and(
    type('unknown').describe(
      'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'ResourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
    ),
  ),
}).describe('<p/>')

export type CreateReplicationTaskMessage = typeof CreateReplicationTaskMessageSchema.infer

export const CertificateWalletSchema = type('string')

export type CertificateWallet = typeof CertificateWalletSchema.infer

export const CertificateSchema = type({
  'CertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
    ),
  ),
  'CertificateCreationDate?': type(TStampSchema).and(
    type('unknown').describe('The date that the certificate was created.'),
  ),
  'CertificatePem?': type(StringSchema).and(
    type('unknown').describe(
      'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
    ),
  ),
  'CertificateWallet?': type(CertificateWalletSchema).and(
    type('unknown').describe(
      'The location of an imported Oracle Wallet certificate for use with SSL. Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> ',
    ),
  ),
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the certificate.'),
  ),
  'CertificateOwner?': type(StringSchema).and(
    type('unknown').describe('The owner of the certificate.'),
  ),
  'ValidFromDate?': type(TStampSchema).and(
    type('unknown').describe('The beginning date that the certificate is valid.'),
  ),
  'ValidToDate?': type(TStampSchema).and(
    type('unknown').describe('The final date that the certificate is valid.'),
  ),
  'SigningAlgorithm?': type(StringSchema).and(
    type('unknown').describe('The signing algorithm for the certificate.'),
  ),
  'KeyLength?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The key length of the cryptographic algorithm being used.'),
  ),
}).describe(
  'The SSL certificate that can be used to encrypt connections between the endpoints and the replication instance.',
)

export type Certificate = typeof CertificateSchema.infer

export const DeleteCertificateResponseSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe('The Secure Sockets Layer (SSL) certificate.'),
  ),
})

export type DeleteCertificateResponse = typeof DeleteCertificateResponseSchema.infer

export const DeleteCertificateMessageSchema = type({
  CertificateArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
  ),
})

export type DeleteCertificateMessage = typeof DeleteCertificateMessageSchema.infer

export const ConnectionSchema = type({
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the replication instance.'),
  ),
  'EndpointArn?': type(StringSchema).and(
    type('unknown').describe('The ARN string that uniquely identifies the endpoint.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The connection status. This parameter can return one of the following values:</p> <ul> <li> <p> <code>"successful"</code> </p> </li> <li> <p> <code>"testing"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> </ul>',
    ),
  ),
  'LastFailureMessage?': type(StringSchema).and(
    type('unknown').describe('The error message when the connection last failed.'),
  ),
  'EndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "The identifier of the endpoint. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
    ),
  ),
  'ReplicationInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The replication instance identifier. This parameter is stored as a lowercase string.',
    ),
  ),
}).describe(
  'Status of the connection between an endpoint and a replication instance, including Amazon Resource Names (ARNs) and the last error message issued.',
)

export type Connection = typeof ConnectionSchema.infer

export const DeleteConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('The connection that is being deleted.'),
  ),
}).describe('<p/>')

export type DeleteConnectionResponse = typeof DeleteConnectionResponseSchema.infer

export const DeleteConnectionMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
}).describe('<p/>')

export type DeleteConnectionMessage = typeof DeleteConnectionMessageSchema.infer

export const DeleteEndpointResponseSchema = type({
  'Endpoint?': type(EndpointSchema).and(type('unknown').describe('The endpoint that was deleted.')),
}).describe('<p/>')

export type DeleteEndpointResponse = typeof DeleteEndpointResponseSchema.infer

export const DeleteEndpointMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
}).describe('<p/>')

export type DeleteEndpointMessage = typeof DeleteEndpointMessageSchema.infer

export const DeleteEventSubscriptionResponseSchema = type({
  'EventSubscription?': type(EventSubscriptionSchema).and(
    type('unknown').describe('The event subscription that was deleted.'),
  ),
}).describe('<p/>')

export type DeleteEventSubscriptionResponse = typeof DeleteEventSubscriptionResponseSchema.infer

export const DeleteEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe('The name of the DMS event notification subscription to be deleted.'),
  ),
}).describe('<p/>')

export type DeleteEventSubscriptionMessage = typeof DeleteEventSubscriptionMessageSchema.infer

export const DeleteCollectorRequestSchema = type({
  CollectorReferencedId: type(StringSchema).and(
    type('unknown').describe('The reference ID of the Fleet Advisor collector to delete.'),
  ),
})

export type DeleteCollectorRequest = typeof DeleteCollectorRequestSchema.infer

export const CollectorNotFoundFaultSchema = type('unknown')

export type CollectorNotFoundFault = typeof CollectorNotFoundFaultSchema.infer

export const DeleteFleetAdvisorDatabasesResponseSchema = type({
  'DatabaseIds?': type(StringListSchema).and(
    type('unknown').describe('The IDs of the databases that the operation deleted.'),
  ),
})

export type DeleteFleetAdvisorDatabasesResponse =
  typeof DeleteFleetAdvisorDatabasesResponseSchema.infer

export const DeleteFleetAdvisorDatabasesRequestSchema = type({
  DatabaseIds: type(StringListSchema).and(
    type('unknown').describe('The IDs of the Fleet Advisor collector databases to delete.'),
  ),
})

export type DeleteFleetAdvisorDatabasesRequest =
  typeof DeleteFleetAdvisorDatabasesRequestSchema.infer

export const InvalidOperationFaultSchema = type('unknown')

export type InvalidOperationFault = typeof InvalidOperationFaultSchema.infer

export const DeleteReplicationInstanceResponseSchema = type({
  'ReplicationInstance?': type(ReplicationInstanceSchema).and(
    type('unknown').describe('The replication instance that was deleted.'),
  ),
}).describe('<p/>')

export type DeleteReplicationInstanceResponse = typeof DeleteReplicationInstanceResponseSchema.infer

export const DeleteReplicationInstanceMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the replication instance to be deleted.',
    ),
  ),
}).describe('<p/>')

export type DeleteReplicationInstanceMessage = typeof DeleteReplicationInstanceMessageSchema.infer

export const DeleteReplicationSubnetGroupResponseSchema = type({}).describe('<p/>')

export type DeleteReplicationSubnetGroupResponse =
  typeof DeleteReplicationSubnetGroupResponseSchema.infer

export const DeleteReplicationSubnetGroupMessageSchema = type({
  ReplicationSubnetGroupIdentifier: type(StringSchema).and(
    type('unknown').describe('The subnet group name of the replication instance.'),
  ),
}).describe('<p/>')

export type DeleteReplicationSubnetGroupMessage =
  typeof DeleteReplicationSubnetGroupMessageSchema.infer

export const DeleteReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The deleted replication task.'),
  ),
}).describe('<p/>')

export type DeleteReplicationTaskResponse = typeof DeleteReplicationTaskResponseSchema.infer

export const DeleteReplicationTaskMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the replication task to be deleted.',
    ),
  ),
}).describe('<p/>')

export type DeleteReplicationTaskMessage = typeof DeleteReplicationTaskMessageSchema.infer

export const DeleteReplicationTaskAssessmentRunResponseSchema = type({
  'ReplicationTaskAssessmentRun?': type(ReplicationTaskAssessmentRunSchema).and(
    type('unknown').describe(
      'The <code>ReplicationTaskAssessmentRun</code> object for the deleted assessment run.',
    ),
  ),
}).describe('<p/>')

export type DeleteReplicationTaskAssessmentRunResponse =
  typeof DeleteReplicationTaskAssessmentRunResponseSchema.infer

export const DeleteReplicationTaskAssessmentRunMessageSchema = type({
  ReplicationTaskAssessmentRunArn: type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the premigration assessment run to be deleted.',
    ),
  ),
}).describe('<p/>')

export type DeleteReplicationTaskAssessmentRunMessage =
  typeof DeleteReplicationTaskAssessmentRunMessageSchema.infer

export const AccountQuotaSchema = type({
  'AccountQuotaName?': type(StringSchema).and(
    type('unknown').describe('The name of the DMS quota for this Amazon Web Services account.'),
  ),
  'Used?': type(LongSchema).and(
    type('unknown').describe('The amount currently used toward the quota maximum.'),
  ),
  'Max?': type(LongSchema).and(
    type('unknown').describe('The maximum allowed value for the quota.'),
  ),
}).describe(
  'Describes a quota for an Amazon Web Services account, for example the number of replication instances allowed.',
)

export type AccountQuota = typeof AccountQuotaSchema.infer

export const AccountQuotaListSchema = type(AccountQuotaSchema).array()

export type AccountQuotaList = typeof AccountQuotaListSchema.infer

export const DescribeAccountAttributesResponseSchema = type({
  'AccountQuotas?': type(AccountQuotaListSchema).and(
    type('unknown').describe('Account quota information.'),
  ),
  'UniqueAccountIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique DMS identifier for an account in a particular Amazon Web Services Region. The value of this identifier has the following format: <code>c99999999999</code>. DMS uses this identifier to name artifacts. For example, DMS uses this identifier to name the default Amazon S3 bucket for storing task assessment reports in a given Amazon Web Services Region. The format of this S3 bucket name is the following: <code>dms-<i>AccountNumber</i>-<i>UniqueAccountIdentifier</i>.</code> Here is an example name for this default S3 bucket: <code>dms-111122223333-c44445555666</code>.</p> <note> <p>DMS supports the <code>UniqueAccountIdentifier</code> parameter in versions 3.1.4 and later.</p> </note>',
    ),
  ),
}).describe('<p/>')

export type DescribeAccountAttributesResponse = typeof DescribeAccountAttributesResponseSchema.infer

export const DescribeAccountAttributesMessageSchema = type({}).describe('<p/>')

export type DescribeAccountAttributesMessage = typeof DescribeAccountAttributesMessageSchema.infer

export const IndividualAssessmentNameListSchema = type(StringSchema).array()

export type IndividualAssessmentNameList = typeof IndividualAssessmentNameListSchema.infer

export const DescribeApplicableIndividualAssessmentsResponseSchema = type({
  'IndividualAssessmentNames?': type(IndividualAssessmentNameListSchema).and(
    type('unknown').describe(
      'List of names for the individual assessments supported by the premigration assessment run that you start based on the specified request parameters. For more information on the available individual assessments, including compatibility with different migration task configurations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Working with premigration assessment runs</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeApplicableIndividualAssessmentsResponse =
  typeof DescribeApplicableIndividualAssessmentsResponseSchema.infer

export const DescribeApplicableIndividualAssessmentsMessageSchema = type({
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
    ),
  ),
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of a replication instance on which you want to base the default list of individual assessments.',
    ),
  ),
  'SourceEngineName?': type(StringSchema).and(
    type('unknown').describe(
      'Name of a database engine that the specified replication instance supports as a source.',
    ),
  ),
  'TargetEngineName?': type(StringSchema).and(
    type('unknown').describe(
      'Name of a database engine that the specified replication instance supports as a target.',
    ),
  ),
  'MigrationType?': type(MigrationTypeValueSchema).and(
    type('unknown').describe(
      'Name of the migration type that each provided individual assessment must support.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'Optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeApplicableIndividualAssessmentsMessage =
  typeof DescribeApplicableIndividualAssessmentsMessageSchema.infer

export const CertificateListSchema = type(CertificateSchema).array()

export type CertificateList = typeof CertificateListSchema.infer

export const DescribeCertificatesResponseSchema = type({
  'Marker?': type(StringSchema).and(type('unknown').describe('The pagination token.')),
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe(
      'The Secure Sockets Layer (SSL) certificates associated with the replication instance.',
    ),
  ),
})

export type DescribeCertificatesResponse = typeof DescribeCertificatesResponseSchema.infer

export const FilterValueListSchema = type(StringSchema).array()

export type FilterValueList = typeof FilterValueListSchema.infer

export const FilterSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the filter as specified for a <code>Describe*</code> or similar operation.',
    ),
  ),
  Values: type(FilterValueListSchema).and(
    type('unknown').describe(
      'The filter value, which can specify one or more values used to narrow the returned results.',
    ),
  ),
}).describe(
  'Identifies the name and value of a filter object. This filter is used to limit the number and type of DMS objects that are returned for a particular <code>Describe*</code> call or similar operation. Filters are used as an optional parameter for certain API operations. ',
)

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(FilterSchema).array()

export type FilterList = typeof FilterListSchema.infer

export const DescribeCertificatesMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 10</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
})

export type DescribeCertificatesMessage = typeof DescribeCertificatesMessageSchema.infer

export const ConnectionListSchema = type(ConnectionSchema).array()

export type ConnectionList = typeof ConnectionListSchema.infer

export const DescribeConnectionsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'Connections?': type(ConnectionListSchema).and(
    type('unknown').describe('A description of the connections.'),
  ),
}).describe('<p/>')

export type DescribeConnectionsResponse = typeof DescribeConnectionsResponseSchema.infer

export const DescribeConnectionsMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeConnectionsMessage = typeof DescribeConnectionsMessageSchema.infer

export const EndpointSettingTypeValueSchema = type("'string' | 'boolean' | 'integer' | 'enum'")

export type EndpointSettingTypeValue = typeof EndpointSettingTypeValueSchema.infer

export const EndpointSettingEnumValuesSchema = type(StringSchema).array()

export type EndpointSettingEnumValues = typeof EndpointSettingEnumValuesSchema.infer

export const EndpointSettingSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name that you want to give the endpoint settings.'),
  ),
  'Type?': type(EndpointSettingTypeValueSchema).and(
    type('unknown').describe(
      'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
    ),
  ),
  'EnumValues?': type(EndpointSettingEnumValuesSchema).and(
    type('unknown').describe('Enumerated values to use for this endpoint.'),
  ),
  'Sensitive?': type(BooleanOptionalSchema).and(
    type('unknown').describe('A value that marks this endpoint setting as sensitive.'),
  ),
  'Units?': type(StringSchema).and(
    type('unknown').describe('The unit of measure for this endpoint setting.'),
  ),
  'Applicability?': type(StringSchema).and(
    type('unknown').describe(
      'The relevance or validity of an endpoint setting for an engine name and its endpoint type.',
    ),
  ),
  'IntValueMin?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The minimum value of an endpoint setting that is of type <code>int</code>.',
    ),
  ),
  'IntValueMax?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum value of an endpoint setting that is of type <code>int</code>.',
    ),
  ),
  'DefaultValue?': type(StringSchema).and(
    type('unknown').describe(
      'The default value of the endpoint setting if no value is specified using <code>CreateEndpoint</code> or <code>ModifyEndpoint</code>.',
    ),
  ),
}).describe('Endpoint settings.')

export type EndpointSetting = typeof EndpointSettingSchema.infer

export const EndpointSettingsListSchema = type(EndpointSettingSchema).array()

export type EndpointSettingsList = typeof EndpointSettingsListSchema.infer

export const DescribeEndpointSettingsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
  'EndpointSettings?': type(EndpointSettingsListSchema).and(
    type('unknown').describe(
      'Descriptions of the endpoint settings available for your source or target database engine.',
    ),
  ),
})

export type DescribeEndpointSettingsResponse = typeof DescribeEndpointSettingsResponseSchema.infer

export const DescribeEndpointSettingsMessageSchema = type({
  EngineName: type(StringSchema).and(
    type('unknown').describe('The databse engine used for your source or target endpoint.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeEndpointSettingsMessage = typeof DescribeEndpointSettingsMessageSchema.infer

export const SupportedEndpointTypeSchema = type({
  'EngineName?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
    ),
  ),
  'SupportsCDC?': type(BooleanSchema).and(
    type('unknown').describe('Indicates if change data capture (CDC) is supported.'),
  ),
  'EndpointType?': type(ReplicationEndpointTypeValueSchema).and(
    type('unknown').describe(
      'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
    ),
  ),
  'ReplicationInstanceEngineMinimumVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The earliest DMS engine version that supports this endpoint engine. Note that endpoint engines released with DMS versions earlier than 3.1.1 do not return a value for this parameter.',
    ),
  ),
  'EngineDisplayName?': type(StringSchema).and(
    type('unknown').describe(
      'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
    ),
  ),
}).describe(
  'Provides information about types of supported endpoints in response to a request by the <code>DescribeEndpointTypes</code> operation. This information includes the type of endpoint, the database engine name, and whether change data capture (CDC) is supported.',
)

export type SupportedEndpointType = typeof SupportedEndpointTypeSchema.infer

export const SupportedEndpointTypeListSchema = type(SupportedEndpointTypeSchema).array()

export type SupportedEndpointTypeList = typeof SupportedEndpointTypeListSchema.infer

export const DescribeEndpointTypesResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'SupportedEndpointTypes?': type(SupportedEndpointTypeListSchema).and(
    type('unknown').describe('The types of endpoints that are supported.'),
  ),
}).describe('<p/>')

export type DescribeEndpointTypesResponse = typeof DescribeEndpointTypesResponseSchema.infer

export const DescribeEndpointTypesMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeEndpointTypesMessage = typeof DescribeEndpointTypesMessageSchema.infer

export const EndpointListSchema = type(EndpointSchema).array()

export type EndpointList = typeof EndpointListSchema.infer

export const DescribeEndpointsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'Endpoints?': type(EndpointListSchema).and(type('unknown').describe('Endpoint description.')),
}).describe('<p/>')

export type DescribeEndpointsResponse = typeof DescribeEndpointsResponseSchema.infer

export const DescribeEndpointsMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeEndpointsMessage = typeof DescribeEndpointsMessageSchema.infer

export const EventCategoryGroupSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(" A list of event categories from a source type that you've chosen."),
  ),
}).describe(
  'Lists categories of events subscribed to, and generated by, the applicable DMS resource type. This data type appears in response to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_EventCategoryGroup.html"> <code>DescribeEventCategories</code> </a> action.',
)

export type EventCategoryGroup = typeof EventCategoryGroupSchema.infer

export const EventCategoryGroupListSchema = type(EventCategoryGroupSchema).array()

export type EventCategoryGroupList = typeof EventCategoryGroupListSchema.infer

export const DescribeEventCategoriesResponseSchema = type({
  'EventCategoryGroupList?': type(EventCategoryGroupListSchema).and(
    type('unknown').describe('A list of event categories.'),
  ),
}).describe('<p/>')

export type DescribeEventCategoriesResponse = typeof DescribeEventCategoriesResponseSchema.infer

export const DescribeEventCategoriesMessageSchema = type({
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-task</p>',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe('Filters applied to the event categories.'),
  ),
}).describe('<p/>')

export type DescribeEventCategoriesMessage = typeof DescribeEventCategoriesMessageSchema.infer

export const EventSubscriptionsListSchema = type(EventSubscriptionSchema).array()

export type EventSubscriptionsList = typeof EventSubscriptionsListSchema.infer

export const DescribeEventSubscriptionsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'EventSubscriptionsList?': type(EventSubscriptionsListSchema).and(
    type('unknown').describe('A list of event subscriptions.'),
  ),
}).describe('<p/>')

export type DescribeEventSubscriptionsResponse =
  typeof DescribeEventSubscriptionsResponseSchema.infer

export const DescribeEventSubscriptionsMessageSchema = type({
  'SubscriptionName?': type(StringSchema).and(
    type('unknown').describe('The name of the DMS event subscription to be described.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeEventSubscriptionsMessage = typeof DescribeEventSubscriptionsMessageSchema.infer

export const SourceTypeSchema = type("'replication-instance'")

export type SourceType = typeof SourceTypeSchema.infer

export const EventSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(' The identifier of an event source.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | endpoint | replication-task</p>',
    ),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The event message.')),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe('The event categories available for the specified source type.'),
  ),
  'Date?': type(TStampSchema).and(type('unknown').describe('The date of the event.')),
}).describe(
  'Describes an identifiable significant activity that affects a replication instance or task. This object can provide the message, the available event categories, the date and source of the event, and the DMS resource type.',
)

export type Event = typeof EventSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventList = typeof EventListSchema.infer

export const DescribeEventsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'Events?': type(EventListSchema).and(type('unknown').describe('The events described.')),
}).describe('<p/>')

export type DescribeEventsResponse = typeof DescribeEventsResponseSchema.infer

export const DescribeEventsMessageSchema = type({
  'SourceIdentifier?': type(StringSchema).and(
    type('unknown').describe(' The identifier of an event source.'),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe('The start time for the events to be listed.'),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe('The end time for the events to be listed.'),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The duration of the events to be listed.'),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe("A list of event categories for the source type that you've chosen."),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeEventsMessage = typeof DescribeEventsMessageSchema.infer

export const VersionStatusSchema = type("'UP_TO_DATE' | 'OUTDATED' | 'UNSUPPORTED'")

export type VersionStatus = typeof VersionStatusSchema.infer

export const CollectorStatusSchema = type("'UNREGISTERED' | 'ACTIVE'")

export type CollectorStatus = typeof CollectorStatusSchema.infer

export const CollectorHealthCheckSchema = type({
  'CollectorStatus?': type(CollectorStatusSchema).and(
    type('unknown').describe('The status of the Fleet Advisor collector.'),
  ),
  'LocalCollectorS3Access?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Whether the local collector can access its Amazon S3 bucket.'),
  ),
  'WebCollectorS3Access?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Whether the web collector can access its Amazon S3 bucket.'),
  ),
  'WebCollectorGrantedRoleBasedAccess?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'Whether the role that you provided when creating the Fleet Advisor collector has sufficient permissions to access the Fleet Advisor web collector.',
    ),
  ),
}).describe('Describes the last Fleet Advisor collector health check.')

export type CollectorHealthCheck = typeof CollectorHealthCheckSchema.infer

export const InventoryDataSchema = type({
  'NumberOfDatabases?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of databases in the Fleet Advisor collector inventory.'),
  ),
  'NumberOfSchemas?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The number of schemas in the Fleet Advisor collector inventory.'),
  ),
}).describe('Describes a Fleet Advisor collector inventory.')

export type InventoryData = typeof InventoryDataSchema.infer

export const CollectorResponseSchema = type({
  'CollectorReferencedId?': type(StringSchema).and(
    type('unknown').describe('The reference ID of the Fleet Advisor collector.'),
  ),
  'CollectorName?': type(StringSchema).and(
    type('unknown').describe('The name of the Fleet Advisor collector .'),
  ),
  'CollectorVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of your Fleet Advisor collector, in semantic versioning format, for example <code>1.0.2</code> ',
    ),
  ),
  'VersionStatus?': type(VersionStatusSchema).and(
    type('unknown').describe('Whether the collector version is up to date.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A summary description of the Fleet Advisor collector.'),
  ),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
    ),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
    ),
  ),
  'CollectorHealthCheck?': CollectorHealthCheckSchema,
  'LastDataReceived?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp of the last time the collector received data, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
    ),
  ),
  'RegisteredDate?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp when DMS registered the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
    ),
  ),
  'CreatedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp when you created the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
    ),
  ),
  'ModifiedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp when DMS last modified the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
    ),
  ),
  'InventoryData?': InventoryDataSchema,
}).describe('Describes a Fleet Advisor collector.')

export type CollectorResponse = typeof CollectorResponseSchema.infer

export const CollectorResponsesSchema = type(CollectorResponseSchema).array()

export type CollectorResponses = typeof CollectorResponsesSchema.infer

export const DescribeFleetAdvisorCollectorsResponseSchema = type({
  'Collectors?': type(CollectorResponsesSchema).and(
    type('unknown').describe(
      "Provides descriptions of the Fleet Advisor collectors, including the collectors' name and ID, and the latest inventory data. ",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorCollectorsResponse =
  typeof DescribeFleetAdvisorCollectorsResponseSchema.infer

export const DescribeFleetAdvisorCollectorsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the maximum number of records returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorCollectorsRequest =
  typeof DescribeFleetAdvisorCollectorsRequestSchema.infer

export const LongOptionalSchema = type('number.integer')

export type LongOptional = typeof LongOptionalSchema.infer

export const ServerShortInfoResponseSchema = type({
  'ServerId?': type(StringSchema).and(
    type('unknown').describe('The ID of a server in a Fleet Advisor collector inventory.'),
  ),
  'IpAddress?': type(StringSchema).and(
    type('unknown').describe('The IP address of a server in a Fleet Advisor collector inventory.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe(
      'The name address of a server in a Fleet Advisor collector inventory.',
    ),
  ),
}).describe('Describes a server in a Fleet Advisor collector inventory.')

export type ServerShortInfoResponse = typeof ServerShortInfoResponseSchema.infer

export const DatabaseInstanceSoftwareDetailsResponseSchema = type({
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine of a database in a Fleet Advisor collector inventory, for example <code>Microsoft SQL Server</code>.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine version of a database in a Fleet Advisor collector inventory, for example <code>2019</code>.',
    ),
  ),
  'EngineEdition?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine edition of a database in a Fleet Advisor collector inventory, for example <code>Express</code>.',
    ),
  ),
  'ServicePack?': type(StringSchema).and(
    type('unknown').describe('The service pack level of the database.'),
  ),
  'SupportLevel?': type(StringSchema).and(
    type('unknown').describe(
      'The support level of the database, for example <code>Mainstream support</code>.',
    ),
  ),
  'OsArchitecture?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The operating system architecture of the database.'),
  ),
  'Tooltip?': type(StringSchema).and(
    type('unknown').describe(
      'Information about the database engine software, for example <code>Mainstream support ends on November 14th, 2024</code>.',
    ),
  ),
}).describe('Describes an inventory database instance for a Fleet Advisor collector.')

export type DatabaseInstanceSoftwareDetailsResponse =
  typeof DatabaseInstanceSoftwareDetailsResponseSchema.infer

export const CollectorShortInfoResponseSchema = type({
  'CollectorReferencedId?': type(StringSchema).and(
    type('unknown').describe('The reference ID of the Fleet Advisor collector.'),
  ),
  'CollectorName?': type(StringSchema).and(
    type('unknown').describe('The name of the Fleet Advisor collector.'),
  ),
}).describe('Briefly describes a Fleet Advisor collector.')

export type CollectorShortInfoResponse = typeof CollectorShortInfoResponseSchema.infer

export const CollectorsListSchema = type(CollectorShortInfoResponseSchema).array()

export type CollectorsList = typeof CollectorsListSchema.infer

export const DatabaseResponseSchema = type({
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe('The ID of a database in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of a database in a Fleet Advisor collector inventory. '),
  ),
  'IpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address of a database in a Fleet Advisor collector inventory. ',
    ),
  ),
  'NumberOfSchemas?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The number of schemas in a Fleet Advisor collector inventory database. ',
    ),
  ),
  'Server?': type(ServerShortInfoResponseSchema).and(
    type('unknown').describe(
      'The server name of a database in a Fleet Advisor collector inventory. ',
    ),
  ),
  'SoftwareDetails?': type(DatabaseInstanceSoftwareDetailsResponseSchema).and(
    type('unknown').describe(
      'The software details of a database in a Fleet Advisor collector inventory, such as database engine and version.',
    ),
  ),
  'Collectors?': type(CollectorsListSchema).and(
    type('unknown').describe('A list of collectors associated with the database.'),
  ),
}).describe('Describes a database in a Fleet Advisor collector inventory.')

export type DatabaseResponse = typeof DatabaseResponseSchema.infer

export const DatabaseListSchema = type(DatabaseResponseSchema).array()

export type DatabaseList = typeof DatabaseListSchema.infer

export const DescribeFleetAdvisorDatabasesResponseSchema = type({
  'Databases?': type(DatabaseListSchema).and(
    type('unknown').describe(
      "Provides descriptions of the Fleet Advisor collector databases, including the database's collector, ID, and name.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorDatabasesResponse =
  typeof DescribeFleetAdvisorDatabasesResponseSchema.infer

export const DescribeFleetAdvisorDatabasesRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name="database-id",Values="45"</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the maximum number of records returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorDatabasesRequest =
  typeof DescribeFleetAdvisorDatabasesRequestSchema.infer

export const FleetAdvisorLsaAnalysisResponseSchema = type({
  'LsaAnalysisId?': type(StringSchema).and(
    type('unknown').describe('The ID of an LSA analysis run by a Fleet Advisor collector.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of an LSA analysis run by a Fleet Advisor collector.'),
  ),
}).describe('Describes a large-scale assessment (LSA) analysis run by a Fleet Advisor collector.')

export type FleetAdvisorLsaAnalysisResponse = typeof FleetAdvisorLsaAnalysisResponseSchema.infer

export const FleetAdvisorLsaAnalysisResponseListSchema = type(
  FleetAdvisorLsaAnalysisResponseSchema,
).array()

export type FleetAdvisorLsaAnalysisResponseList =
  typeof FleetAdvisorLsaAnalysisResponseListSchema.infer

export const DescribeFleetAdvisorLsaAnalysisResponseSchema = type({
  'Analysis?': type(FleetAdvisorLsaAnalysisResponseListSchema).and(
    type('unknown').describe('A list of <code>FleetAdvisorLsaAnalysisResponse</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorLsaAnalysisResponse =
  typeof DescribeFleetAdvisorLsaAnalysisResponseSchema.infer

export const DescribeFleetAdvisorLsaAnalysisRequestSchema = type({
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the maximum number of records returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorLsaAnalysisRequest =
  typeof DescribeFleetAdvisorLsaAnalysisRequestSchema.infer

export const FleetAdvisorSchemaObjectResponseSchema = type({
  'SchemaId?': type(StringSchema).and(
    type('unknown').describe('The ID of a schema object in a Fleet Advisor collector inventory.'),
  ),
  'ObjectType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of the schema object, as reported by the database engine. Examples include the following:</p> <ul> <li> <p> <code>function</code> </p> </li> <li> <p> <code>trigger</code> </p> </li> <li> <p> <code>SYSTEM_TABLE</code> </p> </li> <li> <p> <code>QUEUE</code> </p> </li> </ul>',
    ),
  ),
  'NumberOfObjects?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The number of objects in a schema object in a Fleet Advisor collector inventory.',
    ),
  ),
  'CodeLineCount?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The number of lines of code in a schema object in a Fleet Advisor collector inventory.',
    ),
  ),
  'CodeSize?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The size level of the code in a schema object in a Fleet Advisor collector inventory.',
    ),
  ),
}).describe('Describes a schema object in a Fleet Advisor collector inventory.')

export type FleetAdvisorSchemaObjectResponse = typeof FleetAdvisorSchemaObjectResponseSchema.infer

export const FleetAdvisorSchemaObjectListSchema = type(
  FleetAdvisorSchemaObjectResponseSchema,
).array()

export type FleetAdvisorSchemaObjectList = typeof FleetAdvisorSchemaObjectListSchema.infer

export const DescribeFleetAdvisorSchemaObjectSummaryResponseSchema = type({
  'FleetAdvisorSchemaObjects?': type(FleetAdvisorSchemaObjectListSchema).and(
    type('unknown').describe(
      'A collection of <code>FleetAdvisorSchemaObjectResponse</code> objects.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorSchemaObjectSummaryResponse =
  typeof DescribeFleetAdvisorSchemaObjectSummaryResponseSchema.infer

export const DescribeFleetAdvisorSchemaObjectSummaryRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the maximum number of records returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorSchemaObjectSummaryRequest =
  typeof DescribeFleetAdvisorSchemaObjectSummaryRequestSchema.infer

export const DatabaseShortInfoResponseSchema = type({
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe('The ID of a database in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of a database in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address of a database in a Fleet Advisor collector inventory.',
    ),
  ),
  'DatabaseEngine?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine of a database in a Fleet Advisor collector inventory, for example <code>PostgreSQL</code>.',
    ),
  ),
}).describe('Describes a database in a Fleet Advisor collector inventory.')

export type DatabaseShortInfoResponse = typeof DatabaseShortInfoResponseSchema.infer

export const SchemaShortInfoResponseSchema = type({
  'SchemaId?': type(StringSchema).and(
    type('unknown').describe('The ID of a schema in a Fleet Advisor collector inventory.'),
  ),
  'SchemaName?': type(StringSchema).and(
    type('unknown').describe('The name of a schema in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe('The ID of a database in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe('The name of a database in a Fleet Advisor collector inventory.'),
  ),
  'DatabaseIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address of a database in a Fleet Advisor collector inventory.',
    ),
  ),
}).describe('Describes a schema in a Fleet Advisor collector inventory.')

export type SchemaShortInfoResponse = typeof SchemaShortInfoResponseSchema.infer

export const DoubleOptionalSchema = type('number')

export type DoubleOptional = typeof DoubleOptionalSchema.infer

export const SchemaResponseSchema = type({
  'CodeLineCount?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The number of lines of code in a schema in a Fleet Advisor collector inventory.',
    ),
  ),
  'CodeSize?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The size level of the code in a schema in a Fleet Advisor collector inventory.',
    ),
  ),
  'Complexity?': type(StringSchema).and(
    type('unknown').describe(
      'The complexity level of the code in a schema in a Fleet Advisor collector inventory.',
    ),
  ),
  'Server?': type(ServerShortInfoResponseSchema).and(
    type('unknown').describe(
      'The database server for a schema in a Fleet Advisor collector inventory.',
    ),
  ),
  'DatabaseInstance?': type(DatabaseShortInfoResponseSchema).and(
    type('unknown').describe('The database for a schema in a Fleet Advisor collector inventory.'),
  ),
  'SchemaId?': type(StringSchema).and(
    type('unknown').describe('The ID of a schema in a Fleet Advisor collector inventory.'),
  ),
  'SchemaName?': type(StringSchema).and(
    type('unknown').describe('The name of a schema in a Fleet Advisor collector inventory.'),
  ),
  'OriginalSchema?': SchemaShortInfoResponseSchema,
  'Similarity?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The similarity value for a schema in a Fleet Advisor collector inventory. A higher similarity value indicates that a schema is likely to be a duplicate.',
    ),
  ),
}).describe('Describes a schema in a Fleet Advisor collector inventory.')

export type SchemaResponse = typeof SchemaResponseSchema.infer

export const FleetAdvisorSchemaListSchema = type(SchemaResponseSchema).array()

export type FleetAdvisorSchemaList = typeof FleetAdvisorSchemaListSchema.infer

export const DescribeFleetAdvisorSchemasResponseSchema = type({
  'FleetAdvisorSchemas?': type(FleetAdvisorSchemaListSchema).and(
    type('unknown').describe('A collection of <code>SchemaResponse</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorSchemasResponse =
  typeof DescribeFleetAdvisorSchemasResponseSchema.infer

export const DescribeFleetAdvisorSchemasRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe('Sets the maximum number of records returned in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
    ),
  ),
})

export type DescribeFleetAdvisorSchemasRequest =
  typeof DescribeFleetAdvisorSchemasRequestSchema.infer

export const AvailabilityZonesListSchema = type(StringSchema).array()

export type AvailabilityZonesList = typeof AvailabilityZonesListSchema.infer

export const ReleaseStatusValuesSchema = type("'beta' | 'prod'")

export type ReleaseStatusValues = typeof ReleaseStatusValuesSchema.infer

export const OrderableReplicationInstanceSchema = type({
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the replication engine.'),
  ),
  'ReplicationInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe('The type of storage used by the replication instance.'),
  ),
  'MinAllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
    ),
  ),
  'MaxAllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
    ),
  ),
  'DefaultAllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The default amount of storage (in gigabytes) that is allocated for the replication instance.',
    ),
  ),
  'IncludedAllocatedStorage?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) that is allocated for the replication instance.',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZonesListSchema).and(
    type('unknown').describe('List of Availability Zones for this replication instance.'),
  ),
  'ReleaseStatus?': type(ReleaseStatusValuesSchema).and(
    type('unknown').describe(
      '<p>The value returned when the specified <code>EngineVersion</code> of the replication instance is in Beta or test mode. This indicates some features might not work as expected.</p> <note> <p>DMS supports the <code>ReleaseStatus</code> parameter in versions 3.1.4 and later.</p> </note>',
    ),
  ),
}).describe(
  "In response to the <code>DescribeOrderableReplicationInstances</code> operation, this object describes an available replication instance. This description includes the replication instance's type, engine version, and allocated storage.",
)

export type OrderableReplicationInstance = typeof OrderableReplicationInstanceSchema.infer

export const OrderableReplicationInstanceListSchema = type(
  OrderableReplicationInstanceSchema,
).array()

export type OrderableReplicationInstanceList = typeof OrderableReplicationInstanceListSchema.infer

export const DescribeOrderableReplicationInstancesResponseSchema = type({
  'OrderableReplicationInstances?': type(OrderableReplicationInstanceListSchema).and(
    type('unknown').describe('The order-able replication instances available.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeOrderableReplicationInstancesResponse =
  typeof DescribeOrderableReplicationInstancesResponseSchema.infer

export const DescribeOrderableReplicationInstancesMessageSchema = type({
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeOrderableReplicationInstancesMessage =
  typeof DescribeOrderableReplicationInstancesMessageSchema.infer

export const PendingMaintenanceActionsSchema = type(ResourcePendingMaintenanceActionsSchema).array()

export type PendingMaintenanceActions = typeof PendingMaintenanceActionsSchema.infer

export const DescribePendingMaintenanceActionsResponseSchema = type({
  'PendingMaintenanceActions?': type(PendingMaintenanceActionsSchema).and(
    type('unknown').describe('The pending maintenance action.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribePendingMaintenanceActionsResponse =
  typeof DescribePendingMaintenanceActionsResponseSchema.infer

export const DescribePendingMaintenanceActionsMessageSchema = type({
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'Filters?': type(FilterListSchema).and(type('unknown').describe('<p/>')),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
}).describe('<p/>')

export type DescribePendingMaintenanceActionsMessage =
  typeof DescribePendingMaintenanceActionsMessageSchema.infer

export const LimitationSchema = type({
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the source database.'),
  ),
  'EngineName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the target engine that Fleet Advisor should use in the target engine recommendation. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the limitation. Describes unsupported database features, migration action items, and other limitations.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'A description of the limitation. Provides additional information about the limitation, and includes recommended actions that you can take to address or avoid this limitation.',
    ),
  ),
  'Impact?': type(StringSchema).and(
    type('unknown').describe(
      'The impact of the limitation. You can use this parameter to prioritize limitations that you want to address. Valid values include <code>"Blocker"</code>, <code>"High"</code>, <code>"Medium"</code>, and <code>"Low"</code>.',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the limitation, such as action required, upgrade required, and limited feature.',
    ),
  ),
}).describe(
  "<p>Provides information about the limitations of target Amazon Web Services engines.</p> <p>Your source database might include features that the target Amazon Web Services engine doesn't support. Fleet Advisor lists these features as limitations. You should consider these limitations during database migration. For each limitation, Fleet Advisor recommends an action that you can take to address or avoid this limitation.</p>",
)

export type Limitation = typeof LimitationSchema.infer

export const LimitationListSchema = type(LimitationSchema).array()

export type LimitationList = typeof LimitationListSchema.infer

export const DescribeRecommendationLimitationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
    ),
  ),
  'Limitations?': type(LimitationListSchema).and(
    type('unknown').describe(
      'The list of limitations for recommendations of target Amazon Web Services engines.',
    ),
  ),
})

export type DescribeRecommendationLimitationsResponse =
  typeof DescribeRecommendationLimitationsResponseSchema.infer

export const DescribeRecommendationLimitationsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'Filters applied to the limitations described in the form of key-value pairs.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
    ),
  ),
})

export type DescribeRecommendationLimitationsRequest =
  typeof DescribeRecommendationLimitationsRequestSchema.infer

export const RdsRequirementsSchema = type({
  'EngineEdition?': type(StringSchema).and(
    type('unknown').describe('The required target Amazon RDS engine edition.'),
  ),
  'InstanceVcpu?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'The required number of virtual CPUs (vCPU) on the Amazon RDS DB instance.',
    ),
  ),
  'InstanceMemory?': type(DoubleOptionalSchema).and(
    type('unknown').describe('The required memory on the Amazon RDS DB instance.'),
  ),
  'StorageSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The required Amazon RDS DB instance storage size.'),
  ),
  'StorageIops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The required number of I/O operations completed each second (IOPS) on your Amazon RDS DB instance.',
    ),
  ),
  'DeploymentOption?': type(StringSchema).and(
    type('unknown').describe(
      'The required deployment option for the Amazon RDS DB instance. Valid values include <code>"MULTI_AZ"</code> for Multi-AZ deployments and <code>"SINGLE_AZ"</code> for Single-AZ deployments.',
    ),
  ),
}).describe(
  'Provides information that describes the requirements to the target engine on Amazon RDS.',
)

export type RdsRequirements = typeof RdsRequirementsSchema.infer

export const RdsConfigurationSchema = type({
  'EngineEdition?': type(StringSchema).and(
    type('unknown').describe('Describes the recommended target Amazon RDS engine edition.'),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe('Describes the recommended target Amazon RDS instance type.'),
  ),
  'InstanceVcpu?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'Describes the number of virtual CPUs (vCPU) on the recommended Amazon RDS DB instance that meets your requirements.',
    ),
  ),
  'InstanceMemory?': type(DoubleOptionalSchema).and(
    type('unknown').describe(
      'Describes the memory on the recommended Amazon RDS DB instance that meets your requirements.',
    ),
  ),
  'StorageType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Describes the storage type of the recommended Amazon RDS DB instance that meets your requirements.</p> <p>Amazon RDS provides three storage types: General Purpose SSD (also known as gp2 and gp3), Provisioned IOPS SSD (also known as io1), and magnetic (also known as standard).</p>',
    ),
  ),
  'StorageSize?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Describes the storage size of the recommended Amazon RDS DB instance that meets your requirements.',
    ),
  ),
  'StorageIops?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'Describes the number of I/O operations completed each second (IOPS) on the recommended Amazon RDS DB instance that meets your requirements.',
    ),
  ),
  'DeploymentOption?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the deployment option for the recommended Amazon RDS DB instance. The deployment options include Multi-AZ and Single-AZ deployments. Valid values include <code>"MULTI_AZ"</code> and <code>"SINGLE_AZ"</code>.',
    ),
  ),
}).describe(
  'Provides information that describes the configuration of the recommended target engine on Amazon RDS.',
)

export type RdsConfiguration = typeof RdsConfigurationSchema.infer

export const RdsRecommendationSchema = type({
  'RequirementsToTarget?': type(RdsRequirementsSchema).and(
    type('unknown').describe(
      'Supplemental information about the requirements to the recommended target database on Amazon RDS.',
    ),
  ),
  'TargetConfiguration?': type(RdsConfigurationSchema).and(
    type('unknown').describe(
      'Supplemental information about the configuration of the recommended target database on Amazon RDS.',
    ),
  ),
}).describe(
  'Provides information that describes a recommendation of a target engine on Amazon RDS.',
)

export type RdsRecommendation = typeof RdsRecommendationSchema.infer

export const RecommendationDataSchema = type({
  'RdsEngine?': type(RdsRecommendationSchema).and(
    type('unknown').describe('The recommendation of a target Amazon RDS database engine.'),
  ),
}).describe('Provides information about the target engine for the specified source database.')

export type RecommendationData = typeof RecommendationDataSchema.infer

export const RecommendationSchema = type({
  'DatabaseId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the source database for which Fleet Advisor provided this recommendation.',
    ),
  ),
  'EngineName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the target engine. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
    ),
  ),
  'CreatedDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date when Fleet Advisor created the target engine recommendation.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the target engine recommendation. Valid values include <code>"alternate"</code>, <code>"in-progress"</code>, <code>"not-viable"</code>, and <code>"recommended"</code>.',
    ),
  ),
  'Preferred?': type(BooleanOptionalSchema).and(
    type('unknown').describe('Indicates that this target is the rightsized migration destination.'),
  ),
  'Settings?': type(RecommendationSettingsSchema).and(
    type('unknown').describe(
      'The settings in JSON format for the preferred target engine parameters. These parameters include capacity, resource utilization, and the usage type (production, development, or testing).',
    ),
  ),
  'Data?': type(RecommendationDataSchema).and(
    type('unknown').describe(
      'The recommendation of a target engine for the specified source database.',
    ),
  ),
}).describe(
  '<p>Provides information that describes a recommendation of a target engine.</p> <p>A <i>recommendation</i> is a set of possible Amazon Web Services target engines that you can choose to migrate your source on-premises database. In this set, Fleet Advisor suggests a single target engine as the right sized migration destination. To determine this rightsized migration destination, Fleet Advisor uses the inventory metadata and metrics from data collector. You can use recommendations before the start of migration to save costs and reduce risks.</p> <p>With recommendations, you can explore different target options and compare metrics, so you can make an informed decision when you choose the migration target.</p>',
)

export type Recommendation = typeof RecommendationSchema.infer

export const RecommendationListSchema = type(RecommendationSchema).array()

export type RecommendationList = typeof RecommendationListSchema.infer

export const DescribeRecommendationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
    ),
  ),
  'Recommendations?': type(RecommendationListSchema).and(
    type('unknown').describe(
      'The list of recommendations of target engines that Fleet Advisor created for the source database.',
    ),
  ),
})

export type DescribeRecommendationsResponse = typeof DescribeRecommendationsResponseSchema.infer

export const DescribeRecommendationsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      'Filters applied to the target engine recommendations described in the form of key-value pairs.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
    ),
  ),
})

export type DescribeRecommendationsRequest = typeof DescribeRecommendationsRequestSchema.infer

export const RefreshSchemasStatusTypeValueSchema = type("'successful' | 'failed' | 'refreshing'")

export type RefreshSchemasStatusTypeValue = typeof RefreshSchemasStatusTypeValueSchema.infer

export const RefreshSchemasStatusSchema = type({
  'EndpointArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'Status?': type(RefreshSchemasStatusTypeValueSchema).and(
    type('unknown').describe('The status of the schema.'),
  ),
  'LastRefreshDate?': type(TStampSchema).and(
    type('unknown').describe('The date the schema was last refreshed.'),
  ),
  'LastFailureMessage?': type(StringSchema).and(
    type('unknown').describe('The last failure message for the schema.'),
  ),
}).describe(
  'Provides information that describes status of a schema at an endpoint specified by the <code>DescribeRefreshSchemaStatus</code> operation.',
)

export type RefreshSchemasStatus = typeof RefreshSchemasStatusSchema.infer

export const DescribeRefreshSchemasStatusResponseSchema = type({
  'RefreshSchemasStatus?': type(RefreshSchemasStatusSchema).and(
    type('unknown').describe('The status of the schema.'),
  ),
}).describe('<p/>')

export type DescribeRefreshSchemasStatusResponse =
  typeof DescribeRefreshSchemasStatusResponseSchema.infer

export const DescribeRefreshSchemasStatusMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
}).describe('<p/>')

export type DescribeRefreshSchemasStatusMessage =
  typeof DescribeRefreshSchemasStatusMessageSchema.infer

export const ReplicationInstanceTaskLogSchema = type({
  'ReplicationTaskName?': type(StringSchema).and(
    type('unknown').describe('The name of the replication task.'),
  ),
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
  ),
  'ReplicationInstanceTaskLogSize?': type(LongSchema).and(
    type('unknown').describe('The size, in bytes, of the replication task log.'),
  ),
}).describe('Contains metadata for a replication instance task log.')

export type ReplicationInstanceTaskLog = typeof ReplicationInstanceTaskLogSchema.infer

export const ReplicationInstanceTaskLogsListSchema = type(ReplicationInstanceTaskLogSchema).array()

export type ReplicationInstanceTaskLogsList = typeof ReplicationInstanceTaskLogsListSchema.infer

export const DescribeReplicationInstanceTaskLogsResponseSchema = type({
  'ReplicationInstanceArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'ReplicationInstanceTaskLogs?': type(ReplicationInstanceTaskLogsListSchema).and(
    type('unknown').describe(
      'An array of replication task log metadata. Each member of the array contains the replication task name, ARN, and task log size (in bytes). ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeReplicationInstanceTaskLogsResponse =
  typeof DescribeReplicationInstanceTaskLogsResponseSchema.infer

export const DescribeReplicationInstanceTaskLogsMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
})

export type DescribeReplicationInstanceTaskLogsMessage =
  typeof DescribeReplicationInstanceTaskLogsMessageSchema.infer

export const ReplicationInstanceListSchema = type(ReplicationInstanceSchema).array()

export type ReplicationInstanceList = typeof ReplicationInstanceListSchema.infer

export const DescribeReplicationInstancesResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'ReplicationInstances?': type(ReplicationInstanceListSchema).and(
    type('unknown').describe('The replication instances described.'),
  ),
}).describe('<p/>')

export type DescribeReplicationInstancesResponse =
  typeof DescribeReplicationInstancesResponseSchema.infer

export const DescribeReplicationInstancesMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationInstancesMessage =
  typeof DescribeReplicationInstancesMessageSchema.infer

export const ReplicationSubnetGroupsSchema = type(ReplicationSubnetGroupSchema).array()

export type ReplicationSubnetGroups = typeof ReplicationSubnetGroupsSchema.infer

export const DescribeReplicationSubnetGroupsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'ReplicationSubnetGroups?': type(ReplicationSubnetGroupsSchema).and(
    type('unknown').describe('A description of the replication subnet groups.'),
  ),
}).describe('<p/>')

export type DescribeReplicationSubnetGroupsResponse =
  typeof DescribeReplicationSubnetGroupsResponseSchema.infer

export const DescribeReplicationSubnetGroupsMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationSubnetGroupsMessage =
  typeof DescribeReplicationSubnetGroupsMessageSchema.infer

export const ReplicationTaskAssessmentResultSchema = type({
  'ReplicationTaskIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      ' The replication task identifier of the task on which the task assessment was run. ',
    ),
  ),
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task. '),
  ),
  'ReplicationTaskLastAssessmentDate?': type(TStampSchema).and(
    type('unknown').describe('The date the task assessment was completed. '),
  ),
  'AssessmentStatus?': type(StringSchema).and(
    type('unknown').describe(' The status of the task assessment. '),
  ),
  'AssessmentResultsFile?': type(StringSchema).and(
    type('unknown').describe(' The file containing the results of the task assessment. '),
  ),
  'AssessmentResults?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The task assessment results in JSON format. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
    ),
  ),
  'S3ObjectUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The URL of the S3 object containing the task assessment results. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
    ),
  ),
}).describe(' The task assessment report in JSON format. ')

export type ReplicationTaskAssessmentResult = typeof ReplicationTaskAssessmentResultSchema.infer

export const ReplicationTaskAssessmentResultListSchema = type(
  ReplicationTaskAssessmentResultSchema,
).array()

export type ReplicationTaskAssessmentResultList =
  typeof ReplicationTaskAssessmentResultListSchema.infer

export const DescribeReplicationTaskAssessmentResultsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'BucketName?': type(StringSchema).and(
    type('unknown').describe(
      '- The Amazon S3 bucket where the task assessment report is located. ',
    ),
  ),
  'ReplicationTaskAssessmentResults?': type(ReplicationTaskAssessmentResultListSchema).and(
    type('unknown').describe(' The task assessment report. '),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskAssessmentResultsResponse =
  typeof DescribeReplicationTaskAssessmentResultsResponseSchema.infer

export const DescribeReplicationTaskAssessmentResultsMessageSchema = type({
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskAssessmentResultsMessage =
  typeof DescribeReplicationTaskAssessmentResultsMessageSchema.infer

export const ReplicationTaskAssessmentRunListSchema = type(
  ReplicationTaskAssessmentRunSchema,
).array()

export type ReplicationTaskAssessmentRunList = typeof ReplicationTaskAssessmentRunListSchema.infer

export const DescribeReplicationTaskAssessmentRunsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
    ),
  ),
  'ReplicationTaskAssessmentRuns?': type(ReplicationTaskAssessmentRunListSchema).and(
    type('unknown').describe(
      'One or more premigration assessment runs as specified by <code>Filters</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskAssessmentRunsResponse =
  typeof DescribeReplicationTaskAssessmentRunsResponseSchema.infer

export const DescribeReplicationTaskAssessmentRunsMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskAssessmentRunsMessage =
  typeof DescribeReplicationTaskAssessmentRunsMessageSchema.infer

export const ReplicationTaskIndividualAssessmentSchema = type({
  'ReplicationTaskIndividualAssessmentArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of this individual assessment.'),
  ),
  'ReplicationTaskAssessmentRunArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of the premigration assessment run that is created to run this individual assessment.',
    ),
  ),
  'IndividualAssessmentName?': type(StringSchema).and(
    type('unknown').describe('Name of this individual assessment.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Individual assessment status.</p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelled"</code> </p> </li> <li> <p> <code>"error"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"passed"</code> </p> </li> <li> <p> <code>"pending"</code> </p> </li> <li> <p> <code>"running"</code> </p> </li> </ul>',
    ),
  ),
  'ReplicationTaskIndividualAssessmentStartDate?': type(TStampSchema).and(
    type('unknown').describe(
      'Date when this individual assessment was started as part of running the <code>StartReplicationTaskAssessmentRun</code> operation.',
    ),
  ),
}).describe(
  'Provides information that describes an individual assessment from a premigration assessment run.',
)

export type ReplicationTaskIndividualAssessment =
  typeof ReplicationTaskIndividualAssessmentSchema.infer

export const ReplicationTaskIndividualAssessmentListSchema = type(
  ReplicationTaskIndividualAssessmentSchema,
).array()

export type ReplicationTaskIndividualAssessmentList =
  typeof ReplicationTaskIndividualAssessmentListSchema.infer

export const DescribeReplicationTaskIndividualAssessmentsResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
    ),
  ),
  'ReplicationTaskIndividualAssessments?': type(ReplicationTaskIndividualAssessmentListSchema).and(
    type('unknown').describe(
      'One or more individual assessments as specified by <code>Filters</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskIndividualAssessmentsResponse =
  typeof DescribeReplicationTaskIndividualAssessmentsResponseSchema.infer

export const DescribeReplicationTaskIndividualAssessmentsMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTaskIndividualAssessmentsMessage =
  typeof DescribeReplicationTaskIndividualAssessmentsMessageSchema.infer

export const ReplicationTaskListSchema = type(ReplicationTaskSchema).array()

export type ReplicationTaskList = typeof ReplicationTaskListSchema.infer

export const DescribeReplicationTasksResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'ReplicationTasks?': type(ReplicationTaskListSchema).and(
    type('unknown').describe('A description of the replication tasks.'),
  ),
}).describe('<p/>')

export type DescribeReplicationTasksResponse = typeof DescribeReplicationTasksResponseSchema.infer

export const DescribeReplicationTasksMessageSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'WithoutSettings?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
    ),
  ),
}).describe('<p/>')

export type DescribeReplicationTasksMessage = typeof DescribeReplicationTasksMessageSchema.infer

export const SchemaListSchema = type(StringSchema).array()

export type SchemaList = typeof SchemaListSchema.infer

export const DescribeSchemasResponseSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'Schemas?': type(SchemaListSchema).and(type('unknown').describe('The described schema.')),
}).describe('<p/>')

export type DescribeSchemasResponse = typeof DescribeSchemasResponseSchema.infer

export const DescribeSchemasMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeSchemasMessage = typeof DescribeSchemasMessageSchema.infer

export const TableStatisticsSchema = type({
  'SchemaName?': type(StringSchema).and(type('unknown').describe('The schema name.')),
  'TableName?': type(StringSchema).and(type('unknown').describe('The name of the table.')),
  'Inserts?': type(LongSchema).and(
    type('unknown').describe('The number of insert actions performed on a table.'),
  ),
  'Deletes?': type(LongSchema).and(
    type('unknown').describe('The number of delete actions performed on a table.'),
  ),
  'Updates?': type(LongSchema).and(
    type('unknown').describe('The number of update actions performed on a table.'),
  ),
  'Ddls?': type(LongSchema).and(
    type('unknown').describe(
      'The data definition language (DDL) used to build and modify the structure of your tables.',
    ),
  ),
  'AppliedInserts?': type(LongOptionalSchema).and(
    type('unknown').describe('The number of insert actions applied on a target table.'),
  ),
  'AppliedDeletes?': type(LongOptionalSchema).and(
    type('unknown').describe('The number of delete actions applied on a target table.'),
  ),
  'AppliedUpdates?': type(LongOptionalSchema).and(
    type('unknown').describe('The number of update actions applied on a target table.'),
  ),
  'AppliedDdls?': type(LongOptionalSchema).and(
    type('unknown').describe(
      'The number of data definition language (DDL) statements used to build and modify the structure of your tables applied on the target.',
    ),
  ),
  'FullLoadRows?': type(LongSchema).and(
    type('unknown').describe('The number of rows added during the full load operation.'),
  ),
  'FullLoadCondtnlChkFailedRows?': type(LongSchema).and(
    type('unknown').describe(
      'The number of rows that failed conditional checks during the full load operation (valid only for migrations where DynamoDB is the target).',
    ),
  ),
  'FullLoadErrorRows?': type(LongSchema).and(
    type('unknown').describe(
      'The number of rows that failed to load during the full load operation (valid only for migrations where DynamoDB is the target).',
    ),
  ),
  'FullLoadStartTime?': type(TStampSchema).and(
    type('unknown').describe('The time when the full load operation started.'),
  ),
  'FullLoadEndTime?': type(TStampSchema).and(
    type('unknown').describe('The time when the full load operation completed.'),
  ),
  'FullLoadReloaded?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'A value that indicates if the table was reloaded (<code>true</code>) or loaded as part of a new full load operation (<code>false</code>).',
    ),
  ),
  'LastUpdateTime?': type(TStampSchema).and(
    type('unknown').describe('The last time a table was updated.'),
  ),
  'TableState?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The state of the tables described.</p> <p>Valid states: Table does not exist | Before load | Full load | Table completed | Table cancelled | Table error | Table is being reloaded</p>',
    ),
  ),
  'ValidationPendingRecords?': type(LongSchema).and(
    type('unknown').describe('The number of records that have yet to be validated.'),
  ),
  'ValidationFailedRecords?': type(LongSchema).and(
    type('unknown').describe('The number of records that failed validation.'),
  ),
  'ValidationSuspendedRecords?': type(LongSchema).and(
    type('unknown').describe("The number of records that couldn't be validated."),
  ),
  'ValidationState?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The validation state of the table.</p> <p>This parameter can have the following values:</p> <ul> <li> <p>Not enabled – Validation isn't enabled for the table in the migration task.</p> </li> <li> <p>Pending records – Some records in the table are waiting for validation.</p> </li> <li> <p>Mismatched records – Some records in the table don't match between the source and target.</p> </li> <li> <p>Suspended records – Some records in the table couldn't be validated.</p> </li> <li> <p>No primary key –The table couldn't be validated because it has no primary key.</p> </li> <li> <p>Table error – The table wasn't validated because it's in an error state and some data wasn't migrated.</p> </li> <li> <p>Validated – All rows in the table are validated. If the table is updated, the status can change from Validated.</p> </li> <li> <p>Error – The table couldn't be validated because of an unexpected error.</p> </li> <li> <p>Pending validation – The table is waiting validation.</p> </li> <li> <p>Preparing table – Preparing the table enabled in the migration task for validation.</p> </li> <li> <p>Pending revalidation – All rows in the table are pending validation after the table was updated.</p> </li> </ul>",
    ),
  ),
  'ValidationStateDetails?': type(StringSchema).and(
    type('unknown').describe('Additional details about the state of validation.'),
  ),
}).describe(
  'Provides a collection of table statistics in response to a request by the <code>DescribeTableStatistics</code> operation.',
)

export type TableStatistics = typeof TableStatisticsSchema.infer

export const TableStatisticsListSchema = type(TableStatisticsSchema).array()

export type TableStatisticsList = typeof TableStatisticsListSchema.infer

export const DescribeTableStatisticsResponseSchema = type({
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
  ),
  'TableStatistics?': type(TableStatisticsListSchema).and(
    type('unknown').describe('The table statistics.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
}).describe('<p/>')

export type DescribeTableStatisticsResponse = typeof DescribeTableStatisticsResponseSchema.infer

export const DescribeTableStatisticsMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
  ),
  'MaxRecords?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 500.</p>',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
    ),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
    ),
  ),
}).describe('<p/>')

export type DescribeTableStatisticsMessage = typeof DescribeTableStatisticsMessageSchema.infer

export const ImportCertificateResponseSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe('The certificate to be uploaded.'),
  ),
})

export type ImportCertificateResponse = typeof ImportCertificateResponseSchema.infer

export const ImportCertificateMessageSchema = type({
  CertificateIdentifier: type(StringSchema).and(
    type('unknown').describe(
      "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
    ),
  ),
  'CertificatePem?': type(SecretStringSchema).and(
    type('unknown').describe(
      'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
    ),
  ),
  'CertificateWallet?': type(CertificateWalletSchema).and(
    type('unknown').describe(
      '<p>The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a <code>.sso</code> file using the <code>fileb://</code> prefix. You can\'t provide the certificate inline.</p> <p>Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the certificate.'),
  ),
})

export type ImportCertificateMessage = typeof ImportCertificateMessageSchema.infer

export const InvalidCertificateFaultSchema = type('unknown')

export type InvalidCertificateFault = typeof InvalidCertificateFaultSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'TagList?': type(TagListSchema).and(type('unknown').describe('A list of tags for the resource.')),
}).describe('<p/>')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ArnListSchema = type(StringSchema).array()

export type ArnList = typeof ArnListSchema.infer

export const ListTagsForResourceMessageSchema = type({
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags for. This returns a list of keys (names of tags) created for the resource and their associated tag values.',
    ),
  ),
  'ResourceArnList?': type(ArnListSchema).and(
    type('unknown').describe(
      "List of ARNs that identify multiple DMS resources that you want to list tags for. This returns a list of keys (tag names) and their associated tag values. It also returns each tag's associated <code>ResourceArn</code> value, which is the ARN of the resource for which each listed tag is created. ",
    ),
  ),
}).describe('<p/>')

export type ListTagsForResourceMessage = typeof ListTagsForResourceMessageSchema.infer

export const ModifyEndpointResponseSchema = type({
  'Endpoint?': type(EndpointSchema).and(type('unknown').describe('The modified endpoint.')),
}).describe('<p/>')

export type ModifyEndpointResponse = typeof ModifyEndpointResponseSchema.infer

export const ModifyEndpointMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  'EndpointIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
    ),
  ),
  'EndpointType?': type(ReplicationEndpointTypeValueSchema).and(
    type('unknown').describe(
      'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
    ),
  ),
  'EngineName?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
    ),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The user name to be used to login to the endpoint database.'),
  ),
  'Password?': type(SecretStringSchema).and(
    type('unknown').describe('The password to be used to login to the endpoint database.'),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('The name of the server where the endpoint database resides.'),
  ),
  'Port?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The port used by the endpoint database.'),
  ),
  'DatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName.',
    ),
  ),
  'ExtraConnectionAttributes?': type(StringSchema).and(
    type('unknown').describe(
      'Additional attributes associated with the connection. To reset this parameter, pass the empty string ("") as an argument.',
    ),
  ),
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the certificate used for SSL connection.',
    ),
  ),
  'SslMode?': type(DmsSslModeValueSchema).and(
    type('unknown').describe(
      'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
    ),
  ),
  'ServiceAccessRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  'ExternalTableDefinition?': type(StringSchema).and(
    type('unknown').describe('The external table definition.'),
  ),
  'DynamoDbSettings?': type(DynamoDbSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'S3Settings?': type(S3SettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'DmsTransferSettings?': type(DmsTransferSettingsSchema).and(
    type('unknown').describe(
      '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Attributes include the following:</p> <ul> <li> <p>serviceAccessRoleArn - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p>BucketName - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string ,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string"} </code> </p>',
    ),
  ),
  'MongoDbSettings?': type(MongoDbSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'KinesisSettings?': type(KinesisSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'KafkaSettings?': type(KafkaSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'ElasticsearchSettings?': type(ElasticsearchSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'NeptuneSettings?': type(NeptuneSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'RedshiftSettings?': RedshiftSettingsSchema,
  'PostgreSQLSettings?': type(PostgreSQLSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'MySQLSettings?': type(MySQLSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'OracleSettings?': type(OracleSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'SybaseSettings?': type(SybaseSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'MicrosoftSQLServerSettings?': type(MicrosoftSQLServerSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'IBMDb2Settings?': type(IBMDb2SettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'DocDbSettings?': type(DocDbSettingsSchema).and(
    type('unknown').describe(
      'Settings in JSON format for the source DocumentDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DocumentDB.html"> Using DocumentDB as a Target for Database Migration Service </a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
  'RedisSettings?': type(RedisSettingsSchema).and(
    type('unknown').describe('Settings in JSON format for the Redis target endpoint.'),
  ),
  'ExactSettings?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      '<p>If this attribute is Y, the current call to <code>ModifyEndpoint</code> replaces all existing endpoint settings with the exact settings that you specify in this call. If this attribute is N, the current call to <code>ModifyEndpoint</code> does two things: </p> <ul> <li> <p>It replaces any endpoint settings that already exist with new values, for settings with the same names.</p> </li> <li> <p>It creates new endpoint settings that you specify in the call, for settings with different names. </p> </li> </ul> <p>For example, if you call <code>create-endpoint ... --endpoint-settings \'{"a":1}\' ...</code>, the endpoint has the following endpoint settings: <code>\'{"a":1}\'</code>. If you then call <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' ...</code> for the same endpoint, the endpoint has the following settings: <code>\'{"a":1,"b":2}\'</code>. </p> <p>However, suppose that you follow this with a call to <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' --exact-settings ...</code> for that same endpoint again. Then the endpoint has the following settings: <code>\'{"b":2}\'</code>. All existing settings are replaced with the exact settings that you specify. </p>',
    ),
  ),
  'GcpMySQLSettings?': type(GcpMySQLSettingsSchema).and(
    type('unknown').describe('Settings in JSON format for the source GCP MySQL endpoint.'),
  ),
}).describe('<p/>')

export type ModifyEndpointMessage = typeof ModifyEndpointMessageSchema.infer

export const ModifyEventSubscriptionResponseSchema = type({
  'EventSubscription?': type(EventSubscriptionSchema).and(
    type('unknown').describe('The modified event subscription.'),
  ),
}).describe('<p/>')

export type ModifyEventSubscriptionResponse = typeof ModifyEventSubscriptionResponseSchema.infer

export const ModifyEventSubscriptionMessageSchema = type({
  SubscriptionName: type(StringSchema).and(
    type('unknown').describe('The name of the DMS event notification subscription to be modified.'),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
    ),
  ),
  'SourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The type of DMS resource that generates the events you want to subscribe to. </p> <p>Valid values: replication-instance | replication-task</p>',
    ),
  ),
  'EventCategories?': type(EventCategoriesListSchema).and(
    type('unknown').describe(
      ' A list of event categories for a source type that you want to subscribe to. Use the <code>DescribeEventCategories</code> action to see a list of event categories. ',
    ),
  ),
  'Enabled?': type(BooleanOptionalSchema).and(
    type('unknown').describe(' A Boolean value; set to <b>true</b> to activate the subscription. '),
  ),
}).describe('<p/>')

export type ModifyEventSubscriptionMessage = typeof ModifyEventSubscriptionMessageSchema.infer

export const ModifyReplicationInstanceResponseSchema = type({
  'ReplicationInstance?': type(ReplicationInstanceSchema).and(
    type('unknown').describe('The modified replication instance.'),
  ),
}).describe('<p/>')

export type ModifyReplicationInstanceResponse = typeof ModifyReplicationInstanceResponseSchema.infer

export const ModifyReplicationInstanceMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'AllocatedStorage?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The amount of storage (in gigabytes) to be allocated for the replication instance.',
    ),
  ),
  'ApplyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the changes should be applied immediately or during the next maintenance window.',
    ),
  ),
  'ReplicationInstanceClass?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
    ),
  ),
  'VpcSecurityGroupIds?': type(VpcSecurityGroupIdListSchema).and(
    type('unknown').describe(
      ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter does not result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>',
    ),
  ),
  'MultiAZ?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The engine version number of the replication instance.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
    ),
  ),
  'AllowMajorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates that major version upgrades are allowed. Changing this parameter does not result in an outage, and the change is asynchronously applied as soon as possible.</p> <p>This parameter must be set to <code>true</code> when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the replication instance's current version.</p>",
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "<p>A value that indicates that minor version upgrades are applied automatically to the replication instance during the maintenance window. Changing this parameter doesn't result in an outage, except in the case described following. The change is asynchronously applied as soon as possible. </p> <p>An outage does result if these factors apply: </p> <ul> <li> <p>This parameter is set to <code>true</code> during the maintenance window.</p> </li> <li> <p>A newer minor version is available. </p> </li> <li> <p>DMS has enabled automatic patching for the given engine version. </p> </li> </ul> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you modify a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you modify a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter.</p>",
    ),
  ),
  'ReplicationInstanceIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'The replication instance identifier. This parameter is stored as a lowercase string.',
    ),
  ),
  'NetworkType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
    ),
  ),
}).describe('<p/>')

export type ModifyReplicationInstanceMessage = typeof ModifyReplicationInstanceMessageSchema.infer

export const UpgradeDependencyFailureFaultSchema = type('unknown')

export type UpgradeDependencyFailureFault = typeof UpgradeDependencyFailureFaultSchema.infer

export const ModifyReplicationSubnetGroupResponseSchema = type({
  'ReplicationSubnetGroup?': type(ReplicationSubnetGroupSchema).and(
    type('unknown').describe('The modified replication subnet group.'),
  ),
}).describe('<p/>')

export type ModifyReplicationSubnetGroupResponse =
  typeof ModifyReplicationSubnetGroupResponseSchema.infer

export const ModifyReplicationSubnetGroupMessageSchema = type({
  ReplicationSubnetGroupIdentifier: type(StringSchema).and(
    type('unknown').describe('The name of the replication instance subnet group.'),
  ),
  'ReplicationSubnetGroupDescription?': type(StringSchema).and(
    type('unknown').describe('A description for the replication instance subnet group.'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('A list of subnet IDs.'),
  ),
}).describe('<p/>')

export type ModifyReplicationSubnetGroupMessage =
  typeof ModifyReplicationSubnetGroupMessageSchema.infer

export const SubnetAlreadyInUseSchema = type('unknown')

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUseSchema.infer

export const ModifyReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The replication task that was modified.'),
  ),
}).describe('<p/>')

export type ModifyReplicationTaskResponse = typeof ModifyReplicationTaskResponseSchema.infer

export const ModifyReplicationTaskMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
  ),
  'ReplicationTaskIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The replication task identifier.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  'MigrationType?': type(MigrationTypeValueSchema).and(
    type('unknown').describe(
      'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
    ),
  ),
  'TableMappings?': type(StringSchema).and(
    type('unknown').describe(
      'When using the CLI or boto3, provide the path of the JSON file that contains the table mappings. Precede the path with <code>file://</code>. For example, <code>--table-mappings file://mappingfile.json</code>. When working with the DMS API, provide the JSON as the parameter value. ',
    ),
  ),
  'ReplicationTaskSettings?': type(StringSchema).and(
    type('unknown').describe(
      'JSON file that contains settings for the task, such as task metadata settings.',
    ),
  ),
  'CdcStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
    ),
  ),
  'CdcStartPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
    ),
  ),
  'CdcStopPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
    ),
  ),
  'TaskData?': type(StringSchema).and(
    type('unknown').describe(
      'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
    ),
  ),
}).describe('<p/>')

export type ModifyReplicationTaskMessage = typeof ModifyReplicationTaskMessageSchema.infer

export const MoveReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The replication task that was moved.'),
  ),
}).describe('<p/>')

export type MoveReplicationTaskResponse = typeof MoveReplicationTaskResponseSchema.infer

export const MoveReplicationTaskMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that you want to move.'),
  ),
  TargetReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the replication instance where you want to move the task to.',
    ),
  ),
}).describe('<p/>')

export type MoveReplicationTaskMessage = typeof MoveReplicationTaskMessageSchema.infer

export const RebootReplicationInstanceResponseSchema = type({
  'ReplicationInstance?': type(ReplicationInstanceSchema).and(
    type('unknown').describe('The replication instance that is being rebooted. '),
  ),
})

export type RebootReplicationInstanceResponse = typeof RebootReplicationInstanceResponseSchema.infer

export const RebootReplicationInstanceMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  'ForceFailover?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "If this parameter is <code>true</code>, the reboot is conducted through a Multi-AZ failover. If the instance isn't configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
    ),
  ),
  'ForcePlannedFailover?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      "If this parameter is <code>true</code>, the reboot is conducted through a planned Multi-AZ failover where resources are released and cleaned up prior to conducting the failover. If the instance isn''t configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
    ),
  ),
})

export type RebootReplicationInstanceMessage = typeof RebootReplicationInstanceMessageSchema.infer

export const RefreshSchemasResponseSchema = type({
  'RefreshSchemasStatus?': type(RefreshSchemasStatusSchema).and(
    type('unknown').describe('The status of the refreshed schema.'),
  ),
}).describe('<p/>')

export type RefreshSchemasResponse = typeof RefreshSchemasResponseSchema.infer

export const RefreshSchemasMessageSchema = type({
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
}).describe('<p/>')

export type RefreshSchemasMessage = typeof RefreshSchemasMessageSchema.infer

export const ReloadTablesResponseSchema = type({
  'ReplicationTaskArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task. '),
  ),
})

export type ReloadTablesResponse = typeof ReloadTablesResponseSchema.infer

export const TableToReloadSchema = type({
  SchemaName: type(StringSchema).and(
    type('unknown').describe('The schema name of the table to be reloaded.'),
  ),
  TableName: type(StringSchema).and(
    type('unknown').describe('The table name of the table to be reloaded.'),
  ),
}).describe('Provides the name of the schema and table to be reloaded.')

export type TableToReload = typeof TableToReloadSchema.infer

export const TableListToReloadSchema = type(TableToReloadSchema).array()

export type TableListToReload = typeof TableListToReloadSchema.infer

export const ReloadOptionValueSchema = type("'data-reload' | 'validate-only'")

export type ReloadOptionValue = typeof ReloadOptionValueSchema.infer

export const ReloadTablesMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication task. '),
  ),
  TablesToReload: type(TableListToReloadSchema).and(
    type('unknown').describe('The name and schema of the table to be reloaded. '),
  ),
  'ReloadOption?': type(ReloadOptionValueSchema).and(
    type('unknown').describe(
      '<p>Options for reload. Specify <code>data-reload</code> to reload the data and re-validate it if validation is enabled. Specify <code>validate-only</code> to re-validate the table. This option applies only when validation is enabled for the task. </p> <p>Valid values: data-reload, validate-only</p> <p>Default value is data-reload.</p>',
    ),
  ),
})

export type ReloadTablesMessage = typeof ReloadTablesMessageSchema.infer

export const RemoveTagsFromResourceResponseSchema = type({}).describe('<p/>')

export type RemoveTagsFromResourceResponse = typeof RemoveTagsFromResourceResponseSchema.infer

export const KeyListSchema = type(StringSchema).array()

export type KeyList = typeof KeyListSchema.infer

export const RemoveTagsFromResourceMessageSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe(
      'An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon Resource Name (ARN).',
    ),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe('The tag key (name) of the tag to be removed.'),
  ),
}).describe('Removes one or more tags from an DMS resource.')

export type RemoveTagsFromResourceMessage = typeof RemoveTagsFromResourceMessageSchema.infer

export const RunFleetAdvisorLsaAnalysisResponseSchema = type({
  'LsaAnalysisId?': type(StringSchema).and(
    type('unknown').describe('The ID of the LSA analysis run.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the LSA analysis, for example <code>COMPLETED</code>.'),
  ),
})

export type RunFleetAdvisorLsaAnalysisResponse =
  typeof RunFleetAdvisorLsaAnalysisResponseSchema.infer

export const StartRecommendationsRequestSchema = type({
  DatabaseId: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the source database to analyze and provide recommendations for.',
    ),
  ),
  Settings: type(RecommendationSettingsSchema).and(
    type('unknown').describe(
      'The settings in JSON format that Fleet Advisor uses to determine target engine recommendations. These parameters include target instance sizing and availability and durability settings. For target instance sizing, Fleet Advisor supports the following two options: total capacity and resource utilization. For availability and durability, Fleet Advisor supports the following two options: production (Multi-AZ deployments) and Dev/Test (Single-AZ deployments).',
    ),
  ),
})

export type StartRecommendationsRequest = typeof StartRecommendationsRequestSchema.infer

export const StartReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The replication task started.'),
  ),
}).describe('<p/>')

export type StartReplicationTaskResponse = typeof StartReplicationTaskResponseSchema.infer

export const StartReplicationTaskTypeValueSchema = type(
  "'start-replication' | 'resume-processing' | 'reload-target'",
)

export type StartReplicationTaskTypeValue = typeof StartReplicationTaskTypeValueSchema.infer

export const StartReplicationTaskMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the replication task to be started.',
    ),
  ),
  StartReplicationTaskType: type(StartReplicationTaskTypeValueSchema).and(
    type('unknown').describe(
      "<p>The type of replication task to start.</p> <p>When the migration type is <code>full-load</code> or <code>full-load-and-cdc</code>, the only valid value for the first run of the task is <code>start-replication</code>. This option will start the migration.</p> <p>You can also use <a>ReloadTables</a> to reload specific tables that failed during migration instead of restarting the task.</p> <p>The <code>resume-processing</code> option isn't applicable for a full-load task, because you can't resume partially loaded tables during the full load phase.</p> <p>For a <code>full-load-and-cdc</code> task, DMS migrates table data, and then applies data changes that occur on the source. To load all the tables again, and start capturing source changes, use <code>reload-target</code>. Otherwise use <code>resume-processing</code>, to replicate the changes from the last stop position.</p>",
    ),
  ),
  'CdcStartTime?': type(TStampSchema).and(
    type('unknown').describe(
      '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
    ),
  ),
  'CdcStartPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
    ),
  ),
  'CdcStopPosition?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
    ),
  ),
}).describe('<p/>')

export type StartReplicationTaskMessage = typeof StartReplicationTaskMessageSchema.infer

export const StartReplicationTaskAssessmentResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe(' The assessed replication task. '),
  ),
}).describe('<p/>')

export type StartReplicationTaskAssessmentResponse =
  typeof StartReplicationTaskAssessmentResponseSchema.infer

export const StartReplicationTaskAssessmentMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the replication task. '),
  ),
}).describe('<p/>')

export type StartReplicationTaskAssessmentMessage =
  typeof StartReplicationTaskAssessmentMessageSchema.infer

export const StartReplicationTaskAssessmentRunResponseSchema = type({
  'ReplicationTaskAssessmentRun?': type(ReplicationTaskAssessmentRunSchema).and(
    type('unknown').describe('The premigration assessment run that was started.'),
  ),
}).describe('<p/>')

export type StartReplicationTaskAssessmentRunResponse =
  typeof StartReplicationTaskAssessmentRunResponseSchema.infer

export const IncludeTestListSchema = type(StringSchema).array()

export type IncludeTestList = typeof IncludeTestListSchema.infer

export const ExcludeTestListSchema = type(StringSchema).array()

export type ExcludeTestList = typeof ExcludeTestListSchema.infer

export const StartReplicationTaskAssessmentRunMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the migration task associated with the premigration assessment run that you want to start.',
    ),
  ),
  ServiceAccessRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'ARN of the service role needed to start the assessment run. The role must allow the <code>iam:PassRole</code> action.',
    ),
  ),
  ResultLocationBucket: type(StringSchema).and(
    type('unknown').describe(
      'Amazon S3 bucket where you want DMS to store the results of this assessment run.',
    ),
  ),
  'ResultLocationFolder?': type(StringSchema).and(
    type('unknown').describe(
      'Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment run.',
    ),
  ),
  'ResultEncryptionMode?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Encryption mode that you can specify to encrypt the results of this assessment run. If you don\'t specify this request parameter, DMS stores the assessment run results without encryption. You can specify one of the options following:</p> <ul> <li> <p> <code>"SSE_S3"</code> – The server-side encryption provided as a default by Amazon S3.</p> </li> <li> <p> <code>"SSE_KMS"</code> – Key Management Service (KMS) encryption. This encryption can use either a custom KMS encryption key that you specify or the default KMS encryption key that DMS provides.</p> </li> </ul>',
    ),
  ),
  'ResultKmsKeyArn?': type(StringSchema).and(
    type('unknown').describe(
      'ARN of a custom KMS encryption key that you specify when you set <code>ResultEncryptionMode</code> to <code>"SSE_KMS</code>".',
    ),
  ),
  AssessmentRunName: type(StringSchema).and(
    type('unknown').describe('Unique name to identify the assessment run.'),
  ),
  'IncludeOnly?': type(IncludeTestListSchema).and(
    type('unknown').describe(
      "<p>Space-separated list of names for specific individual assessments that you want to include. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>IncludeOnly</code> if you also set a value for <code>Exclude</code> in the API operation. </p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
    ),
  ),
  'Exclude?': type(ExcludeTestListSchema).and(
    type('unknown').describe(
      "<p>Space-separated list of names for specific individual assessments that you want to exclude. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>Exclude</code> if you also set a value for <code>IncludeOnly</code> in the API operation.</p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
    ),
  ),
}).describe('<p/>')

export type StartReplicationTaskAssessmentRunMessage =
  typeof StartReplicationTaskAssessmentRunMessageSchema.infer

export const KMSFaultSchema = type('unknown')

export type KMSFault = typeof KMSFaultSchema.infer

export const StopReplicationTaskResponseSchema = type({
  'ReplicationTask?': type(ReplicationTaskSchema).and(
    type('unknown').describe('The replication task stopped.'),
  ),
}).describe('<p/>')

export type StopReplicationTaskResponse = typeof StopReplicationTaskResponseSchema.infer

export const StopReplicationTaskMessageSchema = type({
  ReplicationTaskArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name(ARN) of the replication task to be stopped.',
    ),
  ),
}).describe('<p/>')

export type StopReplicationTaskMessage = typeof StopReplicationTaskMessageSchema.infer

export const TestConnectionResponseSchema = type({
  'Connection?': type(ConnectionSchema).and(type('unknown').describe('The connection tested.')),
}).describe('<p/>')

export type TestConnectionResponse = typeof TestConnectionResponseSchema.infer

export const TestConnectionMessageSchema = type({
  ReplicationInstanceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
  ),
  EndpointArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
    ),
  ),
}).describe('<p/>')

export type TestConnectionMessage = typeof TestConnectionMessageSchema.infer

export const UpdateSubscriptionsToEventBridgeResponseSchema = type({
  'Result?': type(StringSchema).and(
    type('unknown').describe(
      'A string that indicates how many event subscriptions were migrated and how many remain to be migrated.',
    ),
  ),
}).describe('<p/>')

export type UpdateSubscriptionsToEventBridgeResponse =
  typeof UpdateSubscriptionsToEventBridgeResponseSchema.infer

export const UpdateSubscriptionsToEventBridgeMessageSchema = type({
  'ForceMove?': type(BooleanOptionalSchema).and(
    type('unknown').describe(
      'When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no matter what your replication instance version is. If not set or set to false, this operation runs only when all your replication instances are from DMS version 3.4.6 or higher. ',
    ),
  ),
}).describe('<p/>')

export type UpdateSubscriptionsToEventBridgeMessage =
  typeof UpdateSubscriptionsToEventBridgeMessageSchema.infer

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

export const postXAmzTargetAmazonDMSv20160101AddTagsToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.AddTagsToResource'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToResourceMessageSchema['~standard'] },
  response: { '~standard': AddTagsToResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ApplyPendingMaintenanceAction'",
    })['~standard'],
  },
  json: { '~standard': ApplyPendingMaintenanceActionMessageSchema['~standard'] },
  response: { '~standard': ApplyPendingMaintenanceActionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101BatchStartRecommendationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.BatchStartRecommendations'",
    })['~standard'],
  },
  json: { '~standard': BatchStartRecommendationsRequestSchema['~standard'] },
  response: { '~standard': BatchStartRecommendationsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'",
      })['~standard'],
    },
    json: { '~standard': CancelReplicationTaskAssessmentRunMessageSchema['~standard'] },
    response: { '~standard': CancelReplicationTaskAssessmentRunResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101CreateEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateEndpoint'",
    })['~standard'],
  },
  json: { '~standard': CreateEndpointMessageSchema['~standard'] },
  response: { '~standard': CreateEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CreateEventSubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateEventSubscription'",
    })['~standard'],
  },
  json: { '~standard': CreateEventSubscriptionMessageSchema['~standard'] },
  response: { '~standard': CreateEventSubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateFleetAdvisorCollector'",
    })['~standard'],
  },
  json: { '~standard': CreateFleetAdvisorCollectorRequestSchema['~standard'] },
  response: { '~standard': CreateFleetAdvisorCollectorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateReplicationInstance'",
    })['~standard'],
  },
  json: { '~standard': CreateReplicationInstanceMessageSchema['~standard'] },
  response: { '~standard': CreateReplicationInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateReplicationSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateReplicationSubnetGroupMessageSchema['~standard'] },
  response: { '~standard': CreateReplicationSubnetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.CreateReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': CreateReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': CreateReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteCertificate'",
    })['~standard'],
  },
  json: { '~standard': DeleteCertificateMessageSchema['~standard'] },
  response: { '~standard': DeleteCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteConnection'",
    })['~standard'],
  },
  json: { '~standard': DeleteConnectionMessageSchema['~standard'] },
  response: { '~standard': DeleteConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteEndpoint'",
    })['~standard'],
  },
  json: { '~standard': DeleteEndpointMessageSchema['~standard'] },
  response: { '~standard': DeleteEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteEventSubscription'",
    })['~standard'],
  },
  json: { '~standard': DeleteEventSubscriptionMessageSchema['~standard'] },
  response: { '~standard': DeleteEventSubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteFleetAdvisorCollector'",
    })['~standard'],
  },
  json: { '~standard': DeleteCollectorRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteFleetAdvisorDatabases'",
    })['~standard'],
  },
  json: { '~standard': DeleteFleetAdvisorDatabasesRequestSchema['~standard'] },
  response: { '~standard': DeleteFleetAdvisorDatabasesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationInstance'",
    })['~standard'],
  },
  json: { '~standard': DeleteReplicationInstanceMessageSchema['~standard'] },
  response: { '~standard': DeleteReplicationInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteReplicationSubnetGroupMessageSchema['~standard'] },
  response: { '~standard': DeleteReplicationSubnetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': DeleteReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': DeleteReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'",
      })['~standard'],
    },
    json: { '~standard': DeleteReplicationTaskAssessmentRunMessageSchema['~standard'] },
    response: { '~standard': DeleteReplicationTaskAssessmentRunResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeAccountAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeAccountAttributes'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountAttributesMessageSchema['~standard'] },
  response: { '~standard': DescribeAccountAttributesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeApplicableIndividualAssessments'",
      })['~standard'],
    },
    json: { '~standard': DescribeApplicableIndividualAssessmentsMessageSchema['~standard'] },
    response: { '~standard': DescribeApplicableIndividualAssessmentsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeCertificatesHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeCertificates'",
    })['~standard'],
  },
  json: { '~standard': DescribeCertificatesMessageSchema['~standard'] },
  response: { '~standard': DescribeCertificatesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeConnectionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeConnections'",
    })['~standard'],
  },
  json: { '~standard': DescribeConnectionsMessageSchema['~standard'] },
  response: { '~standard': DescribeConnectionsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpointSettings'",
    })['~standard'],
  },
  json: { '~standard': DescribeEndpointSettingsMessageSchema['~standard'] },
  response: { '~standard': DescribeEndpointSettingsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypesHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpointTypes'",
    })['~standard'],
  },
  json: { '~standard': DescribeEndpointTypesMessageSchema['~standard'] },
  response: { '~standard': DescribeEndpointTypesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpoints'",
    })['~standard'],
  },
  json: { '~standard': DescribeEndpointsMessageSchema['~standard'] },
  response: { '~standard': DescribeEndpointsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventCategoriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEventCategories'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventCategoriesMessageSchema['~standard'] },
  response: { '~standard': DescribeEventCategoriesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEventSubscriptions'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventSubscriptionsMessageSchema['~standard'] },
  response: { '~standard': DescribeEventSubscriptionsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeEvents'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventsMessageSchema['~standard'] },
  response: { '~standard': DescribeEventsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorCollectors'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetAdvisorCollectorsRequestSchema['~standard'] },
  response: { '~standard': DescribeFleetAdvisorCollectorsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorDatabases'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetAdvisorDatabasesRequestSchema['~standard'] },
  response: { '~standard': DescribeFleetAdvisorDatabasesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'",
      })['~standard'],
    },
    json: { '~standard': DescribeFleetAdvisorLsaAnalysisRequestSchema['~standard'] },
    response: { '~standard': DescribeFleetAdvisorLsaAnalysisResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'",
      })['~standard'],
    },
    json: { '~standard': DescribeFleetAdvisorSchemaObjectSummaryRequestSchema['~standard'] },
    response: { '~standard': DescribeFleetAdvisorSchemaObjectSummaryResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeFleetAdvisorSchemas'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetAdvisorSchemasRequestSchema['~standard'] },
  response: { '~standard': DescribeFleetAdvisorSchemasResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeOrderableReplicationInstances'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrderableReplicationInstancesMessageSchema['~standard'] },
    response: { '~standard': DescribeOrderableReplicationInstancesResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribePendingMaintenanceActions'",
      })['~standard'],
    },
    json: { '~standard': DescribePendingMaintenanceActionsMessageSchema['~standard'] },
    response: { '~standard': DescribePendingMaintenanceActionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeRecommendationLimitations'",
      })['~standard'],
    },
    json: { '~standard': DescribeRecommendationLimitationsRequestSchema['~standard'] },
    response: { '~standard': DescribeRecommendationLimitationsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeRecommendations'",
    })['~standard'],
  },
  json: { '~standard': DescribeRecommendationsRequestSchema['~standard'] },
  response: { '~standard': DescribeRecommendationsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeRefreshSchemasStatus'",
    })['~standard'],
  },
  json: { '~standard': DescribeRefreshSchemasStatusMessageSchema['~standard'] },
  response: { '~standard': DescribeRefreshSchemasStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'",
      })['~standard'],
    },
    json: { '~standard': DescribeReplicationInstanceTaskLogsMessageSchema['~standard'] },
    response: { '~standard': DescribeReplicationInstanceTaskLogsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationInstances'",
    })['~standard'],
  },
  json: { '~standard': DescribeReplicationInstancesMessageSchema['~standard'] },
  response: { '~standard': DescribeReplicationInstancesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationSubnetGroups'",
      })['~standard'],
    },
    json: { '~standard': DescribeReplicationSubnetGroupsMessageSchema['~standard'] },
    response: { '~standard': DescribeReplicationSubnetGroupsResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'",
      })['~standard'],
    },
    json: { '~standard': DescribeReplicationTaskAssessmentResultsMessageSchema['~standard'] },
    response: { '~standard': DescribeReplicationTaskAssessmentResultsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'",
      })['~standard'],
    },
    json: { '~standard': DescribeReplicationTaskAssessmentRunsMessageSchema['~standard'] },
    response: { '~standard': DescribeReplicationTaskAssessmentRunsResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'",
      })['~standard'],
    },
    json: { '~standard': DescribeReplicationTaskIndividualAssessmentsMessageSchema['~standard'] },
    response: {
      '~standard': DescribeReplicationTaskIndividualAssessmentsResponseSchema['~standard'],
    },
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTasksHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeReplicationTasks'",
    })['~standard'],
  },
  json: { '~standard': DescribeReplicationTasksMessageSchema['~standard'] },
  response: { '~standard': DescribeReplicationTasksResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeSchemasHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeSchemas'",
    })['~standard'],
  },
  json: { '~standard': DescribeSchemasMessageSchema['~standard'] },
  response: { '~standard': DescribeSchemasResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101DescribeTableStatisticsHandler = defineHandler({
  query: { '~standard': type({ 'MaxRecords?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeTableStatistics'",
    })['~standard'],
  },
  json: { '~standard': DescribeTableStatisticsMessageSchema['~standard'] },
  response: { '~standard': DescribeTableStatisticsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ImportCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ImportCertificate'",
    })['~standard'],
  },
  json: { '~standard': ImportCertificateMessageSchema['~standard'] },
  response: { '~standard': ImportCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceMessageSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ModifyEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ModifyEndpoint'",
    })['~standard'],
  },
  json: { '~standard': ModifyEndpointMessageSchema['~standard'] },
  response: { '~standard': ModifyEndpointResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ModifyEventSubscription'",
    })['~standard'],
  },
  json: { '~standard': ModifyEventSubscriptionMessageSchema['~standard'] },
  response: { '~standard': ModifyEventSubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ModifyReplicationInstance'",
    })['~standard'],
  },
  json: { '~standard': ModifyReplicationInstanceMessageSchema['~standard'] },
  response: { '~standard': ModifyReplicationInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ModifyReplicationSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': ModifyReplicationSubnetGroupMessageSchema['~standard'] },
  response: { '~standard': ModifyReplicationSubnetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ModifyReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': ModifyReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': ModifyReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101MoveReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.MoveReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': MoveReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': MoveReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101RebootReplicationInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RebootReplicationInstance'",
    })['~standard'],
  },
  json: { '~standard': RebootReplicationInstanceMessageSchema['~standard'] },
  response: { '~standard': RebootReplicationInstanceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101RefreshSchemasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RefreshSchemas'",
    })['~standard'],
  },
  json: { '~standard': RefreshSchemasMessageSchema['~standard'] },
  response: { '~standard': RefreshSchemasResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101ReloadTablesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.ReloadTables'",
    })['~standard'],
  },
  json: { '~standard': ReloadTablesMessageSchema['~standard'] },
  response: { '~standard': ReloadTablesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RemoveTagsFromResource'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromResourceMessageSchema['~standard'] },
  response: { '~standard': RemoveTagsFromResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'",
    })['~standard'],
  },
  response: { '~standard': RunFleetAdvisorLsaAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101StartRecommendationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.StartRecommendations'",
    })['~standard'],
  },
  json: { '~standard': StartRecommendationsRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.StartReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': StartReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': StartReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.StartReplicationTaskAssessment'",
    })['~standard'],
  },
  json: { '~standard': StartReplicationTaskAssessmentMessageSchema['~standard'] },
  response: { '~standard': StartReplicationTaskAssessmentResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.StartReplicationTaskAssessmentRun'",
      })['~standard'],
    },
    json: { '~standard': StartReplicationTaskAssessmentRunMessageSchema['~standard'] },
    response: { '~standard': StartReplicationTaskAssessmentRunResponseSchema['~standard'] },
  })

export const postXAmzTargetAmazonDMSv20160101StopReplicationTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.StopReplicationTask'",
    })['~standard'],
  },
  json: { '~standard': StopReplicationTaskMessageSchema['~standard'] },
  response: { '~standard': StopReplicationTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101TestConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.TestConnection'",
    })['~standard'],
  },
  json: { '~standard': TestConnectionMessageSchema['~standard'] },
  response: { '~standard': TestConnectionResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'",
      })['~standard'],
    },
    json: { '~standard': UpdateSubscriptionsToEventBridgeMessageSchema['~standard'] },
    response: { '~standard': UpdateSubscriptionsToEventBridgeResponseSchema['~standard'] },
  })
