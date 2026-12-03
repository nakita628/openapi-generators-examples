import { t } from 'elysia'

export const DatasetTypeSchema = t.String({ pattern: 'train|test', minLength: 1, maxLength: 10 })

export const DateTimeSchema = t.Date()

export const DatasetStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DatasetStatusMessageSchema = t.String()

export const DatasetMetadataSchema = t.Object(
  {
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([DatasetStatusMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information for an Amazon Lookout for Vision dataset. For more information, see <a>DescribeDataset</a> and <a>ProjectDescription</a>.',
  },
)

export const CreateDatasetResponseSchema = t.Object({
  DatasetMetadata: t.Optional(t.Intersect([DatasetMetadataSchema, t.Unknown()])),
})

export const S3BucketNameSchema = t.String({
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 63,
})

export const S3ObjectKeySchema = t.String({
  pattern: "^([a-zA-Z0-9!_.*'()-][/a-zA-Z0-9!_.*'()-]*)?$",
  minLength: 1,
  maxLength: 1024,
})

export const S3ObjectVersionSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const InputS3ObjectSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    Key: t.Intersect([S3ObjectKeySchema, t.Unknown()]),
    VersionId: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
  },
  { description: 'Amazon S3 Location information for an input manifest file. ' },
)

export const DatasetGroundTruthManifestSchema = t.Object(
  { S3Object: t.Optional(t.Intersect([InputS3ObjectSchema, t.Unknown()])) },
  {
    description:
      'Location information about a manifest file. You can use a manifest file to create a dataset.',
  },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ModelVersionSchema = t.String({
  pattern: '([1-9][0-9]*|latest)',
  minLength: 1,
  maxLength: 10,
})

export const ModelArnSchema = t.String()

export const ModelDescriptionMessageSchema = t.String({
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 1,
  maxLength: 500,
})

export const ModelStatusSchema = t.UnionEnum(
  [
    'TRAINING',
    'TRAINED',
    'TRAINING_FAILED',
    'STARTING_HOSTING',
    'HOSTED',
    'HOSTING_FAILED',
    'STOPPING_HOSTING',
    'SYSTEM_UPDATING',
    'DELETING',
  ],
  { default: undefined },
)

export const ModelStatusMessageSchema = t.String()

export const FloatSchema = t.Number({ format: 'float' })

export const ModelPerformanceSchema = t.Object(
  {
    F1Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Recall: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Precision: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Information about the evaluation performance of a trained model. ' },
)

export const ModelMetadataSchema = t.Object(
  {
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ModelDescriptionMessageSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ModelStatusMessageSchema, t.Unknown()])),
    Performance: t.Optional(t.Intersect([ModelPerformanceSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lookout for Vision model.' },
)

export const CreateModelResponseSchema = t.Object({
  ModelMetadata: t.Optional(t.Intersect([ModelMetadataSchema, t.Unknown()])),
})

export const S3KeyPrefixSchema = t.String({
  pattern: "^([a-zA-Z0-9!_.*'()-][/a-zA-Z0-9!_.*'()-]*)?$",
  maxLength: 1024,
})

export const S3LocationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the location of training output or the output of a model packaging job.',
  },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key and value pair that is attached to the specified Amazon Lookout for Vision model.',
  },
)

export const ProjectArnSchema = t.String()

export const ProjectNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
  minLength: 1,
  maxLength: 255,
})

export const ProjectMetadataSchema = t.Object(
  {
    ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Metadata about an Amazon Lookout for Vision project.' },
)

export const CreateProjectResponseSchema = t.Object({
  ProjectMetadata: t.Optional(t.Intersect([ProjectMetadataSchema, t.Unknown()])),
})

export const DeleteDatasetResponseSchema = t.Object({})

export const DeleteModelResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
})

