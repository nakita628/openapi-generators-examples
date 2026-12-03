import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DatasetTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/train|test/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'DatasetType' }),
)

export type DatasetType = v.InferOutput<typeof DatasetTypeSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DatasetStatusSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED_ROLLBACK_IN_PROGRESS',
    'UPDATE_FAILED_ROLLBACK_COMPLETE',
    'DELETE_IN_PROGRESS',
    'DELETE_COMPLETE',
    'DELETE_FAILED',
  ]),
  v.metadata({ ref: 'DatasetStatus' }),
)

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const DatasetStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DatasetStatusMessage' }),
)

export type DatasetStatusMessage = v.InferOutput<typeof DatasetStatusMessageSchema>

export const DatasetMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(v.any(), v.description('The type of the dataset.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the date and time that the dataset was created. ',
            ),
          ),
        ]),
        Status: v.intersect([
          DatasetStatusSchema,
          v.pipe(v.any(), v.description('The status for the dataset.')),
        ]),
        StatusMessage: v.intersect([
          DatasetStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message for the dataset.')),
        ]),
      }),
    ),
    v.description(
      'Summary information for an Amazon Lookout for Vision dataset. For more information, see <a>DescribeDataset</a> and <a>ProjectDescription</a>.',
    ),
  ),
  v.metadata({ ref: 'DatasetMetadata' }),
)

export type DatasetMetadata = v.InferOutput<typeof DatasetMetadataSchema>

export const CreateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetMetadata: v.intersect([
        DatasetMetadataSchema,
        v.pipe(v.any(), v.description('Information about the dataset.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetResponse' }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z\.\-_]*/), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3ObjectKey' }),
)

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const S3ObjectVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectVersion' }),
)

export type S3ObjectVersion = v.InferOutput<typeof S3ObjectVersionSchema>

export const InputS3ObjectSchema = v.pipe(
  v.pipe(
    v.object({
      Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket that contains the manifest.')),
      ]),
      Key: v.intersect([
        S3ObjectKeySchema,
        v.pipe(
          v.any(),
          v.description('The name and location of the manifest file withiin the bucket.'),
        ),
      ]),
      VersionId: v.optional(
        v.intersect([
          S3ObjectVersionSchema,
          v.pipe(v.any(), v.description('The version ID of the bucket.')),
        ]),
      ),
    }),
    v.description('Amazon S3 Location information for an input manifest file. '),
  ),
  v.metadata({ ref: 'InputS3Object' }),
)

export type InputS3Object = v.InferOutput<typeof InputS3ObjectSchema>

export const DatasetGroundTruthManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Object: v.intersect([
          InputS3ObjectSchema,
          v.pipe(v.any(), v.description('The S3 bucket location for the manifest file.')),
        ]),
      }),
    ),
    v.description(
      'Location information about a manifest file. You can use a manifest file to create a dataset.',
    ),
  ),
  v.metadata({ ref: 'DatasetGroundTruthManifest' }),
)

export type DatasetGroundTruthManifest = v.InferOutput<typeof DatasetGroundTruthManifestSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ModelVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([1-9][0-9]*|latest)/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'ModelVersion' }),
)

export type ModelVersion = v.InferOutput<typeof ModelVersionSchema>

export const ModelArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ModelArn' }))

export type ModelArn = v.InferOutput<typeof ModelArnSchema>

export const ModelDescriptionMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z\.\-_]*/), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'ModelDescriptionMessage' }),
)

export type ModelDescriptionMessage = v.InferOutput<typeof ModelDescriptionMessageSchema>

export const ModelStatusSchema = v.pipe(
  v.picklist([
    'TRAINING',
    'TRAINED',
    'TRAINING_FAILED',
    'STARTING_HOSTING',
    'HOSTED',
    'HOSTING_FAILED',
    'STOPPING_HOSTING',
    'SYSTEM_UPDATING',
    'DELETING',
  ]),
  v.metadata({ ref: 'ModelStatus' }),
)

export type ModelStatus = v.InferOutput<typeof ModelStatusSchema>

export const ModelStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ModelStatusMessage' }),
)

export type ModelStatusMessage = v.InferOutput<typeof ModelStatusMessageSchema>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const ModelPerformanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        F1Score: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('The overall F1 score metric for the trained model.')),
        ]),
        Recall: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('The overall recall metric value for the trained model. ')),
        ]),
        Precision: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The overall precision metric value for the trained model.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the evaluation performance of a trained model. '),
  ),
  v.metadata({ ref: 'ModelPerformance' }),
)

export type ModelPerformance = v.InferOutput<typeof ModelPerformanceSchema>

export const ModelMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The unix timestamp for the date and time that the model was created. '),
          ),
        ]),
        ModelVersion: v.intersect([
          ModelVersionSchema,
          v.pipe(v.any(), v.description('The version of the model.')),
        ]),
        ModelArn: v.intersect([
          ModelArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the model.')),
        ]),
        Description: v.intersect([
          ModelDescriptionMessageSchema,
          v.pipe(v.any(), v.description('The description for the model.')),
        ]),
        Status: v.intersect([
          ModelStatusSchema,
          v.pipe(v.any(), v.description('The status of the model.')),
        ]),
        StatusMessage: v.intersect([
          ModelStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message for the model.')),
        ]),
        Performance: v.intersect([
          ModelPerformanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Performance metrics for the model. Not available until training has successfully completed.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Amazon Lookout for Vision model.'),
  ),
  v.metadata({ ref: 'ModelMetadata' }),
)

