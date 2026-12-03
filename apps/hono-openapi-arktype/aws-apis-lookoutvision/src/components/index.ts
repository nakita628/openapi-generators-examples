import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DatasetTypeSchema = type('string')
  .and(/train|test/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'DatasetType' })

export type DatasetType = typeof DatasetTypeSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const DatasetStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_COMPLETE' | 'UPDATE_FAILED_ROLLBACK_IN_PROGRESS' | 'UPDATE_FAILED_ROLLBACK_COMPLETE' | 'DELETE_IN_PROGRESS' | 'DELETE_COMPLETE' | 'DELETE_FAILED'",
).configure({ ref: 'DatasetStatus' })

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const DatasetStatusMessageSchema = type('string').configure({ ref: 'DatasetStatusMessage' })

export type DatasetStatusMessage = typeof DatasetStatusMessageSchema.infer

export const DatasetMetadataSchema = type({
  'DatasetType?': type(DatasetTypeSchema).and(type('unknown').describe('The type of the dataset.')),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the date and time that the dataset was created. ',
    ),
  ),
  'Status?': type(DatasetStatusSchema).and(type('unknown').describe('The status for the dataset.')),
  'StatusMessage?': type(DatasetStatusMessageSchema).and(
    type('unknown').describe('The status message for the dataset.'),
  ),
})
  .describe(
    'Summary information for an Amazon Lookout for Vision dataset. For more information, see <a>DescribeDataset</a> and <a>ProjectDescription</a>.',
  )
  .configure({ ref: 'DatasetMetadata' })

export type DatasetMetadata = typeof DatasetMetadataSchema.infer

export const CreateDatasetResponseSchema = type({
  'DatasetMetadata?': type(DatasetMetadataSchema).and(
    type('unknown').describe('Information about the dataset.'),
  ),
}).configure({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'S3BucketName' })

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3ObjectKey' })

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const S3ObjectVersionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3ObjectVersion' })

export type S3ObjectVersion = typeof S3ObjectVersionSchema.infer

export const InputS3ObjectSchema = type({
  Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the manifest.'),
  ),
  Key: type(S3ObjectKeySchema).and(
    type('unknown').describe('The name and location of the manifest file withiin the bucket.'),
  ),
  'VersionId?': type(S3ObjectVersionSchema).and(
    type('unknown').describe('The version ID of the bucket.'),
  ),
})
  .describe('Amazon S3 Location information for an input manifest file. ')
  .configure({ ref: 'InputS3Object' })

export type InputS3Object = typeof InputS3ObjectSchema.infer

export const DatasetGroundTruthManifestSchema = type({
  'S3Object?': type(InputS3ObjectSchema).and(
    type('unknown').describe('The S3 bucket location for the manifest file.'),
  ),
})
  .describe(
    'Location information about a manifest file. You can use a manifest file to create a dataset.',
  )
  .configure({ ref: 'DatasetGroundTruthManifest' })

export type DatasetGroundTruthManifest = typeof DatasetGroundTruthManifestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ModelVersionSchema = type('string')
  .and(/([1-9][0-9]*|latest)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ModelVersion' })

export type ModelVersion = typeof ModelVersionSchema.infer

export const ModelArnSchema = type('string').configure({ ref: 'ModelArn' })

export type ModelArn = typeof ModelArnSchema.infer

export const ModelDescriptionMessageSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'ModelDescriptionMessage' })

export type ModelDescriptionMessage = typeof ModelDescriptionMessageSchema.infer

export const ModelStatusSchema = type(
  "'TRAINING' | 'TRAINED' | 'TRAINING_FAILED' | 'STARTING_HOSTING' | 'HOSTED' | 'HOSTING_FAILED' | 'STOPPING_HOSTING' | 'SYSTEM_UPDATING' | 'DELETING'",
).configure({ ref: 'ModelStatus' })

export type ModelStatus = typeof ModelStatusSchema.infer

export const ModelStatusMessageSchema = type('string').configure({ ref: 'ModelStatusMessage' })

export type ModelStatusMessage = typeof ModelStatusMessageSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .configure({ ref: 'Float' })

export type Float = typeof FloatSchema.infer

export const ModelPerformanceSchema = type({
  'F1Score?': type(FloatSchema).and(
    type('unknown').describe('The overall F1 score metric for the trained model.'),
  ),
  'Recall?': type(FloatSchema).and(
    type('unknown').describe('The overall recall metric value for the trained model. '),
  ),
  'Precision?': type(FloatSchema).and(
    type('unknown').describe('The overall precision metric value for the trained model.'),
  ),
})
  .describe('Information about the evaluation performance of a trained model. ')
  .configure({ ref: 'ModelPerformance' })

export type ModelPerformance = typeof ModelPerformanceSchema.infer

export const ModelMetadataSchema = type({
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The unix timestamp for the date and time that the model was created. ',
    ),
  ),
  'ModelVersion?': type(ModelVersionSchema).and(
    type('unknown').describe('The version of the model.'),
  ),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the model.'),
  ),
  'Description?': type(ModelDescriptionMessageSchema).and(
    type('unknown').describe('The description for the model.'),
  ),
  'Status?': type(ModelStatusSchema).and(type('unknown').describe('The status of the model.')),
  'StatusMessage?': type(ModelStatusMessageSchema).and(
    type('unknown').describe('The status message for the model.'),
  ),
  'Performance?': type(ModelPerformanceSchema).and(
    type('unknown').describe(
      'Performance metrics for the model. Not available until training has successfully completed.',
    ),
  ),
})
  .describe('Describes an Amazon Lookout for Vision model.')
  .configure({ ref: 'ModelMetadata' })

