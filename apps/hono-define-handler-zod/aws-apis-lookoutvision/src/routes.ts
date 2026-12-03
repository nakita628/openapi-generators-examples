import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DatasetTypeSchema = z
  .string()
  .regex(/train|test/)
  .min(1)
  .max(10)

export type DatasetType = z.infer<typeof DatasetTypeSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DatasetStatusSchema = z.enum([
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
])

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const DatasetStatusMessageSchema = z.string()

export type DatasetStatusMessage = z.infer<typeof DatasetStatusMessageSchema>

export const DatasetMetadataSchema = z
  .object({
    DatasetType: z
      .intersection(DatasetTypeSchema, z.any().meta({ description: 'The type of the dataset.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp for the date and time that the dataset was created. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'The status for the dataset.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        DatasetStatusMessageSchema,
        z.any().meta({ description: 'The status message for the dataset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information for an Amazon Lookout for Vision dataset. For more information, see <a>DescribeDataset</a> and <a>ProjectDescription</a>.',
  })

export type DatasetMetadata = z.infer<typeof DatasetMetadataSchema>

export const CreateDatasetResponseSchema = z.object({
  DatasetMetadata: z
    .intersection(
      DatasetMetadataSchema,
      z.any().meta({ description: 'Information about the dataset.' }),
    )
    .exactOptional(),
})

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/)
  .min(1)
  .max(1024)

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const S3ObjectVersionSchema = z.string().regex(/.*/).min(1).max(1024)

export type S3ObjectVersion = z.infer<typeof S3ObjectVersionSchema>

export const InputS3ObjectSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The Amazon S3 bucket that contains the manifest.' }),
    ),
    Key: z.intersection(
      S3ObjectKeySchema,
      z
        .any()
        .meta({ description: 'The name and location of the manifest file withiin the bucket.' }),
    ),
    VersionId: z
      .intersection(
        S3ObjectVersionSchema,
        z.any().meta({ description: 'The version ID of the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon S3 Location information for an input manifest file. ' })

export type InputS3Object = z.infer<typeof InputS3ObjectSchema>

export const DatasetGroundTruthManifestSchema = z
  .object({
    S3Object: z
      .intersection(
        InputS3ObjectSchema,
        z.any().meta({ description: 'The S3 bucket location for the manifest file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Location information about a manifest file. You can use a manifest file to create a dataset.',
  })

export type DatasetGroundTruthManifest = z.infer<typeof DatasetGroundTruthManifestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ModelVersionSchema = z
  .string()
  .regex(/([1-9][0-9]*|latest)/)
  .min(1)
  .max(10)

export type ModelVersion = z.infer<typeof ModelVersionSchema>

export const ModelArnSchema = z.string()

export type ModelArn = z.infer<typeof ModelArnSchema>

export const ModelDescriptionMessageSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(1)
  .max(500)

export type ModelDescriptionMessage = z.infer<typeof ModelDescriptionMessageSchema>

export const ModelStatusSchema = z.enum([
  'TRAINING',
  'TRAINED',
  'TRAINING_FAILED',
  'STARTING_HOSTING',
  'HOSTED',
  'HOSTING_FAILED',
  'STOPPING_HOSTING',
  'SYSTEM_UPDATING',
  'DELETING',
])

export type ModelStatus = z.infer<typeof ModelStatusSchema>

export const ModelStatusMessageSchema = z.string()

export type ModelStatusMessage = z.infer<typeof ModelStatusMessageSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const ModelPerformanceSchema = z
  .object({
    F1Score: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The overall F1 score metric for the trained model.' }),
      )
      .exactOptional(),
    Recall: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The overall recall metric value for the trained model. ' }),
      )
      .exactOptional(),
    Precision: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The overall precision metric value for the trained model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the evaluation performance of a trained model. ' })

export type ModelPerformance = z.infer<typeof ModelPerformanceSchema>

export const ModelMetadataSchema = z
  .object({
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The unix timestamp for the date and time that the model was created. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(ModelVersionSchema, z.any().meta({ description: 'The version of the model.' }))
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the model.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ModelDescriptionMessageSchema,
        z.any().meta({ description: 'The description for the model.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(ModelStatusSchema, z.any().meta({ description: 'The status of the model.' }))
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ModelStatusMessageSchema,
        z.any().meta({ description: 'The status message for the model.' }),
      )
      .exactOptional(),
    Performance: z
      .intersection(
        ModelPerformanceSchema,
        z
          .any()
          .meta({
            description:
              'Performance metrics for the model. Not available until training has successfully completed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Lookout for Vision model.' })

export type ModelMetadata = z.infer<typeof ModelMetadataSchema>

export const CreateModelResponseSchema = z.object({
  ModelMetadata: z
    .intersection(
      ModelMetadataSchema,
      z.any().meta({ description: 'The response from a call to <code>CreateModel</code>.' }),
    )
    .exactOptional(),
})

export type CreateModelResponse = z.infer<typeof CreateModelResponseSchema>

export const S3KeyPrefixSchema = z
  .string()
  .regex(/^([a-zA-Z0-9!_.*'()-][\/a-zA-Z0-9!_.*'()-]*)?$/)
  .max(1024)

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const S3LocationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The S3 bucket that contains the training or model packaging job output. If you are training a model, the bucket must in your AWS account. If you use an S3 bucket for a model packaging job, the S3 bucket must be in the same AWS Region and AWS account in which you use AWS IoT Greengrass.',
        }),
    ),
    Prefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description: 'The path of the folder, within the S3 bucket, that contains the output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the location of training output or the output of a model packaging job.',
  })

export type S3Location = z.infer<typeof S3LocationSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of the tag that is attached to the specified model.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({ description: 'The value of the tag that is attached to the specified model.' }),
    ),
  })
  .meta({
    description:
      'A key and value pair that is attached to the specified Amazon Lookout for Vision model.',
  })

export type Tag = z.infer<typeof TagSchema>

export const ProjectArnSchema = z.string()

export type ProjectArn = z.infer<typeof ProjectArnSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
  .min(1)
  .max(255)

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const ProjectMetadataSchema = z
  .object({
    ProjectArn: z
      .intersection(
        ProjectArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(ProjectNameSchema, z.any().meta({ description: 'The name of the project.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The unix timestamp for the date and time that the project was created. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata about an Amazon Lookout for Vision project.' })

export type ProjectMetadata = z.infer<typeof ProjectMetadataSchema>

export const CreateProjectResponseSchema = z.object({
  ProjectMetadata: z
    .intersection(
      ProjectMetadataSchema,
      z.any().meta({ description: 'Information about the project.' }),
    )
    .exactOptional(),
})

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const DeleteDatasetResponseSchema = z.object({})

export type DeleteDatasetResponse = z.infer<typeof DeleteDatasetResponseSchema>

export const DeleteModelResponseSchema = z.object({
  ModelArn: z
    .intersection(
      ModelArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the model that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteModelResponse = z.infer<typeof DeleteModelResponseSchema>

export const DeleteProjectResponseSchema = z.object({
  ProjectArn: z
    .intersection(
      ProjectArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the project that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DatasetImageStatsSchema = z
  .object({
    Total: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of images in the dataset.' }),
      )
      .exactOptional(),
    Labeled: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of labeled images.' }),
      )
      .exactOptional(),
    Normal: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The total number of images labeled as normal.' }),
      )
      .exactOptional(),
    Anomaly: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'the total number of images labeled as an anomaly.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics about the images in a dataset.' })

export type DatasetImageStats = z.infer<typeof DatasetImageStatsSchema>

export const DatasetDescriptionSchema = z
  .object({
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z.any().meta({ description: 'The name of the project that contains the dataset.' }),
      )
      .exactOptional(),
    DatasetType: z
      .intersection(
        DatasetTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the dataset. The value <code>train</code> represents a training dataset or single dataset project. The value <code>test</code> represents a test dataset.',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp for the time and date that the dataset was created.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The Unix timestamp for the date and time that the dataset was last updated.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'The status of the dataset.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        DatasetStatusMessageSchema,
        z.any().meta({ description: 'The status message for the dataset. ' }),
      )
      .exactOptional(),
    ImageStats: z
      .intersection(
        DatasetImageStatsSchema,
        z.any().meta({ description: 'Statistics about the images in a dataset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The description for a dataset. For more information, see <a>DescribeDataset</a>.',
  })

export type DatasetDescription = z.infer<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = z.object({
  DatasetDescription: z
    .intersection(
      DatasetDescriptionSchema,
      z.any().meta({ description: 'The description of the requested dataset. ' }),
    )
    .exactOptional(),
})

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const OutputConfigSchema = z
  .object({
    S3Location: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The S3 location for the output.' }),
    ),
  })
  .meta({
    description: 'The S3 location where Amazon Lookout for Vision saves model training files.',
  })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const OutputS3ObjectSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The bucket that contains the training output.' }),
    ),
    Key: z.intersection(
      S3ObjectKeySchema,
      z.any().meta({ description: 'The location of the training output in the bucket.' }),
    ),
  })
  .meta({ description: 'The S3 location where Amazon Lookout for Vision saves training output.' })

export type OutputS3Object = z.infer<typeof OutputS3ObjectSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .min(1)
  .max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const InferenceUnitsSchema = z.int().min(1)

export type InferenceUnits = z.infer<typeof InferenceUnitsSchema>

export const ModelDescriptionSchema = z
  .object({
    ModelVersion: z
      .intersection(ModelVersionSchema, z.any().meta({ description: 'The version of the model' }))
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the model.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The unix timestamp for the date and time that the model was created. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ModelDescriptionMessageSchema,
        z.any().meta({ description: 'The description for the model.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(ModelStatusSchema, z.any().meta({ description: 'The status of the model.' }))
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ModelStatusMessageSchema,
        z.any().meta({ description: 'The status message for the model.' }),
      )
      .exactOptional(),
    Performance: z
      .intersection(
        ModelPerformanceSchema,
        z
          .any()
          .meta({ description: 'Performance metrics for the model. Created during training.' }),
      )
      .exactOptional(),
    OutputConfig: z
      .intersection(
        OutputConfigSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location where Amazon Lookout for Vision saves model training files.',
          }),
      )
      .exactOptional(),
    EvaluationManifest: z
      .intersection(
        OutputS3ObjectSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location where Amazon Lookout for Vision saves the manifest file that was used to test the trained model and generate the performance scores.',
          }),
      )
      .exactOptional(),
    EvaluationResult: z
      .intersection(
        OutputS3ObjectSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location where Amazon Lookout for Vision saves the performance metrics.',
          }),
      )
      .exactOptional(),
    EvaluationEndTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The unix timestamp for the date and time that the evaluation ended. ',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifer for the AWS Key Management Service (AWS KMS) key that was used to encrypt the model during training.',
          }),
      )
      .exactOptional(),
    MinInferenceUnits: z
      .intersection(
        InferenceUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of inference units used by the model. For more information, see <a>StartModel</a> ',
          }),
      )
      .exactOptional(),
    MaxInferenceUnits: z
      .intersection(
        InferenceUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of inference units Amazon Lookout for Vision uses to auto-scale the model. For more information, see <a>StartModel</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Lookout for Vision model.' })

export type ModelDescription = z.infer<typeof ModelDescriptionSchema>

export const DescribeModelResponseSchema = z.object({
  ModelDescription: z
    .intersection(
      ModelDescriptionSchema,
      z.any().meta({ description: 'Contains the description of the model.' }),
    )
    .exactOptional(),
})

export type DescribeModelResponse = z.infer<typeof DescribeModelResponseSchema>

export const ModelPackagingJobNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(64)

export type ModelPackagingJobName = z.infer<typeof ModelPackagingJobNameSchema>

export const CompilerOptionsSchema = z.string().regex(/.*/).min(3).max(1024)

export type CompilerOptions = z.infer<typeof CompilerOptionsSchema>

export const TargetDeviceSchema = z.literal('jetson_xavier')

export type TargetDevice = z.infer<typeof TargetDeviceSchema>

export const TargetPlatformOsSchema = z.literal('LINUX')

export type TargetPlatformOs = z.infer<typeof TargetPlatformOsSchema>

export const TargetPlatformArchSchema = z.enum(['ARM64', 'X86_64'])

export type TargetPlatformArch = z.infer<typeof TargetPlatformArchSchema>

export const TargetPlatformAcceleratorSchema = z.literal('NVIDIA')

export type TargetPlatformAccelerator = z.infer<typeof TargetPlatformAcceleratorSchema>

export const TargetPlatformSchema = z
  .object({
    Os: z.intersection(
      TargetPlatformOsSchema,
      z
        .any()
        .meta({
          description:
            'The target operating system for the model. Linux is the only operating system that is currently supported. ',
        }),
    ),
    Arch: z.intersection(
      TargetPlatformArchSchema,
      z
        .any()
        .meta({
          description:
            'The target architecture for the model. The currently supported architectures are X86_64 (64-bit version of the x86 instruction set) and ARM_64 (ARMv8 64-bit CPU). ',
        }),
    ),
    Accelerator: z
      .intersection(
        TargetPlatformAcceleratorSchema,
        z
          .any()
          .meta({
            description:
              "<p>The target accelerator for the model. Currently, Amazon Lookout for Vision only supports NVIDIA (Nvidia graphics processing unit) and CPU accelerators. If you specify NVIDIA as an accelerator, you must also specify the <code>gpu-code</code>, <code>trt-ver</code>, and <code>cuda-ver</code> compiler options. If you don't specify an accelerator, Lookout for Vision uses the CPU for compilation and we highly recommend that you use the <a>GreengrassConfiguration$CompilerOptions</a> field. For example, you can use the following compiler options for CPU: </p> <ul> <li> <p> <code>mcpu</code>: CPU micro-architecture. For example, <code>{'mcpu': 'skylake-avx512'}</code> </p> </li> <li> <p> <code>mattr</code>: CPU flags. For example, <code>{'mattr': ['+neon', '+vfpv4']}</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The platform on which a model runs on an AWS IoT Greengrass core device.' })

export type TargetPlatform = z.infer<typeof TargetPlatformSchema>

export const ComponentNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_.]+/)
  .min(1)
  .max(128)

export type ComponentName = z.infer<typeof ComponentNameSchema>

export const ComponentVersionSchema = z
  .string()
  .regex(/^([0-9]{1,6})\.([0-9]{1,6})\.([0-9]{1,6})$/)
  .min(1)
  .max(64)

export type ComponentVersion = z.infer<typeof ComponentVersionSchema>

export const ComponentDescriptionSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_. ()':,;?]+/)
  .min(1)
  .max(256)

export type ComponentDescription = z.infer<typeof ComponentDescriptionSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const GreengrassConfigurationSchema = z
  .object({
    CompilerOptions: z
      .intersection(
        CompilerOptionsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Additional compiler options for the Greengrass component. Currently, only NVIDIA Graphics Processing Units (GPU) and CPU accelerators are supported. If you specify <code>TargetDevice</code>, don't specify <code>CompilerOptions</code>.</p> <p>For more information, see <i>Compiler options</i> in the Amazon Lookout for Vision Developer Guide. </p>",
          }),
      )
      .exactOptional(),
    TargetDevice: z
      .intersection(
        TargetDeviceSchema,
        z
          .any()
          .meta({
            description:
              "The target device for the model. Currently the only supported value is <code>jetson_xavier</code>. If you specify <code>TargetDevice</code>, you can't specify <code>TargetPlatform</code>. ",
          }),
      )
      .exactOptional(),
    TargetPlatform: z
      .intersection(
        TargetPlatformSchema,
        z
          .any()
          .meta({
            description:
              "The target platform for the model. If you specify <code>TargetPlatform</code>, you can't specify <code>TargetDevice</code>. ",
          }),
      )
      .exactOptional(),
    S3OutputLocation: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            ' An S3 location in which Lookout for Vision stores the component artifacts. ',
        }),
    ),
    ComponentName: z.intersection(
      ComponentNameSchema,
      z.any().meta({ description: ' A name for the AWS IoT Greengrass component. ' }),
    ),
    ComponentVersion: z
      .intersection(
        ComponentVersionSchema,
        z
          .any()
          .meta({
            description:
              "A Version for the AWS IoT Greengrass component. If you don't provide a value, a default value of <code> <i>Model Version</i>.0.0</code> is used. ",
          }),
      )
      .exactOptional(),
    ComponentDescription: z
      .intersection(
        ComponentDescriptionSchema,
        z.any().meta({ description: ' A description for the AWS IoT Greengrass component. ' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              ' A set of tags (key-value pairs) that you want to attach to the AWS IoT Greengrass component. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Configuration information for the AWS IoT Greengrass component created in a model packaging job. For more information, see <a>StartModelPackagingJob</a>. </p> <note> <p>You can't specify a component with the same <code>ComponentName</code> and <code>Componentversion</code> as an existing component with the same component name and component version.</p> </note>",
  })

export type GreengrassConfiguration = z.infer<typeof GreengrassConfigurationSchema>

export const ModelPackagingConfigurationSchema = z
  .object({
    Greengrass: z.intersection(
      GreengrassConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
        }),
    ),
  })
  .meta({
    description:
      ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
  })