export type ModelMetadata = v.InferOutput<typeof ModelMetadataSchema>

export const CreateModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModelMetadata: v.intersect([
        ModelMetadataSchema,
        v.pipe(v.any(), v.description('The response from a call to <code>CreateModel</code>.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateModelResponse' }),
)

export type CreateModelResponse = v.InferOutput<typeof CreateModelResponseSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3KeyPrefix' }),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const S3LocationSchema = v.pipe(
  v.pipe(
    v.object({
      Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 bucket that contains the training or model packaging job output. If you are training a model, the bucket must in your AWS account. If you use an S3 bucket for a model packaging job, the S3 bucket must be in the same AWS Region and AWS account in which you use AWS IoT Greengrass.',
          ),
        ),
      ]),
      Prefix: v.optional(
        v.intersect([
          S3KeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path of the folder, within the S3 bucket, that contains the output.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Information about the location of training output or the output of a model packaging job.',
    ),
  ),
  v.metadata({ ref: 'S3Location' }),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description('The key of the tag that is attached to the specified model.'),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description('The value of the tag that is attached to the specified model.'),
        ),
      ]),
    }),
    v.description(
      'A key and value pair that is attached to the specified Amazon Lookout for Vision model.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ProjectArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ProjectArn' }))

export type ProjectArn = v.InferOutput<typeof ProjectArnSchema>

export const ProjectNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'ProjectName' }),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const ProjectMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
        ]),
        ProjectName: v.intersect([
          ProjectNameSchema,
          v.pipe(v.any(), v.description('The name of the project.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unix timestamp for the date and time that the project was created. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Metadata about an Amazon Lookout for Vision project.'),
  ),
  v.metadata({ ref: 'ProjectMetadata' }),
)

export type ProjectMetadata = v.InferOutput<typeof ProjectMetadataSchema>

export const CreateProjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProjectMetadata: v.intersect([
        ProjectMetadataSchema,
        v.pipe(v.any(), v.description('Information about the project.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProjectResponse' }),
)

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const DeleteDatasetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDatasetResponse' }),
)

export type DeleteDatasetResponse = v.InferOutput<typeof DeleteDatasetResponseSchema>

export const DeleteModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModelArn: v.intersect([
        ModelArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the model that was deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteModelResponse' }),
)

export type DeleteModelResponse = v.InferOutput<typeof DeleteModelResponseSchema>

export const DeleteProjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProjectArn: v.intersect([
        ProjectArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the project that was deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteProjectResponse' }),
)

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DatasetImageStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Total: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The total number of images in the dataset.')),
        ]),
        Labeled: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The total number of labeled images.')),
        ]),
        Normal: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The total number of images labeled as normal.')),
        ]),
        Anomaly: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('the total number of images labeled as an anomaly.')),
        ]),
      }),
    ),
    v.description('Statistics about the images in a dataset.'),
  ),
  v.metadata({ ref: 'DatasetImageStats' }),
)

export type DatasetImageStats = v.InferOutput<typeof DatasetImageStatsSchema>

export const DatasetDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectName: v.intersect([
          ProjectNameSchema,
          v.pipe(v.any(), v.description('The name of the project that contains the dataset.')),
        ]),
        DatasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the dataset. The value <code>train</code> represents a training dataset or single dataset project. The value <code>test</code> represents a test dataset.',
            ),
          ),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the time and date that the dataset was created.'),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the date and time that the dataset was last updated.',
            ),
          ),
        ]),
        Status: v.intersect([
          DatasetStatusSchema,
          v.pipe(v.any(), v.description('The status of the dataset.')),
        ]),
        StatusMessage: v.intersect([
          DatasetStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message for the dataset. ')),
        ]),
        ImageStats: v.intersect([
          DatasetImageStatsSchema,
          v.pipe(v.any(), v.description('Statistics about the images in a dataset.')),
        ]),
      }),
    ),
    v.description(
      'The description for a dataset. For more information, see <a>DescribeDataset</a>.',
    ),
  ),
  v.metadata({ ref: 'DatasetDescription' }),
)

export type DatasetDescription = v.InferOutput<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetDescription: v.intersect([
        DatasetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the requested dataset. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetResponse' }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const OutputConfigSchema = v.pipe(
  v.pipe(
    v.object({
      S3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The S3 location for the output.')),
      ]),
    }),
    v.description('The S3 location where Amazon Lookout for Vision saves model training files.'),
  ),
  v.metadata({ ref: 'OutputConfig' }),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const OutputS3ObjectSchema = v.pipe(
  v.pipe(
    v.object({
      Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The bucket that contains the training output.')),
      ]),
      Key: v.intersect([
        S3ObjectKeySchema,
        v.pipe(v.any(), v.description('The location of the training output in the bucket.')),
      ]),
    }),
    v.description('The S3 location where Amazon Lookout for Vision saves training output.'),
  ),
  v.metadata({ ref: 'OutputS3Object' }),
)