export const DeleteProjectResponseSchema = t.Object({
  ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DatasetImageStatsSchema = t.Object(
  {
    Total: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Labeled: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Normal: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Anomaly: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Statistics about the images in a dataset.' },
)

export const DatasetDescriptionSchema = t.Object(
  {
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([DatasetStatusMessageSchema, t.Unknown()])),
    ImageStats: t.Optional(t.Intersect([DatasetImageStatsSchema, t.Unknown()])),
  },
  {
    description: 'The description for a dataset. For more information, see <a>DescribeDataset</a>.',
  },
)

export const DescribeDatasetResponseSchema = t.Object({
  DatasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])),
})

export const OutputConfigSchema = t.Object(
  { S3Location: t.Intersect([S3LocationSchema, t.Unknown()]) },
  { description: 'The S3 location where Amazon Lookout for Vision saves model training files.' },
)

export const OutputS3ObjectSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    Key: t.Intersect([S3ObjectKeySchema, t.Unknown()]),
  },
  { description: 'The S3 location where Amazon Lookout for Vision saves training output.' },
)

export const KmsKeyIdSchema = t.String({
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export const InferenceUnitsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ModelDescriptionSchema = t.Object(
  {
    ModelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ModelDescriptionMessageSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ModelStatusMessageSchema, t.Unknown()])),
    Performance: t.Optional(t.Intersect([ModelPerformanceSchema, t.Unknown()])),
    OutputConfig: t.Optional(t.Intersect([OutputConfigSchema, t.Unknown()])),
    EvaluationManifest: t.Optional(t.Intersect([OutputS3ObjectSchema, t.Unknown()])),
    EvaluationResult: t.Optional(t.Intersect([OutputS3ObjectSchema, t.Unknown()])),
    EvaluationEndTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    MinInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
    MaxInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lookout for Vision model.' },
)

export const DescribeModelResponseSchema = t.Object({
  ModelDescription: t.Optional(t.Intersect([ModelDescriptionSchema, t.Unknown()])),
})

export const ModelPackagingJobNameSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 64,
})

export const CompilerOptionsSchema = t.String({ pattern: '.*', minLength: 3, maxLength: 1024 })

export const TargetDeviceSchema = t.Literal('jetson_xavier')

export const TargetPlatformOsSchema = t.Literal('LINUX')

export const TargetPlatformArchSchema = t.UnionEnum(['ARM64', 'X86_64'], { default: undefined })

export const TargetPlatformAcceleratorSchema = t.Literal('NVIDIA')

export const TargetPlatformSchema = t.Object(
  {
    Os: t.Intersect([TargetPlatformOsSchema, t.Unknown()]),
    Arch: t.Intersect([TargetPlatformArchSchema, t.Unknown()]),
    Accelerator: t.Optional(t.Intersect([TargetPlatformAcceleratorSchema, t.Unknown()])),
  },
  { description: 'The platform on which a model runs on an AWS IoT Greengrass core device.' },
)

export const ComponentNameSchema = t.String({
  pattern: '[a-zA-Z0-9-_.]+',
  minLength: 1,
  maxLength: 128,
})

export const ComponentVersionSchema = t.String({
  pattern: '^([0-9]{1,6})\\.([0-9]{1,6})\\.([0-9]{1,6})$',
  minLength: 1,
  maxLength: 64,
})

