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

export const DatasetTypeSchema = Type.String({
  ref: 'DatasetType',
  pattern: 'train|test',
  minLength: 1,
  maxLength: 10,
})

export type DatasetType = Static<typeof DatasetTypeSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const DatasetStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('UPDATE_FAILED_ROLLBACK_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED_ROLLBACK_COMPLETE'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'DatasetStatus' },
)

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const DatasetStatusMessageSchema = Type.String({ ref: 'DatasetStatusMessage' })

export type DatasetStatusMessage = Static<typeof DatasetStatusMessageSchema>

export const DatasetMetadataSchema = Type.Object(
  {
    DatasetType: Type.Optional(
      Type.Intersect([DatasetTypeSchema, Type.Any({ description: 'The type of the dataset.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The Unix timestamp for the date and time that the dataset was created. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'The status for the dataset.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        DatasetStatusMessageSchema,
        Type.Any({ description: 'The status message for the dataset.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetMetadata',
    description:
      'Summary information for an Amazon Lookout for Vision dataset. For more information, see <a>DescribeDataset</a> and <a>ProjectDescription</a>.',
  },
)

export type DatasetMetadata = Static<typeof DatasetMetadataSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    DatasetMetadata: Type.Optional(
      Type.Intersect([
        DatasetMetadataSchema,
        Type.Any({ description: 'Information about the dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({
  ref: 'S3ObjectKey',
  pattern: "^([a-zA-Z0-9!_.*'()-][/a-zA-Z0-9!_.*'()-]*)?$",
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const S3ObjectVersionSchema = Type.String({
  ref: 'S3ObjectVersion',
  pattern: '.*',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectVersion = Static<typeof S3ObjectVersionSchema>

export const InputS3ObjectSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The Amazon S3 bucket that contains the manifest.' }),
    ]),
    Key: Type.Intersect([
      S3ObjectKeySchema,
      Type.Any({ description: 'The name and location of the manifest file withiin the bucket.' }),
    ]),
    VersionId: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({ description: 'The version ID of the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'InputS3Object',
    description: 'Amazon S3 Location information for an input manifest file. ',
  },
)

export type InputS3Object = Static<typeof InputS3ObjectSchema>

export const DatasetGroundTruthManifestSchema = Type.Object(
  {
    S3Object: Type.Optional(
      Type.Intersect([
        InputS3ObjectSchema,
        Type.Any({ description: 'The S3 bucket location for the manifest file.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetGroundTruthManifest',
    description:
      'Location information about a manifest file. You can use a manifest file to create a dataset.',
  },
)

export type DatasetGroundTruthManifest = Static<typeof DatasetGroundTruthManifestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ModelVersionSchema = Type.String({
  ref: 'ModelVersion',
  pattern: '([1-9][0-9]*|latest)',
  minLength: 1,
  maxLength: 10,
})

export type ModelVersion = Static<typeof ModelVersionSchema>

export const ModelArnSchema = Type.String({ ref: 'ModelArn' })

export type ModelArn = Static<typeof ModelArnSchema>

export const ModelDescriptionMessageSchema = Type.String({
  ref: 'ModelDescriptionMessage',
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 1,
  maxLength: 500,
})

export type ModelDescriptionMessage = Static<typeof ModelDescriptionMessageSchema>

export const ModelStatusSchema = Type.Union(
  [
    Type.Literal('TRAINING'),
    Type.Literal('TRAINED'),
    Type.Literal('TRAINING_FAILED'),
    Type.Literal('STARTING_HOSTING'),
    Type.Literal('HOSTED'),
    Type.Literal('HOSTING_FAILED'),
    Type.Literal('STOPPING_HOSTING'),
    Type.Literal('SYSTEM_UPDATING'),
    Type.Literal('DELETING'),
  ],
  { ref: 'ModelStatus' },
)

export type ModelStatus = Static<typeof ModelStatusSchema>

export const ModelStatusMessageSchema = Type.String({ ref: 'ModelStatusMessage' })

export type ModelStatusMessage = Static<typeof ModelStatusMessageSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const ModelPerformanceSchema = Type.Object(
  {
    F1Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The overall F1 score metric for the trained model.' }),
      ]),
    ),
    Recall: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The overall recall metric value for the trained model. ' }),
      ]),
    ),
    Precision: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The overall precision metric value for the trained model.' }),
      ]),
    ),
  },
  {
    ref: 'ModelPerformance',
    description: 'Information about the evaluation performance of a trained model. ',
  },
)

export type ModelPerformance = Static<typeof ModelPerformanceSchema>

export const ModelMetadataSchema = Type.Object(
  {
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The unix timestamp for the date and time that the model was created. ',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([ModelVersionSchema, Type.Any({ description: 'The version of the model.' })]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the model.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ModelDescriptionMessageSchema,
        Type.Any({ description: 'The description for the model.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([ModelStatusSchema, Type.Any({ description: 'The status of the model.' })]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ModelStatusMessageSchema,
        Type.Any({ description: 'The status message for the model.' }),
      ]),
    ),
    Performance: Type.Optional(
      Type.Intersect([
        ModelPerformanceSchema,
        Type.Any({
          description:
            'Performance metrics for the model. Not available until training has successfully completed.',
        }),
      ]),
    ),
  },
  { ref: 'ModelMetadata', description: 'Describes an Amazon Lookout for Vision model.' },
)

export type ModelMetadata = Static<typeof ModelMetadataSchema>

export const CreateModelResponseSchema = Type.Object(
  {
    ModelMetadata: Type.Optional(
      Type.Intersect([
        ModelMetadataSchema,
        Type.Any({ description: 'The response from a call to <code>CreateModel</code>.' }),
      ]),
    ),
  },
  { ref: 'CreateModelResponse' },
)

export type CreateModelResponse = Static<typeof CreateModelResponseSchema>

export const S3KeyPrefixSchema = Type.String({
  ref: 'S3KeyPrefix',
  pattern: "^([a-zA-Z0-9!_.*'()-][/a-zA-Z0-9!_.*'()-]*)?$",
  maxLength: 1024,
})

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const S3LocationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description:
          'The S3 bucket that contains the training or model packaging job output. If you are training a model, the bucket must in your AWS account. If you use an S3 bucket for a model packaging job, the S3 bucket must be in the same AWS Region and AWS account in which you use AWS IoT Greengrass.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description: 'The path of the folder, within the S3 bucket, that contains the output.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'Information about the location of training output or the output of a model packaging job.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key of the tag that is attached to the specified model.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value of the tag that is attached to the specified model.' }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A key and value pair that is attached to the specified Amazon Lookout for Vision model.',
  },
)

export type Tag = Static<typeof TagSchema>

export const ProjectArnSchema = Type.String({ ref: 'ProjectArn' })

export type ProjectArn = Static<typeof ProjectArnSchema>

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
  minLength: 1,
  maxLength: 255,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const ProjectMetadataSchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([ProjectNameSchema, Type.Any({ description: 'The name of the project.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The unix timestamp for the date and time that the project was created. ',
        }),
      ]),
    ),
  },
  { ref: 'ProjectMetadata', description: 'Metadata about an Amazon Lookout for Vision project.' },
)

export type ProjectMetadata = Static<typeof ProjectMetadataSchema>

export const CreateProjectResponseSchema = Type.Object(
  {
    ProjectMetadata: Type.Optional(
      Type.Intersect([
        ProjectMetadataSchema,
        Type.Any({ description: 'Information about the project.' }),
      ]),
    ),
  },
  { ref: 'CreateProjectResponse' },
)

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const DeleteDatasetResponseSchema = Type.Object({}, { ref: 'DeleteDatasetResponse' })

export type DeleteDatasetResponse = Static<typeof DeleteDatasetResponseSchema>

export const DeleteModelResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the model that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteModelResponse' },
)