export type OutputS3Object = v.InferOutput<typeof OutputS3ObjectSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const InferenceUnitsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'InferenceUnits' }),
)

export type InferenceUnits = v.InferOutput<typeof InferenceUnitsSchema>

export const ModelDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ModelVersion: v.intersect([
          ModelVersionSchema,
          v.pipe(v.any(), v.description('The version of the model')),
        ]),
        ModelArn: v.intersect([
          ModelArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the model.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The unix timestamp for the date and time that the model was created. '),
          ),
        ]),
        Description: v.intersect([
          ModelDescriptionMessageSchema,
          v.pipe(v.any(), v.description('The description for the model.')),
        ]),
        Status: v.intersect([
          ModelStatusSchema,
          v.pipe(v.any(), v.description('The status of the model.')),
        ]),
        StatusMessage: v.intersect([
          ModelStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message for the model.')),
        ]),
        Performance: v.intersect([
          ModelPerformanceSchema,
          v.pipe(
            v.any(),
            v.description('Performance metrics for the model. Created during training.'),
          ),
        ]),
        OutputConfig: v.intersect([
          OutputConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 location where Amazon Lookout for Vision saves model training files.',
            ),
          ),
        ]),
        EvaluationManifest: v.intersect([
          OutputS3ObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 location where Amazon Lookout for Vision saves the manifest file that was used to test the trained model and generate the performance scores.',
            ),
          ),
        ]),
        EvaluationResult: v.intersect([
          OutputS3ObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 location where Amazon Lookout for Vision saves the performance metrics.',
            ),
          ),
        ]),
        EvaluationEndTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The unix timestamp for the date and time that the evaluation ended. '),
          ),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifer for the AWS Key Management Service (AWS KMS) key that was used to encrypt the model during training.',
            ),
          ),
        ]),
        MinInferenceUnits: v.intersect([
          InferenceUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum number of inference units used by the model. For more information, see <a>StartModel</a> ',
            ),
          ),
        ]),
        MaxInferenceUnits: v.intersect([
          InferenceUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of inference units Amazon Lookout for Vision uses to auto-scale the model. For more information, see <a>StartModel</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an Amazon Lookout for Vision model.'),
  ),
  v.metadata({ ref: 'ModelDescription' }),
)

export type ModelDescription = v.InferOutput<typeof ModelDescriptionSchema>

export const DescribeModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModelDescription: v.intersect([
        ModelDescriptionSchema,
        v.pipe(v.any(), v.description('Contains the description of the model.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeModelResponse' }),
)

export type DescribeModelResponse = v.InferOutput<typeof DescribeModelResponseSchema>

export const ModelPackagingJobNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ModelPackagingJobName' }),
)

export type ModelPackagingJobName = v.InferOutput<typeof ModelPackagingJobNameSchema>

export const CompilerOptionsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(3), v.maxCodePoints(1024)),
  v.metadata({ ref: 'CompilerOptions' }),
)

export type CompilerOptions = v.InferOutput<typeof CompilerOptionsSchema>

export const TargetDeviceSchema = v.pipe(
  v.literal('jetson_xavier'),
  v.metadata({ ref: 'TargetDevice' }),
)

export type TargetDevice = v.InferOutput<typeof TargetDeviceSchema>

export const TargetPlatformOsSchema = v.pipe(
  v.literal('LINUX'),
  v.metadata({ ref: 'TargetPlatformOs' }),
)

export type TargetPlatformOs = v.InferOutput<typeof TargetPlatformOsSchema>

export const TargetPlatformArchSchema = v.pipe(
  v.picklist(['ARM64', 'X86_64']),
  v.metadata({ ref: 'TargetPlatformArch' }),
)

export type TargetPlatformArch = v.InferOutput<typeof TargetPlatformArchSchema>

export const TargetPlatformAcceleratorSchema = v.pipe(
  v.literal('NVIDIA'),
  v.metadata({ ref: 'TargetPlatformAccelerator' }),
)

export type TargetPlatformAccelerator = v.InferOutput<typeof TargetPlatformAcceleratorSchema>

export const TargetPlatformSchema = v.pipe(
  v.pipe(
    v.object({
      Os: v.intersect([
        TargetPlatformOsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target operating system for the model. Linux is the only operating system that is currently supported. ',
          ),
        ),
      ]),
      Arch: v.intersect([
        TargetPlatformArchSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target architecture for the model. The currently supported architectures are X86_64 (64-bit version of the x86 instruction set) and ARM_64 (ARMv8 64-bit CPU). ',
          ),
        ),
      ]),
      Accelerator: v.optional(
        v.intersect([
          TargetPlatformAcceleratorSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The target accelerator for the model. Currently, Amazon Lookout for Vision only supports NVIDIA (Nvidia graphics processing unit) and CPU accelerators. If you specify NVIDIA as an accelerator, you must also specify the <code>gpu-code</code>, <code>trt-ver</code>, and <code>cuda-ver</code> compiler options. If you don't specify an accelerator, Lookout for Vision uses the CPU for compilation and we highly recommend that you use the <a>GreengrassConfiguration$CompilerOptions</a> field. For example, you can use the following compiler options for CPU: </p> <ul> <li> <p> <code>mcpu</code>: CPU micro-architecture. For example, <code>{'mcpu': 'skylake-avx512'}</code> </p> </li> <li> <p> <code>mattr</code>: CPU flags. For example, <code>{'mattr': ['+neon', '+vfpv4']}</code> </p> </li> </ul>",
            ),
          ),
        ]),
      ),
    }),
    v.description('The platform on which a model runs on an AWS IoT Greengrass core device.'),
  ),
  v.metadata({ ref: 'TargetPlatform' }),
)

