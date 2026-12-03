import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddTagsToResourceResponseSchema = z
  .object({})
  .meta({ description: '<p/>', examples: [{}] })

export type AddTagsToResourceResponse = z.infer<typeof AddTagsToResourceResponseSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A key is the required name of the tag. The string value can be 1-128 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A value is the optional value of the tag. The string value can be 1-256 Unicode characters in length and can't be prefixed with \"aws:\" or \"dms:\". The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) string that uniquely identifies the resource for which the tag is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A user-defined key-value pair that describes metadata added to an DMS resource and that is used by operations such as the following:</p> <ul> <li> <p> <code>AddTagsToResource</code> </p> </li> <li> <p> <code>ListTagsForResource</code> </p> </li> <li> <p> <code>RemoveTagsFromResource</code> </p> </li> </ul>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsToResourceMessageSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the DMS resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN).</p> <p>For DMS, you can tag a replication instance, an endpoint, or a replication task.</p>',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'One or more tags to be assigned to the resource.' }),
    ),
  })
  .meta({ description: 'Associates a set of tags with an DMS resource.' })

export type AddTagsToResourceMessage = z.infer<typeof AddTagsToResourceMessageSchema>

export const ResourceNotFoundFaultSchema = z.any()

export type ResourceNotFoundFault = z.infer<typeof ResourceNotFoundFaultSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const PendingMaintenanceActionSchema = z
  .object({
    Action: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of pending maintenance action that is available for the resource.',
          }),
      )
      .exactOptional(),
    AutoAppliedAfterDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date of the maintenance window when the action is to be applied. The maintenance action is applied to the resource during its first maintenance window after this date. If this date is specified, any <code>next-maintenance</code> opt-in requests are ignored.',
          }),
      )
      .exactOptional(),
    ForcedApplyDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the maintenance action will be automatically applied. The maintenance action is applied to the resource on this date regardless of the maintenance window for the resource. If this date is specified, any <code>immediate</code> opt-in requests are ignored.',
          }),
      )
      .exactOptional(),
    OptInStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The type of opt-in request that has been received for the resource.',
          }),
      )
      .exactOptional(),
    CurrentApplyDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The effective date when the pending maintenance action will be applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API operation, and also the <code>AutoAppliedAfterDate</code> and <code>ForcedApplyDate</code> parameter values. This value is blank if an opt-in request has not been received and nothing has been specified for <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A description providing more detail about the maintenance action.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a maintenance action pending for an DMS resource, including when and how it will be applied. This data type is a response element to the <code>DescribePendingMaintenanceActions</code> operation.',
  })

export type PendingMaintenanceAction = z.infer<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = z.array(PendingMaintenanceActionSchema)

export type PendingMaintenanceActionDetails = z.infer<typeof PendingMaintenanceActionDetailsSchema>

export const ResourcePendingMaintenanceActionsSchema = z
  .object({
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.AWS.ARN.html"> Constructing an Amazon Resource Name (ARN) for DMS</a> in the DMS documentation.',
          }),
      )
      .exactOptional(),
    PendingMaintenanceActionDetails: z
      .intersection(
        PendingMaintenanceActionDetailsSchema,
        z.any().meta({ description: 'Detailed information about the pending maintenance action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies an DMS resource and any pending actions for it.' })

export type ResourcePendingMaintenanceActions = z.infer<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResponseSchema = z
  .object({
    ResourcePendingMaintenanceActions: z
      .intersection(
        ResourcePendingMaintenanceActionsSchema,
        z
          .any()
          .meta({
            description: 'The DMS resource that the pending maintenance action will be applied to.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ApplyPendingMaintenanceActionResponse = z.infer<
  typeof ApplyPendingMaintenanceActionResponseSchema
>

export const ApplyPendingMaintenanceActionMessageSchema = z
  .object({
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to.',
        }),
    ),
    ApplyAction: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>os-upgrade</code>, <code>system-update</code>, <code>db-upgrade</code> </p>',
        }),
    ),
    OptInType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo an opt-in request of type <code>immediate</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type ApplyPendingMaintenanceActionMessage = z.infer<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const BatchStartRecommendationsErrorEntrySchema = z
  .object({
    DatabaseId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the source database.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The information about the error.' }))
      .exactOptional(),
    Code: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The code of an error that occurred during the analysis of the source database.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the errors that occurred during the analysis of the source database.',
  })

export type BatchStartRecommendationsErrorEntry = z.infer<
  typeof BatchStartRecommendationsErrorEntrySchema
>

export const BatchStartRecommendationsErrorEntryListSchema = z.array(
  BatchStartRecommendationsErrorEntrySchema,
)

export type BatchStartRecommendationsErrorEntryList = z.infer<
  typeof BatchStartRecommendationsErrorEntryListSchema
>

export const BatchStartRecommendationsResponseSchema = z.object({
  ErrorEntries: z
    .intersection(
      BatchStartRecommendationsErrorEntryListSchema,
      z
        .any()
        .meta({
          description: 'A list with error details about the analysis of each source database.',
        }),
    )
    .exactOptional(),
})

export type BatchStartRecommendationsResponse = z.infer<
  typeof BatchStartRecommendationsResponseSchema
>

export const RecommendationSettingsSchema = z
  .object({
    InstanceSizingType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The size of your target instance. Fleet Advisor calculates this value based on your data collection type, such as total capacity and resource utilization. Valid values include <code>"total-capacity"</code> and <code>"utilization"</code>.',
        }),
    ),
    WorkloadType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The deployment option for your target engine. For production databases, Fleet Advisor chooses Multi-AZ deployment. For development or test databases, Fleet Advisor chooses Single-AZ deployment. Valid values include <code>"development"</code> and <code>"production"</code>.',
        }),
    ),
  })
  .meta({ description: 'Provides information about the required target engine settings.' })

export type RecommendationSettings = z.infer<typeof RecommendationSettingsSchema>

export const StartRecommendationsRequestEntrySchema = z
  .object({
    DatabaseId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the source database.' }),
    ),
    Settings: z.intersection(
      RecommendationSettingsSchema,
      z.any().meta({ description: 'The required target engine settings.' }),
    ),
  })
  .meta({
    description:
      'Provides information about the source database to analyze and provide target recommendations according to the specified requirements.',
  })

export type StartRecommendationsRequestEntry = z.infer<
  typeof StartRecommendationsRequestEntrySchema
>

export const StartRecommendationsRequestEntryListSchema = z.array(
  StartRecommendationsRequestEntrySchema,
)

export type StartRecommendationsRequestEntryList = z.infer<
  typeof StartRecommendationsRequestEntryListSchema
>

export const BatchStartRecommendationsRequestSchema = z.object({
  Data: z
    .intersection(
      StartRecommendationsRequestEntryListSchema,
      z
        .any()
        .meta({
          description:
            'Provides information about source databases to analyze. After this analysis, Fleet Advisor recommends target engines for each source database.',
        }),
    )
    .exactOptional(),
})

export type BatchStartRecommendationsRequest = z.infer<
  typeof BatchStartRecommendationsRequestSchema
>

export const InvalidResourceStateFaultSchema = z.any()

export type InvalidResourceStateFault = z.infer<typeof InvalidResourceStateFaultSchema>

export const AccessDeniedFaultSchema = z.any()

export type AccessDeniedFault = z.infer<typeof AccessDeniedFaultSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ReplicationTaskAssessmentRunProgressSchema = z
  .object({
    IndividualAssessmentCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of individual assessments that are specified to run.' }),
      )
      .exactOptional(),
    IndividualAssessmentCompletedCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of individual assessments that have completed, successfully or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The progress values reported by the <code>AssessmentProgress</code> response element.',
  })

export type ReplicationTaskAssessmentRunProgress = z.infer<
  typeof ReplicationTaskAssessmentRunProgressSchema
>

export const ReplicationTaskAssessmentRunSchema = z
  .object({
    ReplicationTaskAssessmentRunArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of this assessment run.' }),
      )
      .exactOptional(),
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the migration task associated with this premigration assessment run.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Assessment run status. </p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelling"</code> – The assessment run was canceled by the <code>CancelReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"deleting"</code> – The assessment run was deleted by the <code>DeleteReplicationTaskAssessmentRun</code> operation.</p> </li> <li> <p> <code>"failed"</code> – At least one individual assessment completed with a <code>failed</code> status.</p> </li> <li> <p> <code>"error-provisioning"</code> – An internal error occurred while resources were provisioned (during <code>provisioning</code> status).</p> </li> <li> <p> <code>"error-executing"</code> – An internal error occurred while individual assessments ran (during <code>running</code> status).</p> </li> <li> <p> <code>"invalid state"</code> – The assessment run is in an unknown state.</p> </li> <li> <p> <code>"passed"</code> – All individual assessments have completed, and none has a <code>failed</code> status.</p> </li> <li> <p> <code>"provisioning"</code> – Resources required to run individual assessments are being provisioned.</p> </li> <li> <p> <code>"running"</code> – Individual assessments are being run.</p> </li> <li> <p> <code>"starting"</code> – The assessment run is starting, but resources are not yet being provisioned for individual assessments.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReplicationTaskAssessmentRunCreationDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Date on which the assessment run was created using the <code>StartReplicationTaskAssessmentRun</code> operation.',
          }),
      )
      .exactOptional(),
    AssessmentProgress: z
      .intersection(
        ReplicationTaskAssessmentRunProgressSchema,
        z
          .any()
          .meta({
            description:
              'Indication of the completion progress for the individual assessments specified to run.',
          }),
      )
      .exactOptional(),
    LastFailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Last message generated by an individual assessment failure.' }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the service role used to start the assessment run using the <code>StartReplicationTaskAssessmentRun</code> operation. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    ResultLocationBucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Amazon S3 bucket where DMS stores the results of this assessment run.',
          }),
      )
      .exactOptional(),
    ResultLocationFolder: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Folder in an Amazon S3 bucket where DMS stores the results of this assessment run.',
          }),
      )
      .exactOptional(),
    ResultEncryptionMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Encryption mode used to encrypt the assessment run results.' }),
      )
      .exactOptional(),
    ResultKmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the KMS encryption key used to encrypt the assessment run results.',
          }),
      )
      .exactOptional(),
    AssessmentRunName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique name of the assessment run.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides information that describes a premigration assessment run that you have started using the <code>StartReplicationTaskAssessmentRun</code> operation.</p> <p>Some of the information appears based on other operations that can return the <code>ReplicationTaskAssessmentRun</code> object.</p>',
  })

export type ReplicationTaskAssessmentRun = z.infer<typeof ReplicationTaskAssessmentRunSchema>

export const CancelReplicationTaskAssessmentRunResponseSchema = z
  .object({
    ReplicationTaskAssessmentRun: z
      .intersection(
        ReplicationTaskAssessmentRunSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ReplicationTaskAssessmentRun</code> object for the canceled assessment run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CancelReplicationTaskAssessmentRunResponse = z.infer<
  typeof CancelReplicationTaskAssessmentRunResponseSchema
>

export const CancelReplicationTaskAssessmentRunMessageSchema = z
  .object({
    ReplicationTaskAssessmentRunArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the premigration assessment run to be canceled.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type CancelReplicationTaskAssessmentRunMessage = z.infer<
  typeof CancelReplicationTaskAssessmentRunMessageSchema
>

export const ReplicationEndpointTypeValueSchema = z.enum(['source', 'target'])

export type ReplicationEndpointTypeValue = z.infer<typeof ReplicationEndpointTypeValueSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const DmsSslModeValueSchema = z.enum(['none', 'require', 'verify-ca', 'verify-full'])

export type DmsSslModeValue = z.infer<typeof DmsSslModeValueSchema>

export const DynamoDbSettingsSchema = z
  .object({
    ServiceAccessRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to define an Amazon DynamoDB target endpoint.',
  })

export type DynamoDbSettings = z.infer<typeof DynamoDbSettingsSchema>

export const CompressionTypeValueSchema = z.enum(['none', 'gzip'])

export type CompressionTypeValue = z.infer<typeof CompressionTypeValueSchema>

export const EncryptionModeValueSchema = z.enum(['sse-s3', 'sse-kms'])

export type EncryptionModeValue = z.infer<typeof EncryptionModeValueSchema>

export const DataFormatValueSchema = z.enum(['csv', 'parquet'])

export type DataFormatValue = z.infer<typeof DataFormatValueSchema>

export const EncodingTypeValueSchema = z.enum(['plain', 'plain-dictionary', 'rle-dictionary'])

export type EncodingTypeValue = z.infer<typeof EncodingTypeValueSchema>

export const ParquetVersionValueSchema = z.enum(['parquet-1-0', 'parquet-2-0'])

export type ParquetVersionValue = z.infer<typeof ParquetVersionValueSchema>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptional = z.infer<typeof BooleanOptionalSchema>

export const DatePartitionSequenceValueSchema = z.enum([
  'YYYYMMDD',
  'YYYYMMDDHH',
  'YYYYMM',
  'MMYYYYDD',
  'DDMMYYYY',
])

export type DatePartitionSequenceValue = z.infer<typeof DatePartitionSequenceValueSchema>

export const DatePartitionDelimiterValueSchema = z.enum(['SLASH', 'UNDERSCORE', 'DASH', 'NONE'])

export type DatePartitionDelimiterValue = z.infer<typeof DatePartitionDelimiterValueSchema>

export const CannedAclForObjectsValueSchema = z.enum([
  'none',
  'private',
  'public-read',
  'public-read-write',
  'authenticated-read',
  'aws-exec-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type CannedAclForObjectsValue = z.infer<typeof CannedAclForObjectsValueSchema>

export const S3SettingsSchema = z
  .object({
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action. It is a required parameter that enables DMS to write and read objects from an S3 bucket.',
          }),
      )
      .exactOptional(),
    ExternalTableDefinition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' Specifies how tables are defined in the S3 source files only. ' }),
      )
      .exactOptional(),
    CsvRowDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The delimiter used to separate rows in the .csv file for both source and target. The default is a carriage return (<code>\\n</code>). ',
          }),
      )
      .exactOptional(),
    CsvDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The delimiter used to separate columns in the .csv file for both source and target. The default is a comma. ',
          }),
      )
      .exactOptional(),
    BucketFolder: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " An optional parameter to set a folder name in the S3 bucket. If provided, tables are created in the path <code> <i>bucketFolder</i>/<i>schema_name</i>/<i>table_name</i>/</code>. If this parameter isn't specified, then the path used is <code> <i>schema_name</i>/<i>table_name</i>/</code>. ",
          }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(StringSchema, z.any().meta({ description: ' The name of the S3 bucket. ' }))
      .exactOptional(),
    CompressionType: z
      .intersection(
        CompressionTypeValueSchema,
        z
          .any()
          .meta({
            description:
              "An optional parameter to use GZIP to compress the target files. Set to GZIP to compress the target files. Either set this parameter to NONE (the default) or don't use it to leave the files uncompressed. This parameter applies to both .csv and .parquet file formats. ",
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, you need an Identity and Access Management (IAM) role with permission to allow <code>"arn:aws:s3:::dms-*"</code> to use the following actions:</p> <ul> <li> <p> <code>s3:CreateBucket</code> </p> </li> <li> <p> <code>s3:ListBucket</code> </p> </li> <li> <p> <code>s3:DeleteBucket</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:GetObject</code> </p> </li> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:DeleteObject</code> </p> </li> <li> <p> <code>s3:GetObjectVersion</code> </p> </li> <li> <p> <code>s3:GetBucketPolicy</code> </p> </li> <li> <p> <code>s3:PutBucketPolicy</code> </p> </li> <li> <p> <code>s3:DeleteBucketPolicy</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ServerSideEncryptionKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide the KMS key ID. The key that you use needs an attached policy that enables Identity and Access Management (IAM) user permissions and allows use of the key.</p> <p>Here is a CLI example: <code>aws dms create-endpoint --endpoint-identifier <i>value</i> --endpoint-type target --engine-name s3 --s3-settings ServiceAccessRoleArn=<i>value</i>,BucketFolder=<i>value</i>,BucketName=<i>value</i>,EncryptionMode=SSE_KMS,ServerSideEncryptionKmsKeyId=<i>value</i> </code> </p>',
          }),
      )
      .exactOptional(),
    DataFormat: z
      .intersection(
        DataFormatValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The format of the data that you want to use for output. You can choose one of the following: </p> <ul> <li> <p> <code>csv</code> : This is a row-based file format with comma-separated values (.csv). </p> </li> <li> <p> <code>parquet</code> : Apache Parquet (.parquet) is a columnar storage file format that features efficient compression and provides faster query response. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    EncodingType: z
      .intersection(
        EncodingTypeValueSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of encoding you are using: </p> <ul> <li> <p> <code>RLE_DICTIONARY</code> uses a combination of bit-packing and run-length encoding to store repeated values more efficiently. This is the default.</p> </li> <li> <p> <code>PLAIN</code> doesn't use encoding at all. Values are stored as they are.</p> </li> <li> <p> <code>PLAIN_DICTIONARY</code> builds a dictionary of the values encountered in a given column. The dictionary is stored in a dictionary page for each column chunk.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    DictPageSizeLimit: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size of an encoded dictionary page of a column. If the dictionary page exceeds this, this column is stored using an encoding type of <code>PLAIN</code>. This parameter defaults to 1024 * 1024 bytes (1 MiB), the maximum size of a dictionary page before it reverts to <code>PLAIN</code> encoding. This size is used for .parquet file format only. ',
          }),
      )
      .exactOptional(),
    RowGroupLength: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of rows in a row group. A smaller row group size provides faster reads. But as the number of row groups grows, the slower writes become. This parameter defaults to 10,000 rows. This number is used for .parquet file format only. </p> <p>If you choose a value larger than the maximum, <code>RowGroupLength</code> is set to the max row group length in bytes (64 * 1024 * 1024). </p>',
          }),
      )
      .exactOptional(),
    DataPageSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The size of one data page in bytes. This parameter defaults to 1024 * 1024 bytes (1 MiB). This number is used for .parquet file format only. ',
          }),
      )
      .exactOptional(),
    ParquetVersion: z
      .intersection(
        ParquetVersionValueSchema,
        z
          .any()
          .meta({
            description:
              'The version of the Apache Parquet format that you want to use: <code>parquet_1_0</code> (the default) or <code>parquet_2_0</code>.',
          }),
      )
      .exactOptional(),
    EnableStatistics: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that enables statistics for Parquet pages and row groups. Choose <code>true</code> to enable statistics, <code>false</code> to disable. Statistics include <code>NULL</code>, <code>DISTINCT</code>, <code>MAX</code>, and <code>MIN</code> values. This parameter defaults to <code>true</code>. This value is used for .parquet file format only.',
          }),
      )
      .exactOptional(),
    IncludeOpForFullLoad: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables a full load to write INSERT operations to the comma-separated value (.csv) output files only to indicate how the rows were added to the source database.</p> <note> <p>DMS supports the <code>IncludeOpForFullLoad</code> parameter in versions 3.1.4 and later.</p> </note> <p>For full load, records can only be inserted. By default (the <code>false</code> setting), no information is recorded in these output files for a full load to indicate that the rows were inserted at the source database. If <code>IncludeOpForFullLoad</code> is set to <code>true</code> or <code>y</code>, the INSERT is recorded as an I annotation in the first field of the .csv file. This allows the format of your target records from a full load to be consistent with the target records from a CDC load.</p> <note> <p>This setting works together with the <code>CdcInsertsOnly</code> and the <code>CdcInsertsAndUpdates</code> parameters for output to .csv files only. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcInsertsOnly: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables a change data capture (CDC) load to write only INSERT operations to .csv or columnar storage (.parquet) output files. By default (the <code>false</code> setting), the first field in a .csv or .parquet record contains the letter I (INSERT), U (UPDATE), or D (DELETE). These values indicate whether the row was inserted, updated, or deleted at the source database for a CDC load to the target.</p> <p>If <code>CdcInsertsOnly</code> is set to <code>true</code> or <code>y</code>, only INSERTs from the source database are migrated to the .csv or .parquet file. For .csv format only, how these INSERTs are recorded depends on the value of <code>IncludeOpForFullLoad</code>. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to I to indicate the INSERT operation at the source. If <code>IncludeOpForFullLoad</code> is set to <code>false</code>, every CDC record is written without a first field to indicate the INSERT operation at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the interaction described preceding between the <code>CdcInsertsOnly</code> and <code>IncludeOpForFullLoad</code> parameters in versions 3.1.4 and later. </p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
          }),
      )
      .exactOptional(),
    TimestampColumnName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that when nonblank causes DMS to add a column with timestamp information to the endpoint data for an Amazon S3 target.</p> <note> <p>DMS supports the <code>TimestampColumnName</code> parameter in versions 3.1.4 and later.</p> </note> <p>DMS includes an additional <code>STRING</code> column in the .csv or .parquet object files of your migrated data when you set <code>TimestampColumnName</code> to a nonblank value.</p> <p>For a full load, each row of this timestamp column contains a timestamp for when the data was transferred from the source to the target by DMS. </p> <p>For a change data capture (CDC) load, each row of the timestamp column contains the timestamp for the commit of that row in the source database.</p> <p>The string format for this timestamp column value is <code>yyyy-MM-dd HH:mm:ss.SSSSSS</code>. By default, the precision of this value is in microseconds. For a CDC load, the rounding of the precision depends on the commit timestamp supported by DMS for the source database.</p> <p>When the <code>AddColumnName</code> parameter is set to <code>true</code>, DMS also includes a name for the timestamp column that you set with <code>TimestampColumnName</code>.</p>',
          }),
      )
      .exactOptional(),
    ParquetTimestampInMillisecond: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that specifies the precision of any <code>TIMESTAMP</code> column values that are written to an Amazon S3 object file in .parquet format.</p> <note> <p>DMS supports the <code>ParquetTimestampInMillisecond</code> parameter in versions 3.1.4 and later.</p> </note> <p>When <code>ParquetTimestampInMillisecond</code> is set to <code>true</code> or <code>y</code>, DMS writes all <code>TIMESTAMP</code> columns in a .parquet formatted file with millisecond precision. Otherwise, DMS writes them with microsecond precision.</p> <p>Currently, Amazon Athena and Glue can handle only millisecond precision for <code>TIMESTAMP</code> values. Set this parameter to <code>true</code> for S3 endpoint object files that are .parquet formatted only if you plan to query or process the data with Athena or Glue.</p> <note> <p>DMS writes any <code>TIMESTAMP</code> column values written to an S3 file in .csv format with microsecond precision.</p> <p>Setting <code>ParquetTimestampInMillisecond</code> has no effect on the string format of the timestamp column value that is inserted by setting the <code>TimestampColumnName</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcInsertsAndUpdates: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables a change data capture (CDC) load to write INSERT and UPDATE operations to .csv or .parquet (columnar storage) output files. The default setting is <code>false</code>, but when <code>CdcInsertsAndUpdates</code> is set to <code>true</code> or <code>y</code>, only INSERTs and UPDATEs from the source database are migrated to the .csv or .parquet file. </p> <p>For .csv file format only, how these INSERTs and UPDATEs are recorded depends on the value of the <code>IncludeOpForFullLoad</code> parameter. If <code>IncludeOpForFullLoad</code> is set to <code>true</code>, the first field of every CDC record is set to either <code>I</code> or <code>U</code> to indicate INSERT and UPDATE operations at the source. But if <code>IncludeOpForFullLoad</code> is set to <code>false</code>, CDC records are written without an indication of INSERT or UPDATE operations at the source. For more information about how these settings work together, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring.InsertOps">Indicating Source DB Operations in Migrated S3 Data</a> in the <i>Database Migration Service User Guide.</i>.</p> <note> <p>DMS supports the use of the <code>CdcInsertsAndUpdates</code> parameter in versions 3.3.1 and later.</p> <p> <code>CdcInsertsOnly</code> and <code>CdcInsertsAndUpdates</code> can\'t both be set to <code>true</code> for the same endpoint. Set either <code>CdcInsertsOnly</code> or <code>CdcInsertsAndUpdates</code> to <code>true</code> for the same endpoint, but not both.</p> </note>',
          }),
      )
      .exactOptional(),
    DatePartitionEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, this parameter partitions S3 bucket folders based on transaction commit dates. The default value is <code>false</code>. For more information about date-based folder partitioning, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.DatePartitioning">Using date-based folder partitioning</a>.',
          }),
      )
      .exactOptional(),
    DatePartitionSequence: z
      .intersection(
        DatePartitionSequenceValueSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the sequence of the date format to use during folder partitioning. The default value is <code>YYYYMMDD</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
          }),
      )
      .exactOptional(),
    DatePartitionDelimiter: z
      .intersection(
        DatePartitionDelimiterValueSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a date separating delimiter to use during folder partitioning. The default value is <code>SLASH</code>. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>.',
          }),
      )
      .exactOptional(),
    UseCsvNoSupValue: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>This setting applies if the S3 output files during a change data capture (CDC) load are written in .csv format. If set to <code>true</code> for columns not included in the supplemental log, DMS uses the value specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CsvNoSupValue"> <code>CsvNoSupValue</code> </a>. If not set or set to <code>false</code>, DMS uses the null value for these columns.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
          }),
      )
      .exactOptional(),
    CsvNoSupValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This setting only applies if your Amazon S3 output files during a change data capture (CDC) load are written in .csv format. If <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-UseCsvNoSupValue"> <code>UseCsvNoSupValue</code> </a> is set to true, specify a string value that you want DMS to use for all columns not included in the supplemental log. If you do not specify a string value, DMS uses the null value for these columns regardless of the <code>UseCsvNoSupValue</code> setting.</p> <note> <p>This setting is supported in DMS versions 3.4.1 and later.</p> </note>',
          }),
      )
      .exactOptional(),
    PreserveTransactions: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If set to <code>true</code>, DMS saves the transaction order for a change data capture (CDC) load on the Amazon S3 target specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-CdcPath"> <code>CdcPath</code> </a>. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the folder path of CDC files. For an S3 source, this setting is required if a task captures change data; otherwise, it\'s optional. If <code>CdcPath</code> is set, DMS reads CDC files from this path and replicates the data changes to the target endpoint. For an S3 target if you set <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-PreserveTransactions"> <code>PreserveTransactions</code> </a> to <code>true</code>, DMS verifies that you have set this parameter to a folder path on your S3 target where DMS can save the transaction order for the CDC load. DMS creates this CDC folder path in either your S3 target working directory or the S3 target location specified by <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketFolder"> <code>BucketFolder</code> </a> and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_S3Settings.html#DMS-Type-S3Settings-BucketName"> <code>BucketName</code> </a>.</p> <p>For example, if you specify <code>CdcPath</code> as <code>MyChangedData</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> but do not specify <code>BucketFolder</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyChangedData</code>.</p> <p>If you specify the same <code>CdcPath</code>, and you specify <code>BucketName</code> as <code>MyTargetBucket</code> and <code>BucketFolder</code> as <code>MyTargetData</code>, DMS creates the CDC folder path following: <code>MyTargetBucket/MyTargetData/MyChangedData</code>.</p> <p>For more information on CDC including transaction order on an S3 target, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.EndpointSettings.CdcPath">Capturing data changes (CDC) including transaction order on the S3 target</a>.</p> <note> <p>This setting is supported in DMS versions 3.4.2 and later.</p> </note>',
          }),
      )
      .exactOptional(),
    UseTaskStartTimeForFullLoadTimestamp: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to true, this parameter uses the task start time as the timestamp column value instead of the time data is written to target. For full load, when <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>true</code>, each row of the timestamp column contains the task start time. For CDC loads, each row of the timestamp column contains the transaction commit time.</p> <p>When <code>useTaskStartTimeForFullLoadTimestamp</code> is set to <code>false</code>, the full load timestamp in the timestamp column increments with the time data arrives at the target. </p>',
          }),
      )
      .exactOptional(),
    CannedAclForObjects: z
      .intersection(
        CannedAclForObjectsValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that enables DMS to specify a predefined (canned) access control list for objects created in an Amazon S3 bucket as .csv or .parquet files. For more information about Amazon S3 canned ACLs, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 Developer Guide.</i> </p> <p>The default value is NONE. Valid values include NONE, PRIVATE, PUBLIC_READ, PUBLIC_READ_WRITE, AUTHENTICATED_READ, AWS_EXEC_READ, BUCKET_OWNER_READ, and BUCKET_OWNER_FULL_CONTROL.</p>',
          }),
      )
      .exactOptional(),
    AddColumnName: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that, when set to <code>true</code> or <code>y</code>, you can use to add column name information to the .csv output file.</p> <p>The default value is <code>false</code>. Valid values are <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
          }),
      )
      .exactOptional(),
    CdcMaxBatchInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Maximum length of the interval, defined in seconds, after which to output a file to Amazon S3.</p> <p>When <code>CdcMaxBatchInterval</code> and <code>CdcMinFileSize</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 60 seconds.</p>',
          }),
      )
      .exactOptional(),
    CdcMinFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Minimum file size, defined in kilobytes, to reach for a file output to Amazon S3.</p> <p>When <code>CdcMinFileSize</code> and <code>CdcMaxBatchInterval</code> are both specified, the file write is triggered by whichever parameter condition is met first within an DMS CloudFormation template.</p> <p>The default value is 32 MB.</p>',
          }),
      )
      .exactOptional(),
    CsvNullValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional parameter that specifies how DMS treats null values. While handling the null value, you can use this parameter to pass a user-defined string as null when writing to the target. For example, when target columns are not nullable, you can use this option to differentiate between the empty string value and the null value. So, if you set this parameter value to the empty string ("" or \'\'), DMS treats the empty string as the null value instead of <code>NULL</code>.</p> <p>The default value is <code>NULL</code>. Valid values include any valid string.</p>',
          }),
      )
      .exactOptional(),
    IgnoreHeaderRows: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>When this value is set to 1, DMS ignores the first row header in a .csv file. A value of 1 turns on the feature; a value of 0 turns off the feature.</p> <p>The default is 0.</p>',
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that specifies the maximum size (in KB) of any .csv file to be created while migrating to an S3 target during full load.</p> <p>The default value is 1,048,576 KB (1 GB). Valid values include 1 to 1,048,576.</p>',
          }),
      )
      .exactOptional(),
    Rfc4180: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an S3 source, when this value is set to <code>true</code> or <code>y</code>, each leading double quotation mark has to be followed by an ending double quotation mark. This formatting complies with RFC 4180. When this value is set to <code>false</code> or <code>n</code>, string literals are copied to the target as is. In this case, a delimiter (row or column) signals the end of the field. Thus, you can\'t use a delimiter as part of the string, because it signals the end of the value.</p> <p>For an S3 target, an optional parameter used to set behavior to comply with RFC 4180 for data migrated to Amazon S3 using .csv file format only. When this value is set to <code>true</code> or <code>y</code> using Amazon S3 as a target, if the data has quotation marks or newline characters in it, DMS encloses the entire column with an additional pair of double quotation marks ("). Every quotation mark within the data is repeated twice.</p> <p>The default value is <code>true</code>. Valid values include <code>true</code>, <code>false</code>, <code>y</code>, and <code>n</code>.</p>',
          }),
      )
      .exactOptional(),
    DatePartitionTimezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>When creating an S3 target endpoint, set <code>DatePartitionTimezone</code> to convert the current UTC time into a specified time zone. The conversion occurs when a date partition folder is created and a CDC filename is generated. The time zone format is Area/Location. Use this parameter when <code>DatePartitionedEnabled</code> is set to <code>true</code>, as shown in the following example.</p> <p> <code>s3-settings=\'{"DatePartitionEnabled": true, "DatePartitionSequence": "YYYYMMDDHH", "DatePartitionDelimiter": "SLASH", "DatePartitionTimezone":"<i>Asia/Seoul</i>", "BucketName": "dms-nattarat-test"}\'</code> </p>',
          }),
      )
      .exactOptional(),
    AddTrailingPaddingCharacter: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Use the S3 target endpoint setting <code>AddTrailingPaddingCharacter</code> to add padding on string data. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
    ExpectedBucketOwner: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>To specify a bucket owner and prevent sniping, you can use the <code>ExpectedBucketOwner</code> endpoint setting. </p> <p>Example: <code>--s3-settings=\'{"ExpectedBucketOwner": "<i>AWS_Account_ID</i>"}\'</code> </p> <p>When you make a request to test a connection or perform a migration, S3 checks the account ID of the bucket owner against the specified parameter.</p>',
          }),
      )
      .exactOptional(),
    GlueCatalogGeneration: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When true, allows Glue to catalog your S3 bucket. Creating an Glue catalog lets you use Athena to query your data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for exporting data to Amazon S3. ' })