export type ModelPackagingConfiguration = z.infer<typeof ModelPackagingConfigurationSchema>

export const ModelPackagingJobDescriptionSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_. ()':,;?]+/)
  .min(1)
  .max(256)

export type ModelPackagingJobDescription = z.infer<typeof ModelPackagingJobDescriptionSchema>

export const ModelPackagingMethodSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+/)
  .min(1)
  .max(32)

export type ModelPackagingMethod = z.infer<typeof ModelPackagingMethodSchema>

export const ComponentVersionArnSchema = z
  .string()
  .regex(/arn:[^:]*:greengrass:[^:]*:aws:components:[^:]+/)

export type ComponentVersionArn = z.infer<typeof ComponentVersionArnSchema>

export const GreengrassOutputDetailsSchema = z
  .object({
    ComponentVersionArn: z
      .intersection(
        ComponentVersionArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the component. ' }),
      )
      .exactOptional(),
    ComponentName: z
      .intersection(
        ComponentNameSchema,
        z.any().meta({ description: ' The name of the component. ' }),
      )
      .exactOptional(),
    ComponentVersion: z
      .intersection(
        ComponentVersionSchema,
        z.any().meta({ description: ' The version of the component. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the AWS IoT Greengrass component created by a model packaging job. ',
  })

export type GreengrassOutputDetails = z.infer<typeof GreengrassOutputDetailsSchema>

export const ModelPackagingOutputDetailsSchema = z
  .object({
    Greengrass: z
      .intersection(
        GreengrassOutputDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' Information about the AWS IoT Greengrass component in a model packaging job. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the output from a model packaging job. ' })

export type ModelPackagingOutputDetails = z.infer<typeof ModelPackagingOutputDetailsSchema>

export const ModelPackagingJobStatusSchema = z.enum(['CREATED', 'RUNNING', 'SUCCEEDED', 'FAILED'])

export type ModelPackagingJobStatus = z.infer<typeof ModelPackagingJobStatusSchema>

export const ModelPackagingStatusMessageSchema = z.string()

export type ModelPackagingStatusMessage = z.infer<typeof ModelPackagingStatusMessageSchema>

export const ModelPackagingDescriptionSchema = z
  .object({
    JobName: z
      .intersection(
        ModelPackagingJobNameSchema,
        z.any().meta({ description: ' The name of the model packaging job. ' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the project that's associated with a model that's in the model package. ",
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        ModelVersionSchema,
        z.any().meta({ description: 'The version of the model used in the model packaging job. ' }),
      )
      .exactOptional(),
    ModelPackagingConfiguration: z
      .intersection(
        ModelPackagingConfigurationSchema,
        z
          .any()
          .meta({
            description: ' The configuration information used in the model packaging job. ',
          }),
      )
      .exactOptional(),
    ModelPackagingJobDescription: z
      .intersection(
        ModelPackagingJobDescriptionSchema,
        z.any().meta({ description: 'The description for the model packaging job. ' }),
      )
      .exactOptional(),
    ModelPackagingMethod: z
      .intersection(
        ModelPackagingMethodSchema,
        z
          .any()
          .meta({
            description:
              'The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
          }),
      )
      .exactOptional(),
    ModelPackagingOutputDetails: z
      .intersection(
        ModelPackagingOutputDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the output of the model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelPackagingJobStatusSchema,
        z.any().meta({ description: ' The status of the model packaging job. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ModelPackagingStatusMessageSchema,
        z.any().meta({ description: ' The status message for the model packaging job. ' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The Unix timestamp for the time and date that the model packaging job was created. ',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The Unix timestamp for the time and date that the model packaging job was last updated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
  })

export type ModelPackagingDescription = z.infer<typeof ModelPackagingDescriptionSchema>

export const DescribeModelPackagingJobResponseSchema = z.object({
  ModelPackagingDescription: z
    .intersection(
      ModelPackagingDescriptionSchema,
      z.any().meta({ description: 'The description of the model packaging job. ' }),
    )
    .exactOptional(),
})

export type DescribeModelPackagingJobResponse = z.infer<
  typeof DescribeModelPackagingJobResponseSchema
>

export const DatasetMetadataListSchema = z.array(DatasetMetadataSchema)

export type DatasetMetadataList = z.infer<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = z
  .object({
    ProjectArn: z
      .intersection(
        ProjectArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(ProjectNameSchema, z.any().meta({ description: 'The name of the project.' }))
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The unix timestamp for the date and time that the project was created. ',
          }),
      )
      .exactOptional(),
    Datasets: z
      .intersection(
        DatasetMetadataListSchema,
        z.any().meta({ description: 'A list of datasets in the project.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describe an Amazon Lookout for Vision project. For more information, see <a>DescribeProject</a>.',
  })

export type ProjectDescription = z.infer<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = z.object({
  ProjectDescription: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'The description of the project.' }),
    )
    .exactOptional(),
})

export type DescribeProjectResponse = z.infer<typeof DescribeProjectResponseSchema>

export const ImageSourceTypeSchema = z.string().regex(/direct/)

export type ImageSourceType = z.infer<typeof ImageSourceTypeSchema>

export const ImageSourceSchema = z
  .object({
    Type: z
      .intersection(ImageSourceTypeSchema, z.any().meta({ description: 'The type of the image.' }))
      .exactOptional(),
  })
  .meta({ description: 'The source for an image.' })

export type ImageSource = z.infer<typeof ImageSourceSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AnomalyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9]*/)
  .min(1)
  .max(256)

export type AnomalyName = z.infer<typeof AnomalyNameSchema>

export const ColorSchema = z
  .string()
  .regex(/\#[a-zA-Z0-9]{6}/)
  .length(7)

export type Color = z.infer<typeof ColorSchema>

export const PixelAnomalySchema = z
  .object({
    TotalPercentageArea: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({ description: 'The percentage area of the image that the anomaly type covers.' }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        ColorSchema,
        z
          .any()
          .meta({
            description:
              'A hex color value for the mask that covers an anomaly type. Each anomaly type has a different mask color. The color maps to the color of the anomaly type used in the training dataset. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the pixels in an anomaly mask. For more information, see <a>Anomaly</a>. <code>PixelAnomaly</code> is only returned by image segmentation models.',
  })

export type PixelAnomaly = z.infer<typeof PixelAnomalySchema>

export const AnomalySchema = z
  .object({
    Name: z
      .intersection(
        AnomalyNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an anomaly type found in an image. <code>Name</code> maps to an anomaly type in the training dataset, apart from the anomaly type <code>background</code>. The service automatically inserts the <code>background</code> anomaly type into the response from <code>DetectAnomalies</code>. ',
          }),
      )
      .exactOptional(),
    PixelAnomaly: z
      .intersection(
        PixelAnomalySchema,
        z
          .any()
          .meta({ description: 'Information about the pixel mask that covers an anomaly type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an anomaly type found on an image by an image segmentation model. For more information, see <a>DetectAnomalies</a>.',
  })

export type Anomaly = z.infer<typeof AnomalySchema>

export const AnomalyListSchema = z.array(AnomalySchema)

export type AnomalyList = z.infer<typeof AnomalyListSchema>

export const AnomalyMaskSchema = z.string().min(1).max(5242880)

export type AnomalyMask = z.infer<typeof AnomalyMaskSchema>

export const DetectAnomalyResultSchema = z
  .object({
    Source: z
      .intersection(
        ImageSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source of the image that was analyzed. <code>direct</code> means that the images was supplied from the local computer. No other values are supported.',
          }),
      )
      .exactOptional(),
    IsAnomalous: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if Amazon Lookout for Vision classifies the image as containing an anomaly, otherwise false.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Lookout for Vision has in the accuracy of the classification in <code>IsAnomalous</code>.',
          }),
      )
      .exactOptional(),
    Anomalies: z
      .intersection(
        AnomalyListSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the model is an image segmentation model, <code>Anomalies</code> contains a list of anomaly types found in the image. There is one entry for each type of anomaly found (even if multiple instances of an anomaly type exist on the image). The first element in the list is always an anomaly type representing the image background ('background') and shouldn't be considered an anomaly. Amazon Lookout for Vision automatically add the background anomaly type to the response, and you don't need to declare a background anomaly type in your dataset.</p> <p>If the list has one entry ('background'), no anomalies were found on the image.</p> <p/> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
          }),
      )
      .exactOptional(),
    AnomalyMask: z
      .intersection(
        AnomalyMaskSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the model is an image segmentation model, <code>AnomalyMask</code> contains pixel masks that covers all anomaly types found on the image. Each anomaly type has a different mask color. To map a color to an anomaly type, see the <code>color</code> field of the <a>PixelAnomaly</a> object.</p> <p>An image classification model doesn't return an <code>Anomalies</code> list. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The prediction results from a call to <a>DetectAnomalies</a>. <code>DetectAnomalyResult</code> includes classification information for the prediction (<code>IsAnomalous</code> and <code>Confidence</code>). If the model you use is an image segementation model, <code>DetectAnomalyResult</code> also includes segmentation information (<code>Anomalies</code> and <code>AnomalyMask</code>). Classification information is calculated separately from segmentation information and you shouldn't assume a relationship between them.",
  })

export type DetectAnomalyResult = z.infer<typeof DetectAnomalyResultSchema>

export const DetectAnomaliesResponseSchema = z.object({
  DetectAnomalyResult: z
    .intersection(
      DetectAnomalyResultSchema,
      z.any().meta({ description: 'The results of the <code>DetectAnomalies</code> operation.' }),
    )
    .exactOptional(),
})

export type DetectAnomaliesResponse = z.infer<typeof DetectAnomaliesResponseSchema>

export const DatasetEntrySchema = z
  .string()
  .regex(/^\{.*\}$/)
  .min(2)
  .max(8192)

export type DatasetEntry = z.infer<typeof DatasetEntrySchema>

export const DatasetEntryListSchema = z.array(DatasetEntrySchema)

export type DatasetEntryList = z.infer<typeof DatasetEntryListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .max(2048)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListDatasetEntriesResponseSchema = z.object({
  DatasetEntries: z
    .intersection(
      DatasetEntryListSchema,
      z.any().meta({ description: 'A list of the entries (JSON Lines) within the dataset.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set ofdataset entries.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetEntriesResponse = z.infer<typeof ListDatasetEntriesResponseSchema>

export const ModelPackagingJobMetadataSchema = z
  .object({
    JobName: z
      .intersection(
        ModelPackagingJobNameSchema,
        z.any().meta({ description: ' The name of the model packaging job. ' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z
          .any()
          .meta({
            description: ' The project that contains the model that is in the model package. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        ModelVersionSchema,
        z.any().meta({ description: ' The version of the model that is in the model package. ' }),
      )
      .exactOptional(),
    ModelPackagingJobDescription: z
      .intersection(
        ModelPackagingJobDescriptionSchema,
        z.any().meta({ description: ' The description for the model packaging job. ' }),
      )
      .exactOptional(),
    ModelPackagingMethod: z
      .intersection(
        ModelPackagingMethodSchema,
        z
          .any()
          .meta({
            description:
              ' The AWS service used to package the job. Currently Lookout for Vision can package jobs with AWS IoT Greengrass. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelPackagingJobStatusSchema,
        z.any().meta({ description: 'The status of the model packaging job. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ModelPackagingStatusMessageSchema,
        z.any().meta({ description: 'The status message for the model packaging job. ' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The Unix timestamp for the time and date that the model packaging job was created.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The Unix timestamp for the time and date that the model packaging job was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Metadata for a model packaging job. For more information, see <a>ListModelPackagingJobs</a>. ',
  })

export type ModelPackagingJobMetadata = z.infer<typeof ModelPackagingJobMetadataSchema>

export const ModelPackagingJobsListSchema = z.array(ModelPackagingJobMetadataSchema)

export type ModelPackagingJobsList = z.infer<typeof ModelPackagingJobsListSchema>

export const ListModelPackagingJobsResponseSchema = z.object({
  ModelPackagingJobs: z
    .intersection(
      ModelPackagingJobsListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of the model packaging jobs created for the specified Amazon Lookout for Vision project. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Lookout for Vision returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListModelPackagingJobsResponse = z.infer<typeof ListModelPackagingJobsResponseSchema>

export const ModelMetadataListSchema = z.array(ModelMetadataSchema)

export type ModelMetadataList = z.infer<typeof ModelMetadataListSchema>

export const ListModelsResponseSchema = z.object({
  Models: z
    .intersection(
      ModelMetadataListSchema,
      z.any().meta({ description: 'A list of model versions in the specified project. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of models. ',
        }),
    )
    .exactOptional(),
})

export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>

export const ProjectMetadataListSchema = z.array(ProjectMetadataSchema)

export type ProjectMetadataList = z.infer<typeof ProjectMetadataListSchema>

export const ListProjectsResponseSchema = z.object({
  Projects: z
    .intersection(
      ProjectMetadataListSchema,
      z.any().meta({ description: 'A list of projects in your AWS account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Lookout for Vision returns this token that you can use in the subsequent request to retrieve the next set of projects.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsResponse = z.infer<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'A map of tag keys and values attached to the specified model.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ModelHostingStatusSchema = z.enum([
  'STARTING_HOSTING',
  'HOSTED',
  'HOSTING_FAILED',
  'STOPPING_HOSTING',
  'SYSTEM_UPDATING',
])

export type ModelHostingStatus = z.infer<typeof ModelHostingStatusSchema>

export const StartModelResponseSchema = z.object({
  Status: z
    .intersection(
      ModelHostingStatusSchema,
      z.any().meta({ description: 'The current running status of the model.' }),
    )
    .exactOptional(),
})

export type StartModelResponse = z.infer<typeof StartModelResponseSchema>

export const StartModelPackagingJobResponseSchema = z.object({
  JobName: z
    .intersection(
      ModelPackagingJobNameSchema,
      z
        .any()
        .meta({
          description:
            "The job name for the model packaging job. If you don't supply a job name in the <code>JobName</code> input parameter, the service creates a job name for you. ",
        }),
    )
    .exactOptional(),
})

export type StartModelPackagingJobResponse = z.infer<typeof StartModelPackagingJobResponseSchema>

export const StopModelResponseSchema = z.object({
  Status: z
    .intersection(
      ModelHostingStatusSchema,
      z.any().meta({ description: 'The status of the model.' }),
    )
    .exactOptional(),
})

export type StopModelResponse = z.infer<typeof StopModelResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateDatasetEntriesResponseSchema = z.object({
  Status: z
    .intersection(
      DatasetStatusSchema,
      z.any().meta({ description: 'The status of the dataset update.' }),
    )
    .exactOptional(),
})

export type UpdateDatasetEntriesResponse = z.infer<typeof UpdateDatasetEntriesResponseSchema>

export const AnomalyClassFilterSchema = z
  .string()
  .regex(/(normal|anomaly)/)
  .min(1)
  .max(10)

export type AnomalyClassFilter = z.infer<typeof AnomalyClassFilterSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ContentTypeSchema = z.string().regex(/.*/).min(1).max(255)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const DatasetSourceSchema = z
  .object({
    GroundTruthManifest: z
      .intersection(
        DatasetGroundTruthManifestSchema,
        z.any().meta({ description: 'Location information for the manifest file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
  })

export type DatasetSource = z.infer<typeof DatasetSourceSchema>

export const CreateDatasetRequestSchema = z.object({
  DatasetType: z.intersection(
    DatasetTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
      }),
  ),
  DatasetSource: z
    .intersection(
      DatasetSourceSchema,
      z
        .any()
        .meta({
          description:
            "<p>The location of the manifest file that Amazon Lookout for Vision uses to create the dataset.</p> <p>If you don't specify <code>DatasetSource</code>, an empty dataset is created and the operation synchronously returns. Later, you can add JSON Lines by calling <a>UpdateDatasetEntries</a>. </p> <p>If you specify a value for <code>DataSource</code>, the manifest at the S3 location is validated and used to create the dataset. The call to <code>CreateDataset</code> is asynchronous and might take a while to complete. To find out the current status, Check the value of <code>Status</code> returned in a call to <a>DescribeDataset</a>.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateModelRequestSchema = z.object({
  Description: z
    .intersection(
      ModelDescriptionMessageSchema,
      z.any().meta({ description: 'A description for the version of the model.' }),
    )
    .exactOptional(),
  OutputConfig: z.intersection(
    OutputConfigSchema,
    z
      .any()
      .meta({
        description: 'The location where Amazon Lookout for Vision saves the training results.',
      }),
  ),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A set of tags (key-value pairs) that you want to attach to the model.',
        }),
    )
    .exactOptional(),
})

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const CreateProjectRequestSchema = z.object({
  ProjectName: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name for the project.' }),
  ),
})

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const DatasetChangesSchema = z.string().min(1).max(10485760)

export type DatasetChanges = z.infer<typeof DatasetChangesSchema>

export const DeleteDatasetRequestSchema = z.object({})

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const ModelVersionNoLatestSchema = z
  .string()
  .regex(/([1-9][0-9]*)/)
  .min(1)
  .max(10)

export type ModelVersionNoLatest = z.infer<typeof ModelVersionNoLatestSchema>

export const DeleteModelRequestSchema = z.object({})

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteProjectRequestSchema = z.object({})

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DescribeDatasetRequestSchema = z.object({})

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DescribeModelPackagingJobRequestSchema = z.object({})

export type DescribeModelPackagingJobRequest = z.infer<
  typeof DescribeModelPackagingJobRequestSchema
>

export const DescribeModelRequestSchema = z.object({})

export type DescribeModelRequest = z.infer<typeof DescribeModelRequestSchema>

export const DescribeProjectRequestSchema = z.object({})

export type DescribeProjectRequest = z.infer<typeof DescribeProjectRequestSchema>

export const StreamSchema = z.string()

export type Stream = z.infer<typeof StreamSchema>

export const DetectAnomaliesRequestSchema = z.object({
  Body: z.intersection(
    StreamSchema,
    z.any().meta({ description: 'The unencrypted image bytes that you want to analyze. ' }),
  ),
})

export type DetectAnomaliesRequest = z.infer<typeof DetectAnomaliesRequestSchema>

export const IsLabeledSchema = z.boolean()

export type IsLabeled = z.infer<typeof IsLabeledSchema>

export const PageSizeSchema = z.int().min(1).max(100)

export type PageSize = z.infer<typeof PageSizeSchema>

export const QueryStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type QueryString = z.infer<typeof QueryStringSchema>

export const ListDatasetEntriesRequestSchema = z.object({})

export type ListDatasetEntriesRequest = z.infer<typeof ListDatasetEntriesRequestSchema>

export const ListModelPackagingJobsRequestSchema = z.object({})

export type ListModelPackagingJobsRequest = z.infer<typeof ListModelPackagingJobsRequestSchema>

export const ListModelsRequestSchema = z.object({})

export type ListModelsRequest = z.infer<typeof ListModelsRequestSchema>

export const ListProjectsRequestSchema = z.object({})

export type ListProjectsRequest = z.infer<typeof ListProjectsRequestSchema>

export const TagArnSchema = z.string().min(1).max(1011)

export type TagArn = z.infer<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartModelPackagingJobRequestSchema = z.object({
  ModelVersion: z.intersection(
    ModelVersionSchema,
    z
      .any()
      .meta({
        description: ' The version of the model within the project that you want to package. ',
      }),
  ),
  JobName: z
    .intersection(
      ModelPackagingJobNameSchema,
      z
        .any()
        .meta({
          description:
            "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
        }),
    )
    .exactOptional(),
  Configuration: z.intersection(
    ModelPackagingConfigurationSchema,
    z.any().meta({ description: 'The configuration for the model packaging job. ' }),
  ),
  Description: z
    .intersection(
      ModelPackagingJobDescriptionSchema,
      z.any().meta({ description: 'A description for the model packaging job. ' }),
    )
    .exactOptional(),
})

export type StartModelPackagingJobRequest = z.infer<typeof StartModelPackagingJobRequestSchema>

export const StartModelRequestSchema = z.object({
  MinInferenceUnits: z.intersection(
    InferenceUnitsSchema,
    z
      .any()
      .meta({
        description:
          'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
      }),
  ),
  MaxInferenceUnits: z
    .intersection(
      InferenceUnitsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
        }),
    )
    .exactOptional(),
})

export type StartModelRequest = z.infer<typeof StartModelRequestSchema>

export const StopModelRequestSchema = z.object({})

export type StopModelRequest = z.infer<typeof StopModelRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The key-value tags to assign to the model.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesRequestSchema = z.object({
  Changes: z.intersection(
    DatasetChangesSchema,
    z.any().meta({ description: 'The entries to add to the dataset.' }),
  ),
})

export type UpdateDatasetEntriesRequest = z.infer<typeof UpdateDatasetEntriesRequestSchema>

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

export const post20201120ProjectsProjectNameDatasetsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    DatasetType: z
      .string()
      .regex(/train|test/)
      .min(1)
      .max(10)
      .meta({
        description:
          'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
      }),
    DatasetSource: z
      .object({
        GroundTruthManifest: z
          .intersection(
            DatasetGroundTruthManifestSchema,
            z.any().meta({ description: 'Location information for the manifest file.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
      })
      .exactOptional(),
  }),
  response: CreateDatasetResponseSchema,
})

export const get20201120ProjectsProjectNameModelsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
      .max(2048)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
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
  }),
  response: ListModelsResponseSchema,
})

export const post20201120ProjectsProjectNameModelsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    Description: z
      .string()
      .regex(/[0-9A-Za-z\.\-_]*/)
      .min(1)
      .max(500)
      .meta({ description: 'A description for the version of the model.' })
      .exactOptional(),
    OutputConfig: z
      .object({
        S3Location: z
          .intersection(
            S3LocationSchema,
            z.any().meta({ description: 'The S3 location for the output.' }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'The S3 location where Amazon Lookout for Vision saves model training files.',
      }),
    KmsKeyId: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
      .min(1)
      .max(2048)
      .meta({
        description:
          'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({
        description: 'A set of tags (key-value pairs) that you want to attach to the model.',
      })
      .exactOptional(),
  }),
  response: CreateModelResponseSchema,
})

export const get20201120ProjectsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
      .max(2048)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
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
  }),
  response: ListProjectsResponseSchema,
})

export const post20201120ProjectsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    ProjectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255)
      .meta({ description: 'The name for the project.' }),
  }),
  response: CreateProjectResponseSchema,
})

export const get20201120ProjectsProjectNameDatasetsDatasetTypeHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    datasetType: z
      .string()
      .regex(/train|test/)
      .min(1)
      .max(10),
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
  response: DescribeDatasetResponseSchema,
})

export const delete20201120ProjectsProjectNameDatasetsDatasetTypeHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    datasetType: z
      .string()
      .regex(/train|test/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  response: DeleteDatasetResponseSchema,
})

export const get20201120ProjectsProjectNameModelsModelVersionHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    modelVersion: z
      .string()
      .regex(/([1-9][0-9]*|latest)/)
      .min(1)
      .max(10),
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
  response: DescribeModelResponseSchema,
})

export const delete20201120ProjectsProjectNameModelsModelVersionHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    modelVersion: z
      .string()
      .regex(/([1-9][0-9]*)/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  response: DeleteModelResponseSchema,
})

export const get20201120ProjectsProjectNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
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
  response: DescribeProjectResponseSchema,
})

export const delete20201120ProjectsProjectNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  response: DeleteProjectResponseSchema,
})

export const get20201120ProjectsProjectNameModelpackagingjobsJobNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    jobName: z
      .string()
      .regex(/[a-zA-Z0-9-]+/)
      .min(1)
      .max(64),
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
  response: DescribeModelPackagingJobResponseSchema,
})