export type TargetPlatform = v.InferOutput<typeof TargetPlatformSchema>

export const ComponentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_.]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ComponentName' }),
)

export type ComponentName = v.InferOutput<typeof ComponentNameSchema>

export const ComponentVersionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9]{1,6})\.([0-9]{1,6})\.([0-9]{1,6})$/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'ComponentVersion' }),
)

export type ComponentVersion = v.InferOutput<typeof ComponentVersionSchema>

export const ComponentDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_. ()':,;?]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ComponentDescription' }),
)

export type ComponentDescription = v.InferOutput<typeof ComponentDescriptionSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const GreengrassConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      CompilerOptions: v.optional(
        v.intersect([
          CompilerOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Additional compiler options for the Greengrass component. Currently, only NVIDIA Graphics Processing Units (GPU) and CPU accelerators are supported. If you specify <code>TargetDevice</code>, don't specify <code>CompilerOptions</code>.</p> <p>For more information, see <i>Compiler options</i> in the Amazon Lookout for Vision Developer Guide. </p>",
            ),
          ),
        ]),
      ),
      TargetDevice: v.optional(
        v.intersect([
          TargetDeviceSchema,
          v.pipe(
            v.any(),
            v.description(
              "The target device for the model. Currently the only supported value is <code>jetson_xavier</code>. If you specify <code>TargetDevice</code>, you can't specify <code>TargetPlatform</code>. ",
            ),
          ),
        ]),
      ),
      TargetPlatform: v.optional(
        v.intersect([
          TargetPlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              "The target platform for the model. If you specify <code>TargetPlatform</code>, you can't specify <code>TargetDevice</code>. ",
            ),
          ),
        ]),
      ),
      S3OutputLocation: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An S3 location in which Lookout for Vision stores the component artifacts. ',
          ),
        ),
      ]),
      ComponentName: v.intersect([
        ComponentNameSchema,
        v.pipe(v.any(), v.description(' A name for the AWS IoT Greengrass component. ')),
      ]),
      ComponentVersion: v.optional(
        v.intersect([
          ComponentVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Version for the AWS IoT Greengrass component. If you don't provide a value, a default value of <code> <i>Model Version</i>.0.0</code> is used. ",
            ),
          ),
        ]),
      ),
      ComponentDescription: v.optional(
        v.intersect([
          ComponentDescriptionSchema,
          v.pipe(v.any(), v.description(' A description for the AWS IoT Greengrass component. ')),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A set of tags (key-value pairs) that you want to attach to the AWS IoT Greengrass component. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>Configuration information for the AWS IoT Greengrass component created in a model packaging job. For more information, see <a>StartModelPackagingJob</a>. </p> <note> <p>You can't specify a component with the same <code>ComponentName</code> and <code>Componentversion</code> as an existing component with the same component name and component version.</p> </note>",
    ),
  ),
  v.metadata({ ref: 'GreengrassConfiguration' }),
)

export type GreengrassConfiguration = v.InferOutput<typeof GreengrassConfigurationSchema>

export const ModelPackagingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Greengrass: v.intersect([
        GreengrassConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
    ),
  ),
  v.metadata({ ref: 'ModelPackagingConfiguration' }),
)

export type ModelPackagingConfiguration = v.InferOutput<typeof ModelPackagingConfigurationSchema>

export const ModelPackagingJobDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_. ()':,;?]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ModelPackagingJobDescription' }),
)

export type ModelPackagingJobDescription = v.InferOutput<typeof ModelPackagingJobDescriptionSchema>

export const ModelPackagingMethodSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'ModelPackagingMethod' }),
)

export type ModelPackagingMethod = v.InferOutput<typeof ModelPackagingMethodSchema>

export const ComponentVersionArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:[^:]*:greengrass:[^:]*:aws:components:[^:]+/)),
  v.metadata({ ref: 'ComponentVersionArn' }),
)

export type ComponentVersionArn = v.InferOutput<typeof ComponentVersionArnSchema>

export const GreengrassOutputDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComponentVersionArn: v.intersect([
          ComponentVersionArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the component. ')),
        ]),
        ComponentName: v.intersect([
          ComponentNameSchema,
          v.pipe(v.any(), v.description(' The name of the component. ')),
        ]),
        ComponentVersion: v.intersect([
          ComponentVersionSchema,
          v.pipe(v.any(), v.description(' The version of the component. ')),
        ]),
      }),
    ),
    v.description(
      'Information about the AWS IoT Greengrass component created by a model packaging job. ',
    ),
  ),
  v.metadata({ ref: 'GreengrassOutputDetails' }),
)