export type S3Settings = z.infer<typeof S3SettingsSchema>

export const DmsTransferSettingsSchema = z
  .object({
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The name of the S3 bucket to use. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The settings in JSON format for the DMS Transfer type source endpoint. ' })

export type DmsTransferSettings = z.infer<typeof DmsTransferSettingsSchema>

export const SecretStringSchema = z.string()

export type SecretString = z.infer<typeof SecretStringSchema>

export const AuthTypeValueSchema = z.enum(['no', 'password'])

export type AuthTypeValue = z.infer<typeof AuthTypeValueSchema>

export const AuthMechanismValueSchema = z.enum(['default', 'mongodb_cr', 'scram_sha_1'])

export type AuthMechanismValue = z.infer<typeof AuthMechanismValueSchema>

export const NestingLevelValueSchema = z.enum(['none', 'one'])

export type NestingLevelValue = z.infer<typeof NestingLevelValueSchema>

export const MongoDbSettingsSchema = z
  .object({
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user name you use to access the MongoDB source endpoint. ' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              ' The password for the user account you use to access the MongoDB source endpoint. ',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The name of the server on the MongoDB source endpoint. ' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: ' The port value for the MongoDB source endpoint. ' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The database name on the MongoDB source endpoint. ' }),
      )
      .exactOptional(),
    AuthType: z
      .intersection(
        AuthTypeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> The authentication type you use to access the MongoDB source endpoint.</p> <p>When when set to <code>"no"</code>, user name and password parameters are not used and can be empty. </p>',
          }),
      )
      .exactOptional(),
    AuthMechanism: z
      .intersection(
        AuthMechanismValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> The authentication mechanism you use to access the MongoDB source endpoint.</p> <p>For the default value, in MongoDB version 2.x, <code>"default"</code> is <code>"mongodb_cr"</code>. For MongoDB version 3.x or later, <code>"default"</code> is <code>"scram_sha_1"</code>. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>.</p>',
          }),
      )
      .exactOptional(),
    NestingLevel: z
      .intersection(
        NestingLevelValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
          }),
      )
      .exactOptional(),
    ExtractDocId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
          }),
      )
      .exactOptional(),
    DocsToInvestigate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
          }),
      )
      .exactOptional(),
    AuthSource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The MongoDB database name. This setting isn\'t used when <code>AuthType</code> is set to <code>"no"</code>. </p> <p>The default is <code>"admin"</code>.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MongoDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MongoDB endpoint connection details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a MongoDB endpoint.' })

export type MongoDbSettings = z.infer<typeof MongoDbSettingsSchema>

export const MessageFormatValueSchema = z.enum(['json', 'json-unformatted'])

export type MessageFormatValue = z.infer<typeof MessageFormatValueSchema>

export const KinesisSettingsSchema = z
  .object({
    StreamArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Amazon Kinesis Data Streams endpoint.',
          }),
      )
      .exactOptional(),
    MessageFormat: z
      .intersection(
        MessageFormatValueSchema,
        z
          .any()
          .meta({
            description:
              'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
          }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the IAM role that DMS uses to write to the Kinesis data stream. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    IncludeTransactionDetails: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludePartitionValue: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Shows the partition value within the Kinesis message output, unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    PartitionIncludeSchemaTable: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kinesis shards. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same shard, which causes throttling. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludeTableAlterOperations: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludeControlDetails: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Shows detailed control information for table definition, column definition, and table and column changes in the Kinesis message output. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludeNullAndEmpty: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    NoHexPrefix: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to an Amazon Kinesis target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes an Amazon Kinesis Data Stream endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  })

export type KinesisSettings = z.infer<typeof KinesisSettingsSchema>

export const KafkaSecurityProtocolSchema = z.enum([
  'plaintext',
  'ssl-authentication',
  'ssl-encryption',
  'sasl-ssl',
])

export type KafkaSecurityProtocol = z.infer<typeof KafkaSecurityProtocolSchema>

export const KafkaSaslMechanismSchema = z.enum(['scram-sha-512', 'plain'])

export type KafkaSaslMechanism = z.infer<typeof KafkaSaslMechanismSchema>

export const KafkaSettingsSchema = z
  .object({
    Broker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comma-separated list of one or more broker locations in your Kafka cluster that host your Kafka instance. Specify each broker location in the form <code> <i>broker-hostname-or-ip</i>:<i>port</i> </code>. For example, <code>"ec2-12-345-678-901.compute-1.amazonaws.com:2345"</code>. For more information and examples of specifying a list of broker locations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html">Using Apache Kafka as a target for Database Migration Service</a> in the <i>Database Migration Service User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Topic: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The topic to which you migrate the data. If you don\'t specify a topic, DMS specifies <code>"kafka-default-topic"</code> as the migration topic.',
          }),
      )
      .exactOptional(),
    MessageFormat: z
      .intersection(
        MessageFormatValueSchema,
        z
          .any()
          .meta({
            description:
              'The output format for the records created on the endpoint. The message format is <code>JSON</code> (default) or <code>JSON_UNFORMATTED</code> (a single line with no tab).',
          }),
      )
      .exactOptional(),
    IncludeTransactionDetails: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Provides detailed transaction information from the source database. This information includes a commit timestamp, a log position, and values for <code>transaction_id</code>, previous <code>transaction_id</code>, and <code>transaction_record_id</code> (the record offset within a transaction). The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludePartitionValue: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Shows the partition value within the Kafka message output unless the partition type is <code>schema-table-type</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    PartitionIncludeSchemaTable: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Prefixes schema and table names to partition values, when the partition type is <code>primary-key-type</code>. Doing this increases data distribution among Kafka partitions. For example, suppose that a SysBench schema has thousands of tables and each table has only limited range for a primary key. In this case, the same primary key is sent from thousands of tables to the same partition, which causes throttling. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludeTableAlterOperations: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Includes any data definition language (DDL) operations that change the table in the control data, such as <code>rename-table</code>, <code>drop-table</code>, <code>add-column</code>, <code>drop-column</code>, and <code>rename-column</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    IncludeControlDetails: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Shows detailed control information for table definition, column definition, and table and column changes in the Kafka message output. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    MessageMaxBytes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size in bytes for records created on the endpoint The default is 1,000,000.',
          }),
      )
      .exactOptional(),
    IncludeNullAndEmpty: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Include NULL and empty columns for records migrated to the endpoint. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    SecurityProtocol: z
      .intersection(
        KafkaSecurityProtocolSchema,
        z
          .any()
          .meta({
            description:
              'Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options include <code>ssl-encryption</code>, <code>ssl-authentication</code>, and <code>sasl-ssl</code>. <code>sasl-ssl</code> requires <code>SaslUsername</code> and <code>SaslPassword</code>.',
          }),
      )
      .exactOptional(),
    SslClientCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the client certificate used to securely connect to a Kafka target endpoint.',
          }),
      )
      .exactOptional(),
    SslClientKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the client private key used to securely connect to a Kafka target endpoint.',
          }),
      )
      .exactOptional(),
    SslClientKeyPassword: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              ' The password for the client private key used to securely connect to a Kafka target endpoint.',
          }),
      )
      .exactOptional(),
    SslCaCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for the private certificate authority (CA) cert that DMS uses to securely connect to your Kafka target endpoint.',
          }),
      )
      .exactOptional(),
    SaslUsername: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The secure user name you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
          }),
      )
      .exactOptional(),
    SaslPassword: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              'The secure password you created when you first set up your MSK cluster to validate a client identity and make an encrypted connection between server and client using SASL-SSL authentication.',
          }),
      )
      .exactOptional(),
    NoHexPrefix: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "Set this optional parameter to <code>true</code> to avoid adding a '0x' prefix to raw data in hexadecimal format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal format moving from an Oracle source to a Kafka target. Use the <code>NoHexPrefix</code> endpoint setting to enable migration of RAW data type columns without adding the '0x' prefix.",
          }),
      )
      .exactOptional(),
    SaslMechanism: z
      .intersection(
        KafkaSaslMechanismSchema,
        z
          .any()
          .meta({
            description:
              'For SASL/SSL authentication, DMS supports the <code>SCRAM-SHA-512</code> mechanism by default. DMS versions 3.5.0 and later also support the <code>PLAIN</code> mechanism. To use the <code>PLAIN</code> mechanism, set this parameter to <code>PLAIN.</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes an Apache Kafka endpoint. This information includes the output format of records applied to the endpoint and details of transaction and control table data information.',
  })

export type KafkaSettings = z.infer<typeof KafkaSettingsSchema>

export const ElasticsearchSettingsSchema = z
  .object({
    ServiceAccessRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
        }),
    ),
    EndpointUri: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The endpoint for the OpenSearch cluster. DMS uses HTTPS if a transport protocol (http/https) is not specified.',
        }),
    ),
    FullLoadErrorPercentage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum percentage of records that can fail to be written before a full load operation stops.</p> <p>To avoid early failure, this counter is only effective after 1000 records are transferred. OpenSearch also has the concept of error monitoring during the last 10 minutes of an Observation Window. If transfer of all records fail in the last 10 minutes, the full load operation stops. </p>',
          }),
      )
      .exactOptional(),
    ErrorRetryDuration: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of seconds for which DMS retries failed API requests to the OpenSearch cluster.',
          }),
      )
      .exactOptional(),
    UseNewMappingType: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this option to <code>true</code> for DMS to migrate documentation using the documentation type <code>_doc</code>. OpenSearch and an Elasticsearch cluster only support the _doc documentation type in versions 7. x and later. The default value is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines an OpenSearch endpoint.' })

export type ElasticsearchSettings = z.infer<typeof ElasticsearchSettingsSchema>

export const NeptuneSettingsSchema = z
  .object({
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service role that you created for the Neptune target endpoint. The role must allow the <code>iam:PassRole</code> action. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.ServiceRole">Creating an IAM Service Role for Accessing Amazon Neptune as a Target</a> in the <i>Database Migration Service User Guide. </i> ',
          }),
      )
      .exactOptional(),
    S3BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket where DMS can temporarily store migrated graph data in .csv files before bulk-loading it to the Neptune target database. DMS maps the SQL source data to graph data before storing it in these .csv files.',
        }),
    ),
    S3BucketFolder: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A folder path where you want DMS to store migrated graph data in the S3 bucket specified by <code>S3BucketName</code> ',
        }),
    ),
    ErrorRetryDuration: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds for DMS to wait to retry a bulk-load of migrated graph data to the Neptune target database before raising an error. The default is 250.',
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size in kilobytes of migrated graph data stored in a .csv file before DMS bulk-loads the data to the Neptune target database. The default is 1,048,576 KB. If the bulk load is successful, DMS clears the bucket, ready to store the next batch of migrated graph data.',
          }),
      )
      .exactOptional(),
    MaxRetryCount: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of times for DMS to retry a bulk load of migrated graph data to the Neptune target database before raising an error. The default is 5.',
          }),
      )
      .exactOptional(),
    IamAuthEnabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If you want Identity and Access Management (IAM) authorization enabled for this endpoint, set this parameter to <code>true</code>. Then attach the appropriate IAM policy document to your service role specified by <code>ServiceAccessRoleArn</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines an Amazon Neptune endpoint.' })

export type NeptuneSettings = z.infer<typeof NeptuneSettingsSchema>

export const RedshiftSettingsSchema = z
  .object({
    AcceptAnyDate: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates to allow any date format, including invalid formats such as 00/00/00 00:00:00, to be loaded without generating an error. You can choose <code>true</code> or <code>false</code> (the default).</p> <p>This parameter applies only to TIMESTAMP and DATE columns. Always use ACCEPTANYDATE with the DATEFORMAT parameter. If the date format for the data doesn't match the DATEFORMAT specification, Amazon Redshift inserts a NULL value into that field. </p>",
          }),
      )
      .exactOptional(),
    AfterConnectScript: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Code to run after connecting. This parameter should contain the code itself, not the name of a file containing the code.',
          }),
      )
      .exactOptional(),
    BucketFolder: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An S3 folder where the comma-separated-value (.csv) files are stored before being uploaded to the target Redshift cluster. </p> <p>For full load mode, DMS converts source records into .csv files and loads them to the <i>BucketFolder/TableID</i> path. DMS uses the Redshift <code>COPY</code> command to upload the .csv files to the target table. The files are deleted once the <code>COPY</code> operation has finished. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">COPY</a> in the <i>Amazon Redshift Database Developer Guide</i>.</p> <p>For change-data-capture (CDC) mode, DMS creates a <i>NetChanges</i> table, and loads the .csv files to this <i>BucketFolder/NetChangesTableID</i> path.</p>',
          }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the intermediate S3 bucket used to store .csv files before uploading data to Redshift.',
          }),
      )
      .exactOptional(),
    CaseSensitiveNames: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'If Amazon Redshift is configured to support case sensitive schema names, set <code>CaseSensitiveNames</code> to <code>true</code>. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    CompUpdate: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "If you set <code>CompUpdate</code> to <code>true</code> Amazon Redshift applies automatic compression if the table is empty. This applies even if the table columns already have encodings other than <code>RAW</code>. If you set <code>CompUpdate</code> to <code>false</code>, automatic compression is disabled and existing column encodings aren't changed. The default is <code>true</code>.",
          }),
      )
      .exactOptional(),
    ConnectionTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that sets the amount of time to wait (in milliseconds) before timing out, beginning from when you initially establish a connection.',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Redshift data warehouse (service) that you are working with.',
          }),
      )
      .exactOptional(),
    DateFormat: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The date format that you are using. Valid values are <code>auto</code> (case-sensitive), your date format string enclosed in quotes, or NULL. If this parameter is left unset (NULL), it defaults to a format of 'YYYY-MM-DD'. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a date format string. </p> <p>If your date and time values use formats different from each other, set this to <code>auto</code>. </p>",
          }),
      )
      .exactOptional(),
    EmptyAsNull: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies whether DMS should migrate empty CHAR and VARCHAR fields as NULL. A value of <code>true</code> sets empty CHAR and VARCHAR fields to null. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of server-side encryption that you want to use for your data. This encryption type is part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose either <code>SSE_S3</code> (the default) or <code>SSE_KMS</code>. </p> <note> <p>For the <code>ModifyEndpoint</code> operation, you can change the existing value of the <code>EncryptionMode</code> parameter from <code>SSE_KMS</code> to <code>SSE_S3</code>. But you can’t change the existing value from <code>SSE_S3</code> to <code>SSE_KMS</code>.</p> </note> <p>To use <code>SSE_S3</code>, create an Identity and Access Management (IAM) role with a policy that allows <code>"arn:aws:s3:::*"</code> to use the following actions: <code>"s3:PutObject", "s3:ListBucket"</code> </p>',
          }),
      )
      .exactOptional(),
    ExplicitIds: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'This setting is only valid for a full-load migration task. Set <code>ExplicitIds</code> to <code>true</code> to have tables with <code>IDENTITY</code> columns override their auto-generated values with explicit values loaded from the source data files used to populate the tables. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    FileTransferUploadStreams: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of threads used to upload a single file. This parameter accepts a value from 1 through 64. It defaults to 10.</p> <p>The number of parallel streams used to upload a single .csv file to an S3 bucket using S3 Multipart Upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html">Multipart upload overview</a>. </p> <p> <code>FileTransferUploadStreams</code> accepts a value from 1 through 64. It defaults to 10.</p>',
          }),
      )
      .exactOptional(),
    LoadTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time to wait (in milliseconds) before timing out of operations performed by DMS on a Redshift cluster, such as Redshift COPY, INSERT, DELETE, and UPDATE.',
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size (in KB) of any .csv file used to load data on an S3 bucket and transfer data to Amazon Redshift. It defaults to 1048576KB (1 GB).',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description: 'The password for the user named in the <code>username</code> property.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The port number for Amazon Redshift. The default value is 5439.' }),
      )
      .exactOptional(),
    RemoveQuotes: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies to remove surrounding quotation marks from strings in the incoming data. All characters within the quotation marks, including delimiters, are retained. Choose <code>true</code> to remove quotation marks. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    ReplaceInvalidChars: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A list of characters that you want to replace. Use with <code>ReplaceChars</code>.',
          }),
      )
      .exactOptional(),
    ReplaceChars: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies to replaces the invalid characters specified in <code>ReplaceInvalidChars</code>, substituting the specified characters instead. The default is <code>"?"</code>.',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Amazon Redshift cluster you are using.' }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that has access to the Amazon Redshift service. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    ServerSideEncryptionKmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key ID. If you are using <code>SSE_KMS</code> for the <code>EncryptionMode</code>, provide this key ID. The key that you use needs an attached policy that enables IAM user permissions and allows use of the key.',
          }),
      )
      .exactOptional(),
    TimeFormat: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time format that you want to use. Valid values are <code>auto</code> (case-sensitive), <code>'timeformat_string'</code>, <code>'epochsecs'</code>, or <code>'epochmillisecs'</code>. It defaults to 10. Using <code>auto</code> recognizes most strings, even some that aren't supported when you use a time format string. </p> <p>If your date and time values use formats different from each other, set this parameter to <code>auto</code>. </p>",
          }),
      )
      .exactOptional(),
    TrimBlanks: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies to remove the trailing white space characters from a VARCHAR string. This parameter applies only to columns with a VARCHAR data type. Choose <code>true</code> to remove unneeded white space. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    TruncateColumns: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies to truncate data in columns to the appropriate number of characters, so that the data fits in the column. This parameter applies only to columns with a VARCHAR or CHAR data type, and rows with a size of 4 MB or less. Choose <code>true</code> to truncate data. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An Amazon Redshift user name for a registered user.' }),
      )
      .exactOptional(),
    WriteBufferSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The size (in KB) of the in-memory file write buffer used when generating .csv files on the local disk at the DMS replication instance. The default value is 1000 (buffer size is 1000KB).',
          }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Amazon Redshift endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Amazon Redshift endpoint connection details.',
          }),
      )
      .exactOptional(),
    MapBooleanAsBoolean: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When true, lets Redshift migrate the boolean type as boolean. By default, Redshift migrates booleans as <code>varchar(1)</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines an Amazon Redshift endpoint.' })