export type DeleteModelResponse = Static<typeof DeleteModelResponseSchema>

export const DeleteProjectResponseSchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the project that was deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteProjectResponse' },
)

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DatasetImageStatsSchema = Type.Object(
  {
    Total: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of images in the dataset.' }),
      ]),
    ),
    Labeled: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of labeled images.' }),
      ]),
    ),
    Normal: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of images labeled as normal.' }),
      ]),
    ),
    Anomaly: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'the total number of images labeled as an anomaly.' }),
      ]),
    ),
  },
  { ref: 'DatasetImageStats', description: 'Statistics about the images in a dataset.' },
)

export type DatasetImageStats = Static<typeof DatasetImageStatsSchema>

export const DatasetDescriptionSchema = Type.Object(
  {
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the project that contains the dataset.' }),
      ]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({
          description:
            'The type of the dataset. The value <code>train</code> represents a training dataset or single dataset project. The value <code>test</code> represents a test dataset.',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The Unix timestamp for the time and date that the dataset was created.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The Unix timestamp for the date and time that the dataset was last updated.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'The status of the dataset.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        DatasetStatusMessageSchema,
        Type.Any({ description: 'The status message for the dataset. ' }),
      ]),
    ),
    ImageStats: Type.Optional(
      Type.Intersect([
        DatasetImageStatsSchema,
        Type.Any({ description: 'Statistics about the images in a dataset.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetDescription',
    description: 'The description for a dataset. For more information, see <a>DescribeDataset</a>.',
  },
)

export type DatasetDescription = Static<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    DatasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: 'The description of the requested dataset. ' }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const OutputConfigSchema = Type.Object(
  {
    S3Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The S3 location for the output.' }),
    ]),
  },
  {
    ref: 'OutputConfig',
    description: 'The S3 location where Amazon Lookout for Vision saves model training files.',
  },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const OutputS3ObjectSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The bucket that contains the training output.' }),
    ]),
    Key: Type.Intersect([
      S3ObjectKeySchema,
      Type.Any({ description: 'The location of the training output in the bucket.' }),
    ]),
  },
  {
    ref: 'OutputS3Object',
    description: 'The S3 location where Amazon Lookout for Vision saves training output.',
  },
)

export type OutputS3Object = Static<typeof OutputS3ObjectSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const InferenceUnitsSchema = Type.Integer({ ref: 'InferenceUnits', minimum: 1 })

export type InferenceUnits = Static<typeof InferenceUnitsSchema>