export type ModelMetadata = typeof ModelMetadataSchema.infer

export const CreateModelResponseSchema = type({
  'ModelMetadata?': type(ModelMetadataSchema).and(
    type('unknown').describe('The response from a call to <code>CreateModel</code>.'),
  ),
}).configure({ ref: 'CreateModelResponse' })

export type CreateModelResponse = typeof CreateModelResponseSchema.infer

export const S3KeyPrefixSchema = type('string')
  .and(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3KeyPrefix' })

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const S3LocationSchema = type({
  Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The S3 bucket that contains the training or model packaging job output. If you are training a model, the bucket must in your AWS account. If you use an S3 bucket for a model packaging job, the S3 bucket must be in the same AWS Region and AWS account in which you use AWS IoT Greengrass.',
    ),
  ),
  'Prefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      'The path of the folder, within the S3 bucket, that contains the output.',
    ),
  ),
})
  .describe(
    'Information about the location of training output or the output of a model packaging job.',
  )
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('The key of the tag that is attached to the specified model.'),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe('The value of the tag that is attached to the specified model.'),
  ),
})
  .describe(
    'A key and value pair that is attached to the specified Amazon Lookout for Vision model.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ProjectArnSchema = type('string').configure({ ref: 'ProjectArn' })

export type ProjectArn = typeof ProjectArnSchema.infer

export const ProjectNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ProjectName' })

export type ProjectName = typeof ProjectNameSchema.infer

export const ProjectMetadataSchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
  'ProjectName?': type(ProjectNameSchema).and(type('unknown').describe('The name of the project.')),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The unix timestamp for the date and time that the project was created. ',
    ),
  ),
})
  .describe('Metadata about an Amazon Lookout for Vision project.')
  .configure({ ref: 'ProjectMetadata' })

export type ProjectMetadata = typeof ProjectMetadataSchema.infer

export const CreateProjectResponseSchema = type({
  'ProjectMetadata?': type(ProjectMetadataSchema).and(
    type('unknown').describe('Information about the project.'),
  ),
}).configure({ ref: 'CreateProjectResponse' })

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const DeleteDatasetResponseSchema = type({}).configure({ ref: 'DeleteDatasetResponse' })

export type DeleteDatasetResponse = typeof DeleteDatasetResponseSchema.infer

export const DeleteModelResponseSchema = type({
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the model that was deleted.'),
  ),
}).configure({ ref: 'DeleteModelResponse' })

export type DeleteModelResponse = typeof DeleteModelResponseSchema.infer

export const DeleteProjectResponseSchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project that was deleted.'),
  ),
}).configure({ ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const DatasetImageStatsSchema = type({
  'Total?': type(IntegerSchema).and(
    type('unknown').describe('The total number of images in the dataset.'),
  ),
  'Labeled?': type(IntegerSchema).and(
    type('unknown').describe('The total number of labeled images.'),
  ),
  'Normal?': type(IntegerSchema).and(
    type('unknown').describe('The total number of images labeled as normal.'),
  ),
  'Anomaly?': type(IntegerSchema).and(
    type('unknown').describe('the total number of images labeled as an anomaly.'),
  ),
})
  .describe('Statistics about the images in a dataset.')
  .configure({ ref: 'DatasetImageStats' })

export type DatasetImageStats = typeof DatasetImageStatsSchema.infer

export const DatasetDescriptionSchema = type({
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that contains the dataset.'),
  ),
  'DatasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe(
      'The type of the dataset. The value <code>train</code> represents a training dataset or single dataset project. The value <code>test</code> represents a test dataset.',
    ),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time and date that the dataset was created.',
    ),
  ),
  'LastUpdatedTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the date and time that the dataset was last updated.',
    ),
  ),
  'Status?': type(DatasetStatusSchema).and(type('unknown').describe('The status of the dataset.')),
  'StatusMessage?': type(DatasetStatusMessageSchema).and(
    type('unknown').describe('The status message for the dataset. '),
  ),
  'ImageStats?': type(DatasetImageStatsSchema).and(
    type('unknown').describe('Statistics about the images in a dataset.'),
  ),
})
  .describe('The description for a dataset. For more information, see <a>DescribeDataset</a>.')
  .configure({ ref: 'DatasetDescription' })

export type DatasetDescription = typeof DatasetDescriptionSchema.infer