export type RedshiftSettings = z.infer<typeof RedshiftSettingsSchema>

export const PluginNameValueSchema = z.enum(['no-preference', 'test-decoding', 'pglogical'])

export type PluginNameValue = z.infer<typeof PluginNameValueSchema>

export const PostgreSQLSettingsSchema = z
  .object({
    AfterConnectScript: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>For use with change data capture (CDC) only, this attribute has DMS bypass foreign keys and user triggers to reduce the time it takes to bulk load data.</p> <p>Example: <code>afterConnectScript=SET session_replication_role='replica'</code> </p>",
          }),
      )
      .exactOptional(),
    CaptureDdls: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>To capture DDL events, DMS creates various artifacts in the PostgreSQL database when the task starts. You can later remove these artifacts.</p> <p>If this value is set to <code>N</code>, you don't have to create tables or triggers on the source database.</p>",
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to PostgreSQL.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'Database name for the endpoint.' }))
      .exactOptional(),
    DdlArtifactsSchema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schema in which the operational DDL database artifacts are created.</p> <p>Example: <code>ddlArtifactsSchema=xyzddlschema;</code> </p>',
          }),
      )
      .exactOptional(),
    ExecuteTimeout: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the client statement timeout for the PostgreSQL instance, in seconds. The default value is 60 seconds.</p> <p>Example: <code>executeTimeout=100;</code> </p>',
          }),
      )
      .exactOptional(),
    FailTasksOnLobTruncation: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, this value causes a task to fail if the actual size of a LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If task is set to Limited LOB mode and this option is set to true, the task fails instead of truncating the LOB data.</p>',
          }),
      )
      .exactOptional(),
    HeartbeatEnable: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The write-ahead log (WAL) heartbeat feature mimics a dummy transaction. By doing this, it prevents idle logical replication slots from holding onto old WAL logs, which can result in storage full situations on the source. This heartbeat keeps <code>restart_lsn</code> moving and prevents storage full scenarios.',
          }),
      )
      .exactOptional(),
    HeartbeatSchema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Sets the schema in which the heartbeat artifacts are created.' }),
      )
      .exactOptional(),
    HeartbeatFrequency: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Sets the WAL heartbeat frequency (in minutes).' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Endpoint TCP port. The default is 5432.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora PostgreSQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    SlotName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the name of a previously created logical replication slot for a change data capture (CDC) load of the PostgreSQL source instance. </p> <p>When used with the <code>CdcStartPosition</code> request parameter for the DMS API , this attribute also makes it possible to use native CDC start points. DMS verifies that the specified logical replication slot exists before starting the CDC load task. It also verifies that the task was created with a valid setting of <code>CdcStartPosition</code>. If the specified slot doesn\'t exist or the task doesn\'t have a valid <code>CdcStartPosition</code> setting, DMS raises an error.</p> <p>For more information about setting the <code>CdcStartPosition</code> request parameter, see <a href="dms/latest/userguide/CHAP_Task.CDC.html#CHAP_Task.CDC.StartPoint.Native">Determining a CDC native start point</a> in the <i>Database Migration Service User Guide</i>. For more information about using <code>CdcStartPosition</code>, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html">CreateReplicationTask</a>, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html">StartReplicationTask</a>, and <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html">ModifyReplicationTask</a>.</p>',
          }),
      )
      .exactOptional(),
    PluginName: z
      .intersection(
        PluginNameValueSchema,
        z.any().meta({ description: 'Specifies the plugin to use to create a replication slot.' }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the PostgreSQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the PostgreSQL endpoint connection details.',
          }),
      )
      .exactOptional(),
    TrimSpaceInChar: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    MapBooleanAsBoolean: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When true, lets PostgreSQL migrate the boolean type as boolean. By default, PostgreSQL migrates booleans as <code>varchar(5)</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a PostgreSQL endpoint.' })

export type PostgreSQLSettings = z.infer<typeof PostgreSQLSettingsSchema>

export const TargetDbTypeSchema = z.enum(['specific-database', 'multiple-databases'])

export type TargetDbType = z.infer<typeof TargetDbTypeSchema>

export const MySQLSettingsSchema = z
  .object({
    AfterConnectScript: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script.</p>',
          }),
      )
      .exactOptional(),
    CleanSourceMetadataOnMismatch: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.",
          }),
      )
      .exactOptional(),
    EventsPollInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds.</p>',
          }),
      )
      .exactOptional(),
    TargetDbType: z
      .intersection(
        TargetDbTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases. If you specify <code>SPECIFIC_DATABASE</code>, specify the database name using the <code>DatabaseName</code> parameter of the <code>Endpoint</code> object.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          }),
      )
      .exactOptional(),
    ParallelLoadThreads: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Endpoint TCP port.' }))
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The host name of the endpoint database. </p> <p>For an Amazon RDS MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p> <p>For an Aurora MySQL instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBClusters.html">DescribeDBClusters</a>, in the <code>Endpoint</code> field.</p>',
          }),
      )
      .exactOptional(),
    ServerTimezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a MySQL endpoint.' })

export type MySQLSettings = z.infer<typeof MySQLSettingsSchema>

export const IntegerListSchema = z.array(IntegerSchema)

export type IntegerList = z.infer<typeof IntegerListSchema>

export const CharLengthSemanticsSchema = z.enum(['default', 'char', 'byte'])

export type CharLengthSemantics = z.infer<typeof CharLengthSemanticsSchema>

export const OracleSettingsSchema = z
  .object({
    AddSupplementalLogging: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set this attribute to set up table-level supplemental logging for the Oracle database. This attribute enables PRIMARY KEY supplemental logging on all tables selected for a migration task.</p> <p>If you use this option, you still need to enable database-level supplemental logging.</p>',
          }),
      )
      .exactOptional(),
    ArchivedLogDestId: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID of the destination for the archived redo logs. This value should be the same as a number in the dest_id column of the v$archived_log view. If you work with an additional redo log destination, use the <code>AdditionalArchivedLogDestId</code> option to specify the additional destination ID. Doing this improves performance by ensuring that the correct logs are accessed from the outset.',
          }),
      )
      .exactOptional(),
    AdditionalArchivedLogDestId: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set this attribute with <code>ArchivedLogDestId</code> in a primary/ standby setup. This attribute is useful in the case of a switchover. In this case, DMS needs to know which destination to get archive redo logs from to read changes. This need arises because the previous primary instance is now a standby instance after switchover.</p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless necessary. For additional information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B">RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ExtraArchivedLogDestIds: z
      .intersection(
        IntegerListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the IDs of one more destinations for one or more archived redo logs. These IDs are the values of the <code>dest_id</code> column in the <code>v$archived_log</code> view. Use this setting with the <code>archivedLogDestId</code> extra connection attribute in a primary-to-single setup or a primary-to-multiple-standby setup. </p> <p>This setting is useful in a switchover when you use an Oracle Data Guard database as a source. In this case, DMS needs information about what destination to get archive redo logs from to read changes. DMS needs this because after the switchover the previous primary is a standby instance. For example, in a primary-to-single standby setup you might apply the following settings. </p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2]</code> </p> <p>In a primary-to-multiple-standby setup, you might apply the following settings.</p> <p> <code>archivedLogDestId=1; ExtraArchivedLogDestIds=[2,3,4]</code> </p> <p>Although DMS supports the use of the Oracle <code>RESETLOGS</code> option to open the database, never use <code>RESETLOGS</code> unless it\'s necessary. For more information about <code>RESETLOGS</code>, see <a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-data-repair-concepts.html#GUID-1805CCF7-4AF2-482D-B65A-998192F89C2B"> RMAN Data Repair Concepts</a> in the <i>Oracle Database Backup and Recovery User\'s Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AllowSelectNestedTables: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to <code>true</code> to enable replication of Oracle tables containing columns that are nested tables or defined types.',
          }),
      )
      .exactOptional(),
    ParallelAsmReadThreads: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to change the number of threads that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 2 (the default) and 8 (the maximum). Use this attribute together with the <code>readAheadBlocks</code> attribute.',
          }),
      )
      .exactOptional(),
    ReadAheadBlocks: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to change the number of read-ahead blocks that DMS configures to perform a change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer value between 1000 (the default) and 200,000 (the maximum).',
          }),
      )
      .exactOptional(),
    AccessAlternateDirectly: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to <code>false</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to not access redo logs through any specified path prefix replacement using direct file access.',
          }),
      )
      .exactOptional(),
    UseAlternateFolderForOnline: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to <code>true</code> in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This tells the DMS instance to use any specified prefix replacement to access all online redo logs.',
          }),
      )
      .exactOptional(),
    OraclePathPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the default Oracle root used to access the redo logs.',
          }),
      )
      .exactOptional(),
    UsePathPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Set this string attribute to the required value in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This value specifies the path prefix used to replace the default Oracle root to access the redo logs.',
          }),
      )
      .exactOptional(),
    ReplacePathPrefix: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to true in order to use the Binary Reader to capture change data for an Amazon RDS for Oracle as the source. This setting tells DMS instance to replace the default Oracle root with the specified <code>usePathPrefix</code> setting to access the redo logs.',
          }),
      )
      .exactOptional(),
    EnableHomogenousTablespace: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to enable homogenous tablespace replication and create existing tables or indexes under the same tablespace on the target.',
          }),
      )
      .exactOptional(),
    DirectPathNoLog: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, this attribute helps to increase the commit rate on the Oracle target database by writing directly to tables and not writing a trail to database logs.',
          }),
      )
      .exactOptional(),
    ArchivedLogsOnly: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When this field is set to <code>Y</code>, DMS only accesses the archived redo logs. If the archived redo logs are stored on Automatic Storage Management (ASM) only, the DMS user account needs to be granted ASM privileges.',
          }),
      )
      .exactOptional(),
    AsmPassword: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              'For an Oracle source endpoint, your Oracle Automatic Storage Management (ASM) password. You can set this value from the <code> <i>asm_user_password</i> </code> value. You set this value as part of the comma-separated value that you set to the <code>Password</code> request parameter when you create the endpoint to access transaction logs using Binary Reader. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          }),
      )
      .exactOptional(),
    AsmServer: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For an Oracle source endpoint, your ASM server address. You can set this value from the <code>asm_server</code> value. You set <code>asm_server</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          }),
      )
      .exactOptional(),
    AsmUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For an Oracle source endpoint, your ASM user name. You can set this value from the <code>asm_user</code> value. You set <code>asm_user</code> as part of the extra connection attribute string to access an Oracle server with Binary Reader that uses ASM. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC.Configuration">Configuration for change data capture (CDC) on an Oracle source database</a>.',
          }),
      )
      .exactOptional(),
    CharLengthSemantics: z
      .intersection(
        CharLengthSemanticsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the length of a character column is in bytes or in characters. To indicate that the character column length is in characters, set this attribute to <code>CHAR</code>. Otherwise, the character column length is in bytes.</p> <p>Example: <code>charLengthSemantics=CHAR;</code> </p>',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'Database name for the endpoint.' }))
      .exactOptional(),
    DirectPathParallelLoad: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, this attribute specifies a parallel load when <code>useDirectPathFullLoad</code> is set to <code>Y</code>. This attribute also only applies when you use the DMS parallel load feature. Note that the target table cannot have any constraints or indexes.',
          }),
      )
      .exactOptional(),
    FailTasksOnLobTruncation: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, this attribute causes a task to fail if the actual size of an LOB column is greater than the specified <code>LobMaxSize</code>.</p> <p>If a task is set to limited LOB mode and this option is set to <code>true</code>, the task fails instead of truncating the LOB data.</p>',
          }),
      )
      .exactOptional(),
    NumberDatatypeScale: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the number scale. You can select a scale up to 38, or you can select FLOAT. By default, the NUMBER data type is converted to precision 38, scale 10.</p> <p>Example: <code>numberDataTypeScale=12</code> </p>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Endpoint TCP port.' }))
      .exactOptional(),
    ReadTableSpaceName: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, this attribute supports tablespace replication.',
          }),
      )
      .exactOptional(),
    RetryInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the number of seconds that the system waits before resending a query.</p> <p>Example: <code>retryInterval=6;</code> </p>',
          }),
      )
      .exactOptional(),
    SecurityDbEncryption: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              'For an Oracle source endpoint, the transparent data encryption (TDE) password required by AWM DMS to access Oracle redo logs encrypted by TDE using Binary Reader. It is also the <code> <i>TDE_Password</i> </code> part of the comma-separated value you set to the <code>Password</code> request parameter when you create the endpoint. The <code>SecurityDbEncryptian</code> setting is related to this <code>SecurityDbEncryptionName</code> setting. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>. ',
          }),
      )
      .exactOptional(),
    SecurityDbEncryptionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For an Oracle source endpoint, the name of a key used for the transparent data encryption (TDE) of the columns and tablespaces in an Oracle source database that is encrypted using TDE. The key value is the value of the <code>SecurityDbEncryption</code> setting. For more information on setting the key name value of <code>SecurityDbEncryptionName</code>, see the information and example for setting the <code>securityDbEncryptionName</code> extra connection attribute in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.Encryption"> Supported encryption methods for using Oracle as a source for DMS </a> in the <i>Database Migration Service User Guide</i>.',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Fully qualified domain name of the endpoint.</p> <p>For an Amazon RDS Oracle instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.</p>',
          }),
      )
      .exactOptional(),
    SpatialDataOptionToGeoJsonFunctionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use this attribute to convert <code>SDO_GEOMETRY</code> to <code>GEOJSON</code> format. By default, DMS calls the <code>SDO2GEOJSON</code> custom function if present and accessible. Or you can create your own custom function that mimics the operation of <code>SDOGEOJSON</code> and set <code>SpatialDataOptionToGeoJsonFunctionName</code> to call it instead. ',
          }),
      )
      .exactOptional(),
    StandbyDelayTime: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this attribute to specify a time in minutes for the delay in standby sync. If the source is an Oracle Active Data Guard standby database, use this attribute to specify the time lag between primary and standby databases.</p> <p>In DMS, you can create an Oracle CDC task that uses an Active Data Guard standby instance as a source for replicating ongoing changes. Doing this eliminates the need to connect to an active database that might be in production.</p>',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    UseBFile: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to Y to capture change data using the Binary Reader utility. Set <code>UseLogminerReader</code> to N to set this attribute to Y. To use Binary Reader with Amazon RDS for Oracle as the source, you set additional attributes. For more information about using this setting with Oracle Automatic Storage Management (ASM), see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a>.',
          }),
      )
      .exactOptional(),
    UseDirectPathFullLoad: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to Y to have DMS use a direct path full load. Specify this value to use the direct path protocol in the Oracle Call Interface (OCI). By using this OCI protocol, you can bulk-load Oracle target tables during a full load.',
          }),
      )
      .exactOptional(),
    UseLogminerReader: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Set this attribute to Y to capture change data using the Oracle LogMiner utility (the default). Set this attribute to N if you want to access the redo logs as a binary file. When you set <code>UseLogminerReader</code> to N, also set <code>UseBfile</code> to Y. For more information on this setting and using Oracle ASM, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.CDC"> Using Oracle LogMiner or DMS Binary Reader for CDC</a> in the <i>DMS User Guide</i>.',
          }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Oracle endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Oracle endpoint connection details.',
          }),
      )
      .exactOptional(),
    SecretsManagerOracleAsmAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the <code>SecretsManagerOracleAsmSecret</code>. This <code>SecretsManagerOracleAsmSecret</code> has the secret value that allows access to the Oracle ASM of the endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerOracleAsmSecretId</code>. Or you can specify clear-text values for <code>AsmUserName</code>, <code>AsmPassword</code>, and <code>AsmServerName</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerOracleAsmSecret</code> and the <code>SecretsManagerOracleAsmAccessRoleArn</code> and <code>SecretsManagerOracleAsmSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerOracleAsmSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN, partial ARN, or friendly name of the <code>SecretsManagerOracleAsmSecret</code> that contains the Oracle ASM connection details for the Oracle endpoint.',
          }),
      )
      .exactOptional(),
    TrimSpaceInChar: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    ConvertTimestampWithZoneToUTC: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When true, converts timestamps with the <code>timezone</code> datatype to their UTC value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines an Oracle endpoint.' })

export type OracleSettings = z.infer<typeof OracleSettingsSchema>

export const SybaseSettingsSchema = z
  .object({
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'Database name for the endpoint.' }))
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Endpoint TCP port. The default is 5000.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Fully qualified domain name of the endpoint.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SAP ASE endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SAP SAE endpoint connection details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a SAP ASE endpoint.' })

export type SybaseSettings = z.infer<typeof SybaseSettingsSchema>

export const SafeguardPolicySchema = z.enum([
  'rely-on-sql-server-replication-agent',
  'exclusive-automatic-truncation',
  'shared-automatic-truncation',
])

export type SafeguardPolicy = z.infer<typeof SafeguardPolicySchema>

export const TlogAccessModeSchema = z.enum(['BackupOnly', 'PreferBackup', 'PreferTlog', 'TlogOnly'])

export type TlogAccessMode = z.infer<typeof TlogAccessModeSchema>

export const MicrosoftSQLServerSettingsSchema = z
  .object({
    Port: z
      .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Endpoint TCP port.' }))
      .exactOptional(),
    BcpPacketSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size of the packets (in bytes) used to transfer data using BCP.',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'Database name for the endpoint.' }))
      .exactOptional(),
    ControlTablesFileGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a file group for the DMS internal tables. When the replication task starts, all the internal DMS control tables (awsdms_ apply_exception, awsdms_apply, awsdms_changes) are created for the specified file group.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    QuerySingleAlwaysOnNode: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. An example is a situation where running an alter DDL statement on a table might result in different information about the table cached in the replication instance.',
          }),
      )
      .exactOptional(),
    ReadBackupOnly: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "When this attribute is set to <code>Y</code>, DMS only reads changes from transaction log backups and doesn't read from the active transaction log file during ongoing replication. Setting this parameter to <code>Y</code> enables you to control active transaction log file growth during full load and ongoing replication tasks. However, it can add some source latency to ongoing replication.",
          }),
      )
      .exactOptional(),
    SafeguardPolicy: z
      .intersection(
        SafeguardPolicySchema,
        z
          .any()
          .meta({
            description:
              "<p>Use this attribute to minimize the need to access the backup log and enable DMS to prevent truncation using one of the following two methods.</p> <p> <i>Start transactions in the database:</i> This is the default method. When this method is used, DMS prevents TLOG truncation by mimicking a transaction in the database. As long as such a transaction is open, changes that appear after the transaction started aren't truncated. If you need Microsoft Replication to be enabled in your database, then you must choose this method.</p> <p> <i>Exclusively use sp_repldone within a single task</i>: When this method is used, DMS reads the changes and then uses sp_repldone to mark the TLOG transactions as ready for truncation. Although this method doesn't involve any transactional activities, it can only be used when Microsoft Replication isn't running. Also, when using this method, only one DMS task can access the database at any given time. Therefore, if you need to run parallel DMS tasks against the same database, use the default method.</p>",
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Fully qualified domain name of the endpoint. For an Amazon RDS SQL Server instance, this is the output of <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBInstances.html">DescribeDBInstances</a>, in the <code> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_Endpoint.html">Endpoint</a>.Address</code> field.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    UseBcpFullLoad: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Use this to attribute to transfer data for full-load operations using BCP. When the target table contains an identity column that does not exist in the source table, you must disable the use BCP for loading table option.',
          }),
      )
      .exactOptional(),
    UseThirdPartyBackupDevice: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When this attribute is set to <code>Y</code>, DMS processes third-party transaction log backups if they are created in native format.',
          }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the SQL Server endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the SQL Server endpoint connection details.',
          }),
      )
      .exactOptional(),
    TrimSpaceInChar: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>TrimSpaceInChar</code> source endpoint setting to trim data on CHAR and NCHAR data types during migration. The default value is <code>true</code>.',
          }),
      )
      .exactOptional(),
    TlogAccessMode: z
      .intersection(
        TlogAccessModeSchema,
        z.any().meta({ description: 'Indicates the mode used to fetch CDC data.' }),
      )
      .exactOptional(),
    ForceLobLookup: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'Forces LOB lookup on inline LOB.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a Microsoft SQL Server endpoint.' })

export type MicrosoftSQLServerSettings = z.infer<typeof MicrosoftSQLServerSettingsSchema>

export const IBMDb2SettingsSchema = z
  .object({
    DatabaseName: z
      .intersection(StringSchema, z.any().meta({ description: 'Database name for the endpoint.' }))
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'Endpoint TCP port. The default value is 50000.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Fully qualified domain name of the endpoint.' }),
      )
      .exactOptional(),
    SetDataCaptureChanges: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Enables ongoing replication (CDC) as a BOOLEAN value. The default is true.',
          }),
      )
      .exactOptional(),
    CurrentLsn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For ongoing replication (CDC), use CurrentLSN to specify a log sequence number (LSN) where you want the replication to start.',
          }),
      )
      .exactOptional(),
    MaxKBytesPerRead: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of bytes per read, as a NUMBER value. The default is 64 KB.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the Db2 LUW endpoint. </p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the Db2 LUW endpoint connection details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines an IBM Db2 LUW endpoint.' })

export type IBMDb2Settings = z.infer<typeof IBMDb2SettingsSchema>

export const DocDbSettingsSchema = z
  .object({
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user name you use to access the DocumentDB source endpoint. ',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              ' The password for the user account you use to access the DocumentDB source endpoint. ',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' The name of the server on the DocumentDB source endpoint. ' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: ' The port value for the DocumentDB source endpoint. ' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The database name on the DocumentDB source endpoint. ' }),
      )
      .exactOptional(),
    NestingLevel: z
      .intersection(
        NestingLevelValueSchema,
        z
          .any()
          .meta({
            description:
              '<p> Specifies either document or table mode. </p> <p>Default value is <code>"none"</code>. Specify <code>"none"</code> to use document mode. Specify <code>"one"</code> to use table mode.</p>',
          }),
      )
      .exactOptional(),
    ExtractDocId: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> Specifies the document ID. Use this setting when <code>NestingLevel</code> is set to <code>"none"</code>. </p> <p>Default value is <code>"false"</code>. </p>',
          }),
      )
      .exactOptional(),
    DocsToInvestigate: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the number of documents to preview to determine the document organization. Use this setting when <code>NestingLevel</code> is set to <code>"one"</code>. </p> <p>Must be a positive value greater than <code>0</code>. Default value is <code>1000</code>.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The KMS key identifier that is used to encrypt the content on the replication instance. If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.",
          }),
      )
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret</code>. The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the DocumentDB endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the <i>Database Migration Service User Guide</i>.</p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the DocumentDB endpoint connection details.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a DocumentDB endpoint.' })

export type DocDbSettings = z.infer<typeof DocDbSettingsSchema>

export const SslSecurityProtocolValueSchema = z.enum(['plaintext', 'ssl-encryption'])

export type SslSecurityProtocolValue = z.infer<typeof SslSecurityProtocolValueSchema>

export const RedisAuthTypeValueSchema = z.enum(['none', 'auth-role', 'auth-token'])

export type RedisAuthTypeValue = z.infer<typeof RedisAuthTypeValueSchema>

export const RedisSettingsSchema = z
  .object({
    ServerName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Fully qualified domain name of the endpoint.' }),
    ),
    Port: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Transmission Control Protocol (TCP) port for the endpoint.' }),
    ),
    SslSecurityProtocol: z
      .intersection(
        SslSecurityProtocolValueSchema,
        z
          .any()
          .meta({
            description:
              "<p>The connection to a Redis target endpoint using Transport Layer Security (TLS). Valid values include <code>plaintext</code> and <code>ssl-encryption</code>. The default is <code>ssl-encryption</code>. The <code>ssl-encryption</code> option makes an encrypted connection. Optionally, you can identify an Amazon Resource Name (ARN) for an SSL certificate authority (CA) using the <code>SslCaCertificateArn </code>setting. If an ARN isn't given for a CA, DMS uses the Amazon root CA.</p> <p>The <code>plaintext</code> option doesn't provide Transport Layer Security (TLS) encryption for traffic between endpoint and database.</p>",
          }),
      )
      .exactOptional(),
    AuthType: z
      .intersection(
        RedisAuthTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The type of authentication to perform when connecting to a Redis target. Options include <code>none</code>, <code>auth-token</code>, and <code>auth-role</code>. The <code>auth-token</code> option requires an <code>AuthPassword</code> value to be provided. The <code>auth-role</code> option requires <code>AuthUserName</code> and <code>AuthPassword</code> values to be provided.',
          }),
      )
      .exactOptional(),
    AuthUserName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user name provided with the <code>auth-role</code> option of the <code>AuthType</code> setting for a Redis target endpoint.',
          }),
      )
      .exactOptional(),
    AuthPassword: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({
            description:
              'The password provided with the <code>auth-role</code> and <code>auth-token</code> options of the <code>AuthType</code> setting for a Redis target endpoint.',
          }),
      )
      .exactOptional(),
    SslCaCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the certificate authority (CA) that DMS uses to connect to your Redis target endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a Redis target endpoint.' })