export const ModelDescriptionSchema = Type.Object(
  {
    ModelVersion: Type.Optional(
      Type.Intersect([ModelVersionSchema, Type.Any({ description: 'The version of the model' })]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the model.' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The unix timestamp for the date and time that the model was created. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ModelDescriptionMessageSchema,
        Type.Any({ description: 'The description for the model.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([ModelStatusSchema, Type.Any({ description: 'The status of the model.' })]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ModelStatusMessageSchema,
        Type.Any({ description: 'The status message for the model.' }),
      ]),
    ),
    Performance: Type.Optional(
      Type.Intersect([
        ModelPerformanceSchema,
        Type.Any({ description: 'Performance metrics for the model. Created during training.' }),
      ]),
    ),
    OutputConfig: Type.Optional(
      Type.Intersect([
        OutputConfigSchema,
        Type.Any({
          description:
            'The S3 location where Amazon Lookout for Vision saves model training files.',
        }),
      ]),
    ),
    EvaluationManifest: Type.Optional(
      Type.Intersect([
        OutputS3ObjectSchema,
        Type.Any({
          description:
            'The S3 location where Amazon Lookout for Vision saves the manifest file that was used to test the trained model and generate the performance scores.',
        }),
      ]),
    ),
    EvaluationResult: Type.Optional(
      Type.Intersect([
        OutputS3ObjectSchema,
        Type.Any({
          description:
            'The S3 location where Amazon Lookout for Vision saves the performance metrics.',
        }),
      ]),
    ),
    EvaluationEndTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The unix timestamp for the date and time that the evaluation ended. ',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The identifer for the AWS Key Management Service (AWS KMS) key that was used to encrypt the model during training.',
        }),
      ]),
    ),
    MinInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            'The minimum number of inference units used by the model. For more information, see <a>StartModel</a> ',
        }),
      ]),
    ),
    MaxInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            'The maximum number of inference units Amazon Lookout for Vision uses to auto-scale the model. For more information, see <a>StartModel</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ModelDescription', description: 'Describes an Amazon Lookout for Vision model.' },
)

export type ModelDescription = Static<typeof ModelDescriptionSchema>

export const DescribeModelResponseSchema = Type.Object(
  {
    ModelDescription: Type.Optional(
      Type.Intersect([
        ModelDescriptionSchema,
        Type.Any({ description: 'Contains the description of the model.' }),
      ]),
    ),
  },
  { ref: 'DescribeModelResponse' },
)

export type DescribeModelResponse = Static<typeof DescribeModelResponseSchema>

export const ModelPackagingJobNameSchema = Type.String({
  ref: 'ModelPackagingJobName',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 64,
})

export type ModelPackagingJobName = Static<typeof ModelPackagingJobNameSchema>

export const CompilerOptionsSchema = Type.String({
  ref: 'CompilerOptions',
  pattern: '.*',
  minLength: 3,
  maxLength: 1024,
})

export type CompilerOptions = Static<typeof CompilerOptionsSchema>

export const TargetDeviceSchema = Type.Literal('jetson_xavier', { ref: 'TargetDevice' })

export type TargetDevice = Static<typeof TargetDeviceSchema>

export const TargetPlatformOsSchema = Type.Literal('LINUX', { ref: 'TargetPlatformOs' })

export type TargetPlatformOs = Static<typeof TargetPlatformOsSchema>

export const TargetPlatformArchSchema = Type.Union(
  [Type.Literal('ARM64'), Type.Literal('X86_64')],
  { ref: 'TargetPlatformArch' },
)

export type TargetPlatformArch = Static<typeof TargetPlatformArchSchema>

export const TargetPlatformAcceleratorSchema = Type.Literal('NVIDIA', {
  ref: 'TargetPlatformAccelerator',
})

export type TargetPlatformAccelerator = Static<typeof TargetPlatformAcceleratorSchema>