export const post20201120ProjectsProjectNameModelsModelVersionDetectContentTypeHandler =
  defineHandler({
    param: z.object({
      projectName: z
        .string()
        .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255),
      modelVersion: z
        .string()
        .regex(/([1-9][0-9]*|latest)/)
        .min(1)
        .max(10),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'content-type': z.string().regex(/.*/).min(1).max(255),
    }),
    json: z.object({
      Body: z
        .string()
        .meta({ description: 'The unencrypted image bytes that you want to analyze. ' }),
    }),
    response: DetectAnomaliesResponseSchema,
  })

export const get20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    datasetType: z
      .string()
      .regex(/train|test/)
      .min(1)
      .max(10),
  }),
  query: z.object({
    labeled: z.stringbool().exactOptional(),
    anomalyClass: z
      .string()
      .regex(/(normal|anomaly)/)
      .min(1)
      .max(10)
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
      .max(2048)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    sourceRefContains: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(2048)
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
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
  }),
  response: ListDatasetEntriesResponseSchema,
})

export const patch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    datasetType: z
      .string()
      .regex(/train|test/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    Changes: z
      .string()
      .min(1)
      .max(10485760)
      .meta({ description: 'The entries to add to the dataset.' }),
  }),
  response: UpdateDatasetEntriesResponseSchema,
})