export const ComponentDescriptionSchema = t.String({
  pattern: "[a-zA-Z0-9-_. ()':,;?]+",
  minLength: 1,
  maxLength: 256,
})

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const GreengrassConfigurationSchema = t.Object(
  {
    CompilerOptions: t.Optional(t.Intersect([CompilerOptionsSchema, t.Unknown()])),
    TargetDevice: t.Optional(t.Intersect([TargetDeviceSchema, t.Unknown()])),
    TargetPlatform: t.Optional(t.Intersect([TargetPlatformSchema, t.Unknown()])),
    S3OutputLocation: t.Intersect([S3LocationSchema, t.Unknown()]),
    ComponentName: t.Intersect([ComponentNameSchema, t.Unknown()]),
    ComponentVersion: t.Optional(t.Intersect([ComponentVersionSchema, t.Unknown()])),
    ComponentDescription: t.Optional(t.Intersect([ComponentDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Configuration information for the AWS IoT Greengrass component created in a model packaging job. For more information, see <a>StartModelPackagingJob</a>. </p> <note> <p>You can't specify a component with the same <code>ComponentName</code> and <code>Componentversion</code> as an existing component with the same component name and component version.</p> </note>",
  },
)

export const ModelPackagingConfigurationSchema = t.Object(
  { Greengrass: t.Intersect([GreengrassConfigurationSchema, t.Unknown()]) },
  {
    description:
      ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
  },
)

export const ModelPackagingJobDescriptionSchema = t.String({
  pattern: "[a-zA-Z0-9-_. ()':,;?]+",
  minLength: 1,
  maxLength: 256,
})

export const ModelPackagingMethodSchema = t.String({
  pattern: '^[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 32,
})

export const ComponentVersionArnSchema = t.String({
  pattern: 'arn:[^:]*:greengrass:[^:]*:aws:components:[^:]+',
})

export const GreengrassOutputDetailsSchema = t.Object(
  {
    ComponentVersionArn: t.Optional(t.Intersect([ComponentVersionArnSchema, t.Unknown()])),
    ComponentName: t.Optional(t.Intersect([ComponentNameSchema, t.Unknown()])),
    ComponentVersion: t.Optional(t.Intersect([ComponentVersionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the AWS IoT Greengrass component created by a model packaging job. ',
  },
)

export const ModelPackagingOutputDetailsSchema = t.Object(
  { Greengrass: t.Optional(t.Intersect([GreengrassOutputDetailsSchema, t.Unknown()])) },
  { description: ' Information about the output from a model packaging job. ' },
)

export const ModelPackagingJobStatusSchema = t.UnionEnum(
  ['CREATED', 'RUNNING', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const ModelPackagingStatusMessageSchema = t.String()

export const ModelPackagingDescriptionSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([ModelPackagingJobNameSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
    ModelPackagingConfiguration: t.Optional(
      t.Intersect([ModelPackagingConfigurationSchema, t.Unknown()]),
    ),
    ModelPackagingJobDescription: t.Optional(
      t.Intersect([ModelPackagingJobDescriptionSchema, t.Unknown()]),
    ),
    ModelPackagingMethod: t.Optional(t.Intersect([ModelPackagingMethodSchema, t.Unknown()])),
    ModelPackagingOutputDetails: t.Optional(
      t.Intersect([ModelPackagingOutputDetailsSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([ModelPackagingJobStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ModelPackagingStatusMessageSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a model packaging job. For more information, see <a>DescribeModelPackagingJob</a>. ',
  },
)

export const DescribeModelPackagingJobResponseSchema = t.Object({
  ModelPackagingDescription: t.Optional(
    t.Intersect([ModelPackagingDescriptionSchema, t.Unknown()]),
  ),
})

export const DatasetMetadataListSchema = t.Array(DatasetMetadataSchema)

export const ProjectDescriptionSchema = t.Object(
  {
    ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Datasets: t.Optional(t.Intersect([DatasetMetadataListSchema, t.Unknown()])),
  },
  {
    description:
      'Describe an Amazon Lookout for Vision project. For more information, see <a>DescribeProject</a>.',
  },
)

export const DescribeProjectResponseSchema = t.Object({
  ProjectDescription: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
})

export const ImageSourceTypeSchema = t.String({ pattern: 'direct' })

export const ImageSourceSchema = t.Object(
  { Type: t.Optional(t.Intersect([ImageSourceTypeSchema, t.Unknown()])) },
  { description: 'The source for an image.' },
)

export const BooleanSchema = t.Boolean()

export const AnomalyNameSchema = t.String({ pattern: '[a-zA-Z0-9]*', minLength: 1, maxLength: 256 })

export const ColorSchema = t.String({ pattern: '\\#[a-zA-Z0-9]{6}', minLength: 7, maxLength: 7 })

export const PixelAnomalySchema = t.Object(
  {
    TotalPercentageArea: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Color: t.Optional(t.Intersect([ColorSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the pixels in an anomaly mask. For more information, see <a>Anomaly</a>. <code>PixelAnomaly</code> is only returned by image segmentation models.',
  },
)

export const AnomalySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AnomalyNameSchema, t.Unknown()])),
    PixelAnomaly: t.Optional(t.Intersect([PixelAnomalySchema, t.Unknown()])),
  },
  {
    description:
      'Information about an anomaly type found on an image by an image segmentation model. For more information, see <a>DetectAnomalies</a>.',
  },
)

export const AnomalyListSchema = t.Array(AnomalySchema)

export const AnomalyMaskSchema = t.String({ minLength: 1, maxLength: 5242880 })

export const DetectAnomalyResultSchema = t.Object(
  {
    Source: t.Optional(t.Intersect([ImageSourceSchema, t.Unknown()])),
    IsAnomalous: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Anomalies: t.Optional(t.Intersect([AnomalyListSchema, t.Unknown()])),
    AnomalyMask: t.Optional(t.Intersect([AnomalyMaskSchema, t.Unknown()])),
  },
  {
    description:
      "The prediction results from a call to <a>DetectAnomalies</a>. <code>DetectAnomalyResult</code> includes classification information for the prediction (<code>IsAnomalous</code> and <code>Confidence</code>). If the model you use is an image segementation model, <code>DetectAnomalyResult</code> also includes segmentation information (<code>Anomalies</code> and <code>AnomalyMask</code>). Classification information is calculated separately from segmentation information and you shouldn't assume a relationship between them.",
  },
)

export const DetectAnomaliesResponseSchema = t.Object({
  DetectAnomalyResult: t.Optional(t.Intersect([DetectAnomalyResultSchema, t.Unknown()])),
})

export const DatasetEntrySchema = t.String({ pattern: '^\\{.*\\}$', minLength: 2, maxLength: 8192 })

export const DatasetEntryListSchema = t.Array(DatasetEntrySchema)

export const PaginationTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  maxLength: 2048,
})

export const ListDatasetEntriesResponseSchema = t.Object({
  DatasetEntries: t.Optional(t.Intersect([DatasetEntryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ModelPackagingJobMetadataSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([ModelPackagingJobNameSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
    ModelPackagingJobDescription: t.Optional(
      t.Intersect([ModelPackagingJobDescriptionSchema, t.Unknown()]),
    ),
    ModelPackagingMethod: t.Optional(t.Intersect([ModelPackagingMethodSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelPackagingJobStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ModelPackagingStatusMessageSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      ' Metadata for a model packaging job. For more information, see <a>ListModelPackagingJobs</a>. ',
  },
)

export const ModelPackagingJobsListSchema = t.Array(ModelPackagingJobMetadataSchema)

export const ListModelPackagingJobsResponseSchema = t.Object({
  ModelPackagingJobs: t.Optional(t.Intersect([ModelPackagingJobsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ModelMetadataListSchema = t.Array(ModelMetadataSchema)

export const ListModelsResponseSchema = t.Object({
  Models: t.Optional(t.Intersect([ModelMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ProjectMetadataListSchema = t.Array(ProjectMetadataSchema)

export const ListProjectsResponseSchema = t.Object({
  Projects: t.Optional(t.Intersect([ProjectMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ModelHostingStatusSchema = t.UnionEnum(
  ['STARTING_HOSTING', 'HOSTED', 'HOSTING_FAILED', 'STOPPING_HOSTING', 'SYSTEM_UPDATING'],
  { default: undefined },
)

export const StartModelResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([ModelHostingStatusSchema, t.Unknown()])),
})

export const StartModelPackagingJobResponseSchema = t.Object({
  JobName: t.Optional(t.Intersect([ModelPackagingJobNameSchema, t.Unknown()])),
})

export const StopModelResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([ModelHostingStatusSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateDatasetEntriesResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
})

export const AnomalyClassFilterSchema = t.String({
  pattern: '(normal|anomaly)',
  minLength: 1,
  maxLength: 10,
})

export const ClientTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const ContentTypeSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const DatasetSourceSchema = t.Object(
  { GroundTruthManifest: t.Optional(t.Intersect([DatasetGroundTruthManifestSchema, t.Unknown()])) },
  {
    description:
      'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
  },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    DatasetType: t.Intersect([DatasetTypeSchema, t.Unknown()]),
    DatasetSource: t.Optional(t.Intersect([DatasetSourceSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateModelRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ModelDescriptionMessageSchema, t.Unknown()])),
    OutputConfig: t.Intersect([OutputConfigSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelRequest' },
)

export const CreateProjectRequestSchema = t.Object(
  { ProjectName: t.Intersect([ProjectNameSchema, t.Unknown()]) },
  { title: 'CreateProjectRequest' },
)

export const DatasetChangesSchema = t.String({ minLength: 1, maxLength: 10485760 })

export const DeleteDatasetRequestSchema = t.Object({}, { title: 'DeleteDatasetRequest' })

export const ModelVersionNoLatestSchema = t.String({
  pattern: '([1-9][0-9]*)',
  minLength: 1,
  maxLength: 10,
})

export const DeleteModelRequestSchema = t.Object({}, { title: 'DeleteModelRequest' })

export const DeleteProjectRequestSchema = t.Object({}, { title: 'DeleteProjectRequest' })

export const DescribeDatasetRequestSchema = t.Object({}, { title: 'DescribeDatasetRequest' })

export const DescribeModelPackagingJobRequestSchema = t.Object(
  {},
  { title: 'DescribeModelPackagingJobRequest' },
)

export const DescribeModelRequestSchema = t.Object({}, { title: 'DescribeModelRequest' })

export const DescribeProjectRequestSchema = t.Object({}, { title: 'DescribeProjectRequest' })

export const StreamSchema = t.String()

export const DetectAnomaliesRequestSchema = t.Object(
  { Body: t.Intersect([StreamSchema, t.Unknown()]) },
  { title: 'DetectAnomaliesRequest' },
)

export const IsLabeledSchema = t.Boolean()

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const QueryStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const ListDatasetEntriesRequestSchema = t.Object({}, { title: 'ListDatasetEntriesRequest' })

export const ListModelPackagingJobsRequestSchema = t.Object(
  {},
  { title: 'ListModelPackagingJobsRequest' },
)

export const ListModelsRequestSchema = t.Object({}, { title: 'ListModelsRequest' })

export const ListProjectsRequestSchema = t.Object({}, { title: 'ListProjectsRequest' })

export const TagArnSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StartModelPackagingJobRequestSchema = t.Object(
  {
    ModelVersion: t.Intersect([ModelVersionSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([ModelPackagingJobNameSchema, t.Unknown()])),
    Configuration: t.Intersect([ModelPackagingConfigurationSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ModelPackagingJobDescriptionSchema, t.Unknown()])),
  },
  { title: 'StartModelPackagingJobRequest' },
)

export const StartModelRequestSchema = t.Object(
  {
    MinInferenceUnits: t.Intersect([InferenceUnitsSchema, t.Unknown()]),
    MaxInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
  },
  { title: 'StartModelRequest' },
)

export const StopModelRequestSchema = t.Object({}, { title: 'StopModelRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDatasetEntriesRequestSchema = t.Object(
  { Changes: t.Intersect([DatasetChangesSchema, t.Unknown()]) },
  { title: 'UpdateDatasetEntriesRequest' },
)