export const TargetPlatformSchema = Type.Object(
  {
    Os: Type.Intersect([
      TargetPlatformOsSchema,
      Type.Any({
        description:
          'The target operating system for the model. Linux is the only operating system that is currently supported. ',
      }),
    ]),
    Arch: Type.Intersect([
      TargetPlatformArchSchema,
      Type.Any({
        description:
          'The target architecture for the model. The currently supported architectures are X86_64 (64-bit version of the x86 instruction set) and ARM_64 (ARMv8 64-bit CPU). ',
      }),
    ]),
    Accelerator: Type.Optional(
      Type.Intersect([
        TargetPlatformAcceleratorSchema,
        Type.Any({
          description:
            "<p>The target accelerator for the model. Currently, Amazon Lookout for Vision only supports NVIDIA (Nvidia graphics processing unit) and CPU accelerators. If you specify NVIDIA as an accelerator, you must also specify the <code>gpu-code</code>, <code>trt-ver</code>, and <code>cuda-ver</code> compiler options. If you don't specify an accelerator, Lookout for Vision uses the CPU for compilation and we highly recommend that you use the <a>GreengrassConfiguration$CompilerOptions</a> field. For example, you can use the following compiler options for CPU: </p> <ul> <li> <p> <code>mcpu</code>: CPU micro-architecture. For example, <code>{'mcpu': 'skylake-avx512'}</code> </p> </li> <li> <p> <code>mattr</code>: CPU flags. For example, <code>{'mattr': ['+neon', '+vfpv4']}</code> </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'TargetPlatform',
    description: 'The platform on which a model runs on an AWS IoT Greengrass core device.',
  },
)

export type TargetPlatform = Static<typeof TargetPlatformSchema>

export const ComponentNameSchema = Type.String({
  ref: 'ComponentName',
  pattern: '[a-zA-Z0-9-_.]+',
  minLength: 1,
  maxLength: 128,
})

export type ComponentName = Static<typeof ComponentNameSchema>

export const ComponentVersionSchema = Type.String({
  ref: 'ComponentVersion',
  pattern: '^([0-9]{1,6})\\.([0-9]{1,6})\\.([0-9]{1,6})$',
  minLength: 1,
  maxLength: 64,
})

export type ComponentVersion = Static<typeof ComponentVersionSchema>

export const ComponentDescriptionSchema = Type.String({
  ref: 'ComponentDescription',
  pattern: "[a-zA-Z0-9-_. ()':,;?]+",
  minLength: 1,
  maxLength: 256,
})

export type ComponentDescription = Static<typeof ComponentDescriptionSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const GreengrassConfigurationSchema = Type.Object(
  {
    CompilerOptions: Type.Optional(
      Type.Intersect([
        CompilerOptionsSchema,
        Type.Any({
          description:
            "<p>Additional compiler options for the Greengrass component. Currently, only NVIDIA Graphics Processing Units (GPU) and CPU accelerators are supported. If you specify <code>TargetDevice</code>, don't specify <code>CompilerOptions</code>.</p> <p>For more information, see <i>Compiler options</i> in the Amazon Lookout for Vision Developer Guide. </p>",
        }),
      ]),
    ),
    TargetDevice: Type.Optional(
      Type.Intersect([
        TargetDeviceSchema,
        Type.Any({
          description:
            "The target device for the model. Currently the only supported value is <code>jetson_xavier</code>. If you specify <code>TargetDevice</code>, you can't specify <code>TargetPlatform</code>. ",
        }),
      ]),
    ),
    TargetPlatform: Type.Optional(
      Type.Intersect([
        TargetPlatformSchema,
        Type.Any({
          description:
            "The target platform for the model. If you specify <code>TargetPlatform</code>, you can't specify <code>TargetDevice</code>. ",
        }),
      ]),
    ),
    S3OutputLocation: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description: ' An S3 location in which Lookout for Vision stores the component artifacts. ',
      }),
    ]),
    ComponentName: Type.Intersect([
      ComponentNameSchema,
      Type.Any({ description: ' A name for the AWS IoT Greengrass component. ' }),
    ]),
    ComponentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionSchema,
        Type.Any({
          description:
            "A Version for the AWS IoT Greengrass component. If you don't provide a value, a default value of <code> <i>Model Version</i>.0.0</code> is used. ",
        }),
      ]),
    ),
    ComponentDescription: Type.Optional(
      Type.Intersect([
        ComponentDescriptionSchema,
        Type.Any({ description: ' A description for the AWS IoT Greengrass component. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            ' A set of tags (key-value pairs) that you want to attach to the AWS IoT Greengrass component. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GreengrassConfiguration',
    description:
      "<p>Configuration information for the AWS IoT Greengrass component created in a model packaging job. For more information, see <a>StartModelPackagingJob</a>. </p> <note> <p>You can't specify a component with the same <code>ComponentName</code> and <code>Componentversion</code> as an existing component with the same component name and component version.</p> </note>",
  },
)

export type GreengrassConfiguration = Static<typeof GreengrassConfigurationSchema>

export const ModelPackagingConfigurationSchema = Type.Object(
  {
    Greengrass: Type.Intersect([
      GreengrassConfigurationSchema,
      Type.Any({
        description:
          ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
      }),
    ]),
  },
  {
    ref: 'ModelPackagingConfiguration',
    description:
      ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
  },
)

export type ModelPackagingConfiguration = Static<typeof ModelPackagingConfigurationSchema>

export const ModelPackagingJobDescriptionSchema = Type.String({
  ref: 'ModelPackagingJobDescription',
  pattern: "[a-zA-Z0-9-_. ()':,;?]+",
  minLength: 1,
  maxLength: 256,
})

export type ModelPackagingJobDescription = Static<typeof ModelPackagingJobDescriptionSchema>

export const ModelPackagingMethodSchema = Type.String({
  ref: 'ModelPackagingMethod',
  pattern: '^[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 32,
})

export type ModelPackagingMethod = Static<typeof ModelPackagingMethodSchema>

export const ComponentVersionArnSchema = Type.String({
  ref: 'ComponentVersionArn',
  pattern: 'arn:[^:]*:greengrass:[^:]*:aws:components:[^:]+',
})

export type ComponentVersionArn = Static<typeof ComponentVersionArnSchema>

export const GreengrassOutputDetailsSchema = Type.Object(
  {
    ComponentVersionArn: Type.Optional(
      Type.Intersect([
        ComponentVersionArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the component. ' }),
      ]),
    ),
    ComponentName: Type.Optional(
      Type.Intersect([
        ComponentNameSchema,
        Type.Any({ description: ' The name of the component. ' }),
      ]),
    ),
    ComponentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionSchema,
        Type.Any({ description: ' The version of the component. ' }),
      ]),
    ),
  },
  {
    ref: 'GreengrassOutputDetails',
    description:
      'Information about the AWS IoT Greengrass component created by a model packaging job. ',
  },
)

export type GreengrassOutputDetails = Static<typeof GreengrassOutputDetailsSchema>