export const DescribeDatasetResponseSchema = type({
  'DatasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe('The description of the requested dataset. '),
  ),
}).configure({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const OutputConfigSchema = type({
  S3Location: type(S3LocationSchema).and(
    type('unknown').describe('The S3 location for the output.'),
  ),
})
  .describe('The S3 location where Amazon Lookout for Vision saves model training files.')
  .configure({ ref: 'OutputConfig' })

export type OutputConfig = typeof OutputConfigSchema.infer

export const OutputS3ObjectSchema = type({
  Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe('The bucket that contains the training output.'),
  ),
  Key: type(S3ObjectKeySchema).and(
    type('unknown').describe('The location of the training output in the bucket.'),
  ),
})
  .describe('The S3 location where Amazon Lookout for Vision saves training output.')
  .configure({ ref: 'OutputS3Object' })

export type OutputS3Object = typeof OutputS3ObjectSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const InferenceUnitsSchema = type('number.integer >= 1').configure({ ref: 'InferenceUnits' })

export type InferenceUnits = typeof InferenceUnitsSchema.infer

export const ModelDescriptionSchema = type({
  'ModelVersion?': type(ModelVersionSchema).and(
    type('unknown').describe('The version of the model'),
  ),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the model.'),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The unix timestamp for the date and time that the model was created. ',
    ),
  ),
  'Description?': type(ModelDescriptionMessageSchema).and(
    type('unknown').describe('The description for the model.'),
  ),
  'Status?': type(ModelStatusSchema).and(type('unknown').describe('The status of the model.')),
  'StatusMessage?': type(ModelStatusMessageSchema).and(
    type('unknown').describe('The status message for the model.'),
  ),
  'Performance?': type(ModelPerformanceSchema).and(
    type('unknown').describe('Performance metrics for the model. Created during training.'),
  ),
  'OutputConfig?': type(OutputConfigSchema).and(
    type('unknown').describe(
      'The S3 location where Amazon Lookout for Vision saves model training files.',
    ),
  ),
  'EvaluationManifest?': type(OutputS3ObjectSchema).and(
    type('unknown').describe(
      'The S3 location where Amazon Lookout for Vision saves the manifest file that was used to test the trained model and generate the performance scores.',
    ),
  ),
  'EvaluationResult?': type(OutputS3ObjectSchema).and(
    type('unknown').describe(
      'The S3 location where Amazon Lookout for Vision saves the performance metrics.',
    ),
  ),
  'EvaluationEndTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The unix timestamp for the date and time that the evaluation ended. ',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The identifer for the AWS Key Management Service (AWS KMS) key that was used to encrypt the model during training.',
    ),
  ),
  'MinInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      'The minimum number of inference units used by the model. For more information, see <a>StartModel</a> ',
    ),
  ),
  'MaxInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      'The maximum number of inference units Amazon Lookout for Vision uses to auto-scale the model. For more information, see <a>StartModel</a>.',
    ),
  ),
})
  .describe('Describes an Amazon Lookout for Vision model.')
  .configure({ ref: 'ModelDescription' })

export type ModelDescription = typeof ModelDescriptionSchema.infer

export const DescribeModelResponseSchema = type({
  'ModelDescription?': type(ModelDescriptionSchema).and(
    type('unknown').describe('Contains the description of the model.'),
  ),
}).configure({ ref: 'DescribeModelResponse' })

export type DescribeModelResponse = typeof DescribeModelResponseSchema.infer

export const ModelPackagingJobNameSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ModelPackagingJobName' })

export type ModelPackagingJobName = typeof ModelPackagingJobNameSchema.infer

export const CompilerOptionsSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'CompilerOptions' })

export type CompilerOptions = typeof CompilerOptionsSchema.infer

export const TargetDeviceSchema = type("'jetson_xavier'").configure({ ref: 'TargetDevice' })

export type TargetDevice = typeof TargetDeviceSchema.infer

export const TargetPlatformOsSchema = type("'LINUX'").configure({ ref: 'TargetPlatformOs' })

export type TargetPlatformOs = typeof TargetPlatformOsSchema.infer

export const TargetPlatformArchSchema = type("'ARM64' | 'X86_64'").configure({
  ref: 'TargetPlatformArch',
})

export type TargetPlatformArch = typeof TargetPlatformArchSchema.infer

export const TargetPlatformAcceleratorSchema = type("'NVIDIA'").configure({
  ref: 'TargetPlatformAccelerator',
})

export type TargetPlatformAccelerator = typeof TargetPlatformAcceleratorSchema.infer

export const TargetPlatformSchema = type({
  Os: type(TargetPlatformOsSchema).and(
    type('unknown').describe(
      'The target operating system for the model. Linux is the only operating system that is currently supported. ',
    ),
  ),
  Arch: type(TargetPlatformArchSchema).and(
    type('unknown').describe(
      'The target architecture for the model. The currently supported architectures are X86_64 (64-bit version of the x86 instruction set) and ARM_64 (ARMv8 64-bit CPU). ',
    ),
  ),
  'Accelerator?': type(TargetPlatformAcceleratorSchema).and(
    type('unknown').describe(
      "<p>The target accelerator for the model. Currently, Amazon Lookout for Vision only supports NVIDIA (Nvidia graphics processing unit) and CPU accelerators. If you specify NVIDIA as an accelerator, you must also specify the <code>gpu-code</code>, <code>trt-ver</code>, and <code>cuda-ver</code> compiler options. If you don't specify an accelerator, Lookout for Vision uses the CPU for compilation and we highly recommend that you use the <a>GreengrassConfiguration$CompilerOptions</a> field. For example, you can use the following compiler options for CPU: </p> <ul> <li> <p> <code>mcpu</code>: CPU micro-architecture. For example, <code>{'mcpu': 'skylake-avx512'}</code> </p> </li> <li> <p> <code>mattr</code>: CPU flags. For example, <code>{'mattr': ['+neon', '+vfpv4']}</code> </p> </li> </ul>",
    ),
  ),
})
  .describe('The platform on which a model runs on an AWS IoT Greengrass core device.')
  .configure({ ref: 'TargetPlatform' })