export type GreengrassOutputDetails = v.InferOutput<typeof GreengrassOutputDetailsSchema>

export const ModelPackagingOutputDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Greengrass: v.intersect([
          GreengrassOutputDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Information about the AWS IoT Greengrass component in a model packaging job. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Information about the output from a model packaging job. '),
  ),
  v.metadata({ ref: 'ModelPackagingOutputDetails' }),
)

export type ModelPackagingOutputDetails = v.InferOutput<typeof ModelPackagingOutputDetailsSchema>

export const ModelPackagingJobStatusSchema = v.pipe(
  v.picklist(['CREATED', 'RUNNING', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'ModelPackagingJobStatus' }),
)

export type ModelPackagingJobStatus = v.InferOutput<typeof ModelPackagingJobStatusSchema>

export const ModelPackagingStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ModelPackagingStatusMessage' }),
)

export type ModelPackagingStatusMessage = v.InferOutput<typeof ModelPackagingStatusMessageSchema>

export const ModelPackagingDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          ModelPackagingJobNameSchema,
          v.pipe(v.any(), v.description(' The name of the model packaging job. ')),
        ]),
        ProjectName: v.intersect([
          ProjectNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the project that's associated with a model that's in the model package. ",
            ),
          ),
        ]),
        ModelVersion: v.intersect([
          ModelVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the model used in the model packaging job. '),
          ),
        ]),
        ModelPackagingConfiguration: v.intersect([
          ModelPackagingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(' The configuration information used in the model packaging job. '),
          ),
        ]),
        ModelPackagingJobDescription: v.intersect([
          ModelPackagingJobDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the model packaging job. ')),
        ]),
        ModelPackagingMethod: v.intersect([
          ModelPackagingMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
            ),
          ),
        ]),
        ModelPackagingOutputDetails: v.intersect([
          ModelPackagingOutputDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the output of the model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
            ),
          ),
        ]),
        Status: v.intersect([
          ModelPackagingJobStatusSchema,
          v.pipe(v.any(), v.description(' The status of the model packaging job. ')),
        ]),
        StatusMessage: v.intersect([
          ModelPackagingStatusMessageSchema,
          v.pipe(v.any(), v.description(' The status message for the model packaging job. ')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Unix timestamp for the time and date that the model packaging job was created. ',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Unix timestamp for the time and date that the model packaging job was last updated. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about a model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
    ),
  ),
  v.metadata({ ref: 'ModelPackagingDescription' }),
)

export type ModelPackagingDescription = v.InferOutput<typeof ModelPackagingDescriptionSchema>

export const DescribeModelPackagingJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModelPackagingDescription: v.intersect([
        ModelPackagingDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the model packaging job. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeModelPackagingJobResponse' }),
)

export type DescribeModelPackagingJobResponse = v.InferOutput<
  typeof DescribeModelPackagingJobResponseSchema
>

export const DatasetMetadataListSchema = v.pipe(
  v.array(DatasetMetadataSchema),
  v.metadata({ ref: 'DatasetMetadataList' }),
)

export type DatasetMetadataList = v.InferOutput<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
        ]),
        ProjectName: v.intersect([
          ProjectNameSchema,
          v.pipe(v.any(), v.description('The name of the project.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unix timestamp for the date and time that the project was created. ',
            ),
          ),
        ]),
        Datasets: v.intersect([
          DatasetMetadataListSchema,
          v.pipe(v.any(), v.description('A list of datasets in the project.')),
        ]),
      }),
    ),
    v.description(
      'Describe an Amazon Lookout for Vision project. For more information, see <a>DescribeProject</a>.',
    ),
  ),
  v.metadata({ ref: 'ProjectDescription' }),
)

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProjectDescription: v.intersect([
        ProjectDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the project.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProjectResponse' }),
)

export type DescribeProjectResponse = v.InferOutput<typeof DescribeProjectResponseSchema>

export const ImageSourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/direct/)),
  v.metadata({ ref: 'ImageSourceType' }),
)

export type ImageSourceType = v.InferOutput<typeof ImageSourceTypeSchema>

export const ImageSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ImageSourceTypeSchema,
          v.pipe(v.any(), v.description('The type of the image.')),
        ]),
      }),
    ),
    v.description('The source for an image.'),
  ),
  v.metadata({ ref: 'ImageSource' }),
)

export type ImageSource = v.InferOutput<typeof ImageSourceSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AnomalyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AnomalyName' }),
)

export type AnomalyName = v.InferOutput<typeof AnomalyNameSchema>

export const ColorSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\#[a-zA-Z0-9]{6}/), v.codePoints(7)),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const PixelAnomalySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalPercentageArea: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The percentage area of the image that the anomaly type covers.'),
          ),
        ]),
        Color: v.intersect([
          ColorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A hex color value for the mask that covers an anomaly type. Each anomaly type has a different mask color. The color maps to the color of the anomaly type used in the training dataset. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the pixels in an anomaly mask. For more information, see <a>Anomaly</a>. <code>PixelAnomaly</code> is only returned by image segmentation models.',
    ),
  ),
  v.metadata({ ref: 'PixelAnomaly' }),
)