export const ModelPackagingOutputDetailsSchema = Type.Object(
  {
    Greengrass: Type.Optional(
      Type.Intersect([
        GreengrassOutputDetailsSchema,
        Type.Any({
          description:
            ' Information about the AWS IoT Greengrass component in a model packaging job. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelPackagingOutputDetails',
    description: ' Information about the output from a model packaging job. ',
  },
)

export type ModelPackagingOutputDetails = Static<typeof ModelPackagingOutputDetailsSchema>

export const ModelPackagingJobStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ModelPackagingJobStatus' },
)

export type ModelPackagingJobStatus = Static<typeof ModelPackagingJobStatusSchema>

export const ModelPackagingStatusMessageSchema = Type.String({ ref: 'ModelPackagingStatusMessage' })

export type ModelPackagingStatusMessage = Static<typeof ModelPackagingStatusMessageSchema>

export const ModelPackagingDescriptionSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        ModelPackagingJobNameSchema,
        Type.Any({ description: ' The name of the model packaging job. ' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({
          description:
            "The name of the project that's associated with a model that's in the model package. ",
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        ModelVersionSchema,
        Type.Any({ description: 'The version of the model used in the model packaging job. ' }),
      ]),
    ),
    ModelPackagingConfiguration: Type.Optional(
      Type.Intersect([
        ModelPackagingConfigurationSchema,
        Type.Any({
          description: ' The configuration information used in the model packaging job. ',
        }),
      ]),
    ),
    ModelPackagingJobDescription: Type.Optional(
      Type.Intersect([
        ModelPackagingJobDescriptionSchema,
        Type.Any({ description: 'The description for the model packaging job. ' }),
      ]),
    ),
    ModelPackagingMethod: Type.Optional(
      Type.Intersect([
        ModelPackagingMethodSchema,
        Type.Any({
          description:
            'The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
        }),
      ]),
    ),
    ModelPackagingOutputDetails: Type.Optional(
      Type.Intersect([
        ModelPackagingOutputDetailsSchema,
        Type.Any({
          description:
            'Information about the output of the model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelPackagingJobStatusSchema,
        Type.Any({ description: ' The status of the model packaging job. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ModelPackagingStatusMessageSchema,
        Type.Any({ description: ' The status message for the model packaging job. ' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            ' The Unix timestamp for the time and date that the model packaging job was created. ',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            ' The Unix timestamp for the time and date that the model packaging job was last updated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelPackagingDescription',
    description:
      ' Information about a model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
  },
)

export type ModelPackagingDescription = Static<typeof ModelPackagingDescriptionSchema>

export const DescribeModelPackagingJobResponseSchema = Type.Object(
  {
    ModelPackagingDescription: Type.Optional(
      Type.Intersect([
        ModelPackagingDescriptionSchema,
        Type.Any({ description: 'The description of the model packaging job. ' }),
      ]),
    ),
  },
  { ref: 'DescribeModelPackagingJobResponse' },
)

export type DescribeModelPackagingJobResponse = Static<
  typeof DescribeModelPackagingJobResponseSchema
>

export const DatasetMetadataListSchema = Type.Array(DatasetMetadataSchema, {
  ref: 'DatasetMetadataList',
})

export type DatasetMetadataList = Static<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([ProjectNameSchema, Type.Any({ description: 'The name of the project.' })]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The unix timestamp for the date and time that the project was created. ',
        }),
      ]),
    ),
    Datasets: Type.Optional(
      Type.Intersect([
        DatasetMetadataListSchema,
        Type.Any({ description: 'A list of datasets in the project.' }),
      ]),
    ),
  },
  {
    ref: 'ProjectDescription',
    description:
      'Describe an Amazon Lookout for Vision project. For more information, see <a>DescribeProject</a>.',
  },
)

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = Type.Object(
  {
    ProjectDescription: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'The description of the project.' }),
      ]),
    ),
  },
  { ref: 'DescribeProjectResponse' },
)

export type DescribeProjectResponse = Static<typeof DescribeProjectResponseSchema>

export const ImageSourceTypeSchema = Type.String({ ref: 'ImageSourceType', pattern: 'direct' })

export type ImageSourceType = Static<typeof ImageSourceTypeSchema>

export const ImageSourceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([ImageSourceTypeSchema, Type.Any({ description: 'The type of the image.' })]),
    ),
  },
  { ref: 'ImageSource', description: 'The source for an image.' },
)

export type ImageSource = Static<typeof ImageSourceSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AnomalyNameSchema = Type.String({
  ref: 'AnomalyName',
  pattern: '[a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export type AnomalyName = Static<typeof AnomalyNameSchema>

export const ColorSchema = Type.String({
  ref: 'Color',
  pattern: '\\#[a-zA-Z0-9]{6}',
  minLength: 7,
  maxLength: 7,
})

export type Color = Static<typeof ColorSchema>

export const PixelAnomalySchema = Type.Object(
  {
    TotalPercentageArea: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The percentage area of the image that the anomaly type covers.' }),
      ]),
    ),
    Color: Type.Optional(
      Type.Intersect([
        ColorSchema,
        Type.Any({
          description:
            'A hex color value for the mask that covers an anomaly type. Each anomaly type has a different mask color. The color maps to the color of the anomaly type used in the training dataset. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PixelAnomaly',
    description:
      'Information about the pixels in an anomaly mask. For more information, see <a>Anomaly</a>. <code>PixelAnomaly</code> is only returned by image segmentation models.',
  },
)

export type PixelAnomaly = Static<typeof PixelAnomalySchema>

export const AnomalySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AnomalyNameSchema,
        Type.Any({
          description:
            'The name of an anomaly type found in an image. <code>Name</code> maps to an anomaly type in the training dataset, apart from the anomaly type <code>background</code>. The service automatically inserts the <code>background</code> anomaly type into the response from <code>DetectAnomalies</code>. ',
        }),
      ]),
    ),
    PixelAnomaly: Type.Optional(
      Type.Intersect([
        PixelAnomalySchema,
        Type.Any({ description: 'Information about the pixel mask that covers an anomaly type.' }),
      ]),
    ),
  },
  {
    ref: 'Anomaly',
    description:
      'Information about an anomaly type found on an image by an image segmentation model. For more information, see <a>DetectAnomalies</a>.',
  },
)