export type RedisSettings = z.infer<typeof RedisSettingsSchema>

export const GcpMySQLSettingsSchema = z
  .object({
    AfterConnectScript: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a script to run immediately after DMS connects to the endpoint. The migration task continues running regardless if the SQL statement succeeds or fails.</p> <p>For this parameter, provide the code of the script itself, not the name of a file containing the script. </p>',
          }),
      )
      .exactOptional(),
    CleanSourceMetadataOnMismatch: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Cleans and recreates table metadata information on the replication instance when a mismatch occurs. For example, in a situation where running an alter DDL on the table could result in different information about the table cached in the replication instance. ',
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on either the <code>CreateEndpoint</code> or <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create or modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task. ",
          }),
      )
      .exactOptional(),
    EventsPollInterval: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how often to check the binary log for new changes/events when the database is idle. The default is five seconds.</p> <p>Example: <code>eventsPollInterval=5;</code> </p> <p>In the example, DMS checks for changes in the binary logs every five seconds. </p>',
          }),
      )
      .exactOptional(),
    TargetDbType: z
      .intersection(
        TargetDbTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies where to migrate source tables on the target, either to a single database or multiple databases.</p> <p>Example: <code>targetDbType=MULTIPLE_DATABASES</code> </p>',
          }),
      )
      .exactOptional(),
    MaxFileSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible database.</p> <p>Example: <code>maxFileSize=512</code> </p>',
          }),
      )
      .exactOptional(),
    ParallelLoadThreads: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Improves performance when loading data into the MySQL-compatible target database. Specifies how many threads to use to load the data into the MySQL-compatible target database. Setting a large number of threads can have an adverse effect on database performance, because a separate connection is required for each thread. The default is one.</p> <p>Example: <code>parallelLoadThreads=1</code> </p>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'Endpoint connection password.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(IntegerOptionalSchema, z.any().meta({ description: 'Endpoint TCP port.' }))
      .exactOptional(),
    ServerName: z
      .intersection(StringSchema, z.any().meta({ description: 'The MySQL host name.' }))
      .exactOptional(),
    ServerTimezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the time zone for the source MySQL database.</p> <p>Example: <code>serverTimezone=US/Pacific;</code> </p> <p>Note: Do not enclose time zones in single quotes.</p>',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(StringSchema, z.any().meta({ description: 'Endpoint connection user name.' }))
      .exactOptional(),
    SecretsManagerAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity and grants the required permissions to access the value in <code>SecretsManagerSecret.</code> The role must allow the <code>iam:PassRole</code> action. <code>SecretsManagerSecret</code> has the value of the Amazon Web Services Secrets Manager secret that allows access to the MySQL endpoint.</p> <note> <p>You can specify one of two sets of values for these permissions. You can specify the values for this setting and <code>SecretsManagerSecretId</code>. Or you can specify clear-text values for <code>UserName</code>, <code>Password</code>, <code>ServerName</code>, and <code>Port</code>. You can\'t specify both. For more information on creating this <code>SecretsManagerSecret</code> and the <code>SecretsManagerAccessRoleArn</code> and <code>SecretsManagerSecretId</code> required to access it, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#security-iam-secretsmanager">Using secrets to access Database Migration Service resources</a> in the Database Migration Service User Guide. </p> </note>',
          }),
      )
      .exactOptional(),
    SecretsManagerSecretId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The full ARN, partial ARN, or friendly name of the <code>SecretsManagerSecret</code> that contains the MySQL endpoint connection details. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' })

export type GcpMySQLSettings = z.infer<typeof GcpMySQLSettingsSchema>

export const EndpointSchema = z
  .object({
    EndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        ReplicationEndpointTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          }),
      )
      .exactOptional(),
    EngineDisplayName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user name used to connect to the endpoint.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the server at the endpoint.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port value used to access the endpoint.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the database at the endpoint.' }),
      )
      .exactOptional(),
    ExtraConnectionAttributes: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Additional connection attributes used to connect to the endpoint.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the endpoint.' }))
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    EndpointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) used for SSL connection to the endpoint.',
          }),
      )
      .exactOptional(),
    SslMode: z
      .intersection(
        DmsSslModeValueSchema,
        z
          .any()
          .meta({
            description:
              'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
          }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    ExternalTableDefinition: z
      .intersection(StringSchema, z.any().meta({ description: 'The external table definition.' }))
      .exactOptional(),
    ExternalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' Value returned by a call to CreateEndpoint that can be used for cross-account validation. Use it on a subsequent call to CreateEndpoint to create the endpoint with a cross-account. ',
          }),
      )
      .exactOptional(),
    DynamoDbSettings: z
      .intersection(
        DynamoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the DynamoDB target endpoint. For more information, see the <code>DynamoDBSettings</code> structure.',
          }),
      )
      .exactOptional(),
    S3Settings: z
      .intersection(
        S3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the S3 target endpoint. For more information, see the <code>S3Settings</code> structure.',
          }),
      )
      .exactOptional(),
    DmsTransferSettings: z
      .intersection(
        DmsTransferSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the DMS Transfer type source. For more information, see the DmsTransferSettings structure. ',
          }),
      )
      .exactOptional(),
    MongoDbSettings: z
      .intersection(
        MongoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the MongoDB source endpoint. For more information, see the <code>MongoDbSettings</code> structure.',
          }),
      )
      .exactOptional(),
    KinesisSettings: z
      .intersection(
        KinesisSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Amazon Kinesis target endpoint. For more information, see the <code>KinesisSettings</code> structure.',
          }),
      )
      .exactOptional(),
    KafkaSettings: z
      .intersection(
        KafkaSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Apache Kafka target endpoint. For more information, see the <code>KafkaSettings</code> structure.',
          }),
      )
      .exactOptional(),
    ElasticsearchSettings: z
      .intersection(
        ElasticsearchSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the OpenSearch source endpoint. For more information, see the <code>ElasticsearchSettings</code> structure.',
          }),
      )
      .exactOptional(),
    NeptuneSettings: z
      .intersection(
        NeptuneSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Amazon Neptune target endpoint. For more information, see the <code>NeptuneSettings</code> structure.',
          }),
      )
      .exactOptional(),
    RedshiftSettings: z
      .intersection(
        RedshiftSettingsSchema,
        z.any().meta({ description: 'Settings for the Amazon Redshift endpoint.' }),
      )
      .exactOptional(),
    PostgreSQLSettings: z
      .intersection(
        PostgreSQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the PostgreSQL source and target endpoint. For more information, see the <code>PostgreSQLSettings</code> structure.',
          }),
      )
      .exactOptional(),
    MySQLSettings: z
      .intersection(
        MySQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the MySQL source and target endpoint. For more information, see the <code>MySQLSettings</code> structure.',
          }),
      )
      .exactOptional(),
    OracleSettings: z
      .intersection(
        OracleSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Oracle source and target endpoint. For more information, see the <code>OracleSettings</code> structure.',
          }),
      )
      .exactOptional(),
    SybaseSettings: z
      .intersection(
        SybaseSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the SAP ASE source and target endpoint. For more information, see the <code>SybaseSettings</code> structure.',
          }),
      )
      .exactOptional(),
    MicrosoftSQLServerSettings: z
      .intersection(
        MicrosoftSQLServerSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Microsoft SQL Server source and target endpoint. For more information, see the <code>MicrosoftSQLServerSettings</code> structure.',
          }),
      )
      .exactOptional(),
    IBMDb2Settings: z
      .intersection(
        IBMDb2SettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the IBM Db2 LUW source endpoint. For more information, see the <code>IBMDb2Settings</code> structure. ',
          }),
      )
      .exactOptional(),
    DocDbSettings: DocDbSettingsSchema.exactOptional(),
    RedisSettings: z
      .intersection(
        RedisSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings for the Redis target endpoint. For more information, see the <code>RedisSettings</code> structure.',
          }),
      )
      .exactOptional(),
    GcpMySQLSettings: z
      .intersection(
        GcpMySQLSettingsSchema,
        z.any().meta({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an endpoint of a database instance in response to operations such as the following:</p> <ul> <li> <p> <code>CreateEndpoint</code> </p> </li> <li> <p> <code>DescribeEndpoint</code> </p> </li> <li> <p> <code>ModifyEndpoint</code> </p> </li> </ul>',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const CreateEndpointResponseSchema = z
  .object({
    Endpoint: z
      .intersection(EndpointSchema, z.any().meta({ description: 'The endpoint that was created.' }))
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateEndpointResponse = z.infer<typeof CreateEndpointResponseSchema>

export const CreateEndpointMessageSchema = z
  .object({
    EndpointIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive hyphens.",
        }),
    ),
    EndpointType: z.intersection(
      ReplicationEndpointTypeValueSchema,
      z
        .any()
        .meta({
          description:
            'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
        }),
    ),
    EngineName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of engine for the endpoint. Valid values, depending on the <code>EndpointType</code> value, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"opensearch"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"docdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
        }),
    ),
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user name to be used to log in to the endpoint database.' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z
          .any()
          .meta({ description: 'The password to be used to log in to the endpoint database.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the server where the endpoint database resides.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port used by the endpoint database.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName. To migrate to a specific database, use this setting and <code>targetDbType</code>.',
          }),
      )
      .exactOptional(),
    ExtraConnectionAttributes: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Additional attributes associated with the connection. Each attribute is specified as a name-value pair associated by an equal sign (=). Multiple attributes are separated by a semicolon (;) with no additional white space. For information on the attributes available for connecting your source or target endpoint, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Endpoints.html">Working with DMS Endpoints</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tags to be assigned to the endpoint.' }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the certificate.' }),
      )
      .exactOptional(),
    SslMode: z
      .intersection(
        DmsSslModeValueSchema,
        z
          .any()
          .meta({
            description:
              'The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is <code>none</code> ',
          }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for the service access role that you want to use to create the endpoint. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    ExternalTableDefinition: z
      .intersection(StringSchema, z.any().meta({ description: 'The external table definition. ' }))
      .exactOptional(),
    DynamoDbSettings: z
      .intersection(
        DynamoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    S3Settings: z
      .intersection(
        S3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    DmsTransferSettings: z
      .intersection(
        DmsTransferSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Possible settings include the following:</p> <ul> <li> <p> <code>ServiceAccessRoleArn</code> - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p> <code>BucketName</code> - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string", } </code> </p>',
          }),
      )
      .exactOptional(),
    MongoDbSettings: z
      .intersection(
        MongoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    KinesisSettings: z
      .intersection(
        KinesisSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    KafkaSettings: z
      .intersection(
        KafkaSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    ElasticsearchSettings: z
      .intersection(
        ElasticsearchSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide</i>.',
          }),
      )
      .exactOptional(),
    NeptuneSettings: z
      .intersection(
        NeptuneSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    RedshiftSettings: RedshiftSettingsSchema.exactOptional(),
    PostgreSQLSettings: z
      .intersection(
        PostgreSQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    MySQLSettings: z
      .intersection(
        MySQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    OracleSettings: z
      .intersection(
        OracleSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    SybaseSettings: z
      .intersection(
        SybaseSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    MicrosoftSQLServerSettings: z
      .intersection(
        MicrosoftSQLServerSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    IBMDb2Settings: z
      .intersection(
        IBMDb2SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          }),
      )
      .exactOptional(),
    DocDbSettings: DocDbSettingsSchema.exactOptional(),
    RedisSettings: z
      .intersection(
        RedisSettingsSchema,
        z.any().meta({ description: 'Settings in JSON format for the target Redis endpoint.' }),
      )
      .exactOptional(),
    GcpMySQLSettings: z
      .intersection(
        GcpMySQLSettingsSchema,
        z.any().meta({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateEndpointMessage = z.infer<typeof CreateEndpointMessageSchema>

export const KMSKeyNotAccessibleFaultSchema = z.any()

export type KMSKeyNotAccessibleFault = z.infer<typeof KMSKeyNotAccessibleFaultSchema>

export const ResourceAlreadyExistsFaultSchema = z.any()

export type ResourceAlreadyExistsFault = z.infer<typeof ResourceAlreadyExistsFaultSchema>

export const ResourceQuotaExceededFaultSchema = z.any()

export type ResourceQuotaExceededFault = z.infer<typeof ResourceQuotaExceededFaultSchema>

export const S3AccessDeniedFaultSchema = z.any()

export type S3AccessDeniedFault = z.infer<typeof S3AccessDeniedFaultSchema>

export const SourceIdsListSchema = z.array(StringSchema)

export type SourceIdsList = z.infer<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = z.array(StringSchema)

export type EventCategoriesList = z.infer<typeof EventCategoriesListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const EventSubscriptionSchema = z
  .object({
    CustomerAwsId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services customer account associated with the DMS event notification subscription.',
          }),
      )
      .exactOptional(),
    CustSubscriptionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DMS event notification subscription Id.' }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The topic ARN of the DMS event notification subscription.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the DMS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that DMS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          }),
      )
      .exactOptional(),
    SubscriptionCreationTime: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The time the DMS event notification subscription was created.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
          }),
      )
      .exactOptional(),
    SourceIdsList: z
      .intersection(
        SourceIdsListSchema,
        z.any().meta({ description: 'A list of source Ids for the event subscription.' }),
      )
      .exactOptional(),
    EventCategoriesList: z
      .intersection(
        EventCategoriesListSchema,
        z.any().meta({ description: 'A lists of event categories.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value that indicates if the event subscription is enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an event notification subscription created by the <code>CreateEventSubscription</code> operation.',
  })

export type EventSubscription = z.infer<typeof EventSubscriptionSchema>

export const CreateEventSubscriptionResponseSchema = z
  .object({
    EventSubscription: z
      .intersection(
        EventSubscriptionSchema,
        z.any().meta({ description: 'The event subscription that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateEventSubscriptionResponse = z.infer<typeof CreateEventSubscriptionResponseSchema>

export const CreateEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the DMS event notification subscription. This name must be less than 255 characters.',
        }),
    ),
    SnsTopicArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it. ',
        }),
    ),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p> The type of DMS resource that generates the events. For example, if you want to be notified of events generated by a replication instance, you set this parameter to <code>replication-instance</code>. If this value isn't specified, all events are returned. </p> <p>Valid values: <code>replication-instance</code> | <code>replication-task</code> </p>",
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of event categories for a source type that you want to subscribe to. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    SourceIds: z
      .intersection(
        SourceIdsListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of identifiers for which DMS provides notification events.</p> <p>If you don't specify a value, notifications are provided for all sources.</p> <p>If you specify multiple values, they must be of the same type. For example, if you specify a database instance ID, then all of the other values must be database instance IDs.</p>",
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' A Boolean value; set to <code>true</code> to activate the subscription, or set to <code>false</code> to create the subscription but not activate it. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tags to be assigned to the event subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateEventSubscriptionMessage = z.infer<typeof CreateEventSubscriptionMessageSchema>

export const SNSInvalidTopicFaultSchema = z.any()

export type SNSInvalidTopicFault = z.infer<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = z.any()

export type SNSNoAuthorizationFault = z.infer<typeof SNSNoAuthorizationFaultSchema>

export const KMSAccessDeniedFaultSchema = z.any()

export type KMSAccessDeniedFault = z.infer<typeof KMSAccessDeniedFaultSchema>

export const KMSDisabledFaultSchema = z.any()

export type KMSDisabledFault = z.infer<typeof KMSDisabledFaultSchema>

export const KMSInvalidStateFaultSchema = z.any()

export type KMSInvalidStateFault = z.infer<typeof KMSInvalidStateFaultSchema>

export const KMSNotFoundFaultSchema = z.any()

export type KMSNotFoundFault = z.infer<typeof KMSNotFoundFaultSchema>

export const KMSThrottlingFaultSchema = z.any()

export type KMSThrottlingFault = z.infer<typeof KMSThrottlingFaultSchema>

export const CreateFleetAdvisorCollectorResponseSchema = z.object({
  CollectorReferencedId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique ID of the new Fleet Advisor collector, for example: <code>22fda70c-40d5-4acf-b233-a495bd8eb7f5</code> ',
        }),
    )
    .exactOptional(),
  CollectorName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the new Fleet Advisor collector.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A summary description of the Fleet Advisor collector.' }),
    )
    .exactOptional(),
  ServiceAccessRoleArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
        }),
    )
    .exactOptional(),
  S3BucketName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon S3 bucket that the collector uses to store inventory metadata.',
        }),
    )
    .exactOptional(),
})

export type CreateFleetAdvisorCollectorResponse = z.infer<
  typeof CreateFleetAdvisorCollectorResponseSchema
>

export const CreateFleetAdvisorCollectorRequestSchema = z.object({
  CollectorName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of your Fleet Advisor collector (for example, <code>sample-collector</code>).',
      }),
  ),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A summary description of your Fleet Advisor collector.' }),
    )
    .exactOptional(),
  ServiceAccessRoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
      }),
  ),
  S3BucketName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
      }),
  ),
})

export type CreateFleetAdvisorCollectorRequest = z.infer<
  typeof CreateFleetAdvisorCollectorRequestSchema
>

export const S3ResourceNotFoundFaultSchema = z.any()

export type S3ResourceNotFoundFault = z.infer<typeof S3ResourceNotFoundFaultSchema>

export const VpcSecurityGroupMembershipSchema = z
  .object({
    VpcSecurityGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The VPC security group ID.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the VPC security group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the status of a security group associated with the virtual private cloud (VPC) hosting your replication and DB instances.',
  })

export type VpcSecurityGroupMembership = z.infer<typeof VpcSecurityGroupMembershipSchema>

export const VpcSecurityGroupMembershipListSchema = z.array(VpcSecurityGroupMembershipSchema)

export type VpcSecurityGroupMembershipList = z.infer<typeof VpcSecurityGroupMembershipListSchema>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The name of an Availability Zone for use during database migration. <code>AvailabilityZone</code> is an optional parameter to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationInstance.html"> <code>CreateReplicationInstance</code> </a> operation, and it’s value relates to the Amazon Web Services Region of an endpoint. For example, the availability zone of an endpoint in the us-east-1 region might be us-east-1a, us-east-1b, us-east-1c, or us-east-1d.',
  })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The subnet identifier.' }))
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z.any().meta({ description: 'The Availability Zone of the subnet.' }),
      )
      .exactOptional(),
    SubnetStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the subnet.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'In response to a request by the <code>DescribeReplicationSubnetGroups</code> operation, this object identifies a subnet by its given Availability Zone, subnet identifier, and status.',
  })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(SubnetSchema)

export type SubnetList = z.infer<typeof SubnetListSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ReplicationSubnetGroupSchema = z
  .object({
    ReplicationSubnetGroupIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the replication instance subnet group.' }),
      )
      .exactOptional(),
    ReplicationSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description for the replication subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the VPC.' }))
      .exactOptional(),
    SubnetGroupStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the subnet group.' }))
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z.any().meta({ description: 'The subnets that are in the subnet group.' }),
      )
      .exactOptional(),
    SupportedNetworkTypes: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a subnet group in response to a request by the <code>DescribeReplicationSubnetGroups</code> operation.',
  })

export type ReplicationSubnetGroup = z.infer<typeof ReplicationSubnetGroupSchema>

export const ReplicationPendingModifiedValuesSchema = z
  .object({
    ReplicationInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The engine version number of the replication instance.' }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the values of pending modifications to a replication instance. This data type is an object of the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ReplicationInstance.html"> <code>ReplicationInstance</code> </a> user-defined data type. ',
  })

export type ReplicationPendingModifiedValues = z.infer<
  typeof ReplicationPendingModifiedValuesSchema
>

export const ReplicationInstancePublicIpAddressListSchema = z.array(StringSchema)

export type ReplicationInstancePublicIpAddressList = z.infer<
  typeof ReplicationInstancePublicIpAddressListSchema
>

export const ReplicationInstancePrivateIpAddressListSchema = z.array(StringSchema)

export type ReplicationInstancePrivateIpAddressList = z.infer<
  typeof ReplicationInstancePrivateIpAddressListSchema
>

export const ReplicationInstanceIpv6AddressListSchema = z.array(StringSchema)

export type ReplicationInstanceIpv6AddressList = z.infer<
  typeof ReplicationInstanceIpv6AddressListSchema
>

export const ReplicationInstanceSchema = z
  .object({
    ReplicationInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>',
          }),
      )
      .exactOptional(),
    ReplicationInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          }),
      )
      .exactOptional(),
    ReplicationInstanceStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>"available"</code> </p> </li> <li> <p> <code>"creating"</code> </p> </li> <li> <p> <code>"deleted"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"modifying"</code> </p> </li> <li> <p> <code>"upgrading"</code> </p> </li> <li> <p> <code>"rebooting"</code> </p> </li> <li> <p> <code>"resetting-master-credentials"</code> </p> </li> <li> <p> <code>"storage-full"</code> </p> </li> <li> <p> <code>"incompatible-credentials"</code> </p> </li> <li> <p> <code>"incompatible-network"</code> </p> </li> <li> <p> <code>"maintenance"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    InstanceCreateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time the replication instance was created.' }),
      )
      .exactOptional(),
    VpcSecurityGroups: z
      .intersection(
        VpcSecurityGroupMembershipListSchema,
        z.any().meta({ description: 'The VPC security group for the instance.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone for the instance.' }),
      )
      .exactOptional(),
    ReplicationSubnetGroup: z
      .intersection(
        ReplicationSubnetGroupSchema,
        z.any().meta({ description: 'The subnet group for the replication instance.' }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.',
          }),
      )
      .exactOptional(),
    PendingModifiedValues: z
      .intersection(
        ReplicationPendingModifiedValuesSchema,
        z.any().meta({ description: 'The pending modification values.' }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value indicating if minor version upgrades will be automatically applied to the instance.',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      )
      .exactOptional(),
    ReplicationInstancePublicIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The public IP address of the replication instance.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ReplicationInstancePrivateIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The private IP address of the replication instance.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ReplicationInstancePublicIpAddresses: z
      .intersection(
        ReplicationInstancePublicIpAddressListSchema,
        z
          .any()
          .meta({ description: 'One or more public IP addresses for the replication instance.' }),
      )
      .exactOptional(),
    ReplicationInstancePrivateIpAddresses: z
      .intersection(
        ReplicationInstancePrivateIpAddressListSchema,
        z
          .any()
          .meta({ description: 'One or more private IP addresses for the replication instance.' }),
      )
      .exactOptional(),
    ReplicationInstanceIpv6Addresses: z
      .intersection(
        ReplicationInstanceIpv6AddressListSchema,
        z.any().meta({ description: 'One or more IPv6 addresses for the replication instance.' }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
          }),
      )
      .exactOptional(),
    SecondaryAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone of the standby replication instance in a Multi-AZ deployment.',
          }),
      )
      .exactOptional(),
    FreeUntil: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              ' The expiration date of the free replication instance that is part of the Free DMS program. ',
          }),
      )
      .exactOptional(),
    DnsNameServers: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The DNS name servers supported for the replication instance to access your on-premise source or target database.',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information that defines a replication instance.' })

export type ReplicationInstance = z.infer<typeof ReplicationInstanceSchema>

export const CreateReplicationInstanceResponseSchema = z
  .object({
    ReplicationInstance: z
      .intersection(
        ReplicationInstanceSchema,
        z.any().meta({ description: 'The replication instance that was created.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateReplicationInstanceResponse = z.infer<
  typeof CreateReplicationInstanceResponseSchema
>

export const VpcSecurityGroupIdListSchema = z.array(StringSchema)

export type VpcSecurityGroupIdList = z.infer<typeof VpcSecurityGroupIdListSchema>

export const CreateReplicationInstanceMessageSchema = z
  .object({
    ReplicationInstanceIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The replication instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
        }),
    ),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage (in gigabytes) to be initially allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    ReplicationInstanceClass: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
        }),
    ),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Availability Zone where the replication instance will be created. The default value is a random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for example: <code>us-east-1d</code> ",
          }),
      )
      .exactOptional(),
    ReplicationSubnetGroupIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A subnet group to associate with the replication instance.' }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Default: A 30-minute window selected at random from an 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p>',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that indicates whether minor engine upgrades are applied automatically to the replication instance during the maintenance window. This parameter defaults to <code>true</code>.</p> <p>Default: <code>true</code> </p> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you create a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you create a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter. </p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'One or more tags to be assigned to the replication instance.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
          }),
      )
      .exactOptional(),
    PubliclyAccessible: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ',
          }),
      )
      .exactOptional(),
    DnsNameServers: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A list of custom DNS name servers supported for the replication instance to access your on-premise source or target database. This list overrides the default name servers supported by the replication instance. You can specify a comma-separated list of internet addresses for up to four on-premise DNS name servers. For example: <code>"1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4"</code> ',
          }),
      )
      .exactOptional(),
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateReplicationInstanceMessage = z.infer<
  typeof CreateReplicationInstanceMessageSchema