export type TargetPlatform = typeof TargetPlatformSchema.infer

export const ComponentNameSchema = type('string')
  .and(/[a-zA-Z0-9-_.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ComponentName' })

export type ComponentName = typeof ComponentNameSchema.infer

export const ComponentVersionSchema = type('string')
  .and(/^([0-9]{1,6})\.([0-9]{1,6})\.([0-9]{1,6})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ComponentVersion' })

export type ComponentVersion = typeof ComponentVersionSchema.infer

export const ComponentDescriptionSchema = type('string')
  .and(/[a-zA-Z0-9-_. ()':,;?]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ComponentDescription' })

export type ComponentDescription = typeof ComponentDescriptionSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const GreengrassConfigurationSchema = type({
  'CompilerOptions?': type(CompilerOptionsSchema).and(
    type('unknown').describe(
      "<p>Additional compiler options for the Greengrass component. Currently, only NVIDIA Graphics Processing Units (GPU) and CPU accelerators are supported. If you specify <code>TargetDevice</code>, don't specify <code>CompilerOptions</code>.</p> <p>For more information, see <i>Compiler options</i> in the Amazon Lookout for Vision Developer Guide. </p>",
    ),
  ),
  'TargetDevice?': type(TargetDeviceSchema).and(
    type('unknown').describe(
      "The target device for the model. Currently the only supported value is <code>jetson_xavier</code>. If you specify <code>TargetDevice</code>, you can't specify <code>TargetPlatform</code>. ",
    ),
  ),
  'TargetPlatform?': type(TargetPlatformSchema).and(
    type('unknown').describe(
      "The target platform for the model. If you specify <code>TargetPlatform</code>, you can't specify <code>TargetDevice</code>. ",
    ),
  ),
  S3OutputLocation: type(S3LocationSchema).and(
    type('unknown').describe(
      ' An S3 location in which Lookout for Vision stores the component artifacts. ',
    ),
  ),
  ComponentName: type(ComponentNameSchema).and(
    type('unknown').describe(' A name for the AWS IoT Greengrass component. '),
  ),
  'ComponentVersion?': type(ComponentVersionSchema).and(
    type('unknown').describe(
      "A Version for the AWS IoT Greengrass component. If you don't provide a value, a default value of <code> <i>Model Version</i>.0.0</code> is used. ",
    ),
  ),
  'ComponentDescription?': type(ComponentDescriptionSchema).and(
    type('unknown').describe(' A description for the AWS IoT Greengrass component. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      ' A set of tags (key-value pairs) that you want to attach to the AWS IoT Greengrass component. ',
    ),
  ),
})
  .describe(
    "<p>Configuration information for the AWS IoT Greengrass component created in a model packaging job. For more information, see <a>StartModelPackagingJob</a>. </p> <note> <p>You can't specify a component with the same <code>ComponentName</code> and <code>Componentversion</code> as an existing component with the same component name and component version.</p> </note>",
  )
  .configure({ ref: 'GreengrassConfiguration' })

export type GreengrassConfiguration = typeof GreengrassConfigurationSchema.infer

export const ModelPackagingConfigurationSchema = type({
  Greengrass: type(GreengrassConfigurationSchema).and(
    type('unknown').describe(
      ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
    ),
  ),
})
  .describe(
    ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
  )
  .configure({ ref: 'ModelPackagingConfiguration' })

export type ModelPackagingConfiguration = typeof ModelPackagingConfigurationSchema.infer

export const ModelPackagingJobDescriptionSchema = type('string')
  .and(/[a-zA-Z0-9-_. ()':,;?]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ModelPackagingJobDescription' })

export type ModelPackagingJobDescription = typeof ModelPackagingJobDescriptionSchema.infer

export const ModelPackagingMethodSchema = type('string')
  .and(/^[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'ModelPackagingMethod' })

export type ModelPackagingMethod = typeof ModelPackagingMethodSchema.infer

export const ComponentVersionArnSchema = type('string')
  .and(/arn:[^:]*:greengrass:[^:]*:aws:components:[^:]+/)
  .configure({ ref: 'ComponentVersionArn' })

export type ComponentVersionArn = typeof ComponentVersionArnSchema.infer

export const GreengrassOutputDetailsSchema = type({
  'ComponentVersionArn?': type(ComponentVersionArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the component. '),
  ),
  'ComponentName?': type(ComponentNameSchema).and(
    type('unknown').describe(' The name of the component. '),
  ),
  'ComponentVersion?': type(ComponentVersionSchema).and(
    type('unknown').describe(' The version of the component. '),
  ),
})
  .describe('Information about the AWS IoT Greengrass component created by a model packaging job. ')
  .configure({ ref: 'GreengrassOutputDetails' })

export type GreengrassOutputDetails = typeof GreengrassOutputDetailsSchema.infer

export const ModelPackagingOutputDetailsSchema = type({
  'Greengrass?': type(GreengrassOutputDetailsSchema).and(
    type('unknown').describe(
      ' Information about the AWS IoT Greengrass component in a model packaging job. ',
    ),
  ),
})
  .describe(' Information about the output from a model packaging job. ')
  .configure({ ref: 'ModelPackagingOutputDetails' })

export type ModelPackagingOutputDetails = typeof ModelPackagingOutputDetailsSchema.infer

export const ModelPackagingJobStatusSchema = type(
  "'CREATED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'ModelPackagingJobStatus' })

export type ModelPackagingJobStatus = typeof ModelPackagingJobStatusSchema.infer

export const ModelPackagingStatusMessageSchema = type('string').configure({
  ref: 'ModelPackagingStatusMessage',
})

export type ModelPackagingStatusMessage = typeof ModelPackagingStatusMessageSchema.infer

export const ModelPackagingDescriptionSchema = type({
  'JobName?': type(ModelPackagingJobNameSchema).and(
    type('unknown').describe(' The name of the model packaging job. '),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe(
      "The name of the project that's associated with a model that's in the model package. ",
    ),
  ),
  'ModelVersion?': type(ModelVersionSchema).and(
    type('unknown').describe('The version of the model used in the model packaging job. '),
  ),
  'ModelPackagingConfiguration?': type(ModelPackagingConfigurationSchema).and(
    type('unknown').describe(' The configuration information used in the model packaging job. '),
  ),
  'ModelPackagingJobDescription?': type(ModelPackagingJobDescriptionSchema).and(
    type('unknown').describe('The description for the model packaging job. '),
  ),
  'ModelPackagingMethod?': type(ModelPackagingMethodSchema).and(
    type('unknown').describe(
      'The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
    ),
  ),
  'ModelPackagingOutputDetails?': type(ModelPackagingOutputDetailsSchema).and(
    type('unknown').describe(
      'Information about the output of the model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
    ),
  ),
  'Status?': type(ModelPackagingJobStatusSchema).and(
    type('unknown').describe(' The status of the model packaging job. '),
  ),
  'StatusMessage?': type(ModelPackagingStatusMessageSchema).and(
    type('unknown').describe(' The status message for the model packaging job. '),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      ' The Unix timestamp for the time and date that the model packaging job was created. ',
    ),
  ),
  'LastUpdatedTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      ' The Unix timestamp for the time and date that the model packaging job was last updated. ',
    ),
  ),
})
  .describe(
    ' Information about a model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
  )
  .configure({ ref: 'ModelPackagingDescription' })

export type ModelPackagingDescription = typeof ModelPackagingDescriptionSchema.infer

export const DescribeModelPackagingJobResponseSchema = type({
  'ModelPackagingDescription?': type(ModelPackagingDescriptionSchema).and(
    type('unknown').describe('The description of the model packaging job. '),
  ),
}).configure({ ref: 'DescribeModelPackagingJobResponse' })

export type DescribeModelPackagingJobResponse = typeof DescribeModelPackagingJobResponseSchema.infer

export const DatasetMetadataListSchema = type(DatasetMetadataSchema)
  .array()
  .configure({ ref: 'DatasetMetadataList' })

export type DatasetMetadataList = typeof DatasetMetadataListSchema.infer

export const ProjectDescriptionSchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
  'ProjectName?': type(ProjectNameSchema).and(type('unknown').describe('The name of the project.')),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The unix timestamp for the date and time that the project was created. ',
    ),
  ),
  'Datasets?': type(DatasetMetadataListSchema).and(
    type('unknown').describe('A list of datasets in the project.'),
  ),
})
  .describe(
    'Describe an Amazon Lookout for Vision project. For more information, see <a>DescribeProject</a>.',
  )
  .configure({ ref: 'ProjectDescription' })

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const DescribeProjectResponseSchema = type({
  'ProjectDescription?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('The description of the project.'),
  ),
}).configure({ ref: 'DescribeProjectResponse' })