export type PixelAnomaly = v.InferOutput<typeof PixelAnomalySchema>

export const AnomalySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          AnomalyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an anomaly type found in an image. <code>Name</code> maps to an anomaly type in the training dataset, apart from the anomaly type <code>background</code>. The service automatically inserts the <code>background</code> anomaly type into the response from <code>DetectAnomalies</code>. ',
            ),
          ),
        ]),
        PixelAnomaly: v.intersect([
          PixelAnomalySchema,
          v.pipe(
            v.any(),
            v.description('Information about the pixel mask that covers an anomaly type.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an anomaly type found on an image by an image segmentation model. For more information, see <a>DetectAnomalies</a>.',
    ),
  ),
  v.metadata({ ref: 'Anomaly' }),
)

export type Anomaly = v.InferOutput<typeof AnomalySchema>

export const AnomalyListSchema = v.pipe(v.array(AnomalySchema), v.metadata({ ref: 'AnomalyList' }))

export type AnomalyList = v.InferOutput<typeof AnomalyListSchema>

export const AnomalyMaskSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5242880)),
  v.metadata({ ref: 'AnomalyMask' }),
)

export type AnomalyMask = v.InferOutput<typeof AnomalyMaskSchema>

export const DetectAnomalyResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Source: v.intersect([
          ImageSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source of the image that was analyzed. <code>direct</code> means that the images was supplied from the local computer. No other values are supported.',
            ),
          ),
        ]),
        IsAnomalous: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'True if Amazon Lookout for Vision classifies the image as containing an anomaly, otherwise false.',
            ),
          ),
        ]),
        Confidence: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Lookout for Vision has in the accuracy of the classification in <code>IsAnomalous</code>.',
            ),
          ),
        ]),
        Anomalies: v.intersect([
          AnomalyListSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the model is an image segmentation model, <code>Anomalies</code> contains a list of anomaly types found in the image. There is one entry for each type of anomaly found (even if multiple instances of an anomaly type exist on the image). The first element in the list is always an anomaly type representing the image background ('background') and shouldn't be considered an anomaly. Amazon Lookout for Vision automatically add the background anomaly type to the response, and you don't need to declare a background anomaly type in your dataset.</p> <p>If the list has one entry ('background'), no anomalies were found on the image.</p> <p/> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
            ),
          ),
        ]),
        AnomalyMask: v.intersect([
          AnomalyMaskSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the model is an image segmentation model, <code>AnomalyMask</code> contains pixel masks that covers all anomaly types found on the image. Each anomaly type has a different mask color. To map a color to an anomaly type, see the <code>color</code> field of the <a>PixelAnomaly</a> object.</p> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "The prediction results from a call to <a>DetectAnomalies</a>. <code>DetectAnomalyResult</code> includes classification information for the prediction (<code>IsAnomalous</code> and <code>Confidence</code>). If the model you use is an image segementation model, <code>DetectAnomalyResult</code> also includes segmentation information (<code>Anomalies</code> and <code>AnomalyMask</code>). Classification information is calculated separately from segmentation information and you shouldn't assume a relationship between them.",
    ),
  ),
  v.metadata({ ref: 'DetectAnomalyResult' }),
)

export type DetectAnomalyResult = v.InferOutput<typeof DetectAnomalyResultSchema>

export const DetectAnomaliesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DetectAnomalyResult: v.intersect([
        DetectAnomalyResultSchema,
        v.pipe(
          v.any(),
          v.description('The results of the <code>DetectAnomalies</code> operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DetectAnomaliesResponse' }),
)

export type DetectAnomaliesResponse = v.InferOutput<typeof DetectAnomaliesResponseSchema>

export const DatasetEntrySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\{.*\}$/), v.minCodePoints(2), v.maxCodePoints(8192)),
  v.metadata({ ref: 'DatasetEntry' }),
)

export type DatasetEntry = v.InferOutput<typeof DatasetEntrySchema>

export const DatasetEntryListSchema = v.pipe(
  v.array(DatasetEntrySchema),
  v.metadata({ ref: 'DatasetEntryList' }),
)