>

export const InsufficientResourceCapacityFaultSchema = z.any()

export type InsufficientResourceCapacityFault = z.infer<
  typeof InsufficientResourceCapacityFaultSchema
>

export const StorageQuotaExceededFaultSchema = z.any()

export type StorageQuotaExceededFault = z.infer<typeof StorageQuotaExceededFaultSchema>

export const ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema = z.any()

export type ReplicationSubnetGroupDoesNotCoverEnoughAZs = z.infer<
  typeof ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const InvalidSubnetSchema = z.any()

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const CreateReplicationSubnetGroupResponseSchema = z
  .object({
    ReplicationSubnetGroup: z
      .intersection(
        ReplicationSubnetGroupSchema,
        z.any().meta({ description: 'The replication subnet group that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ ReplicationSubnetGroup: {} }] })

export type CreateReplicationSubnetGroupResponse = z.infer<
  typeof CreateReplicationSubnetGroupResponseSchema
>

export const SubnetIdentifierListSchema = z.array(StringSchema)

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateReplicationSubnetGroupMessageSchema = z
  .object({
    ReplicationSubnetGroupIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the replication subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters, periods, spaces, underscores, or hyphens. Must not be "default".</p> <p>Example: <code>mySubnetgroup</code> </p>',
        }),
    ),
    ReplicationSubnetGroupDescription: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The description for the subnet group.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'One or more subnet IDs to be assigned to the subnet group.' }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tags to be assigned to the subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateReplicationSubnetGroupMessage = z.infer<
  typeof CreateReplicationSubnetGroupMessageSchema
>

export const MigrationTypeValueSchema = z.enum(['full-load', 'cdc', 'full-load-and-cdc'])

export type MigrationTypeValue = z.infer<typeof MigrationTypeValueSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ReplicationTaskStatsSchema = z
  .object({
    FullLoadProgressPercent: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The percent complete for the full load migration task.' }),
      )
      .exactOptional(),
    ElapsedTimeMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The elapsed time of the task, in milliseconds.' }),
      )
      .exactOptional(),
    TablesLoaded: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of tables loaded for this task.' }),
      )
      .exactOptional(),
    TablesLoading: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of tables currently loading for this task.' }),
      )
      .exactOptional(),
    TablesQueued: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of tables queued for this task.' }),
      )
      .exactOptional(),
    TablesErrored: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of errors that have occurred during this task.' }),
      )
      .exactOptional(),
    FreshStartDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date the replication task was started either with a fresh start or a target reload.',
          }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date the replication task was started either with a fresh start or a resume. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html#DMS-StartReplicationTask-request-StartReplicationTaskType">StartReplicationTaskType</a>.',
          }),
      )
      .exactOptional(),
    StopDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the replication task was stopped.' }),
      )
      .exactOptional(),
    FullLoadStartDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the replication task full load was started.' }),
      )
      .exactOptional(),
    FullLoadFinishDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the replication task full load was completed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'In response to a request by the <code>DescribeReplicationTasks</code> operation, this object provides a collection of statistics about a replication task.',
  })

export type ReplicationTaskStats = z.infer<typeof ReplicationTaskStatsSchema>

export const ReplicationTaskSchema = z
  .object({
    ReplicationTaskIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user-assigned replication task identifier or name.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SourceEndpointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that uniquely identifies the endpoint.',
          }),
      )
      .exactOptional(),
    TargetEndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN that uniquely identifies the endpoint.' }),
      )
      .exactOptional(),
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the replication instance.' }),
      )
      .exactOptional(),
    MigrationType: z
      .intersection(
        MigrationTypeValueSchema,
        z.any().meta({ description: 'The type of migration.' }),
      )
      .exactOptional(),
    TableMappings: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Table mappings specified in the task.' }),
      )
      .exactOptional(),
    ReplicationTaskSettings: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The settings for the replication task.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the replication task. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"moving"</code> – The task is being moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"creating"</code> – The task is being created in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_CreateReplicationTask.html"> <code>CreateReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"deleting"</code> – The task is being deleted in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed"</code> – The task failed to successfully complete the database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"failed-move"</code> – The task failed to move in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"modifying"</code> – The task definition is being modified in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_ModifyReplicationTask.html"> <code>ModifyReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"ready"</code> – The task is in a <code>ready</code> state where it can respond to other task operations, such as <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> or <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_DeleteReplicationTask.html"> <code>DeleteReplicationTask</code> </a>. </p> </li> <li> <p> <code>"running"</code> – The task is performing a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"starting"</code> – The task is preparing to perform a database migration in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTask.html"> <code>StartReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopped"</code> – The task has stopped in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"stopping"</code> – The task is preparing to stop in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StopReplicationTask.html"> <code>StopReplicationTask</code> </a> operation.</p> </li> <li> <p> <code>"testing"</code> – The database migration specified for this task is being tested in response to running either the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> or the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation.</p> <note> <p> <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> is an improved premigration task assessment operation. The <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessment.html"> <code>StartReplicationTaskAssessment</code> </a> operation assesses data type compatibility only between the source and target database of a given migration task. In contrast, <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartReplicationTaskAssessmentRun.html"> <code>StartReplicationTaskAssessmentRun</code> </a> enables you to specify a variety of premigration task assessments in addition to data type compatibility. These assessments include ones for the validity of primary key definitions and likely issues with database migration performance, among others.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastFailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The last error (failure) message generated for the replication task.',
          }),
      )
      .exactOptional(),
    StopReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason the replication task was stopped. This response parameter can return one of the following values:</p> <ul> <li> <p> <code>"Stop Reason NORMAL"</code> </p> </li> <li> <p> <code>"Stop Reason RECOVERABLE_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FATAL_ERROR"</code> </p> </li> <li> <p> <code>"Stop Reason FULL_LOAD_ONLY_FINISHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_FULL_LOAD"</code> – Full load completed, with cached changes not applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_CACHED_EVENTS"</code> – Full load completed, with cached changes applied</p> </li> <li> <p> <code>"Stop Reason EXPRESS_LICENSE_LIMITS_REACHED"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AFTER_DDL_APPLY"</code> – User-defined stop task after DDL applied</p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_MEMORY"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_DUE_TO_LOW_DISK"</code> </p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_SERVER_TIME"</code> – User-defined server time for stopping task</p> </li> <li> <p> <code>"Stop Reason STOPPED_AT_COMMIT_TIME"</code> – User-defined commit time for stopping task</p> </li> <li> <p> <code>"Stop Reason RECONFIGURATION_RESTART"</code> </p> </li> <li> <p> <code>"Stop Reason RECYCLE_TASK"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReplicationTaskCreationDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the replication task was created.' }),
      )
      .exactOptional(),
    ReplicationTaskStartDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the replication task is scheduled to start.' }),
      )
      .exactOptional(),
    CdcStartPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to start. Use either <code>CdcStartPosition</code> or <code>CdcStartTime</code> to specify when you want the CDC operation to start. Specifying both values results in an error.</p> <p>The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p>',
          }),
      )
      .exactOptional(),
    CdcStopPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          }),
      )
      .exactOptional(),
    RecoveryCheckpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You can provide this value to the <code>CdcStartPosition</code> parameter to start a CDC operation that begins at that checkpoint.',
          }),
      )
      .exactOptional(),
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      )
      .exactOptional(),
    ReplicationTaskStats: z
      .intersection(
        ReplicationTaskStatsSchema,
        z
          .any()
          .meta({
            description:
              'The statistics for the task, including elapsed time, tables loaded, and table errors.',
          }),
      )
      .exactOptional(),
    TaskData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    TargetReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the replication instance to which this task is moved in response to running the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_MoveReplicationTask.html"> <code>MoveReplicationTask</code> </a> operation. Otherwise, this response parameter isn\'t a member of the <code>ReplicationTask</code> object.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes a replication task created by the <code>CreateReplicationTask</code> operation.',
  })

export type ReplicationTask = z.infer<typeof ReplicationTaskSchema>

export const CreateReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The replication task that was created.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateReplicationTaskResponse = z.infer<typeof CreateReplicationTaskResponseSchema>

export const CreateReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>An identifier for the replication task.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        }),
    ),
    SourceEndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies the source endpoint.',
        }),
    ),
    TargetEndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) that uniquely identifies the target endpoint.',
        }),
    ),
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of a replication instance.' }),
    ),
    MigrationType: z.intersection(
      MigrationTypeValueSchema,
      z
        .any()
        .meta({
          description:
            'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
        }),
    ),
    TableMappings: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The table mappings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html">Using Table Mapping to Specify Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
        }),
    ),
    ReplicationTaskSettings: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Overall settings for the task, in JSON format. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.html">Specifying Task Settings for Database Migration Service Tasks</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    CdcStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          }),
      )
      .exactOptional(),
    CdcStartPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcStopPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'One or more tags to be assigned to the replication task.' }),
      )
      .exactOptional(),
    TaskData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    ResourceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateReplicationTaskMessage = z.infer<typeof CreateReplicationTaskMessageSchema>

export const CertificateWalletSchema = z.string()

export type CertificateWallet = z.infer<typeof CertificateWalletSchema>

export const CertificateSchema = z
  .object({
    CertificateIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    CertificateCreationDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date that the certificate was created.' }),
      )
      .exactOptional(),
    CertificatePem: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
          }),
      )
      .exactOptional(),
    CertificateWallet: z
      .intersection(
        CertificateWalletSchema,
        z
          .any()
          .meta({
            description:
              'The location of an imported Oracle Wallet certificate for use with SSL. Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> ',
          }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the certificate.' }),
      )
      .exactOptional(),
    CertificateOwner: z
      .intersection(StringSchema, z.any().meta({ description: 'The owner of the certificate.' }))
      .exactOptional(),
    ValidFromDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The beginning date that the certificate is valid.' }),
      )
      .exactOptional(),
    ValidToDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The final date that the certificate is valid.' }),
      )
      .exactOptional(),
    SigningAlgorithm: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The signing algorithm for the certificate.' }),
      )
      .exactOptional(),
    KeyLength: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The key length of the cryptographic algorithm being used.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The SSL certificate that can be used to encrypt connections between the endpoints and the replication instance.',
  })

export type Certificate = z.infer<typeof CertificateSchema>