export type DescribeProjectResponse = typeof DescribeProjectResponseSchema.infer

export const ImageSourceTypeSchema = type('string')
  .and(/direct/)
  .configure({ ref: 'ImageSourceType' })

export type ImageSourceType = typeof ImageSourceTypeSchema.infer

export const ImageSourceSchema = type({
  'Type?': type(ImageSourceTypeSchema).and(type('unknown').describe('The type of the image.')),
})
  .describe('The source for an image.')
  .configure({ ref: 'ImageSource' })

export type ImageSource = typeof ImageSourceSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const AnomalyNameSchema = type('string')
  .and(/[a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AnomalyName' })

export type AnomalyName = typeof AnomalyNameSchema.infer

export const ColorSchema = type('string')
  .and(/\#[a-zA-Z0-9]{6}/)
  .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
  .configure({ ref: 'Color' })

export type Color = typeof ColorSchema.infer

export const PixelAnomalySchema = type({
  'TotalPercentageArea?': type(FloatSchema).and(
    type('unknown').describe('The percentage area of the image that the anomaly type covers.'),
  ),
  'Color?': type(ColorSchema).and(
    type('unknown').describe(
      'A hex color value for the mask that covers an anomaly type. Each anomaly type has a different mask color. The color maps to the color of the anomaly type used in the training dataset. ',
    ),
  ),
})
  .describe(
    'Information about the pixels in an anomaly mask. For more information, see <a>Anomaly</a>. <code>PixelAnomaly</code> is only returned by image segmentation models.',
  )
  .configure({ ref: 'PixelAnomaly' })

export type PixelAnomaly = typeof PixelAnomalySchema.infer

export const AnomalySchema = type({
  'Name?': type(AnomalyNameSchema).and(
    type('unknown').describe(
      'The name of an anomaly type found in an image. <code>Name</code> maps to an anomaly type in the training dataset, apart from the anomaly type <code>background</code>. The service automatically inserts the <code>background</code> anomaly type into the response from <code>DetectAnomalies</code>. ',
    ),
  ),
  'PixelAnomaly?': type(PixelAnomalySchema).and(
    type('unknown').describe('Information about the pixel mask that covers an anomaly type.'),
  ),
})
  .describe(
    'Information about an anomaly type found on an image by an image segmentation model. For more information, see <a>DetectAnomalies</a>.',
  )
  .configure({ ref: 'Anomaly' })

export type Anomaly = typeof AnomalySchema.infer

export const AnomalyListSchema = type(AnomalySchema).array().configure({ ref: 'AnomalyList' })

export type AnomalyList = typeof AnomalyListSchema.infer

export const AnomalyMaskSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5242880 || ctx.mustBe('at most 5242880 characters'))
  .configure({ ref: 'AnomalyMask' })

export type AnomalyMask = typeof AnomalyMaskSchema.infer

export const DetectAnomalyResultSchema = type({
  'Source?': type(ImageSourceSchema).and(
    type('unknown').describe(
      'The source of the image that was analyzed. <code>direct</code> means that the images was supplied from the local computer. No other values are supported.',
    ),
  ),
  'IsAnomalous?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Amazon Lookout for Vision classifies the image as containing an anomaly, otherwise false.',
    ),
  ),
  'Confidence?': type(FloatSchema).and(
    type('unknown').describe(
      'The confidence that Lookout for Vision has in the accuracy of the classification in <code>IsAnomalous</code>.',
    ),
  ),
  'Anomalies?': type(AnomalyListSchema).and(
    type('unknown').describe(
      "<p>If the model is an image segmentation model, <code>Anomalies</code> contains a list of anomaly types found in the image. There is one entry for each type of anomaly found (even if multiple instances of an anomaly type exist on the image). The first element in the list is always an anomaly type representing the image background ('background') and shouldn't be considered an anomaly. Amazon Lookout for Vision automatically add the background anomaly type to the response, and you don't need to declare a background anomaly type in your dataset.</p> <p>If the list has one entry ('background'), no anomalies were found on the image.</p> <p/> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
    ),
  ),
  'AnomalyMask?': type(AnomalyMaskSchema).and(
    type('unknown').describe(
      "<p>If the model is an image segmentation model, <code>AnomalyMask</code> contains pixel masks that covers all anomaly types found on the image. Each anomaly type has a different mask color. To map a color to an anomaly type, see the <code>color</code> field of the <a>PixelAnomaly</a> object.</p> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
    ),
  ),
})
  .describe(
    "The prediction results from a call to <a>DetectAnomalies</a>. <code>DetectAnomalyResult</code> includes classification information for the prediction (<code>IsAnomalous</code> and <code>Confidence</code>). If the model you use is an image segementation model, <code>DetectAnomalyResult</code> also includes segmentation information (<code>Anomalies</code> and <code>AnomalyMask</code>). Classification information is calculated separately from segmentation information and you shouldn't assume a relationship between them.",
  )
  .configure({ ref: 'DetectAnomalyResult' })