export const get20201120ProjectsProjectNameModelpackagingjobsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
      .max(2048)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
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
  }),
  response: ListModelPackagingJobsResponseSchema,
})

export const post20201120ProjectsProjectNameModelpackagingjobsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    ModelVersion: z
      .string()
      .regex(/([1-9][0-9]*|latest)/)
      .min(1)
      .max(10)
      .meta({
        description: ' The version of the model within the project that you want to package. ',
      }),
    JobName: z
      .string()
      .regex(/[a-zA-Z0-9-]+/)
      .min(1)
      .max(64)
      .meta({
        description:
          "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
      })
      .exactOptional(),
    Configuration: z
      .object({
        Greengrass: z
          .intersection(
            GreengrassConfigurationSchema,
            z
              .any()
              .meta({
                description:
                  ' Configuration information for the AWS IoT Greengrass component in a model packaging job. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
      }),
    Description: z
      .string()
      .regex(/[a-zA-Z0-9-_. ()':,;?]+/)
      .min(1)
      .max(256)
      .meta({ description: 'A description for the model packaging job. ' })
      .exactOptional(),
  }),
  response: StartModelPackagingJobResponseSchema,
})

export const get20201120TagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const post20201120TagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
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
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(200)
      .meta({ description: 'The key-value tags to assign to the model.' }),
  }),
  response: TagResourceResponseSchema,
})

export const post20201120ProjectsProjectNameModelsModelVersionStartHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    modelVersion: z
      .string()
      .regex(/([1-9][0-9]*|latest)/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  json: z.object({
    MinInferenceUnits: z
      .int()
      .min(1)
      .meta({
        description:
          'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
      }),
    MaxInferenceUnits: z
      .int()
      .min(1)
      .meta({
        description:
          "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
      })
      .exactOptional(),
  }),
  response: StartModelResponseSchema,
})

export const post20201120ProjectsProjectNameModelsModelVersionStopHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_\-]*/)
      .min(1)
      .max(255),
    modelVersion: z
      .string()
      .regex(/([1-9][0-9]*|latest)/)
      .min(1)
      .max(10),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-client-token': z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  response: StopModelResponseSchema,
})

export const delete20201120TagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string().min(1).max(1011) }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(200),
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
  response: UntagResourceResponseSchema,
})