export const DeleteCertificateResponseSchema = z
  .object({
    Certificate: z
      .intersection(
        CertificateSchema,
        z.any().meta({ description: 'The Secure Sockets Layer (SSL) certificate.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Certificate: {} }] })

export type DeleteCertificateResponse = z.infer<typeof DeleteCertificateResponseSchema>

export const DeleteCertificateMessageSchema = z.object({
  CertificateArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
  ),
})

export type DeleteCertificateMessage = z.infer<typeof DeleteCertificateMessageSchema>

export const ConnectionSchema = z
  .object({
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the replication instance.' }),
      )
      .exactOptional(),
    EndpointArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN string that uniquely identifies the endpoint.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The connection status. This parameter can return one of the following values:</p> <ul> <li> <p> <code>"successful"</code> </p> </li> <li> <p> <code>"testing"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"deleting"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastFailureMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message when the connection last failed.' }),
      )
      .exactOptional(),
    EndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the endpoint. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    ReplicationInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The replication instance identifier. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Status of the connection between an endpoint and a replication instance, including Amazon Resource Names (ARNs) and the last error message issued.',
  })

export type Connection = z.infer<typeof ConnectionSchema>

export const DeleteConnectionResponseSchema = z
  .object({
    Connection: z
      .intersection(
        ConnectionSchema,
        z.any().meta({ description: 'The connection that is being deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Connection: {} }] })

export type DeleteConnectionResponse = z.infer<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteConnectionMessage = z.infer<typeof DeleteConnectionMessageSchema>

export const DeleteEndpointResponseSchema = z
  .object({
    Endpoint: z
      .intersection(EndpointSchema, z.any().meta({ description: 'The endpoint that was deleted.' }))
      .exactOptional(),
  })
  .meta({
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
  })

export type DeleteEndpointResponse = z.infer<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteEndpointMessage = z.infer<typeof DeleteEndpointMessageSchema>

export const DeleteEventSubscriptionResponseSchema = z
  .object({
    EventSubscription: z
      .intersection(
        EventSubscriptionSchema,
        z.any().meta({ description: 'The event subscription that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DeleteEventSubscriptionResponse = z.infer<typeof DeleteEventSubscriptionResponseSchema>

export const DeleteEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the DMS event notification subscription to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteEventSubscriptionMessage = z.infer<typeof DeleteEventSubscriptionMessageSchema>

export const DeleteCollectorRequestSchema = z.object({
  CollectorReferencedId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The reference ID of the Fleet Advisor collector to delete.' }),
  ),
})

export type DeleteCollectorRequest = z.infer<typeof DeleteCollectorRequestSchema>

export const CollectorNotFoundFaultSchema = z.any()

export type CollectorNotFoundFault = z.infer<typeof CollectorNotFoundFaultSchema>

export const DeleteFleetAdvisorDatabasesResponseSchema = z.object({
  DatabaseIds: z
    .intersection(
      StringListSchema,
      z.any().meta({ description: 'The IDs of the databases that the operation deleted.' }),
    )
    .exactOptional(),
})

export type DeleteFleetAdvisorDatabasesResponse = z.infer<
  typeof DeleteFleetAdvisorDatabasesResponseSchema
>

export const DeleteFleetAdvisorDatabasesRequestSchema = z.object({
  DatabaseIds: z.intersection(
    StringListSchema,
    z.any().meta({ description: 'The IDs of the Fleet Advisor collector databases to delete.' }),
  ),
})

export type DeleteFleetAdvisorDatabasesRequest = z.infer<
  typeof DeleteFleetAdvisorDatabasesRequestSchema
>

export const InvalidOperationFaultSchema = z.any()

export type InvalidOperationFault = z.infer<typeof InvalidOperationFaultSchema>

export const DeleteReplicationInstanceResponseSchema = z
  .object({
    ReplicationInstance: z
      .intersection(
        ReplicationInstanceSchema,
        z.any().meta({ description: 'The replication instance that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DeleteReplicationInstanceResponse = z.infer<
  typeof DeleteReplicationInstanceResponseSchema
>

export const DeleteReplicationInstanceMessageSchema = z
  .object({
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the replication instance to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteReplicationInstanceMessage = z.infer<
  typeof DeleteReplicationInstanceMessageSchema
>

export const DeleteReplicationSubnetGroupResponseSchema = z
  .object({})
  .meta({ description: '<p/>', examples: [{}] })

export type DeleteReplicationSubnetGroupResponse = z.infer<
  typeof DeleteReplicationSubnetGroupResponseSchema
>

export const DeleteReplicationSubnetGroupMessageSchema = z
  .object({
    ReplicationSubnetGroupIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The subnet group name of the replication instance.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteReplicationSubnetGroupMessage = z.infer<
  typeof DeleteReplicationSubnetGroupMessageSchema
>

export const DeleteReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The deleted replication task.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DeleteReplicationTaskResponse = z.infer<typeof DeleteReplicationTaskResponseSchema>

export const DeleteReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the replication task to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteReplicationTaskMessage = z.infer<typeof DeleteReplicationTaskMessageSchema>

export const DeleteReplicationTaskAssessmentRunResponseSchema = z
  .object({
    ReplicationTaskAssessmentRun: z
      .intersection(
        ReplicationTaskAssessmentRunSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ReplicationTaskAssessmentRun</code> object for the deleted assessment run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DeleteReplicationTaskAssessmentRunResponse = z.infer<
  typeof DeleteReplicationTaskAssessmentRunResponseSchema
>

export const DeleteReplicationTaskAssessmentRunMessageSchema = z
  .object({
    ReplicationTaskAssessmentRunArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the premigration assessment run to be deleted.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteReplicationTaskAssessmentRunMessage = z.infer<
  typeof DeleteReplicationTaskAssessmentRunMessageSchema
>

export const AccountQuotaSchema = z
  .object({
    AccountQuotaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the DMS quota for this Amazon Web Services account.' }),
      )
      .exactOptional(),
    Used: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The amount currently used toward the quota maximum.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The maximum allowed value for the quota.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a quota for an Amazon Web Services account, for example the number of replication instances allowed.',
  })

export type AccountQuota = z.infer<typeof AccountQuotaSchema>

export const AccountQuotaListSchema = z.array(AccountQuotaSchema)

export type AccountQuotaList = z.infer<typeof AccountQuotaListSchema>

export const DescribeAccountAttributesResponseSchema = z
  .object({
    AccountQuotas: z
      .intersection(
        AccountQuotaListSchema,
        z.any().meta({ description: 'Account quota information.' }),
      )
      .exactOptional(),
    UniqueAccountIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique DMS identifier for an account in a particular Amazon Web Services Region. The value of this identifier has the following format: <code>c99999999999</code>. DMS uses this identifier to name artifacts. For example, DMS uses this identifier to name the default Amazon S3 bucket for storing task assessment reports in a given Amazon Web Services Region. The format of this S3 bucket name is the following: <code>dms-<i>AccountNumber</i>-<i>UniqueAccountIdentifier</i>.</code> Here is an example name for this default S3 bucket: <code>dms-111122223333-c44445555666</code>.</p> <note> <p>DMS supports the <code>UniqueAccountIdentifier</code> parameter in versions 3.1.4 and later.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeAccountAttributesResponse = z.infer<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesMessageSchema = z.object({}).meta({ description: '<p/>' })

export type DescribeAccountAttributesMessage = z.infer<
  typeof DescribeAccountAttributesMessageSchema
>

export const IndividualAssessmentNameListSchema = z.array(StringSchema)

export type IndividualAssessmentNameList = z.infer<typeof IndividualAssessmentNameListSchema>

export const DescribeApplicableIndividualAssessmentsResponseSchema = z
  .object({
    IndividualAssessmentNames: z
      .intersection(
        IndividualAssessmentNameListSchema,
        z
          .any()
          .meta({
            description:
              'List of names for the individual assessments supported by the premigration assessment run that you start based on the specified request parameters. For more information on the available individual assessments, including compatibility with different migration task configurations, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Working with premigration assessment runs</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeApplicableIndividualAssessmentsResponse = z.infer<
  typeof DescribeApplicableIndividualAssessmentsResponseSchema
>

export const DescribeApplicableIndividualAssessmentsMessageSchema = z
  .object({
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
          }),
      )
      .exactOptional(),
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of a replication instance on which you want to base the default list of individual assessments.',
          }),
      )
      .exactOptional(),
    SourceEngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of a database engine that the specified replication instance supports as a source.',
          }),
      )
      .exactOptional(),
    TargetEngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of a database engine that the specified replication instance supports as a target.',
          }),
      )
      .exactOptional(),
    MigrationType: z
      .intersection(
        MigrationTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'Name of the migration type that each provided individual assessment must support.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeApplicableIndividualAssessmentsMessage = z.infer<
  typeof DescribeApplicableIndividualAssessmentsMessageSchema
>

export const CertificateListSchema = z.array(CertificateSchema)

export type CertificateList = z.infer<typeof CertificateListSchema>

export const DescribeCertificatesResponseSchema = z
  .object({
    Marker: z
      .intersection(StringSchema, z.any().meta({ description: 'The pagination token.' }))
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({
            description:
              'The Secure Sockets Layer (SSL) certificates associated with the replication instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Certificates: [], Marker: '' }] })

export type DescribeCertificatesResponse = z.infer<typeof DescribeCertificatesResponseSchema>

export const FilterValueListSchema = z.array(StringSchema)

export type FilterValueList = z.infer<typeof FilterValueListSchema>

export const FilterSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter as specified for a <code>Describe*</code> or similar operation.',
        }),
    ),
    Values: z.intersection(
      FilterValueListSchema,
      z
        .any()
        .meta({
          description:
            'The filter value, which can specify one or more values used to narrow the returned results.',
        }),
    ),
  })
  .meta({
    description:
      'Identifies the name and value of a filter object. This filter is used to limit the number and type of DMS objects that are returned for a particular <code>Describe*</code> call or similar operation. Filters are used as an optional parameter for certain API operations. ',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema)

export type FilterList = z.infer<typeof FilterListSchema>

export const DescribeCertificatesMessageSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 10</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeCertificatesMessage = z.infer<typeof DescribeCertificatesMessageSchema>

export const ConnectionListSchema = z.array(ConnectionSchema)

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const DescribeConnectionsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    Connections: z
      .intersection(
        ConnectionListSchema,
        z.any().meta({ description: 'A description of the connections.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeConnectionsResponse = z.infer<typeof DescribeConnectionsResponseSchema>

export const DescribeConnectionsMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeConnectionsMessage = z.infer<typeof DescribeConnectionsMessageSchema>

export const EndpointSettingTypeValueSchema = z.enum(['string', 'boolean', 'integer', 'enum'])

export type EndpointSettingTypeValue = z.infer<typeof EndpointSettingTypeValueSchema>

export const EndpointSettingEnumValuesSchema = z.array(StringSchema)

export type EndpointSettingEnumValues = z.infer<typeof EndpointSettingEnumValuesSchema>

export const EndpointSettingSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name that you want to give the endpoint settings.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        EndpointSettingTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          }),
      )
      .exactOptional(),
    EnumValues: z
      .intersection(
        EndpointSettingEnumValuesSchema,
        z.any().meta({ description: 'Enumerated values to use for this endpoint.' }),
      )
      .exactOptional(),
    Sensitive: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'A value that marks this endpoint setting as sensitive.' }),
      )
      .exactOptional(),
    Units: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unit of measure for this endpoint setting.' }),
      )
      .exactOptional(),
    Applicability: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The relevance or validity of an endpoint setting for an engine name and its endpoint type.',
          }),
      )
      .exactOptional(),
    IntValueMin: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The minimum value of an endpoint setting that is of type <code>int</code>.',
          }),
      )
      .exactOptional(),
    IntValueMax: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum value of an endpoint setting that is of type <code>int</code>.',
          }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The default value of the endpoint setting if no value is specified using <code>CreateEndpoint</code> or <code>ModifyEndpoint</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Endpoint settings.' })

export type EndpointSetting = z.infer<typeof EndpointSettingSchema>

export const EndpointSettingsListSchema = z.array(EndpointSettingSchema)

export type EndpointSettingsList = z.infer<typeof EndpointSettingsListSchema>

export const DescribeEndpointSettingsResponseSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
  EndpointSettings: z
    .intersection(
      EndpointSettingsListSchema,
      z
        .any()
        .meta({
          description:
            'Descriptions of the endpoint settings available for your source or target database engine.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointSettingsResponse = z.infer<
  typeof DescribeEndpointSettingsResponseSchema
>

export const DescribeEndpointSettingsMessageSchema = z.object({
  EngineName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The databse engine used for your source or target endpoint.' }),
  ),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointSettingsMessage = z.infer<typeof DescribeEndpointSettingsMessageSchema>

export const SupportedEndpointTypeSchema = z
  .object({
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          }),
      )
      .exactOptional(),
    SupportsCDC: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates if change data capture (CDC) is supported.' }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        ReplicationEndpointTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          }),
      )
      .exactOptional(),
    ReplicationInstanceEngineMinimumVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The earliest DMS engine version that supports this endpoint engine. Note that endpoint engines released with DMS versions earlier than 3.1.1 do not return a value for this parameter.',
          }),
      )
      .exactOptional(),
    EngineDisplayName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The expanded name for the engine name. For example, if the <code>EngineName</code> parameter is "aurora", this value would be "Amazon Aurora MySQL".',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about types of supported endpoints in response to a request by the <code>DescribeEndpointTypes</code> operation. This information includes the type of endpoint, the database engine name, and whether change data capture (CDC) is supported.',
  })

export type SupportedEndpointType = z.infer<typeof SupportedEndpointTypeSchema>

export const SupportedEndpointTypeListSchema = z.array(SupportedEndpointTypeSchema)

export type SupportedEndpointTypeList = z.infer<typeof SupportedEndpointTypeListSchema>

export const DescribeEndpointTypesResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    SupportedEndpointTypes: z
      .intersection(
        SupportedEndpointTypeListSchema,
        z.any().meta({ description: 'The types of endpoints that are supported.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', SupportedEndpointTypes: [] }] })

export type DescribeEndpointTypesResponse = z.infer<typeof DescribeEndpointTypesResponseSchema>

export const DescribeEndpointTypesMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEndpointTypesMessage = z.infer<typeof DescribeEndpointTypesMessageSchema>

export const EndpointListSchema = z.array(EndpointSchema)

export type EndpointList = z.infer<typeof EndpointListSchema>

export const DescribeEndpointsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(EndpointListSchema, z.any().meta({ description: 'Endpoint description.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Endpoints: [], Marker: '' }] })

export type DescribeEndpointsResponse = z.infer<typeof DescribeEndpointsResponseSchema>

export const DescribeEndpointsMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEndpointsMessage = z.infer<typeof DescribeEndpointsMessageSchema>

export const EventCategoryGroupSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-server | security-group | replication-task</p>',
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description: " A list of event categories from a source type that you've chosen.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Lists categories of events subscribed to, and generated by, the applicable DMS resource type. This data type appears in response to the <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_EventCategoryGroup.html"> <code>DescribeEventCategories</code> </a> action.',
  })

export type EventCategoryGroup = z.infer<typeof EventCategoryGroupSchema>

export const EventCategoryGroupListSchema = z.array(EventCategoryGroupSchema)

export type EventCategoryGroupList = z.infer<typeof EventCategoryGroupListSchema>

export const DescribeEventCategoriesResponseSchema = z
  .object({
    EventCategoryGroupList: z
      .intersection(
        EventCategoryGroupListSchema,
        z.any().meta({ description: 'A list of event categories.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventCategoriesResponse = z.infer<typeof DescribeEventCategoriesResponseSchema>

export const DescribeEventCategoriesMessageSchema = z
  .object({
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-task</p>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z.any().meta({ description: 'Filters applied to the event categories.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventCategoriesMessage = z.infer<typeof DescribeEventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = z.array(EventSubscriptionSchema)

export type EventSubscriptionsList = z.infer<typeof EventSubscriptionsListSchema>

export const DescribeEventSubscriptionsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    EventSubscriptionsList: z
      .intersection(
        EventSubscriptionsListSchema,
        z.any().meta({ description: 'A list of event subscriptions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventSubscriptionsResponse = z.infer<
  typeof DescribeEventSubscriptionsResponseSchema
>

export const DescribeEventSubscriptionsMessageSchema = z
  .object({
    SubscriptionName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the DMS event subscription to be described.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventSubscriptionsMessage = z.infer<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const SourceTypeSchema = z.literal('replication-instance')

export type SourceType = z.infer<typeof SourceTypeSchema>

export const EventSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The identifier of an event source.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | endpoint | replication-task</p>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The event message.' }))
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({ description: 'The event categories available for the specified source type.' }),
      )
      .exactOptional(),
    Date: z
      .intersection(TStampSchema, z.any().meta({ description: 'The date of the event.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an identifiable significant activity that affects a replication instance or task. This object can provide the message, the available event categories, the date and source of the event, and the DMS resource type.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const DescribeEventsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(EventListSchema, z.any().meta({ description: 'The events described.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventsResponse = z.infer<typeof DescribeEventsResponseSchema>

export const DescribeEventsMessageSchema = z
  .object({
    SourceIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The identifier of an event source.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The start time for the events to be listed.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The end time for the events to be listed.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The duration of the events to be listed.' }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description: "A list of event categories for the source type that you've chosen.",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeEventsMessage = z.infer<typeof DescribeEventsMessageSchema>

export const VersionStatusSchema = z.enum(['UP_TO_DATE', 'OUTDATED', 'UNSUPPORTED'])

export type VersionStatus = z.infer<typeof VersionStatusSchema>

export const CollectorStatusSchema = z.enum(['UNREGISTERED', 'ACTIVE'])

export type CollectorStatus = z.infer<typeof CollectorStatusSchema>

export const CollectorHealthCheckSchema = z
  .object({
    CollectorStatus: z
      .intersection(
        CollectorStatusSchema,
        z.any().meta({ description: 'The status of the Fleet Advisor collector.' }),
      )
      .exactOptional(),
    LocalCollectorS3Access: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({ description: 'Whether the local collector can access its Amazon S3 bucket.' }),
      )
      .exactOptional(),
    WebCollectorS3Access: z
      .intersection(
        BooleanOptionalSchema,
        z.any().meta({ description: 'Whether the web collector can access its Amazon S3 bucket.' }),
      )
      .exactOptional(),
    WebCollectorGrantedRoleBasedAccess: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Whether the role that you provided when creating the Fleet Advisor collector has sufficient permissions to access the Fleet Advisor web collector.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the last Fleet Advisor collector health check.' })

export type CollectorHealthCheck = z.infer<typeof CollectorHealthCheckSchema>

export const InventoryDataSchema = z
  .object({
    NumberOfDatabases: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description: 'The number of databases in the Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    NumberOfSchemas: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({ description: 'The number of schemas in the Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a Fleet Advisor collector inventory.' })

export type InventoryData = z.infer<typeof InventoryDataSchema>

export const CollectorResponseSchema = z
  .object({
    CollectorReferencedId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reference ID of the Fleet Advisor collector.' }),
      )
      .exactOptional(),
    CollectorName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Fleet Advisor collector .' }),
      )
      .exactOptional(),
    CollectorVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of your Fleet Advisor collector, in semantic versioning format, for example <code>1.0.2</code> ',
          }),
      )
      .exactOptional(),
    VersionStatus: z
      .intersection(
        VersionStatusSchema,
        z.any().meta({ description: 'Whether the collector version is up to date.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A summary description of the Fleet Advisor collector.' }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.',
          }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that grants permissions to access the specified Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    CollectorHealthCheck: CollectorHealthCheckSchema.exactOptional(),
    LastDataReceived: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp of the last time the collector received data, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          }),
      )
      .exactOptional(),
    RegisteredDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when DMS registered the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when you created the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          }),
      )
      .exactOptional(),
    ModifiedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when DMS last modified the collector, in the following format: <code>2022-01-24T19:04:02.596113Z</code> ',
          }),
      )
      .exactOptional(),
    InventoryData: InventoryDataSchema.exactOptional(),
  })
  .meta({ description: 'Describes a Fleet Advisor collector.' })

export type CollectorResponse = z.infer<typeof CollectorResponseSchema>

export const CollectorResponsesSchema = z.array(CollectorResponseSchema)

export type CollectorResponses = z.infer<typeof CollectorResponsesSchema>

export const DescribeFleetAdvisorCollectorsResponseSchema = z.object({
  Collectors: z
    .intersection(
      CollectorResponsesSchema,
      z
        .any()
        .meta({
          description:
            "Provides descriptions of the Fleet Advisor collectors, including the collectors' name and ID, and the latest inventory data. ",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorCollectorsResponse = z.infer<
  typeof DescribeFleetAdvisorCollectorsResponseSchema
>

export const DescribeFleetAdvisorCollectorsRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'Sets the maximum number of records returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorCollectorsRequest = z.infer<
  typeof DescribeFleetAdvisorCollectorsRequestSchema
>

export const LongOptionalSchema = z.int()

export type LongOptional = z.infer<typeof LongOptionalSchema>

export const ServerShortInfoResponseSchema = z
  .object({
    ServerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a server in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address of a server in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name address of a server in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a server in a Fleet Advisor collector inventory.' })

export type ServerShortInfoResponse = z.infer<typeof ServerShortInfoResponseSchema>

export const DatabaseInstanceSoftwareDetailsResponseSchema = z
  .object({
    Engine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine of a database in a Fleet Advisor collector inventory, for example <code>Microsoft SQL Server</code>.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine version of a database in a Fleet Advisor collector inventory, for example <code>2019</code>.',
          }),
      )
      .exactOptional(),
    EngineEdition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine edition of a database in a Fleet Advisor collector inventory, for example <code>Express</code>.',
          }),
      )
      .exactOptional(),
    ServicePack: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The service pack level of the database.' }),
      )
      .exactOptional(),
    SupportLevel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support level of the database, for example <code>Mainstream support</code>.',
          }),
      )
      .exactOptional(),
    OsArchitecture: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The operating system architecture of the database.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the database engine software, for example <code>Mainstream support ends on November 14th, 2024</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an inventory database instance for a Fleet Advisor collector.' })

export type DatabaseInstanceSoftwareDetailsResponse = z.infer<
  typeof DatabaseInstanceSoftwareDetailsResponseSchema
>

export const CollectorShortInfoResponseSchema = z
  .object({
    CollectorReferencedId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reference ID of the Fleet Advisor collector.' }),
      )
      .exactOptional(),
    CollectorName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the Fleet Advisor collector.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Briefly describes a Fleet Advisor collector.' })

export type CollectorShortInfoResponse = z.infer<typeof CollectorShortInfoResponseSchema>

export const CollectorsListSchema = z.array(CollectorShortInfoResponseSchema)

export type CollectorsList = z.infer<typeof CollectorsListSchema>

export const DatabaseResponseSchema = z
  .object({
    DatabaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a database in a Fleet Advisor collector inventory. ' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address of a database in a Fleet Advisor collector inventory. ',
          }),
      )
      .exactOptional(),
    NumberOfSchemas: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description: 'The number of schemas in a Fleet Advisor collector inventory database. ',
          }),
      )
      .exactOptional(),
    Server: z
      .intersection(
        ServerShortInfoResponseSchema,
        z
          .any()
          .meta({
            description: 'The server name of a database in a Fleet Advisor collector inventory. ',
          }),
      )
      .exactOptional(),
    SoftwareDetails: z
      .intersection(
        DatabaseInstanceSoftwareDetailsResponseSchema,
        z
          .any()
          .meta({
            description:
              'The software details of a database in a Fleet Advisor collector inventory, such as database engine and version.',
          }),
      )
      .exactOptional(),
    Collectors: z
      .intersection(
        CollectorsListSchema,
        z.any().meta({ description: 'A list of collectors associated with the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a database in a Fleet Advisor collector inventory.' })

export type DatabaseResponse = z.infer<typeof DatabaseResponseSchema>

export const DatabaseListSchema = z.array(DatabaseResponseSchema)

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const DescribeFleetAdvisorDatabasesResponseSchema = z.object({
  Databases: z
    .intersection(
      DatabaseListSchema,
      z
        .any()
        .meta({
          description:
            "Provides descriptions of the Fleet Advisor collector databases, including the database's collector, ID, and name.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorDatabasesResponse = z.infer<
  typeof DescribeFleetAdvisorDatabasesResponseSchema
>

export const DescribeFleetAdvisorDatabasesRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name="database-id",Values="45"</code> </p>',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'Sets the maximum number of records returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorDatabasesRequest = z.infer<
  typeof DescribeFleetAdvisorDatabasesRequestSchema
>

export const FleetAdvisorLsaAnalysisResponseSchema = z
  .object({
    LsaAnalysisId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of an LSA analysis run by a Fleet Advisor collector.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The status of an LSA analysis run by a Fleet Advisor collector.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a large-scale assessment (LSA) analysis run by a Fleet Advisor collector.',
  })

export type FleetAdvisorLsaAnalysisResponse = z.infer<typeof FleetAdvisorLsaAnalysisResponseSchema>

export const FleetAdvisorLsaAnalysisResponseListSchema = z.array(
  FleetAdvisorLsaAnalysisResponseSchema,
)

export type FleetAdvisorLsaAnalysisResponseList = z.infer<
  typeof FleetAdvisorLsaAnalysisResponseListSchema
>

export const DescribeFleetAdvisorLsaAnalysisResponseSchema = z.object({
  Analysis: z
    .intersection(
      FleetAdvisorLsaAnalysisResponseListSchema,
      z
        .any()
        .meta({ description: 'A list of <code>FleetAdvisorLsaAnalysisResponse</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorLsaAnalysisResponse = z.infer<
  typeof DescribeFleetAdvisorLsaAnalysisResponseSchema
>

export const DescribeFleetAdvisorLsaAnalysisRequestSchema = z.object({
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'Sets the maximum number of records returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorLsaAnalysisRequest = z.infer<
  typeof DescribeFleetAdvisorLsaAnalysisRequestSchema
>

export const FleetAdvisorSchemaObjectResponseSchema = z
  .object({
    SchemaId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of a schema object in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    ObjectType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the schema object, as reported by the database engine. Examples include the following:</p> <ul> <li> <p> <code>function</code> </p> </li> <li> <p> <code>trigger</code> </p> </li> <li> <p> <code>SYSTEM_TABLE</code> </p> </li> <li> <p> <code>QUEUE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NumberOfObjects: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of objects in a schema object in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    CodeLineCount: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of lines of code in a schema object in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The size level of the code in a schema object in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a schema object in a Fleet Advisor collector inventory.' })

export type FleetAdvisorSchemaObjectResponse = z.infer<
  typeof FleetAdvisorSchemaObjectResponseSchema
>

export const FleetAdvisorSchemaObjectListSchema = z.array(FleetAdvisorSchemaObjectResponseSchema)

export type FleetAdvisorSchemaObjectList = z.infer<typeof FleetAdvisorSchemaObjectListSchema>

export const DescribeFleetAdvisorSchemaObjectSummaryResponseSchema = z.object({
  FleetAdvisorSchemaObjects: z
    .intersection(
      FleetAdvisorSchemaObjectListSchema,
      z
        .any()
        .meta({
          description: 'A collection of <code>FleetAdvisorSchemaObjectResponse</code> objects.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorSchemaObjectSummaryResponse = z.infer<
  typeof DescribeFleetAdvisorSchemaObjectSummaryResponseSchema
>

export const DescribeFleetAdvisorSchemaObjectSummaryRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'Sets the maximum number of records returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorSchemaObjectSummaryRequest = z.infer<
  typeof DescribeFleetAdvisorSchemaObjectSummaryRequestSchema
>

export const DatabaseShortInfoResponseSchema = z
  .object({
    DatabaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a database in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address of a database in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    DatabaseEngine: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine of a database in a Fleet Advisor collector inventory, for example <code>PostgreSQL</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a database in a Fleet Advisor collector inventory.' })

export type DatabaseShortInfoResponse = z.infer<typeof DatabaseShortInfoResponseSchema>

export const SchemaShortInfoResponseSchema = z
  .object({
    SchemaId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a schema in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    SchemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a schema in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of a database in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a database in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    DatabaseIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The IP address of a database in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a schema in a Fleet Advisor collector inventory.' })

export type SchemaShortInfoResponse = z.infer<typeof SchemaShortInfoResponseSchema>

export const DoubleOptionalSchema = z.number()

export type DoubleOptional = z.infer<typeof DoubleOptionalSchema>

export const SchemaResponseSchema = z
  .object({
    CodeLineCount: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of lines of code in a schema in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The size level of the code in a schema in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    Complexity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The complexity level of the code in a schema in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    Server: z
      .intersection(
        ServerShortInfoResponseSchema,
        z
          .any()
          .meta({
            description: 'The database server for a schema in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    DatabaseInstance: z
      .intersection(
        DatabaseShortInfoResponseSchema,
        z
          .any()
          .meta({
            description: 'The database for a schema in a Fleet Advisor collector inventory.',
          }),
      )
      .exactOptional(),
    SchemaId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a schema in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    SchemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of a schema in a Fleet Advisor collector inventory.' }),
      )
      .exactOptional(),
    OriginalSchema: SchemaShortInfoResponseSchema.exactOptional(),
    Similarity: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The similarity value for a schema in a Fleet Advisor collector inventory. A higher similarity value indicates that a schema is likely to be a duplicate.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a schema in a Fleet Advisor collector inventory.' })

export type SchemaResponse = z.infer<typeof SchemaResponseSchema>

export const FleetAdvisorSchemaListSchema = z.array(SchemaResponseSchema)

export type FleetAdvisorSchemaList = z.infer<typeof FleetAdvisorSchemaListSchema>

export const DescribeFleetAdvisorSchemasResponseSchema = z.object({
  FleetAdvisorSchemas: z
    .intersection(
      FleetAdvisorSchemaListSchema,
      z.any().meta({ description: 'A collection of <code>SchemaResponse</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorSchemasResponse = z.infer<
  typeof DescribeFleetAdvisorSchemasResponseSchema
>

export const DescribeFleetAdvisorSchemasRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: 'Sets the maximum number of records returned in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAdvisorSchemasRequest = z.infer<
  typeof DescribeFleetAdvisorSchemasRequestSchema
>

export const AvailabilityZonesListSchema = z.array(StringSchema)

export type AvailabilityZonesList = z.infer<typeof AvailabilityZonesListSchema>

export const ReleaseStatusValuesSchema = z.enum(['beta', 'prod'])

export type ReleaseStatusValues = z.infer<typeof ReleaseStatusValuesSchema>

export const OrderableReplicationInstanceSchema = z
  .object({
    EngineVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the replication engine.' }),
      )
      .exactOptional(),
    ReplicationInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of storage used by the replication instance.' }),
      )
      .exactOptional(),
    MinAllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    MaxAllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum amount of storage (in gigabytes) that can be allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    DefaultAllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The default amount of storage (in gigabytes) that is allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    IncludedAllocatedStorage: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage (in gigabytes) that is allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesListSchema,
        z.any().meta({ description: 'List of Availability Zones for this replication instance.' }),
      )
      .exactOptional(),
    ReleaseStatus: z
      .intersection(
        ReleaseStatusValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value returned when the specified <code>EngineVersion</code> of the replication instance is in Beta or test mode. This indicates some features might not work as expected.</p> <note> <p>DMS supports the <code>ReleaseStatus</code> parameter in versions 3.1.4 and later.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "In response to the <code>DescribeOrderableReplicationInstances</code> operation, this object describes an available replication instance. This description includes the replication instance's type, engine version, and allocated storage.",
  })

export type OrderableReplicationInstance = z.infer<typeof OrderableReplicationInstanceSchema>

export const OrderableReplicationInstanceListSchema = z.array(OrderableReplicationInstanceSchema)

export type OrderableReplicationInstanceList = z.infer<
  typeof OrderableReplicationInstanceListSchema
>

export const DescribeOrderableReplicationInstancesResponseSchema = z
  .object({
    OrderableReplicationInstances: z
      .intersection(
        OrderableReplicationInstanceListSchema,
        z.any().meta({ description: 'The order-able replication instances available.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', OrderableReplicationInstances: [] }] })

export type DescribeOrderableReplicationInstancesResponse = z.infer<
  typeof DescribeOrderableReplicationInstancesResponseSchema
>

export const DescribeOrderableReplicationInstancesMessageSchema = z
  .object({
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeOrderableReplicationInstancesMessage = z.infer<
  typeof DescribeOrderableReplicationInstancesMessageSchema
>

export const PendingMaintenanceActionsSchema = z.array(ResourcePendingMaintenanceActionsSchema)

export type PendingMaintenanceActions = z.infer<typeof PendingMaintenanceActionsSchema>

export const DescribePendingMaintenanceActionsResponseSchema = z
  .object({
    PendingMaintenanceActions: z
      .intersection(
        PendingMaintenanceActionsSchema,
        z.any().meta({ description: 'The pending maintenance action.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribePendingMaintenanceActionsResponse = z.infer<
  typeof DescribePendingMaintenanceActionsResponseSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = z
  .object({
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(FilterListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribePendingMaintenanceActionsMessage = z.infer<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const LimitationSchema = z
  .object({
    DatabaseId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the source database.' }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the target engine that Fleet Advisor should use in the target engine recommendation. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the limitation. Describes unsupported database features, migration action items, and other limitations.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of the limitation. Provides additional information about the limitation, and includes recommended actions that you can take to address or avoid this limitation.',
          }),
      )
      .exactOptional(),
    Impact: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The impact of the limitation. You can use this parameter to prioritize limitations that you want to address. Valid values include <code>"Blocker"</code>, <code>"High"</code>, <code>"Medium"</code>, and <code>"Low"</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the limitation, such as action required, upgrade required, and limited feature.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides information about the limitations of target Amazon Web Services engines.</p> <p>Your source database might include features that the target Amazon Web Services engine doesn't support. Fleet Advisor lists these features as limitations. You should consider these limitations during database migration. For each limitation, Fleet Advisor recommends an action that you can take to address or avoid this limitation.</p>",
  })

export type Limitation = z.infer<typeof LimitationSchema>

export const LimitationListSchema = z.array(LimitationSchema)

export type LimitationList = z.infer<typeof LimitationListSchema>

export const DescribeRecommendationLimitationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        }),
    )
    .exactOptional(),
  Limitations: z
    .intersection(
      LimitationListSchema,
      z
        .any()
        .meta({
          description:
            'The list of limitations for recommendations of target Amazon Web Services engines.',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationLimitationsResponse = z.infer<
  typeof DescribeRecommendationLimitationsResponseSchema
>

export const DescribeRecommendationLimitationsRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'Filters applied to the limitations described in the form of key-value pairs.',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationLimitationsRequest = z.infer<
  typeof DescribeRecommendationLimitationsRequestSchema
>

export const RdsRequirementsSchema = z
  .object({
    EngineEdition: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The required target Amazon RDS engine edition.' }),
      )
      .exactOptional(),
    InstanceVcpu: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The required number of virtual CPUs (vCPU) on the Amazon RDS DB instance.',
          }),
      )
      .exactOptional(),
    InstanceMemory: z
      .intersection(
        DoubleOptionalSchema,
        z.any().meta({ description: 'The required memory on the Amazon RDS DB instance.' }),
      )
      .exactOptional(),
    StorageSize: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The required Amazon RDS DB instance storage size.' }),
      )
      .exactOptional(),
    StorageIops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The required number of I/O operations completed each second (IOPS) on your Amazon RDS DB instance.',
          }),
      )
      .exactOptional(),
    DeploymentOption: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The required deployment option for the Amazon RDS DB instance. Valid values include <code>"MULTI_AZ"</code> for Multi-AZ deployments and <code>"SINGLE_AZ"</code> for Single-AZ deployments.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes the requirements to the target engine on Amazon RDS.',
  })

export type RdsRequirements = z.infer<typeof RdsRequirementsSchema>

export const RdsConfigurationSchema = z
  .object({
    EngineEdition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Describes the recommended target Amazon RDS engine edition.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Describes the recommended target Amazon RDS instance type.' }),
      )
      .exactOptional(),
    InstanceVcpu: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the number of virtual CPUs (vCPU) on the recommended Amazon RDS DB instance that meets your requirements.',
          }),
      )
      .exactOptional(),
    InstanceMemory: z
      .intersection(
        DoubleOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the memory on the recommended Amazon RDS DB instance that meets your requirements.',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the storage type of the recommended Amazon RDS DB instance that meets your requirements.</p> <p>Amazon RDS provides three storage types: General Purpose SSD (also known as gp2 and gp3), Provisioned IOPS SSD (also known as io1), and magnetic (also known as standard).</p>',
          }),
      )
      .exactOptional(),
    StorageSize: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the storage size of the recommended Amazon RDS DB instance that meets your requirements.',
          }),
      )
      .exactOptional(),
    StorageIops: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'Describes the number of I/O operations completed each second (IOPS) on the recommended Amazon RDS DB instance that meets your requirements.',
          }),
      )
      .exactOptional(),
    DeploymentOption: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the deployment option for the recommended Amazon RDS DB instance. The deployment options include Multi-AZ and Single-AZ deployments. Valid values include <code>"MULTI_AZ"</code> and <code>"SINGLE_AZ"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes the configuration of the recommended target engine on Amazon RDS.',
  })

export type RdsConfiguration = z.infer<typeof RdsConfigurationSchema>

export const RdsRecommendationSchema = z
  .object({
    RequirementsToTarget: z
      .intersection(
        RdsRequirementsSchema,
        z
          .any()
          .meta({
            description:
              'Supplemental information about the requirements to the recommended target database on Amazon RDS.',
          }),
      )
      .exactOptional(),
    TargetConfiguration: z
      .intersection(
        RdsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Supplemental information about the configuration of the recommended target database on Amazon RDS.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes a recommendation of a target engine on Amazon RDS.',
  })

export type RdsRecommendation = z.infer<typeof RdsRecommendationSchema>

export const RecommendationDataSchema = z
  .object({
    RdsEngine: z
      .intersection(
        RdsRecommendationSchema,
        z.any().meta({ description: 'The recommendation of a target Amazon RDS database engine.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the target engine for the specified source database.',
  })

export type RecommendationData = z.infer<typeof RecommendationDataSchema>

export const RecommendationSchema = z
  .object({
    DatabaseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the source database for which Fleet Advisor provided this recommendation.',
          }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the target engine. Valid values include <code>"rds-aurora-mysql"</code>, <code>"rds-aurora-postgresql"</code>, <code>"rds-mysql"</code>, <code>"rds-oracle"</code>, <code>"rds-sql-server"</code>, and <code>"rds-postgresql"</code>.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date when Fleet Advisor created the target engine recommendation.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the target engine recommendation. Valid values include <code>"alternate"</code>, <code>"in-progress"</code>, <code>"not-viable"</code>, and <code>"recommended"</code>.',
          }),
      )
      .exactOptional(),
    Preferred: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: 'Indicates that this target is the rightsized migration destination.',
          }),
      )
      .exactOptional(),
    Settings: z
      .intersection(
        RecommendationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings in JSON format for the preferred target engine parameters. These parameters include capacity, resource utilization, and the usage type (production, development, or testing).',
          }),
      )
      .exactOptional(),
    Data: z
      .intersection(
        RecommendationDataSchema,
        z
          .any()
          .meta({
            description: 'The recommendation of a target engine for the specified source database.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides information that describes a recommendation of a target engine.</p> <p>A <i>recommendation</i> is a set of possible Amazon Web Services target engines that you can choose to migrate your source on-premises database. In this set, Fleet Advisor suggests a single target engine as the right sized migration destination. To determine this rightsized migration destination, Fleet Advisor uses the inventory metadata and metrics from data collector. You can use recommendations before the start of migration to save costs and reduce risks.</p> <p>With recommendations, you can explore different target options and compare metrics, so you can make an informed decision when you choose the migration target.</p>',
  })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RecommendationListSchema = z.array(RecommendationSchema)

export type RecommendationList = z.infer<typeof RecommendationListSchema>

export const DescribeRecommendationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor returns this token when the number of records in the response is greater than the <code>MaxRecords</code> value. To retrieve the next page, make the call again using the returned token and keeping all other arguments unchanged.',
        }),
    )
    .exactOptional(),
  Recommendations: z
    .intersection(
      RecommendationListSchema,
      z
        .any()
        .meta({
          description:
            'The list of recommendations of target engines that Fleet Advisor created for the source database.',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationsResponse = z.infer<typeof DescribeRecommendationsResponseSchema>

export const DescribeRecommendationsRequestSchema = z.object({
  Filters: z
    .intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description:
            'Filters applied to the target engine recommendations described in the form of key-value pairs.',
        }),
    )
    .exactOptional(),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeRecommendationsRequest = z.infer<typeof DescribeRecommendationsRequestSchema>

export const RefreshSchemasStatusTypeValueSchema = z.enum(['successful', 'failed', 'refreshing'])

export type RefreshSchemasStatusTypeValue = z.infer<typeof RefreshSchemasStatusTypeValueSchema>

export const RefreshSchemasStatusSchema = z
  .object({
    EndpointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          }),
      )
      .exactOptional(),
    ReplicationInstanceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RefreshSchemasStatusTypeValueSchema,
        z.any().meta({ description: 'The status of the schema.' }),
      )
      .exactOptional(),
    LastRefreshDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the schema was last refreshed.' }),
      )
      .exactOptional(),
    LastFailureMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The last failure message for the schema.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes status of a schema at an endpoint specified by the <code>DescribeRefreshSchemaStatus</code> operation.',
  })

export type RefreshSchemasStatus = z.infer<typeof RefreshSchemasStatusSchema>

export const DescribeRefreshSchemasStatusResponseSchema = z
  .object({
    RefreshSchemasStatus: z
      .intersection(
        RefreshSchemasStatusSchema,
        z.any().meta({ description: 'The status of the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ RefreshSchemasStatus: {} }] })

export type DescribeRefreshSchemasStatusResponse = z.infer<
  typeof DescribeRefreshSchemasStatusResponseSchema
>

export const DescribeRefreshSchemasStatusMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DescribeRefreshSchemasStatusMessage = z.infer<
  typeof DescribeRefreshSchemasStatusMessageSchema
>

export const ReplicationInstanceTaskLogSchema = z
  .object({
    ReplicationTaskName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the replication task.' }),
      )
      .exactOptional(),
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      )
      .exactOptional(),
    ReplicationInstanceTaskLogSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size, in bytes, of the replication task log.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for a replication instance task log.' })

export type ReplicationInstanceTaskLog = z.infer<typeof ReplicationInstanceTaskLogSchema>

export const ReplicationInstanceTaskLogsListSchema = z.array(ReplicationInstanceTaskLogSchema)

export type ReplicationInstanceTaskLogsList = z.infer<typeof ReplicationInstanceTaskLogsListSchema>

export const DescribeReplicationInstanceTaskLogsResponseSchema = z.object({
  ReplicationInstanceArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    )
    .exactOptional(),
  ReplicationInstanceTaskLogs: z
    .intersection(
      ReplicationInstanceTaskLogsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of replication task log metadata. Each member of the array contains the replication task name, ARN, and task log size (in bytes). ',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeReplicationInstanceTaskLogsResponse = z.infer<
  typeof DescribeReplicationInstanceTaskLogsResponseSchema
>

export const DescribeReplicationInstanceTaskLogsMessageSchema = z.object({
  ReplicationInstanceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
  ),
  MaxRecords: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeReplicationInstanceTaskLogsMessage = z.infer<
  typeof DescribeReplicationInstanceTaskLogsMessageSchema
>

export const ReplicationInstanceListSchema = z.array(ReplicationInstanceSchema)

export type ReplicationInstanceList = z.infer<typeof ReplicationInstanceListSchema>

export const DescribeReplicationInstancesResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    ReplicationInstances: z
      .intersection(
        ReplicationInstanceListSchema,
        z.any().meta({ description: 'The replication instances described.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', ReplicationInstances: [] }] })

export type DescribeReplicationInstancesResponse = z.infer<
  typeof DescribeReplicationInstancesResponseSchema
>

export const DescribeReplicationInstancesMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationInstancesMessage = z.infer<
  typeof DescribeReplicationInstancesMessageSchema
>

export const ReplicationSubnetGroupsSchema = z.array(ReplicationSubnetGroupSchema)

export type ReplicationSubnetGroups = z.infer<typeof ReplicationSubnetGroupsSchema>

export const DescribeReplicationSubnetGroupsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    ReplicationSubnetGroups: z
      .intersection(
        ReplicationSubnetGroupsSchema,
        z.any().meta({ description: 'A description of the replication subnet groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', ReplicationSubnetGroups: [] }] })

export type DescribeReplicationSubnetGroupsResponse = z.infer<
  typeof DescribeReplicationSubnetGroupsResponseSchema
>

export const DescribeReplicationSubnetGroupsMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationSubnetGroupsMessage = z.infer<
  typeof DescribeReplicationSubnetGroupsMessageSchema
>

export const ReplicationTaskAssessmentResultSchema = z
  .object({
    ReplicationTaskIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The replication task identifier of the task on which the task assessment was run. ',
          }),
      )
      .exactOptional(),
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
      )
      .exactOptional(),
    ReplicationTaskLastAssessmentDate: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date the task assessment was completed. ' }),
      )
      .exactOptional(),
    AssessmentStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The status of the task assessment. ' }),
      )
      .exactOptional(),
    AssessmentResultsFile: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The file containing the results of the task assessment. ' }),
      )
      .exactOptional(),
    AssessmentResults: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The task assessment results in JSON format. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
          }),
      )
      .exactOptional(),
    S3ObjectUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The URL of the S3 object containing the task assessment results. </p> <p>The response object only contains this field if you provide <a>DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn</a> in the request.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The task assessment report in JSON format. ' })

export type ReplicationTaskAssessmentResult = z.infer<typeof ReplicationTaskAssessmentResultSchema>

export const ReplicationTaskAssessmentResultListSchema = z.array(
  ReplicationTaskAssessmentResultSchema,
)

export type ReplicationTaskAssessmentResultList = z.infer<
  typeof ReplicationTaskAssessmentResultListSchema
>

export const DescribeReplicationTaskAssessmentResultsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: '- The Amazon S3 bucket where the task assessment report is located. ',
          }),
      )
      .exactOptional(),
    ReplicationTaskAssessmentResults: z
      .intersection(
        ReplicationTaskAssessmentResultListSchema,
        z.any().meta({ description: ' The task assessment report. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskAssessmentResultsResponse = z.infer<
  typeof DescribeReplicationTaskAssessmentResultsResponseSchema
>

export const DescribeReplicationTaskAssessmentResultsMessageSchema = z
  .object({
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskAssessmentResultsMessage = z.infer<
  typeof DescribeReplicationTaskAssessmentResultsMessageSchema
>

export const ReplicationTaskAssessmentRunListSchema = z.array(ReplicationTaskAssessmentRunSchema)

export type ReplicationTaskAssessmentRunList = z.infer<
  typeof ReplicationTaskAssessmentRunListSchema
>

export const DescribeReplicationTaskAssessmentRunsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    ReplicationTaskAssessmentRuns: z
      .intersection(
        ReplicationTaskAssessmentRunListSchema,
        z
          .any()
          .meta({
            description:
              'One or more premigration assessment runs as specified by <code>Filters</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskAssessmentRunsResponse = z.infer<
  typeof DescribeReplicationTaskAssessmentRunsResponseSchema
>

export const DescribeReplicationTaskAssessmentRunsMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskAssessmentRunsMessage = z.infer<
  typeof DescribeReplicationTaskAssessmentRunsMessageSchema
>

export const ReplicationTaskIndividualAssessmentSchema = z
  .object({
    ReplicationTaskIndividualAssessmentArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of this individual assessment.' }),
      )
      .exactOptional(),
    ReplicationTaskAssessmentRunArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the premigration assessment run that is created to run this individual assessment.',
          }),
      )
      .exactOptional(),
    IndividualAssessmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Name of this individual assessment.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Individual assessment status.</p> <p>This status can have one of the following values:</p> <ul> <li> <p> <code>"cancelled"</code> </p> </li> <li> <p> <code>"error"</code> </p> </li> <li> <p> <code>"failed"</code> </p> </li> <li> <p> <code>"passed"</code> </p> </li> <li> <p> <code>"pending"</code> </p> </li> <li> <p> <code>"running"</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ReplicationTaskIndividualAssessmentStartDate: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'Date when this individual assessment was started as part of running the <code>StartReplicationTaskAssessmentRun</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information that describes an individual assessment from a premigration assessment run.',
  })

export type ReplicationTaskIndividualAssessment = z.infer<
  typeof ReplicationTaskIndividualAssessmentSchema
>

export const ReplicationTaskIndividualAssessmentListSchema = z.array(
  ReplicationTaskIndividualAssessmentSchema,
)

export type ReplicationTaskIndividualAssessmentList = z.infer<
  typeof ReplicationTaskIndividualAssessmentListSchema
>

export const DescribeReplicationTaskIndividualAssessmentsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token returned for you to pass to a subsequent request. If you pass this token as the <code>Marker</code> value in a subsequent request, the response includes only records beyond the marker, up to the value specified in the request by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
    ReplicationTaskIndividualAssessments: z
      .intersection(
        ReplicationTaskIndividualAssessmentListSchema,
        z
          .any()
          .meta({
            description: 'One or more individual assessments as specified by <code>Filters</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskIndividualAssessmentsResponse = z.infer<
  typeof DescribeReplicationTaskIndividualAssessmentsResponseSchema
>

export const DescribeReplicationTaskIndividualAssessmentsMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTaskIndividualAssessmentsMessage = z.infer<
  typeof DescribeReplicationTaskIndividualAssessmentsMessageSchema
>

export const ReplicationTaskListSchema = z.array(ReplicationTaskSchema)

export type ReplicationTaskList = z.infer<typeof ReplicationTaskListSchema>

export const DescribeReplicationTasksResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    ReplicationTasks: z
      .intersection(
        ReplicationTaskListSchema,
        z.any().meta({ description: 'A description of the replication tasks.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', ReplicationTasks: [] }] })

export type DescribeReplicationTasksResponse = z.infer<
  typeof DescribeReplicationTasksResponseSchema
>

export const DescribeReplicationTasksMessageSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
          }),
      )
      .exactOptional(),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    WithoutSettings: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeReplicationTasksMessage = z.infer<typeof DescribeReplicationTasksMessageSchema>

export const SchemaListSchema = z.array(StringSchema)

export type SchemaList = z.infer<typeof SchemaListSchema>

export const DescribeSchemasResponseSchema = z
  .object({
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    Schemas: z
      .intersection(SchemaListSchema, z.any().meta({ description: 'The described schema.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Marker: '', Schemas: [] }] })

export type DescribeSchemasResponse = z.infer<typeof DescribeSchemasResponseSchema>

export const DescribeSchemasMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeSchemasMessage = z.infer<typeof DescribeSchemasMessageSchema>

export const TableStatisticsSchema = z
  .object({
    SchemaName: z
      .intersection(StringSchema, z.any().meta({ description: 'The schema name.' }))
      .exactOptional(),
    TableName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    Inserts: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of insert actions performed on a table.' }),
      )
      .exactOptional(),
    Deletes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of delete actions performed on a table.' }),
      )
      .exactOptional(),
    Updates: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of update actions performed on a table.' }),
      )
      .exactOptional(),
    Ddls: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The data definition language (DDL) used to build and modify the structure of your tables.',
          }),
      )
      .exactOptional(),
    AppliedInserts: z
      .intersection(
        LongOptionalSchema,
        z.any().meta({ description: 'The number of insert actions applied on a target table.' }),
      )
      .exactOptional(),
    AppliedDeletes: z
      .intersection(
        LongOptionalSchema,
        z.any().meta({ description: 'The number of delete actions applied on a target table.' }),
      )
      .exactOptional(),
    AppliedUpdates: z
      .intersection(
        LongOptionalSchema,
        z.any().meta({ description: 'The number of update actions applied on a target table.' }),
      )
      .exactOptional(),
    AppliedDdls: z
      .intersection(
        LongOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of data definition language (DDL) statements used to build and modify the structure of your tables applied on the target.',
          }),
      )
      .exactOptional(),
    FullLoadRows: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows added during the full load operation.' }),
      )
      .exactOptional(),
    FullLoadCondtnlChkFailedRows: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of rows that failed conditional checks during the full load operation (valid only for migrations where DynamoDB is the target).',
          }),
      )
      .exactOptional(),
    FullLoadErrorRows: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of rows that failed to load during the full load operation (valid only for migrations where DynamoDB is the target).',
          }),
      )
      .exactOptional(),
    FullLoadStartTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time when the full load operation started.' }),
      )
      .exactOptional(),
    FullLoadEndTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time when the full load operation completed.' }),
      )
      .exactOptional(),
    FullLoadReloaded: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates if the table was reloaded (<code>true</code>) or loaded as part of a new full load operation (<code>false</code>).',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The last time a table was updated.' }),
      )
      .exactOptional(),
    TableState: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the tables described.</p> <p>Valid states: Table does not exist | Before load | Full load | Table completed | Table cancelled | Table error | Table is being reloaded</p>',
          }),
      )
      .exactOptional(),
    ValidationPendingRecords: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of records that have yet to be validated.' }),
      )
      .exactOptional(),
    ValidationFailedRecords: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of records that failed validation.' }),
      )
      .exactOptional(),
    ValidationSuspendedRecords: z
      .intersection(
        LongSchema,
        z.any().meta({ description: "The number of records that couldn't be validated." }),
      )
      .exactOptional(),
    ValidationState: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The validation state of the table.</p> <p>This parameter can have the following values:</p> <ul> <li> <p>Not enabled – Validation isn't enabled for the table in the migration task.</p> </li> <li> <p>Pending records – Some records in the table are waiting for validation.</p> </li> <li> <p>Mismatched records – Some records in the table don't match between the source and target.</p> </li> <li> <p>Suspended records – Some records in the table couldn't be validated.</p> </li> <li> <p>No primary key –The table couldn't be validated because it has no primary key.</p> </li> <li> <p>Table error – The table wasn't validated because it's in an error state and some data wasn't migrated.</p> </li> <li> <p>Validated – All rows in the table are validated. If the table is updated, the status can change from Validated.</p> </li> <li> <p>Error – The table couldn't be validated because of an unexpected error.</p> </li> <li> <p>Pending validation – The table is waiting validation.</p> </li> <li> <p>Preparing table – Preparing the table enabled in the migration task for validation.</p> </li> <li> <p>Pending revalidation – All rows in the table are pending validation after the table was updated.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ValidationStateDetails: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Additional details about the state of validation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a collection of table statistics in response to a request by the <code>DescribeTableStatistics</code> operation.',
  })

export type TableStatistics = z.infer<typeof TableStatisticsSchema>

export const TableStatisticsListSchema = z.array(TableStatisticsSchema)

export type TableStatisticsList = z.infer<typeof TableStatisticsListSchema>

export const DescribeTableStatisticsResponseSchema = z
  .object({
    ReplicationTaskArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      )
      .exactOptional(),
    TableStatistics: z
      .intersection(
        TableStatisticsListSchema,
        z.any().meta({ description: 'The table statistics.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: '<p/>',
    examples: [{ Marker: '', ReplicationTaskArn: '', TableStatistics: [] }],
  })

export type DescribeTableStatisticsResponse = z.infer<typeof DescribeTableStatisticsResponseSchema>

export const DescribeTableStatisticsMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
    ),
    MaxRecords: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 500.</p>',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeTableStatisticsMessage = z.infer<typeof DescribeTableStatisticsMessageSchema>

export const ImportCertificateResponseSchema = z
  .object({
    Certificate: z
      .intersection(
        CertificateSchema,
        z.any().meta({ description: 'The certificate to be uploaded.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Certificate: {} }] })

export type ImportCertificateResponse = z.infer<typeof ImportCertificateResponseSchema>

export const ImportCertificateMessageSchema = z.object({
  CertificateIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
      }),
  ),
  CertificatePem: z
    .intersection(
      SecretStringSchema,
      z
        .any()
        .meta({
          description:
            'The contents of a <code>.pem</code> file, which contains an X.509 certificate.',
        }),
    )
    .exactOptional(),
  CertificateWallet: z
    .intersection(
      CertificateWalletSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a <code>.sso</code> file using the <code>fileb://</code> prefix. You can\'t provide the certificate inline.</p> <p>Example: <code>filebase64("${path.root}/rds-ca-2019-root.sso")</code> </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the certificate.' }),
    )
    .exactOptional(),
})

export type ImportCertificateMessage = z.infer<typeof ImportCertificateMessageSchema>

export const InvalidCertificateFaultSchema = z.any()

export type InvalidCertificateFault = z.infer<typeof InvalidCertificateFaultSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A list of tags for the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ TagList: [] }] })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ArnListSchema = z.array(StringSchema)