export type DetectAnomalyResult = typeof DetectAnomalyResultSchema.infer

export const DetectAnomaliesResponseSchema = type({
  'DetectAnomalyResult?': type(DetectAnomalyResultSchema).and(
    type('unknown').describe('The results of the <code>DetectAnomalies</code> operation.'),
  ),
}).configure({ ref: 'DetectAnomaliesResponse' })

export type DetectAnomaliesResponse = typeof DetectAnomaliesResponseSchema.infer

export const DatasetEntrySchema = type('string')
  .and(/^\{.*\}$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'DatasetEntry' })

export type DatasetEntry = typeof DatasetEntrySchema.infer

export const DatasetEntryListSchema = type(DatasetEntrySchema)
  .array()
  .configure({ ref: 'DatasetEntryList' })

export type DatasetEntryList = typeof DatasetEntryListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListDatasetEntriesResponseSchema = type({
  'DatasetEntries?': type(DatasetEntryListSchema).and(
    type('unknown').describe('A list of the entries (JSON Lines) within the dataset.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set ofdataset entries.',
    ),
  ),
}).configure({ ref: 'ListDatasetEntriesResponse' })

export type ListDatasetEntriesResponse = typeof ListDatasetEntriesResponseSchema.infer

export const ModelPackagingJobMetadataSchema = type({
  'JobName?': type(ModelPackagingJobNameSchema).and(
    type('unknown').describe(' The name of the model packaging job. '),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe(' The project that contains the model that is in the model package. '),
  ),
  'ModelVersion?': type(ModelVersionSchema).and(
    type('unknown').describe(' The version of the model that is in the model package. '),
  ),
  'ModelPackagingJobDescription?': type(ModelPackagingJobDescriptionSchema).and(
    type('unknown').describe(' The description for the model packaging job. '),
  ),
  'ModelPackagingMethod?': type(ModelPackagingMethodSchema).and(
    type('unknown').describe(
      ' The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
    ),
  ),
  'Status?': type(ModelPackagingJobStatusSchema).and(
    type('unknown').describe('The status of the model packaging job. '),
  ),
  'StatusMessage?': type(ModelPackagingStatusMessageSchema).and(
    type('unknown').describe('The status message for the model packaging job. '),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time and date that the model packaging job was created.',
    ),
  ),
  'LastUpdatedTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the time and date that the model packaging job was last updated.',
    ),
  ),
})
  .describe(
    ' Metadata for a model packaging job. For more information, see <a>ListModelPackagingJobs</a>. ',
  )
  .configure({ ref: 'ModelPackagingJobMetadata' })