export type Anomaly = Static<typeof AnomalySchema>

export const AnomalyListSchema = Type.Array(AnomalySchema, { ref: 'AnomalyList' })

export type AnomalyList = Static<typeof AnomalyListSchema>

export const AnomalyMaskSchema = Type.String({
  ref: 'AnomalyMask',
  minLength: 1,
  maxLength: 5242880,
})

export type AnomalyMask = Static<typeof AnomalyMaskSchema>

export const DetectAnomalyResultSchema = Type.Object(
  {
    Source: Type.Optional(
      Type.Intersect([
        ImageSourceSchema,
        Type.Any({
          description:
            'The source of the image that was analyzed. <code>direct</code> means that the images was supplied from the local computer. No other values are supported.',
        }),
      ]),
    ),
    IsAnomalous: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if Amazon Lookout for Vision classifies the image as containing an anomaly, otherwise false.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The confidence that Lookout for Vision has in the accuracy of the classification in <code>IsAnomalous</code>.',
        }),
      ]),
    ),
    Anomalies: Type.Optional(
      Type.Intersect([
        AnomalyListSchema,
        Type.Any({
          description:
            "<p>If the model is an image segmentation model, <code>Anomalies</code> contains a list of anomaly types found in the image. There is one entry for each type of anomaly found (even if multiple instances of an anomaly type exist on the image). The first element in the list is always an anomaly type representing the image background ('background') and shouldn't be considered an anomaly. Amazon Lookout for Vision automatically add the background anomaly type to the response, and you don't need to declare a background anomaly type in your dataset.</p> <p>If the list has one entry ('background'), no anomalies were found on the image.</p> <p/> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
        }),
      ]),
    ),
    AnomalyMask: Type.Optional(
      Type.Intersect([
        AnomalyMaskSchema,
        Type.Any({
          description:
            "<p>If the model is an image segmentation model, <code>AnomalyMask</code> contains pixel masks that covers all anomaly types found on the image. Each anomaly type has a different mask color. To map a color to an anomaly type, see the <code>color</code> field of the <a>PixelAnomaly</a> object.</p> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DetectAnomalyResult',
    description:
      "The prediction results from a call to <a>DetectAnomalies</a>. <code>DetectAnomalyResult</code> includes classification information for the prediction (<code>IsAnomalous</code> and <code>Confidence</code>). If the model you use is an image segementation model, <code>DetectAnomalyResult</code> also includes segmentation information (<code>Anomalies</code> and <code>AnomalyMask</code>). Classification information is calculated separately from segmentation information and you shouldn't assume a relationship between them.",
  },
)

export type DetectAnomalyResult = Static<typeof DetectAnomalyResultSchema>

export const DetectAnomaliesResponseSchema = Type.Object(
  {
    DetectAnomalyResult: Type.Optional(
      Type.Intersect([
        DetectAnomalyResultSchema,
        Type.Any({ description: 'The results of the <code>DetectAnomalies</code> operation.' }),
      ]),
    ),
  },
  { ref: 'DetectAnomaliesResponse' },
)

export type DetectAnomaliesResponse = Static<typeof DetectAnomaliesResponseSchema>

export const DatasetEntrySchema = Type.String({
  ref: 'DatasetEntry',
  pattern: '^\\{.*\\}$',
  minLength: 2,
  maxLength: 8192,
})

export type DatasetEntry = Static<typeof DatasetEntrySchema>

export const DatasetEntryListSchema = Type.Array(DatasetEntrySchema, { ref: 'DatasetEntryList' })

export type DatasetEntryList = Static<typeof DatasetEntryListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListDatasetEntriesResponseSchema = Type.Object(
  {
    DatasetEntries: Type.Optional(
      Type.Intersect([
        DatasetEntryListSchema,
        Type.Any({ description: 'A list of the entries (JSON Lines) within the dataset.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set ofdataset entries.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetEntriesResponse' },
)

export type ListDatasetEntriesResponse = Static<typeof ListDatasetEntriesResponseSchema>

export const ModelPackagingJobMetadataSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        ModelPackagingJobNameSchema,
        Type.Any({ description: ' The name of the model packaging job. ' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({
          description: ' The project that contains the model that is in the model package. ',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        ModelVersionSchema,
        Type.Any({ description: ' The version of the model that is in the model package. ' }),
      ]),
    ),
    ModelPackagingJobDescription: Type.Optional(
      Type.Intersect([
        ModelPackagingJobDescriptionSchema,
        Type.Any({ description: ' The description for the model packaging job. ' }),
      ]),
    ),
    ModelPackagingMethod: Type.Optional(
      Type.Intersect([
        ModelPackagingMethodSchema,
        Type.Any({
          description:
            ' The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelPackagingJobStatusSchema,
        Type.Any({ description: 'The status of the model packaging job. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ModelPackagingStatusMessageSchema,
        Type.Any({ description: 'The status message for the model packaging job. ' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time and date that the model packaging job was created.',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The Unix timestamp for the time and date that the model packaging job was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelPackagingJobMetadata',
    description:
      ' Metadata for a model packaging job. For more information, see <a>ListModelPackagingJobs</a>. ',
  },
)

export type ModelPackagingJobMetadata = Static<typeof ModelPackagingJobMetadataSchema>

export const ModelPackagingJobsListSchema = Type.Array(ModelPackagingJobMetadataSchema, {
  ref: 'ModelPackagingJobsList',
})

export type ModelPackagingJobsList = Static<typeof ModelPackagingJobsListSchema>

export const ListModelPackagingJobsResponseSchema = Type.Object(
  {
    ModelPackagingJobs: Type.Optional(
      Type.Intersect([
        ModelPackagingJobsListSchema,
        Type.Any({
          description:
            ' A list of the model packaging jobs created for the specified Amazon Lookout for Vision project. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Lookout for Vision returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListModelPackagingJobsResponse' },
)

export type ListModelPackagingJobsResponse = Static<typeof ListModelPackagingJobsResponseSchema>

export const ModelMetadataListSchema = Type.Array(ModelMetadataSchema, { ref: 'ModelMetadataList' })

export type ModelMetadataList = Static<typeof ModelMetadataListSchema>

export const ListModelsResponseSchema = Type.Object(
  {
    Models: Type.Optional(
      Type.Intersect([
        ModelMetadataListSchema,
        Type.Any({ description: 'A list of model versions in the specified project. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of models. ',
        }),
      ]),
    ),
  },
  { ref: 'ListModelsResponse' },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

export const ProjectMetadataListSchema = Type.Array(ProjectMetadataSchema, {
  ref: 'ProjectMetadataList',
})

export type ProjectMetadataList = Static<typeof ProjectMetadataListSchema>

export const ListProjectsResponseSchema = Type.Object(
  {
    Projects: Type.Optional(
      Type.Intersect([
        ProjectMetadataListSchema,
        Type.Any({ description: 'A list of projects in your AWS account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of projects.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsResponse' },
)

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A map of tag keys and values attached to the specified model.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ModelHostingStatusSchema = Type.Union(
  [
    Type.Literal('STARTING_HOSTING'),
    Type.Literal('HOSTED'),
    Type.Literal('HOSTING_FAILED'),
    Type.Literal('STOPPING_HOSTING'),
    Type.Literal('SYSTEM_UPDATING'),
  ],
  { ref: 'ModelHostingStatus' },
)

export type ModelHostingStatus = Static<typeof ModelHostingStatusSchema>

export const StartModelResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ModelHostingStatusSchema,
        Type.Any({ description: 'The current running status of the model.' }),
      ]),
    ),
  },
  { ref: 'StartModelResponse' },
)

export type StartModelResponse = Static<typeof StartModelResponseSchema>

export const StartModelPackagingJobResponseSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        ModelPackagingJobNameSchema,
        Type.Any({
          description:
            "The job name for the model packaging job. If you don't supply a job name in the <code>JobName</code> input parameter, the service creates a job name for you. ",
        }),
      ]),
    ),
  },
  { ref: 'StartModelPackagingJobResponse' },
)

export type StartModelPackagingJobResponse = Static<typeof StartModelPackagingJobResponseSchema>

export const StopModelResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ModelHostingStatusSchema,
        Type.Any({ description: 'The status of the model.' }),
      ]),
    ),
  },
  { ref: 'StopModelResponse' },
)

export type StopModelResponse = Static<typeof StopModelResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateDatasetEntriesResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'The status of the dataset update.' }),
      ]),
    ),
  },
  { ref: 'UpdateDatasetEntriesResponse' },
)

export type UpdateDatasetEntriesResponse = Static<typeof UpdateDatasetEntriesResponseSchema>

export const AnomalyClassFilterSchema = Type.String({
  ref: 'AnomalyClassFilter',
  pattern: '(normal|anomaly)',
  minLength: 1,
  maxLength: 10,
})

export type AnomalyClassFilter = Static<typeof AnomalyClassFilterSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const ContentTypeSchema = Type.String({
  ref: 'ContentType',
  pattern: '.*',
  minLength: 1,
  maxLength: 255,
})

export type ContentType = Static<typeof ContentTypeSchema>

export const DatasetSourceSchema = Type.Object(
  {
    GroundTruthManifest: Type.Optional(
      Type.Intersect([
        DatasetGroundTruthManifestSchema,
        Type.Any({ description: 'Location information for the manifest file.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetSource',
    description:
      'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
  },
)

export type DatasetSource = Static<typeof DatasetSourceSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    DatasetType: Type.Intersect([
      DatasetTypeSchema,
      Type.Any({
        description:
          'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
      }),
    ]),
    DatasetSource: Type.Optional(
      Type.Intersect([
        DatasetSourceSchema,
        Type.Any({
          description:
            "<p>The location of the manifest file that Amazon Lookout for Vision uses to create the dataset.</p> <p>If you don't specify <code>DatasetSource</code>, an empty dataset is created and the operation synchronously returns. Later, you can add JSON Lines by calling <a>UpdateDatasetEntries</a>. </p> <p>If you specify a value for <code>DataSource</code>, the manifest at the S3 location is validated and used to create the dataset. The call to <code>CreateDataset</code> is asynchronous and might take a while to complete. To find out the current status, Check the value of <code>Status</code> returned in a call to <a>DescribeDataset</a>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        ModelDescriptionMessageSchema,
        Type.Any({ description: 'A description for the version of the model.' }),
      ]),
    ),
    OutputConfig: Type.Intersect([
      OutputConfigSchema,
      Type.Any({
        description: 'The location where Amazon Lookout for Vision saves the training results.',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A set of tags (key-value pairs) that you want to attach to the model.',
        }),
      ]),
    ),
  },
  { ref: 'CreateModelRequest' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    ProjectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name for the project.' }),
    ]),
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DatasetChangesSchema = Type.String({
  ref: 'DatasetChanges',
  minLength: 1,
  maxLength: 10485760,
})

export type DatasetChanges = Static<typeof DatasetChangesSchema>

export const DeleteDatasetRequestSchema = Type.Object({}, { ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const ModelVersionNoLatestSchema = Type.String({
  ref: 'ModelVersionNoLatest',
  pattern: '([1-9][0-9]*)',
  minLength: 1,
  maxLength: 10,
})

export type ModelVersionNoLatest = Static<typeof ModelVersionNoLatestSchema>

export const DeleteModelRequestSchema = Type.Object({}, { ref: 'DeleteModelRequest' })

export type DeleteModelRequest = Static<typeof DeleteModelRequestSchema>

export const DeleteProjectRequestSchema = Type.Object({}, { ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DescribeDatasetRequestSchema = Type.Object({}, { ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DescribeModelPackagingJobRequestSchema = Type.Object(
  {},
  { ref: 'DescribeModelPackagingJobRequest' },
)

export type DescribeModelPackagingJobRequest = Static<typeof DescribeModelPackagingJobRequestSchema>

export const DescribeModelRequestSchema = Type.Object({}, { ref: 'DescribeModelRequest' })

export type DescribeModelRequest = Static<typeof DescribeModelRequestSchema>

export const DescribeProjectRequestSchema = Type.Object({}, { ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const StreamSchema = Type.String({ ref: 'Stream' })

export type Stream = Static<typeof StreamSchema>

export const DetectAnomaliesRequestSchema = Type.Object(
  {
    Body: Type.Intersect([
      StreamSchema,
      Type.Any({ description: 'The unencrypted image bytes that you want to analyze. ' }),
    ]),
  },
  { ref: 'DetectAnomaliesRequest' },
)

export type DetectAnomaliesRequest = Static<typeof DetectAnomaliesRequestSchema>

export const IsLabeledSchema = Type.Boolean({ ref: 'IsLabeled' })

export type IsLabeled = Static<typeof IsLabeledSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 100 })

export type PageSize = Static<typeof PageSizeSchema>

export const QueryStringSchema = Type.String({
  ref: 'QueryString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type QueryString = Static<typeof QueryStringSchema>

export const ListDatasetEntriesRequestSchema = Type.Object({}, { ref: 'ListDatasetEntriesRequest' })

export type ListDatasetEntriesRequest = Static<typeof ListDatasetEntriesRequestSchema>

export const ListModelPackagingJobsRequestSchema = Type.Object(
  {},
  { ref: 'ListModelPackagingJobsRequest' },
)

export type ListModelPackagingJobsRequest = Static<typeof ListModelPackagingJobsRequestSchema>

export const ListModelsRequestSchema = Type.Object({}, { ref: 'ListModelsRequest' })

export type ListModelsRequest = Static<typeof ListModelsRequestSchema>

export const ListProjectsRequestSchema = Type.Object({}, { ref: 'ListProjectsRequest' })

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const TagArnSchema = Type.String({ ref: 'TagArn', minLength: 1, maxLength: 1011 })

export type TagArn = Static<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartModelPackagingJobRequestSchema = Type.Object(
  {
    ModelVersion: Type.Intersect([
      ModelVersionSchema,
      Type.Any({
        description: ' The version of the model within the project that you want to package. ',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([
        ModelPackagingJobNameSchema,
        Type.Any({
          description:
            "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
        }),
      ]),
    ),
    Configuration: Type.Intersect([
      ModelPackagingConfigurationSchema,
      Type.Any({ description: 'The configuration for the model packaging job. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ModelPackagingJobDescriptionSchema,
        Type.Any({ description: 'A description for the model packaging job. ' }),
      ]),
    ),
  },
  { ref: 'StartModelPackagingJobRequest' },
)

export type StartModelPackagingJobRequest = Static<typeof StartModelPackagingJobRequestSchema>

export const StartModelRequestSchema = Type.Object(
  {
    MinInferenceUnits: Type.Intersect([
      InferenceUnitsSchema,
      Type.Any({
        description:
          'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
      }),
    ]),
    MaxInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
        }),
      ]),
    ),
  },
  { ref: 'StartModelRequest' },
)

export type StartModelRequest = Static<typeof StartModelRequestSchema>

export const StopModelRequestSchema = Type.Object({}, { ref: 'StopModelRequest' })

export type StopModelRequest = Static<typeof StopModelRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The key-value tags to assign to the model.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesRequestSchema = Type.Object(
  {
    Changes: Type.Intersect([
      DatasetChangesSchema,
      Type.Any({ description: 'The entries to add to the dataset.' }),
    ]),
  },
  { ref: 'UpdateDatasetEntriesRequest' },
)

export type UpdateDatasetEntriesRequest = Static<typeof UpdateDatasetEntriesRequestSchema>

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