export type ArnList = z.infer<typeof ArnListSchema>

export const ListTagsForResourceMessageSchema = z
  .object({
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags for. This returns a list of keys (names of tags) created for the resource and their associated tag values.',
          }),
      )
      .exactOptional(),
    ResourceArnList: z
      .intersection(
        ArnListSchema,
        z
          .any()
          .meta({
            description:
              "List of ARNs that identify multiple DMS resources that you want to list tags for. This returns a list of keys (tag names) and their associated tag values. It also returns each tag's associated <code>ResourceArn</code> value, which is the ARN of the resource for which each listed tag is created. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ListTagsForResourceMessage = z.infer<typeof ListTagsForResourceMessageSchema>

export const ModifyEndpointResponseSchema = z
  .object({
    Endpoint: z
      .intersection(EndpointSchema, z.any().meta({ description: 'The modified endpoint.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Endpoint: {} }] })

export type ModifyEndpointResponse = z.infer<typeof ModifyEndpointResponseSchema>

export const ModifyEndpointMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
    EndpointIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        ReplicationEndpointTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint. Valid values are <code>source</code> and <code>target</code>.',
          }),
      )
      .exactOptional(),
    EngineName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine name. Valid values, depending on the EndpointType, include <code>"mysql"</code>, <code>"oracle"</code>, <code>"postgres"</code>, <code>"mariadb"</code>, <code>"aurora"</code>, <code>"aurora-postgresql"</code>, <code>"redshift"</code>, <code>"s3"</code>, <code>"db2"</code>, <code>"db2-zos"</code>, <code>"azuredb"</code>, <code>"sybase"</code>, <code>"dynamodb"</code>, <code>"mongodb"</code>, <code>"kinesis"</code>, <code>"kafka"</code>, <code>"elasticsearch"</code>, <code>"documentdb"</code>, <code>"sqlserver"</code>, <code>"neptune"</code>, and <code>"babelfish"</code>.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user name to be used to login to the endpoint database.' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        SecretStringSchema,
        z.any().meta({ description: 'The password to be used to login to the endpoint database.' }),
      )
      .exactOptional(),
    ServerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the server where the endpoint database resides.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The port used by the endpoint database.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName.',
          }),
      )
      .exactOptional(),
    ExtraConnectionAttributes: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Additional attributes associated with the connection. To reset this parameter, pass the empty string ("") as an argument.',
          }),
      )
      .exactOptional(),
    CertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the certificate used for SSL connection.',
          }),
      )
      .exactOptional(),
    SslMode: z
      .intersection(
        DmsSslModeValueSchema,
        z
          .any()
          .meta({
            description:
              'The SSL mode used to connect to the endpoint. The default value is <code>none</code>.',
          }),
      )
      .exactOptional(),
    ServiceAccessRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The role must allow the <code>iam:PassRole</code> action.',
          }),
      )
      .exactOptional(),
    ExternalTableDefinition: z
      .intersection(StringSchema, z.any().meta({ description: 'The external table definition.' }))
      .exactOptional(),
    DynamoDbSettings: z
      .intersection(
        DynamoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    S3Settings: z
      .intersection(
        S3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    DmsTransferSettings: z
      .intersection(
        DmsTransferSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Attributes include the following:</p> <ul> <li> <p>serviceAccessRoleArn - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p>BucketName - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string ,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ "ServiceAccessRoleArn": "string", "BucketName": "string"} </code> </p>',
          }),
      )
      .exactOptional(),
    MongoDbSettings: z
      .intersection(
        MongoDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    KinesisSettings: z
      .intersection(
        KinesisSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    KafkaSettings: z
      .intersection(
        KafkaSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    ElasticsearchSettings: z
      .intersection(
        ElasticsearchSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    NeptuneSettings: z
      .intersection(
        NeptuneSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    RedshiftSettings: RedshiftSettingsSchema.exactOptional(),
    PostgreSQLSettings: z
      .intersection(
        PostgreSQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    MySQLSettings: z
      .intersection(
        MySQLSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib">Extra connection attributes when using MySQL as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    OracleSettings: z
      .intersection(
        OracleSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib">Extra connection attributes when using Oracle as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    SybaseSettings: z
      .intersection(
        SybaseSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    MicrosoftSQLServerSettings: z
      .intersection(
        MicrosoftSQLServerSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    IBMDb2Settings: z
      .intersection(
        IBMDb2SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    DocDbSettings: z
      .intersection(
        DocDbSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings in JSON format for the source DocumentDB endpoint. For more information about the available settings, see the configuration properties section in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DocumentDB.html"> Using DocumentDB as a Target for Database Migration Service </a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
    RedisSettings: z
      .intersection(
        RedisSettingsSchema,
        z.any().meta({ description: 'Settings in JSON format for the Redis target endpoint.' }),
      )
      .exactOptional(),
    ExactSettings: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              '<p>If this attribute is Y, the current call to <code>ModifyEndpoint</code> replaces all existing endpoint settings with the exact settings that you specify in this call. If this attribute is N, the current call to <code>ModifyEndpoint</code> does two things: </p> <ul> <li> <p>It replaces any endpoint settings that already exist with new values, for settings with the same names.</p> </li> <li> <p>It creates new endpoint settings that you specify in the call, for settings with different names. </p> </li> </ul> <p>For example, if you call <code>create-endpoint ... --endpoint-settings \'{"a":1}\' ...</code>, the endpoint has the following endpoint settings: <code>\'{"a":1}\'</code>. If you then call <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' ...</code> for the same endpoint, the endpoint has the following settings: <code>\'{"a":1,"b":2}\'</code>. </p> <p>However, suppose that you follow this with a call to <code>modify-endpoint ... --endpoint-settings \'{"b":2}\' --exact-settings ...</code> for that same endpoint again. Then the endpoint has the following settings: <code>\'{"b":2}\'</code>. All existing settings are replaced with the exact settings that you specify. </p>',
          }),
      )
      .exactOptional(),
    GcpMySQLSettings: z
      .intersection(
        GcpMySQLSettingsSchema,
        z.any().meta({ description: 'Settings in JSON format for the source GCP MySQL endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyEndpointMessage = z.infer<typeof ModifyEndpointMessageSchema>

export const ModifyEventSubscriptionResponseSchema = z
  .object({
    EventSubscription: z
      .intersection(
        EventSubscriptionSchema,
        z.any().meta({ description: 'The modified event subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyEventSubscriptionResponse = z.infer<typeof ModifyEventSubscriptionResponseSchema>

export const ModifyEventSubscriptionMessageSchema = z
  .object({
    SubscriptionName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the DMS event notification subscription to be modified.',
        }),
    ),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The type of DMS resource that generates the events you want to subscribe to. </p> <p>Valid values: replication-instance | replication-task</p>',
          }),
      )
      .exactOptional(),
    EventCategories: z
      .intersection(
        EventCategoriesListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of event categories for a source type that you want to subscribe to. Use the <code>DescribeEventCategories</code> action to see a list of event categories. ',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description: ' A Boolean value; set to <b>true</b> to activate the subscription. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyEventSubscriptionMessage = z.infer<typeof ModifyEventSubscriptionMessageSchema>

export const ModifyReplicationInstanceResponseSchema = z
  .object({
    ReplicationInstance: z
      .intersection(
        ReplicationInstanceSchema,
        z.any().meta({ description: 'The modified replication instance.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ModifyReplicationInstanceResponse = z.infer<
  typeof ModifyReplicationInstanceResponseSchema
>

export const ModifyReplicationInstanceMessageSchema = z
  .object({
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ),
    AllocatedStorage: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage (in gigabytes) to be allocated for the replication instance.',
          }),
      )
      .exactOptional(),
    ApplyImmediately: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the changes should be applied immediately or during the next maintenance window.',
          }),
      )
      .exactOptional(),
    ReplicationInstanceClass: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>"dms.c4.large"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth"> Selecting the right DMS replication instance for your migration</a>. </p>',
          }),
      )
      .exactOptional(),
    VpcSecurityGroupIds: z
      .intersection(
        VpcSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ',
          }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter does not result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>',
          }),
      )
      .exactOptional(),
    MultiAZ: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The engine version number of the replication instance.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    AllowMajorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates that major version upgrades are allowed. Changing this parameter does not result in an outage, and the change is asynchronously applied as soon as possible.</p> <p>This parameter must be set to <code>true</code> when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the replication instance's current version.</p>",
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              "<p>A value that indicates that minor version upgrades are applied automatically to the replication instance during the maintenance window. Changing this parameter doesn't result in an outage, except in the case described following. The change is asynchronously applied as soon as possible. </p> <p>An outage does result if these factors apply: </p> <ul> <li> <p>This parameter is set to <code>true</code> during the maintenance window.</p> </li> <li> <p>A newer minor version is available. </p> </li> <li> <p>DMS has enabled automatic patching for the given engine version. </p> </li> </ul> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you modify a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you modify a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter.</p>",
          }),
      )
      .exactOptional(),
    ReplicationInstanceIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The replication instance identifier. This parameter is stored as a lowercase string.',
          }),
      )
      .exactOptional(),
    NetworkType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyReplicationInstanceMessage = z.infer<
  typeof ModifyReplicationInstanceMessageSchema
>

export const UpgradeDependencyFailureFaultSchema = z.any()

export type UpgradeDependencyFailureFault = z.infer<typeof UpgradeDependencyFailureFaultSchema>

export const ModifyReplicationSubnetGroupResponseSchema = z
  .object({
    ReplicationSubnetGroup: z
      .intersection(
        ReplicationSubnetGroupSchema,
        z.any().meta({ description: 'The modified replication subnet group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ ReplicationSubnetGroup: {} }] })

export type ModifyReplicationSubnetGroupResponse = z.infer<
  typeof ModifyReplicationSubnetGroupResponseSchema
>

export const ModifyReplicationSubnetGroupMessageSchema = z
  .object({
    ReplicationSubnetGroupIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the replication instance subnet group.' }),
    ),
    ReplicationSubnetGroupDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description for the replication instance subnet group.' }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'A list of subnet IDs.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type ModifyReplicationSubnetGroupMessage = z.infer<
  typeof ModifyReplicationSubnetGroupMessageSchema
>

export const SubnetAlreadyInUseSchema = z.any()

export type SubnetAlreadyInUse = z.infer<typeof SubnetAlreadyInUseSchema>

export const ModifyReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The replication task that was modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyReplicationTaskResponse = z.infer<typeof ModifyReplicationTaskResponseSchema>

export const ModifyReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
    ),
    ReplicationTaskIdentifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The replication task identifier.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MigrationType: z
      .intersection(
        MigrationTypeValueSchema,
        z
          .any()
          .meta({
            description:
              'The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ',
          }),
      )
      .exactOptional(),
    TableMappings: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'When using the CLI or boto3, provide the path of the JSON file that contains the table mappings. Precede the path with <code>file://</code>. For example, <code>--table-mappings file://mappingfile.json</code>. When working with the DMS API, provide the JSON as the parameter value. ',
          }),
      )
      .exactOptional(),
    ReplicationTaskSettings: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'JSON file that contains settings for the task, such as task metadata settings.',
          }),
      )
      .exactOptional(),
    CdcStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          }),
      )
      .exactOptional(),
    CdcStartPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcStopPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          }),
      )
      .exactOptional(),
    TaskData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyReplicationTaskMessage = z.infer<typeof ModifyReplicationTaskMessageSchema>