export type DatasetEntryList = v.InferOutput<typeof DatasetEntryListSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListDatasetEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetEntries: v.intersect([
        DatasetEntryListSchema,
        v.pipe(v.any(), v.description('A list of the entries (JSON Lines) within the dataset.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set ofdataset entries.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetEntriesResponse' }),
)

export type ListDatasetEntriesResponse = v.InferOutput<typeof ListDatasetEntriesResponseSchema>

export const ModelPackagingJobMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobName: v.intersect([
          ModelPackagingJobNameSchema,
          v.pipe(v.any(), v.description(' The name of the model packaging job. ')),
        ]),
        ProjectName: v.intersect([
          ProjectNameSchema,
          v.pipe(
            v.any(),
            v.description(' The project that contains the model that is in the model package. '),
          ),
        ]),
        ModelVersion: v.intersect([
          ModelVersionSchema,
          v.pipe(
            v.any(),
            v.description(' The version of the model that is in the model package. '),
          ),
        ]),
        ModelPackagingJobDescription: v.intersect([
          ModelPackagingJobDescriptionSchema,
          v.pipe(v.any(), v.description(' The description for the model packaging job. ')),
        ]),
        ModelPackagingMethod: v.intersect([
          ModelPackagingMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
            ),
          ),
        ]),
        Status: v.intersect([
          ModelPackagingJobStatusSchema,
          v.pipe(v.any(), v.description('The status of the model packaging job. ')),
        ]),
        StatusMessage: v.intersect([
          ModelPackagingStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message for the model packaging job. ')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time and date that the model packaging job was created.',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Unix timestamp for the time and date that the model packaging job was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Metadata for a model packaging job. For more information, see <a>ListModelPackagingJobs</a>. ',
    ),
  ),
  v.metadata({ ref: 'ModelPackagingJobMetadata' }),
)

export type ModelPackagingJobMetadata = v.InferOutput<typeof ModelPackagingJobMetadataSchema>

export const ModelPackagingJobsListSchema = v.pipe(
  v.array(ModelPackagingJobMetadataSchema),
  v.metadata({ ref: 'ModelPackagingJobsList' }),
)

export type ModelPackagingJobsList = v.InferOutput<typeof ModelPackagingJobsListSchema>

export const ListModelPackagingJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModelPackagingJobs: v.intersect([
        ModelPackagingJobsListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of the model packaging jobs created for the specified Amazon Lookout for Vision project. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Lookout for Vision returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListModelPackagingJobsResponse' }),
)

export type ListModelPackagingJobsResponse = v.InferOutput<
  typeof ListModelPackagingJobsResponseSchema
>

export const ModelMetadataListSchema = v.pipe(
  v.array(ModelMetadataSchema),
  v.metadata({ ref: 'ModelMetadataList' }),
)

export type ModelMetadataList = v.InferOutput<typeof ModelMetadataListSchema>

export const ListModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Models: v.intersect([
        ModelMetadataListSchema,
        v.pipe(v.any(), v.description('A list of model versions in the specified project. ')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of models. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListModelsResponse' }),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const ProjectMetadataListSchema = v.pipe(
  v.array(ProjectMetadataSchema),
  v.metadata({ ref: 'ProjectMetadataList' }),
)

export type ProjectMetadataList = v.InferOutput<typeof ProjectMetadataListSchema>

export const ListProjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Projects: v.intersect([
        ProjectMetadataListSchema,
        v.pipe(v.any(), v.description('A list of projects in your AWS account.')),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of projects.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProjectsResponse' }),
)

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A map of tag keys and values attached to the specified model.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ModelHostingStatusSchema = v.pipe(
  v.picklist([
    'STARTING_HOSTING',
    'HOSTED',
    'HOSTING_FAILED',
    'STOPPING_HOSTING',
    'SYSTEM_UPDATING',
  ]),
  v.metadata({ ref: 'ModelHostingStatus' }),
)

export type ModelHostingStatus = v.InferOutput<typeof ModelHostingStatusSchema>

export const StartModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ModelHostingStatusSchema,
        v.pipe(v.any(), v.description('The current running status of the model.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartModelResponse' }),
)

export type StartModelResponse = v.InferOutput<typeof StartModelResponseSchema>

export const StartModelPackagingJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        ModelPackagingJobNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The job name for the model packaging job. If you don't supply a job name in the <code>JobName</code> input parameter, the service creates a job name for you. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartModelPackagingJobResponse' }),
)

export type StartModelPackagingJobResponse = v.InferOutput<
  typeof StartModelPackagingJobResponseSchema
>

export const StopModelResponseSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        ModelHostingStatusSchema,
        v.pipe(v.any(), v.description('The status of the model.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopModelResponse' }),
)

export type StopModelResponse = v.InferOutput<typeof StopModelResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateDatasetEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        DatasetStatusSchema,
        v.pipe(v.any(), v.description('The status of the dataset update.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDatasetEntriesResponse' }),
)

export type UpdateDatasetEntriesResponse = v.InferOutput<typeof UpdateDatasetEntriesResponseSchema>

export const AnomalyClassFilterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(normal|anomaly)/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'AnomalyClassFilter' }),
)

export type AnomalyClassFilter = v.InferOutput<typeof AnomalyClassFilterSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const DatasetSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroundTruthManifest: v.intersect([
          DatasetGroundTruthManifestSchema,
          v.pipe(v.any(), v.description('Location information for the manifest file.')),
        ]),
      }),
    ),
    v.description(
      'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
    ),
  ),
  v.metadata({ ref: 'DatasetSource' }),
)