export type ModelPackagingJobMetadata = typeof ModelPackagingJobMetadataSchema.infer

export const ModelPackagingJobsListSchema = type(ModelPackagingJobMetadataSchema)
  .array()
  .configure({ ref: 'ModelPackagingJobsList' })

export type ModelPackagingJobsList = typeof ModelPackagingJobsListSchema.infer

export const ListModelPackagingJobsResponseSchema = type({
  'ModelPackagingJobs?': type(ModelPackagingJobsListSchema).and(
    type('unknown').describe(
      ' A list of the model packaging jobs created for the specified Amazon Lookout for Vision project. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Lookout for Vision returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
}).configure({ ref: 'ListModelPackagingJobsResponse' })

export type ListModelPackagingJobsResponse = typeof ListModelPackagingJobsResponseSchema.infer

export const ModelMetadataListSchema = type(ModelMetadataSchema)
  .array()
  .configure({ ref: 'ModelMetadataList' })

export type ModelMetadataList = typeof ModelMetadataListSchema.infer

export const ListModelsResponseSchema = type({
  'Models?': type(ModelMetadataListSchema).and(
    type('unknown').describe('A list of model versions in the specified project. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of models. ',
    ),
  ),
}).configure({ ref: 'ListModelsResponse' })

export type ListModelsResponse = typeof ListModelsResponseSchema.infer

export const ProjectMetadataListSchema = type(ProjectMetadataSchema)
  .array()
  .configure({ ref: 'ProjectMetadataList' })

export type ProjectMetadataList = typeof ProjectMetadataListSchema.infer

export const ListProjectsResponseSchema = type({
  'Projects?': type(ProjectMetadataListSchema).and(
    type('unknown').describe('A list of projects in your AWS account.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of projects.',
    ),
  ),
}).configure({ ref: 'ListProjectsResponse' })

export type ListProjectsResponse = typeof ListProjectsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A map of tag keys and values attached to the specified model.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ModelHostingStatusSchema = type(
  "'STARTING_HOSTING' | 'HOSTED' | 'HOSTING_FAILED' | 'STOPPING_HOSTING' | 'SYSTEM_UPDATING'",
).configure({ ref: 'ModelHostingStatus' })

export type ModelHostingStatus = typeof ModelHostingStatusSchema.infer

export const StartModelResponseSchema = type({
  'Status?': type(ModelHostingStatusSchema).and(
    type('unknown').describe('The current running status of the model.'),
  ),
}).configure({ ref: 'StartModelResponse' })

export type StartModelResponse = typeof StartModelResponseSchema.infer

export const StartModelPackagingJobResponseSchema = type({
  'JobName?': type(ModelPackagingJobNameSchema).and(
    type('unknown').describe(
      "The job name for the model packaging job. If you don't supply a job name in the <code>JobName</code> input parameter, the service creates a job name for you. ",
    ),
  ),
}).configure({ ref: 'StartModelPackagingJobResponse' })

export type StartModelPackagingJobResponse = typeof StartModelPackagingJobResponseSchema.infer

export const StopModelResponseSchema = type({
  'Status?': type(ModelHostingStatusSchema).and(
    type('unknown').describe('The status of the model.'),
  ),
}).configure({ ref: 'StopModelResponse' })

export type StopModelResponse = typeof StopModelResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateDatasetEntriesResponseSchema = type({
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe('The status of the dataset update.'),
  ),
}).configure({ ref: 'UpdateDatasetEntriesResponse' })

export type UpdateDatasetEntriesResponse = typeof UpdateDatasetEntriesResponseSchema.infer

export const AnomalyClassFilterSchema = type('string')
  .and(/(normal|anomaly)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'AnomalyClassFilter' })

export type AnomalyClassFilter = typeof AnomalyClassFilterSchema.infer

export const ClientTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const ContentTypeSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ContentType' })

export type ContentType = typeof ContentTypeSchema.infer

export const DatasetSourceSchema = type({
  'GroundTruthManifest?': type(DatasetGroundTruthManifestSchema).and(
    type('unknown').describe('Location information for the manifest file.'),
  ),
})
  .describe(
    'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
  )
  .configure({ ref: 'DatasetSource' })

export type DatasetSource = typeof DatasetSourceSchema.infer