export const MoveReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The replication task that was moved.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type MoveReplicationTaskResponse = z.infer<typeof MoveReplicationTaskResponseSchema>

export const MoveReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the task that you want to move.' }),
    ),
    TargetReplicationInstanceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the replication instance where you want to move the task to.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type MoveReplicationTaskMessage = z.infer<typeof MoveReplicationTaskMessageSchema>

export const RebootReplicationInstanceResponseSchema = z.object({
  ReplicationInstance: z
    .intersection(
      ReplicationInstanceSchema,
      z.any().meta({ description: 'The replication instance that is being rebooted. ' }),
    )
    .exactOptional(),
})

export type RebootReplicationInstanceResponse = z.infer<
  typeof RebootReplicationInstanceResponseSchema
>

export const RebootReplicationInstanceMessageSchema = z.object({
  ReplicationInstanceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
  ),
  ForceFailover: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            "If this parameter is <code>true</code>, the reboot is conducted through a Multi-AZ failover. If the instance isn't configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        }),
    )
    .exactOptional(),
  ForcePlannedFailover: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            "If this parameter is <code>true</code>, the reboot is conducted through a planned Multi-AZ failover where resources are released and cleaned up prior to conducting the failover. If the instance isn''t configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
        }),
    )
    .exactOptional(),
})

export type RebootReplicationInstanceMessage = z.infer<
  typeof RebootReplicationInstanceMessageSchema
>

export const RefreshSchemasResponseSchema = z
  .object({
    RefreshSchemasStatus: z
      .intersection(
        RefreshSchemasStatusSchema,
        z.any().meta({ description: 'The status of the refreshed schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ RefreshSchemasStatus: {} }] })

export type RefreshSchemasResponse = z.infer<typeof RefreshSchemasResponseSchema>

export const RefreshSchemasMessageSchema = z
  .object({
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type RefreshSchemasMessage = z.infer<typeof RefreshSchemasMessageSchema>

export const ReloadTablesResponseSchema = z.object({
  ReplicationTaskArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
    )
    .exactOptional(),
})

export type ReloadTablesResponse = z.infer<typeof ReloadTablesResponseSchema>

export const TableToReloadSchema = z
  .object({
    SchemaName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The schema name of the table to be reloaded.' }),
    ),
    TableName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The table name of the table to be reloaded.' }),
    ),
  })
  .meta({ description: 'Provides the name of the schema and table to be reloaded.' })

export type TableToReload = z.infer<typeof TableToReloadSchema>

export const TableListToReloadSchema = z.array(TableToReloadSchema)

export type TableListToReload = z.infer<typeof TableListToReloadSchema>

export const ReloadOptionValueSchema = z.enum(['data-reload', 'validate-only'])

export type ReloadOptionValue = z.infer<typeof ReloadOptionValueSchema>

export const ReloadTablesMessageSchema = z.object({
  ReplicationTaskArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task. ' }),
  ),
  TablesToReload: z.intersection(
    TableListToReloadSchema,
    z.any().meta({ description: 'The name and schema of the table to be reloaded. ' }),
  ),
  ReloadOption: z
    .intersection(
      ReloadOptionValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>Options for reload. Specify <code>data-reload</code> to reload the data and re-validate it if validation is enabled. Specify <code>validate-only</code> to re-validate the table. This option applies only when validation is enabled for the task. </p> <p>Valid values: data-reload, validate-only</p> <p>Default value is data-reload.</p>',
        }),
    )
    .exactOptional(),
})

export type ReloadTablesMessage = z.infer<typeof ReloadTablesMessageSchema>

export const RemoveTagsFromResourceResponseSchema = z
  .object({})
  .meta({ description: '<p/>', examples: [{}] })

export type RemoveTagsFromResourceResponse = z.infer<typeof RemoveTagsFromResourceResponseSchema>

export const KeyListSchema = z.array(StringSchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const RemoveTagsFromResourceMessageSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon Resource Name (ARN).',
        }),
    ),
    TagKeys: z.intersection(
      KeyListSchema,
      z.any().meta({ description: 'The tag key (name) of the tag to be removed.' }),
    ),
  })
  .meta({ description: 'Removes one or more tags from an DMS resource.' })

export type RemoveTagsFromResourceMessage = z.infer<typeof RemoveTagsFromResourceMessageSchema>

export const RunFleetAdvisorLsaAnalysisResponseSchema = z.object({
  LsaAnalysisId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the LSA analysis run.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The status of the LSA analysis, for example <code>COMPLETED</code>.',
        }),
    )
    .exactOptional(),
})

export type RunFleetAdvisorLsaAnalysisResponse = z.infer<
  typeof RunFleetAdvisorLsaAnalysisResponseSchema
>

export const StartRecommendationsRequestSchema = z.object({
  DatabaseId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the source database to analyze and provide recommendations for.',
      }),
  ),
  Settings: z.intersection(
    RecommendationSettingsSchema,
    z
      .any()
      .meta({
        description:
          'The settings in JSON format that Fleet Advisor uses to determine target engine recommendations. These parameters include target instance sizing and availability and durability settings. For target instance sizing, Fleet Advisor supports the following two options: total capacity and resource utilization. For availability and durability, Fleet Advisor supports the following two options: production (Multi-AZ deployments) and Dev/Test (Single-AZ deployments).',
      }),
  ),
})

export type StartRecommendationsRequest = z.infer<typeof StartRecommendationsRequestSchema>

export const StartReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The replication task started.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type StartReplicationTaskResponse = z.infer<typeof StartReplicationTaskResponseSchema>

export const StartReplicationTaskTypeValueSchema = z.enum([
  'start-replication',
  'resume-processing',
  'reload-target',
])

export type StartReplicationTaskTypeValue = z.infer<typeof StartReplicationTaskTypeValueSchema>

export const StartReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the replication task to be started.',
        }),
    ),
    StartReplicationTaskType: z.intersection(
      StartReplicationTaskTypeValueSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of replication task to start.</p> <p>When the migration type is <code>full-load</code> or <code>full-load-and-cdc</code>, the only valid value for the first run of the task is <code>start-replication</code>. This option will start the migration.</p> <p>You can also use <a>ReloadTables</a> to reload specific tables that failed during migration instead of restarting the task.</p> <p>The <code>resume-processing</code> option isn't applicable for a full-load task, because you can't resume partially loaded tables during the full load phase.</p> <p>For a <code>full-load-and-cdc</code> task, DMS migrates table data, and then applies data changes that occur on the source. To load all the tables again, and start capturing source changes, use <code>reload-target</code>. Otherwise use <code>resume-processing</code>, to replicate the changes from the last stop position.</p>",
        }),
    ),
    CdcStartTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>',
          }),
      )
      .exactOptional(),
    CdcStartPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    CdcStopPosition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type StartReplicationTaskMessage = z.infer<typeof StartReplicationTaskMessageSchema>

export const StartReplicationTaskAssessmentResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: ' The assessed replication task. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type StartReplicationTaskAssessmentResponse = z.infer<
  typeof StartReplicationTaskAssessmentResponseSchema
>

export const StartReplicationTaskAssessmentMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the replication task. ' }),
    ),
  })
  .meta({ description: '<p/>' })

export type StartReplicationTaskAssessmentMessage = z.infer<
  typeof StartReplicationTaskAssessmentMessageSchema
>

export const StartReplicationTaskAssessmentRunResponseSchema = z
  .object({
    ReplicationTaskAssessmentRun: z
      .intersection(
        ReplicationTaskAssessmentRunSchema,
        z.any().meta({ description: 'The premigration assessment run that was started.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type StartReplicationTaskAssessmentRunResponse = z.infer<
  typeof StartReplicationTaskAssessmentRunResponseSchema
>

export const IncludeTestListSchema = z.array(StringSchema)

export type IncludeTestList = z.infer<typeof IncludeTestListSchema>

export const ExcludeTestListSchema = z.array(StringSchema)

export type ExcludeTestList = z.infer<typeof ExcludeTestListSchema>

export const StartReplicationTaskAssessmentRunMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the migration task associated with the premigration assessment run that you want to start.',
        }),
    ),
    ServiceAccessRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the service role needed to start the assessment run. The role must allow the <code>iam:PassRole</code> action.',
        }),
    ),
    ResultLocationBucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon S3 bucket where you want DMS to store the results of this assessment run.',
        }),
    ),
    ResultLocationFolder: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment run.',
          }),
      )
      .exactOptional(),
    ResultEncryptionMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Encryption mode that you can specify to encrypt the results of this assessment run. If you don\'t specify this request parameter, DMS stores the assessment run results without encryption. You can specify one of the options following:</p> <ul> <li> <p> <code>"SSE_S3"</code> – The server-side encryption provided as a default by Amazon S3.</p> </li> <li> <p> <code>"SSE_KMS"</code> – Key Management Service (KMS) encryption. This encryption can use either a custom KMS encryption key that you specify or the default KMS encryption key that DMS provides.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResultKmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ARN of a custom KMS encryption key that you specify when you set <code>ResultEncryptionMode</code> to <code>"SSE_KMS</code>".',
          }),
      )
      .exactOptional(),
    AssessmentRunName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Unique name to identify the assessment run.' }),
    ),
    IncludeOnly: z
      .intersection(
        IncludeTestListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Space-separated list of names for specific individual assessments that you want to include. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>IncludeOnly</code> if you also set a value for <code>Exclude</code> in the API operation. </p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
          }),
      )
      .exactOptional(),
    Exclude: z
      .intersection(
        ExcludeTestListSchema,
        z
          .any()
          .meta({
            description:
              "<p>Space-separated list of names for specific individual assessments that you want to exclude. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>Exclude</code> if you also set a value for <code>IncludeOnly</code> in the API operation.</p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type StartReplicationTaskAssessmentRunMessage = z.infer<
  typeof StartReplicationTaskAssessmentRunMessageSchema
>

export const KMSFaultSchema = z.any()

export type KMSFault = z.infer<typeof KMSFaultSchema>

export const StopReplicationTaskResponseSchema = z
  .object({
    ReplicationTask: z
      .intersection(
        ReplicationTaskSchema,
        z.any().meta({ description: 'The replication task stopped.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type StopReplicationTaskResponse = z.infer<typeof StopReplicationTaskResponseSchema>

export const StopReplicationTaskMessageSchema = z
  .object({
    ReplicationTaskArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name(ARN) of the replication task to be stopped.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type StopReplicationTaskMessage = z.infer<typeof StopReplicationTaskMessageSchema>

export const TestConnectionResponseSchema = z
  .object({
    Connection: z
      .intersection(ConnectionSchema, z.any().meta({ description: 'The connection tested.' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Connection: {} }] })

export type TestConnectionResponse = z.infer<typeof TestConnectionResponseSchema>

export const TestConnectionMessageSchema = z
  .object({
    ReplicationInstanceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
    ),
    EndpointArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type TestConnectionMessage = z.infer<typeof TestConnectionMessageSchema>

export const UpdateSubscriptionsToEventBridgeResponseSchema = z
  .object({
    Result: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A string that indicates how many event subscriptions were migrated and how many remain to be migrated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type UpdateSubscriptionsToEventBridgeResponse = z.infer<
  typeof UpdateSubscriptionsToEventBridgeResponseSchema
>

export const UpdateSubscriptionsToEventBridgeMessageSchema = z
  .object({
    ForceMove: z
      .intersection(
        BooleanOptionalSchema,
        z
          .any()
          .meta({
            description:
              'When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no matter what your replication instance version is. If not set or set to false, this operation runs only when all your replication instances are from DMS version 3.4.6 or higher. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type UpdateSubscriptionsToEventBridgeMessage = z.infer<
  typeof UpdateSubscriptionsToEventBridgeMessageSchema
>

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

export const postXAmzTargetAmazonDMSv20160101AddTagsToResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.AddTagsToResource'),
  }),
  json: AddTagsToResourceMessageSchema,
  response: AddTagsToResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ApplyPendingMaintenanceAction'),
  }),
  json: ApplyPendingMaintenanceActionMessageSchema,
  response: ApplyPendingMaintenanceActionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101BatchStartRecommendationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.BatchStartRecommendations'),
  }),
  json: BatchStartRecommendationsRequestSchema,
  response: BatchStartRecommendationsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'),
    }),
    json: CancelReplicationTaskAssessmentRunMessageSchema,
    response: CancelReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101CreateEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateEndpoint'),
  }),
  json: CreateEndpointMessageSchema,
  response: CreateEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateEventSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateEventSubscription'),
  }),
  json: CreateEventSubscriptionMessageSchema,
  response: CreateEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateFleetAdvisorCollector'),
  }),
  json: CreateFleetAdvisorCollectorRequestSchema,
  response: CreateFleetAdvisorCollectorResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateReplicationInstance'),
  }),
  json: CreateReplicationInstanceMessageSchema,
  response: CreateReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateReplicationSubnetGroup'),
  }),
  json: CreateReplicationSubnetGroupMessageSchema,
  response: CreateReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101CreateReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.CreateReplicationTask'),
  }),
  json: CreateReplicationTaskMessageSchema,
  response: CreateReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteCertificate'),
  }),
  json: DeleteCertificateMessageSchema,
  response: DeleteCertificateResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteConnection'),
  }),
  json: DeleteConnectionMessageSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteEndpoint'),
  }),
  json: DeleteEndpointMessageSchema,
  response: DeleteEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteEventSubscription'),
  }),
  json: DeleteEventSubscriptionMessageSchema,
  response: DeleteEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteFleetAdvisorCollector'),
  }),
  json: DeleteCollectorRequestSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteFleetAdvisorDatabases'),
  }),
  json: DeleteFleetAdvisorDatabasesRequestSchema,
  response: DeleteFleetAdvisorDatabasesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteReplicationInstance'),
  }),
  json: DeleteReplicationInstanceMessageSchema,
  response: DeleteReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteReplicationSubnetGroup'),
  }),
  json: DeleteReplicationSubnetGroupMessageSchema,
  response: DeleteReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DeleteReplicationTask'),
  }),
  json: DeleteReplicationTaskMessageSchema,
  response: DeleteReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'),
    }),
    json: DeleteReplicationTaskAssessmentRunMessageSchema,
    response: DeleteReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeAccountAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeAccountAttributes'),
  }),
  json: DescribeAccountAttributesMessageSchema,
  response: DescribeAccountAttributesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeApplicableIndividualAssessments'),
    }),
    json: DescribeApplicableIndividualAssessmentsMessageSchema,
    response: DescribeApplicableIndividualAssessmentsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeCertificatesHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeCertificates'),
  }),
  json: DescribeCertificatesMessageSchema,
  response: DescribeCertificatesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeConnectionsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeConnections'),
  }),
  json: DescribeConnectionsMessageSchema,
  response: DescribeConnectionsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEndpointSettings'),
  }),
  json: DescribeEndpointSettingsMessageSchema,
  response: DescribeEndpointSettingsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointTypesHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEndpointTypes'),
  }),
  json: DescribeEndpointTypesMessageSchema,
  response: DescribeEndpointTypesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEndpoints'),
  }),
  json: DescribeEndpointsMessageSchema,
  response: DescribeEndpointsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventCategoriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEventCategories'),
  }),
  json: DescribeEventCategoriesMessageSchema,
  response: DescribeEventCategoriesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEventSubscriptions'),
  }),
  json: DescribeEventSubscriptionsMessageSchema,
  response: DescribeEventSubscriptionsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeEventsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEvents'),
  }),
  json: DescribeEventsMessageSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorCollectors'),
  }),
  json: DescribeFleetAdvisorCollectorsRequestSchema,
  response: DescribeFleetAdvisorCollectorsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorDatabases'),
  }),
  json: DescribeFleetAdvisorDatabasesRequestSchema,
  response: DescribeFleetAdvisorDatabasesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisHandler = defineHandler(
  {
    query: z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'),
    }),
    json: DescribeFleetAdvisorLsaAnalysisRequestSchema,
    response: DescribeFleetAdvisorLsaAnalysisResponseSchema,
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  defineHandler({
    query: z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'),
    }),
    json: DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
    response: DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeFleetAdvisorSchemas'),
  }),
  json: DescribeFleetAdvisorSchemasRequestSchema,
  response: DescribeFleetAdvisorSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeOrderableReplicationInstances'),
    }),
    json: DescribeOrderableReplicationInstancesMessageSchema,
    response: DescribeOrderableReplicationInstancesResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribePendingMaintenanceActions'),
    }),
    json: DescribePendingMaintenanceActionsMessageSchema,
    response: DescribePendingMaintenanceActionsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsHandler =
  defineHandler({
    query: z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeRecommendationLimitations'),
    }),
    json: DescribeRecommendationLimitationsRequestSchema,
    response: DescribeRecommendationLimitationsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationsHandler = defineHandler({
  query: z.object({
    MaxRecords: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeRecommendations'),
  }),
  json: DescribeRecommendationsRequestSchema,
  response: DescribeRecommendationsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeRefreshSchemasStatus'),
  }),
  json: DescribeRefreshSchemasStatusMessageSchema,
  response: DescribeRefreshSchemasStatusResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'),
    }),
    json: DescribeReplicationInstanceTaskLogsMessageSchema,
    response: DescribeReplicationInstanceTaskLogsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationInstances'),
  }),
  json: DescribeReplicationInstancesMessageSchema,
  response: DescribeReplicationInstancesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsHandler = defineHandler(
  {
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationSubnetGroups'),
    }),
    json: DescribeReplicationSubnetGroupsMessageSchema,
    response: DescribeReplicationSubnetGroupsResponseSchema,
  },
)

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'),
    }),
    json: DescribeReplicationTaskAssessmentResultsMessageSchema,
    response: DescribeReplicationTaskAssessmentResultsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'),
    }),
    json: DescribeReplicationTaskAssessmentRunsMessageSchema,
    response: DescribeReplicationTaskAssessmentRunsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsHandler =
  defineHandler({
    query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'),
    }),
    json: DescribeReplicationTaskIndividualAssessmentsMessageSchema,
    response: DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTasksHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeReplicationTasks'),
  }),
  json: DescribeReplicationTasksMessageSchema,
  response: DescribeReplicationTasksResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeSchemasHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeSchemas'),
  }),
  json: DescribeSchemasMessageSchema,
  response: DescribeSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101DescribeTableStatisticsHandler = defineHandler({
  query: z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.DescribeTableStatistics'),
  }),
  json: DescribeTableStatisticsMessageSchema,
  response: DescribeTableStatisticsResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ImportCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ImportCertificate'),
  }),
  json: ImportCertificateMessageSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ListTagsForResource'),
  }),
  json: ListTagsForResourceMessageSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ModifyEndpoint'),
  }),
  json: ModifyEndpointMessageSchema,
  response: ModifyEndpointResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ModifyEventSubscription'),
  }),
  json: ModifyEventSubscriptionMessageSchema,
  response: ModifyEventSubscriptionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ModifyReplicationInstance'),
  }),
  json: ModifyReplicationInstanceMessageSchema,
  response: ModifyReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ModifyReplicationSubnetGroup'),
  }),
  json: ModifyReplicationSubnetGroupMessageSchema,
  response: ModifyReplicationSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ModifyReplicationTask'),
  }),
  json: ModifyReplicationTaskMessageSchema,
  response: ModifyReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101MoveReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.MoveReplicationTask'),
  }),
  json: MoveReplicationTaskMessageSchema,
  response: MoveReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RebootReplicationInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.RebootReplicationInstance'),
  }),
  json: RebootReplicationInstanceMessageSchema,
  response: RebootReplicationInstanceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RefreshSchemasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.RefreshSchemas'),
  }),
  json: RefreshSchemasMessageSchema,
  response: RefreshSchemasResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101ReloadTablesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.ReloadTables'),
  }),
  json: ReloadTablesMessageSchema,
  response: ReloadTablesResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceMessageSchema,
  response: RemoveTagsFromResourceResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'),
  }),
  response: RunFleetAdvisorLsaAnalysisResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartRecommendationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.StartRecommendations'),
  }),
  json: StartRecommendationsRequestSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.StartReplicationTask'),
  }),
  json: StartReplicationTaskMessageSchema,
  response: StartReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.StartReplicationTaskAssessment'),
  }),
  json: StartReplicationTaskAssessmentMessageSchema,
  response: StartReplicationTaskAssessmentResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.StartReplicationTaskAssessmentRun'),
    }),
    json: StartReplicationTaskAssessmentRunMessageSchema,
    response: StartReplicationTaskAssessmentRunResponseSchema,
  })

export const postXAmzTargetAmazonDMSv20160101StopReplicationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.StopReplicationTask'),
  }),
  json: StopReplicationTaskMessageSchema,
  response: StopReplicationTaskResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101TestConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDMSv20160101.TestConnection'),
  }),
  json: TestConnectionMessageSchema,
  response: TestConnectionResponseSchema,
})

export const postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'),
    }),
    json: UpdateSubscriptionsToEventBridgeMessageSchema,
    response: UpdateSubscriptionsToEventBridgeResponseSchema,
  })