export type DatasetSource = v.InferOutput<typeof DatasetSourceSchema>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    DatasetType: v.intersect([
      DatasetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
        ),
      ),
    ]),
    DatasetSource: v.optional(
      v.intersect([
        DatasetSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The location of the manifest file that Amazon Lookout for Vision uses to create the dataset.</p> <p>If you don't specify <code>DatasetSource</code>, an empty dataset is created and the operation synchronously returns. Later, you can add JSON Lines by calling <a>UpdateDatasetEntries</a>. </p> <p>If you specify a value for <code>DataSource</code>, the manifest at the S3 location is validated and used to create the dataset. The call to <code>CreateDataset</code> is asynchronous and might take a while to complete. To find out the current status, Check the value of <code>Status</code> returned in a call to <a>DescribeDataset</a>.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRequest' }),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateModelRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        ModelDescriptionMessageSchema,
        v.pipe(v.any(), v.description('A description for the version of the model.')),
      ]),
    ),
    OutputConfig: v.intersect([
      OutputConfigSchema,
      v.pipe(
        v.any(),
        v.description('The location where Amazon Lookout for Vision saves the training results.'),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A set of tags (key-value pairs) that you want to attach to the model.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateModelRequest' }),
)

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.object({
    ProjectName: v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The name for the project.')),
    ]),
  }),
  v.metadata({ ref: 'CreateProjectRequest' }),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DatasetChangesSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10485760)),
  v.metadata({ ref: 'DatasetChanges' }),
)

export type DatasetChanges = v.InferOutput<typeof DatasetChangesSchema>

export const DeleteDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDatasetRequest' }),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const ModelVersionNoLatestSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([1-9][0-9]*)/), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'ModelVersionNoLatest' }),
)

export type ModelVersionNoLatest = v.InferOutput<typeof ModelVersionNoLatestSchema>

export const DeleteModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteModelRequest' }),
)

export type DeleteModelRequest = v.InferOutput<typeof DeleteModelRequestSchema>

export const DeleteProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProjectRequest' }),
)

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DescribeDatasetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDatasetRequest' }),
)

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DescribeModelPackagingJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeModelPackagingJobRequest' }),
)

export type DescribeModelPackagingJobRequest = v.InferOutput<
  typeof DescribeModelPackagingJobRequestSchema
>

export const DescribeModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeModelRequest' }),
)

export type DescribeModelRequest = v.InferOutput<typeof DescribeModelRequestSchema>

export const DescribeProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeProjectRequest' }),
)

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const StreamSchema = v.pipe(v.string(), v.metadata({ ref: 'Stream' }))

export type Stream = v.InferOutput<typeof StreamSchema>

export const DetectAnomaliesRequestSchema = v.pipe(
  v.object({
    Body: v.intersect([
      StreamSchema,
      v.pipe(v.any(), v.description('The unencrypted image bytes that you want to analyze. ')),
    ]),
  }),
  v.metadata({ ref: 'DetectAnomaliesRequest' }),
)

export type DetectAnomaliesRequest = v.InferOutput<typeof DetectAnomaliesRequestSchema>

export const IsLabeledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsLabeled' }))

export type IsLabeled = v.InferOutput<typeof IsLabeledSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const ListDatasetEntriesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDatasetEntriesRequest' }),
)

export type ListDatasetEntriesRequest = v.InferOutput<typeof ListDatasetEntriesRequestSchema>

export const ListModelPackagingJobsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListModelPackagingJobsRequest' }),
)

export type ListModelPackagingJobsRequest = v.InferOutput<
  typeof ListModelPackagingJobsRequestSchema
>

export const ListModelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListModelsRequest' }),
)

export type ListModelsRequest = v.InferOutput<typeof ListModelsRequestSchema>

export const ListProjectsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProjectsRequest' }),
)

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const TagArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'TagArn' }),
)

export type TagArn = v.InferOutput<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartModelPackagingJobRequestSchema = v.pipe(
  v.object({
    ModelVersion: v.intersect([
      ModelVersionSchema,
      v.pipe(
        v.any(),
        v.description(' The version of the model within the project that you want to package. '),
      ),
    ]),
    JobName: v.optional(
      v.intersect([
        ModelPackagingJobNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
          ),
        ),
      ]),
    ),
    Configuration: v.intersect([
      ModelPackagingConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for the model packaging job. ')),
    ]),
    Description: v.optional(
      v.intersect([
        ModelPackagingJobDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the model packaging job. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartModelPackagingJobRequest' }),
)

export type StartModelPackagingJobRequest = v.InferOutput<
  typeof StartModelPackagingJobRequestSchema
>

export const StartModelRequestSchema = v.pipe(
  v.object({
    MinInferenceUnits: v.intersect([
      InferenceUnitsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
        ),
      ),
    ]),
    MaxInferenceUnits: v.optional(
      v.intersect([
        InferenceUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartModelRequest' }),
)

export type StartModelRequest = v.InferOutput<typeof StartModelRequestSchema>

export const StopModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopModelRequest' }),
)

export type StopModelRequest = v.InferOutput<typeof StopModelRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key-value tags to assign to the model.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesRequestSchema = v.pipe(
  v.object({
    Changes: v.intersect([
      DatasetChangesSchema,
      v.pipe(v.any(), v.description('The entries to add to the dataset.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateDatasetEntriesRequest' }),
)

export type UpdateDatasetEntriesRequest = v.InferOutput<typeof UpdateDatasetEntriesRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