export const CreateDatasetRequestSchema = type({
  DatasetType: type(DatasetTypeSchema).and(
    type('unknown').describe(
      'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
    ),
  ),
  'DatasetSource?': type(DatasetSourceSchema).and(
    type('unknown').describe(
      "<p>The location of the manifest file that Amazon Lookout for Vision uses to create the dataset.</p> <p>If you don't specify <code>DatasetSource</code>, an empty dataset is created and the operation synchronously returns. Later, you can add JSON Lines by calling <a>UpdateDatasetEntries</a>. </p> <p>If you specify a value for <code>DataSource</code>, the manifest at the S3 location is validated and used to create the dataset. The call to <code>CreateDataset</code> is asynchronous and might take a while to complete. To find out the current status, Check the value of <code>Status</code> returned in a call to <a>DescribeDataset</a>.</p>",
    ),
  ),
}).configure({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const CreateModelRequestSchema = type({
  'Description?': type(ModelDescriptionMessageSchema).and(
    type('unknown').describe('A description for the version of the model.'),
  ),
  OutputConfig: type(OutputConfigSchema).and(
    type('unknown').describe(
      'The location where Amazon Lookout for Vision saves the training results.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A set of tags (key-value pairs) that you want to attach to the model.',
    ),
  ),
}).configure({ ref: 'CreateModelRequest' })

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const CreateProjectRequestSchema = type({
  ProjectName: type(ProjectNameSchema).and(type('unknown').describe('The name for the project.')),
}).configure({ ref: 'CreateProjectRequest' })

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const DatasetChangesSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'))
  .configure({ ref: 'DatasetChanges' })

export type DatasetChanges = typeof DatasetChangesSchema.infer

export const DeleteDatasetRequestSchema = type({}).configure({ ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const ModelVersionNoLatestSchema = type('string')
  .and(/([1-9][0-9]*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .configure({ ref: 'ModelVersionNoLatest' })

export type ModelVersionNoLatest = typeof ModelVersionNoLatestSchema.infer

export const DeleteModelRequestSchema = type({}).configure({ ref: 'DeleteModelRequest' })

export type DeleteModelRequest = typeof DeleteModelRequestSchema.infer

export const DeleteProjectRequestSchema = type({}).configure({ ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DescribeDatasetRequestSchema = type({}).configure({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const DescribeModelPackagingJobRequestSchema = type({}).configure({
  ref: 'DescribeModelPackagingJobRequest',
})

export type DescribeModelPackagingJobRequest = typeof DescribeModelPackagingJobRequestSchema.infer

export const DescribeModelRequestSchema = type({}).configure({ ref: 'DescribeModelRequest' })

export type DescribeModelRequest = typeof DescribeModelRequestSchema.infer

export const DescribeProjectRequestSchema = type({}).configure({ ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const StreamSchema = type('string').configure({ ref: 'Stream' })

export type Stream = typeof StreamSchema.infer

export const DetectAnomaliesRequestSchema = type({
  Body: type(StreamSchema).and(
    type('unknown').describe('The unencrypted image bytes that you want to analyze. '),
  ),
}).configure({ ref: 'DetectAnomaliesRequest' })

export type DetectAnomaliesRequest = typeof DetectAnomaliesRequestSchema.infer

export const IsLabeledSchema = type('boolean').configure({ ref: 'IsLabeled' })

export type IsLabeled = typeof IsLabeledSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'PageSize',
})

export type PageSize = typeof PageSizeSchema.infer

export const QueryStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'QueryString' })

export type QueryString = typeof QueryStringSchema.infer

export const ListDatasetEntriesRequestSchema = type({}).configure({
  ref: 'ListDatasetEntriesRequest',
})

export type ListDatasetEntriesRequest = typeof ListDatasetEntriesRequestSchema.infer

export const ListModelPackagingJobsRequestSchema = type({}).configure({
  ref: 'ListModelPackagingJobsRequest',
})

export type ListModelPackagingJobsRequest = typeof ListModelPackagingJobsRequestSchema.infer

export const ListModelsRequestSchema = type({}).configure({ ref: 'ListModelsRequest' })

export type ListModelsRequest = typeof ListModelsRequestSchema.infer

export const ListProjectsRequestSchema = type({}).configure({ ref: 'ListProjectsRequest' })

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const TagArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
  .configure({ ref: 'TagArn' })

export type TagArn = typeof TagArnSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartModelPackagingJobRequestSchema = type({
  ModelVersion: type(ModelVersionSchema).and(
    type('unknown').describe(
      ' The version of the model within the project that you want to package. ',
    ),
  ),
  'JobName?': type(ModelPackagingJobNameSchema).and(
    type('unknown').describe(
      "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
    ),
  ),
  Configuration: type(ModelPackagingConfigurationSchema).and(
    type('unknown').describe('The configuration for the model packaging job. '),
  ),
  'Description?': type(ModelPackagingJobDescriptionSchema).and(
    type('unknown').describe('A description for the model packaging job. '),
  ),
}).configure({ ref: 'StartModelPackagingJobRequest' })

export type StartModelPackagingJobRequest = typeof StartModelPackagingJobRequestSchema.infer

export const StartModelRequestSchema = type({
  MinInferenceUnits: type(InferenceUnitsSchema).and(
    type('unknown').describe(
      'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
    ),
  ),
  'MaxInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
    ),
  ),
}).configure({ ref: 'StartModelRequest' })

export type StartModelRequest = typeof StartModelRequestSchema.infer

export const StopModelRequestSchema = type({}).configure({ ref: 'StopModelRequest' })

export type StopModelRequest = typeof StopModelRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe('The key-value tags to assign to the model.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatasetEntriesRequestSchema = type({
  Changes: type(DatasetChangesSchema).and(
    type('unknown').describe('The entries to add to the dataset.'),
  ),
}).configure({ ref: 'UpdateDatasetEntriesRequest' })

export type UpdateDatasetEntriesRequest = typeof UpdateDatasetEntriesRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
