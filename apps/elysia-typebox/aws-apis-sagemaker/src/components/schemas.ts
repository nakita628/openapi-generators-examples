import { t } from 'elysia'

export const AssociationEntityArnSchema = t.String({
  pattern:
    'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:(experiment|experiment-trial-component|artifact|action|context)/.*',
  maxLength: 256,
})

export const AddAssociationResponseSchema = t.Object({
  SourceArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
  DestinationArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
})

export const AssociationEdgeTypeSchema = t.UnionEnum(
  ['ContributedTo', 'AssociatedWith', 'DerivedFrom', 'Produced'],
  { default: undefined },
)

export const AddAssociationRequestSchema = t.Object(
  {
    SourceArn: t.Intersect([AssociationEntityArnSchema, t.Unknown()]),
    DestinationArn: t.Intersect([AssociationEntityArnSchema, t.Unknown()]),
    AssociationType: t.Optional(t.Intersect([AssociationEdgeTypeSchema, t.Unknown()])),
  },
  { title: 'AddAssociationRequest' },
)

export const ResourceNotFoundSchema = t.Unknown()

export const ResourceLimitExceededSchema = t.Unknown()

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
      '<p>A tag object that consists of a key and an optional value, used to manage metadata for SageMaker Amazon Web Services resources.</p> <p>You can add tags to notebook instances, training jobs, hyperparameter tuning jobs, batch transform jobs, models, labeling jobs, work teams, endpoint configurations, and endpoints. For more information on adding tags to SageMaker resources, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AddTags.html">AddTags</a>.</p> <p>For more information on adding metadata to your Amazon Web Services resources with tagging, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>. For advice on best practices for managing Amazon Web Services resources with tagging, see <a href="https://d1.awsstatic.com/whitepapers/aws-tagging-best-practices.pdf">Tagging Best Practices: Implement an Effective Amazon Web Services Resource Tagging Strategy</a>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const AddTagsOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({
  pattern: 'arn:aws[a-z-]*:sagemaker:[a-z0-9-]*:[0-9]{12}:.+',
  maxLength: 256,
})

export const AddTagsInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsInput' },
)

export const TrialComponentArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment-trial-component/.*',
  maxLength: 256,
})

export const TrialArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment-trial/.*',
  maxLength: 256,
})

export const AssociateTrialComponentResponseSchema = t.Object({
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
})

export const ExperimentEntityNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,119}',
  minLength: 1,
  maxLength: 120,
})

export const AssociateTrialComponentRequestSchema = t.Object(
  {
    TrialComponentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
  },
  { title: 'AssociateTrialComponentRequest' },
)

export const EntityNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const ModelPackageVersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ModelPackageArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-package/.*',
  minLength: 1,
  maxLength: 2048,
})

export const EntityDescriptionSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*',
  maxLength: 1024,
})

export const CreationTimeSchema = t.Date()

export const ContainerHostnameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const ContainerImageSchema = t.String({ pattern: '[\\S]+', maxLength: 255 })

export const ImageDigestSchema = t.String({
  pattern: '^[Ss][Hh][Aa]256:[0-9a-fA-F]{64}$',
  maxLength: 72,
})

export const UrlSchema = t.String({ pattern: '^(https|s3)://([^/]+)/?(.*)$', maxLength: 1024 })

export const ProductIdSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  maxLength: 256,
})

export const EnvironmentValueSchema = t.String({ pattern: '[\\S\\s]*', maxLength: 1024 })

export const EnvironmentMapSchema = t.Record(t.String(), EnvironmentValueSchema, {
  maxProperties: 16,
})

export const DataInputConfigSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 1024,
})

export const ModelInputSchema = t.Object(
  { DataInputConfig: t.Intersect([DataInputConfigSchema, t.Unknown()]) },
  { description: 'Input object for the model.' },
)

export const StringSchema = t.String()

export const ModelPackageFrameworkVersionSchema = t.String({
  pattern: '[0-9]\\.[A-Za-z0-9.-]+',
  minLength: 3,
  maxLength: 10,
})

export const ModelPackageContainerDefinitionSchema = t.Object(
  {
    ContainerHostname: t.Optional(t.Intersect([ContainerHostnameSchema, t.Unknown()])),
    Image: t.Intersect([ContainerImageSchema, t.Unknown()]),
    ImageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    ModelDataUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([ProductIdSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentMapSchema, t.Unknown()])),
    ModelInput: t.Optional(t.Intersect([ModelInputSchema, t.Unknown()])),
    Framework: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FrameworkVersion: t.Optional(t.Intersect([ModelPackageFrameworkVersionSchema, t.Unknown()])),
    NearestModelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the Docker container for the model package.' },
)

export const ModelPackageContainerDefinitionListSchema = t.Array(
  ModelPackageContainerDefinitionSchema,
  { minItems: 1, maxItems: 15 },
)

export const TransformInstanceTypeSchema = t.UnionEnum(
  [
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
  ],
  { default: undefined },
)

export const TransformInstanceTypesSchema = t.Array(TransformInstanceTypeSchema, { minItems: 1 })

export const ProductionVariantInstanceTypeSchema = t.UnionEnum(
  [
    'ml.t2.medium',
    'ml.t2.large',
    'ml.t2.xlarge',
    'ml.t2.2xlarge',
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.m5d.large',
    'ml.m5d.xlarge',
    'ml.m5d.2xlarge',
    'ml.m5d.4xlarge',
    'ml.m5d.12xlarge',
    'ml.m5d.24xlarge',
    'ml.c4.large',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.c5.large',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.c5d.large',
    'ml.c5d.xlarge',
    'ml.c5d.2xlarge',
    'ml.c5d.4xlarge',
    'ml.c5d.9xlarge',
    'ml.c5d.18xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
    'ml.r5.large',
    'ml.r5.xlarge',
    'ml.r5.2xlarge',
    'ml.r5.4xlarge',
    'ml.r5.12xlarge',
    'ml.r5.24xlarge',
    'ml.r5d.large',
    'ml.r5d.xlarge',
    'ml.r5d.2xlarge',
    'ml.r5d.4xlarge',
    'ml.r5d.12xlarge',
    'ml.r5d.24xlarge',
    'ml.inf1.xlarge',
    'ml.inf1.2xlarge',
    'ml.inf1.6xlarge',
    'ml.inf1.24xlarge',
    'ml.c6i.large',
    'ml.c6i.xlarge',
    'ml.c6i.2xlarge',
    'ml.c6i.4xlarge',
    'ml.c6i.8xlarge',
    'ml.c6i.12xlarge',
    'ml.c6i.16xlarge',
    'ml.c6i.24xlarge',
    'ml.c6i.32xlarge',
    'ml.g5.xlarge',
    'ml.g5.2xlarge',
    'ml.g5.4xlarge',
    'ml.g5.8xlarge',
    'ml.g5.12xlarge',
    'ml.g5.16xlarge',
    'ml.g5.24xlarge',
    'ml.g5.48xlarge',
    'ml.p4d.24xlarge',
    'ml.c7g.large',
    'ml.c7g.xlarge',
    'ml.c7g.2xlarge',
    'ml.c7g.4xlarge',
    'ml.c7g.8xlarge',
    'ml.c7g.12xlarge',
    'ml.c7g.16xlarge',
    'ml.m6g.large',
    'ml.m6g.xlarge',
    'ml.m6g.2xlarge',
    'ml.m6g.4xlarge',
    'ml.m6g.8xlarge',
    'ml.m6g.12xlarge',
    'ml.m6g.16xlarge',
    'ml.m6gd.large',
    'ml.m6gd.xlarge',
    'ml.m6gd.2xlarge',
    'ml.m6gd.4xlarge',
    'ml.m6gd.8xlarge',
    'ml.m6gd.12xlarge',
    'ml.m6gd.16xlarge',
    'ml.c6g.large',
    'ml.c6g.xlarge',
    'ml.c6g.2xlarge',
    'ml.c6g.4xlarge',
    'ml.c6g.8xlarge',
    'ml.c6g.12xlarge',
    'ml.c6g.16xlarge',
    'ml.c6gd.large',
    'ml.c6gd.xlarge',
    'ml.c6gd.2xlarge',
    'ml.c6gd.4xlarge',
    'ml.c6gd.8xlarge',
    'ml.c6gd.12xlarge',
    'ml.c6gd.16xlarge',
    'ml.c6gn.large',
    'ml.c6gn.xlarge',
    'ml.c6gn.2xlarge',
    'ml.c6gn.4xlarge',
    'ml.c6gn.8xlarge',
    'ml.c6gn.12xlarge',
    'ml.c6gn.16xlarge',
    'ml.r6g.large',
    'ml.r6g.xlarge',
    'ml.r6g.2xlarge',
    'ml.r6g.4xlarge',
    'ml.r6g.8xlarge',
    'ml.r6g.12xlarge',
    'ml.r6g.16xlarge',
    'ml.r6gd.large',
    'ml.r6gd.xlarge',
    'ml.r6gd.2xlarge',
    'ml.r6gd.4xlarge',
    'ml.r6gd.8xlarge',
    'ml.r6gd.12xlarge',
    'ml.r6gd.16xlarge',
    'ml.p4de.24xlarge',
  ],
  { default: undefined },
)

export const RealtimeInferenceInstanceTypesSchema = t.Array(ProductionVariantInstanceTypeSchema)

export const ContentTypeSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ContentTypesSchema = t.Array(ContentTypeSchema)

export const ResponseMIMETypeSchema = t.String({ pattern: '^[-\\w]+\\/.+$', maxLength: 1024 })

export const ResponseMIMETypesSchema = t.Array(ResponseMIMETypeSchema)

export const InferenceSpecificationSchema = t.Object(
  {
    Containers: t.Intersect([ModelPackageContainerDefinitionListSchema, t.Unknown()]),
    SupportedTransformInstanceTypes: t.Optional(
      t.Intersect([TransformInstanceTypesSchema, t.Unknown()]),
    ),
    SupportedRealtimeInferenceInstanceTypes: t.Optional(
      t.Intersect([RealtimeInferenceInstanceTypesSchema, t.Unknown()]),
    ),
    SupportedContentTypes: t.Intersect([ContentTypesSchema, t.Unknown()]),
    SupportedResponseMIMETypes: t.Intersect([ResponseMIMETypesSchema, t.Unknown()]),
  },
  { description: 'Defines how to perform inference generation after a training job is run.' },
)

export const ModelPackageStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Completed', 'Failed', 'Deleting'],
  { default: undefined },
)

export const ModelApprovalStatusSchema = t.UnionEnum(
  ['Approved', 'Rejected', 'PendingManualApproval'],
  { default: undefined },
)

export const BatchDescribeModelPackageSummarySchema = t.Object(
  {
    ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelPackageVersion: t.Optional(t.Intersect([ModelPackageVersionSchema, t.Unknown()])),
    ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
    ModelPackageDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    InferenceSpecification: InferenceSpecificationSchema,
    ModelPackageStatus: t.Intersect([ModelPackageStatusSchema, t.Unknown()]),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about the model package.' },
)

export const ModelPackageSummariesSchema = t.Record(
  t.String(),
  BatchDescribeModelPackageSummarySchema,
)

export const BatchDescribeModelPackageErrorSchema = t.Object(
  {
    ErrorCode: t.Intersect([StringSchema, t.Unknown()]),
    ErrorResponse: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The error code and error description associated with the resource.' },
)

export const BatchDescribeModelPackageErrorMapSchema = t.Record(
  t.String(),
  BatchDescribeModelPackageErrorSchema,
)

export const BatchDescribeModelPackageOutputSchema = t.Object({
  ModelPackageSummaries: t.Optional(t.Intersect([ModelPackageSummariesSchema, t.Unknown()])),
  BatchDescribeModelPackageErrorMap: t.Optional(
    t.Intersect([BatchDescribeModelPackageErrorMapSchema, t.Unknown()]),
  ),
})

export const ModelPackageArnListSchema = t.Array(ModelPackageArnSchema, {
  minItems: 1,
  maxItems: 100,
})

export const BatchDescribeModelPackageInputSchema = t.Object(
  { ModelPackageArnList: t.Intersect([ModelPackageArnListSchema, t.Unknown()]) },
  { title: 'BatchDescribeModelPackageInput' },
)

export const ActionArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:action/.*',
  maxLength: 256,
})

export const CreateActionResponseSchema = t.Object({
  ActionArn: t.Optional(t.Intersect([ActionArnSchema, t.Unknown()])),
})

export const String2048Schema = t.String({ maxLength: 2048 })

export const String256Schema = t.String({ maxLength: 256 })

export const ActionSourceSchema = t.Object(
  {
    SourceUri: t.Intersect([String2048Schema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    SourceId: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  },
  { description: 'A structure describing the source of an action.' },
)

export const ExperimentDescriptionSchema = t.String({ pattern: '.*', maxLength: 3072 })

export const ActionStatusSchema = t.UnionEnum(
  ['Unknown', 'InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const StringParameterValueSchema = t.String({ pattern: '.*', maxLength: 256 })

export const LineageEntityParametersSchema = t.Record(t.String(), StringParameterValueSchema, {
  maxProperties: 30,
})

export const MetadataPropertyValueSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const MetadataPropertiesSchema = t.Object(
  {
    CommitId: t.Optional(t.Intersect([MetadataPropertyValueSchema, t.Unknown()])),
    Repository: t.Optional(t.Intersect([MetadataPropertyValueSchema, t.Unknown()])),
    GeneratedBy: t.Optional(t.Intersect([MetadataPropertyValueSchema, t.Unknown()])),
    ProjectId: t.Optional(t.Intersect([MetadataPropertyValueSchema, t.Unknown()])),
  },
  { description: 'Metadata properties of the tracking entity, trial, or trial component.' },
)

export const CreateActionRequestSchema = t.Object(
  {
    ActionName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    Source: t.Intersect([ActionSourceSchema, t.Unknown()]),
    ActionType: t.Intersect([String256Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateActionRequest' },
)

export const AlgorithmArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:algorithm/.*',
  minLength: 1,
  maxLength: 2048,
})

export const CreateAlgorithmOutputSchema = t.Object({
  AlgorithmArn: t.Intersect([AlgorithmArnSchema, t.Unknown()]),
})

export const ParameterNameSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*',
  maxLength: 256,
})

export const ParameterTypeSchema = t.UnionEnum(
  ['Integer', 'Continuous', 'Categorical', 'FreeText'],
  { default: undefined },
)

export const ParameterValueSchema = t.String({ pattern: '.*', maxLength: 256 })

export const IntegerParameterRangeSpecificationSchema = t.Object(
  {
    MinValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    MaxValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
  },
  { description: 'Defines the possible values for an integer hyperparameter.' },
)

export const ContinuousParameterRangeSpecificationSchema = t.Object(
  {
    MinValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    MaxValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
  },
  { description: 'Defines the possible values for a continuous hyperparameter.' },
)

export const ParameterValuesSchema = t.Array(ParameterValueSchema, { minItems: 1, maxItems: 30 })

export const CategoricalParameterRangeSpecificationSchema = t.Object(
  { Values: t.Intersect([ParameterValuesSchema, t.Unknown()]) },
  { description: 'Defines the possible values for a categorical hyperparameter.' },
)

export const ParameterRangeSchema = t.Object(
  {
    IntegerParameterRangeSpecification: t.Optional(
      t.Intersect([IntegerParameterRangeSpecificationSchema, t.Unknown()]),
    ),
    ContinuousParameterRangeSpecification: t.Optional(
      t.Intersect([ContinuousParameterRangeSpecificationSchema, t.Unknown()]),
    ),
    CategoricalParameterRangeSpecification: t.Optional(
      t.Intersect([CategoricalParameterRangeSpecificationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Defines the possible values for categorical, continuous, and integer hyperparameters to be used by an algorithm.',
  },
)

export const BooleanSchema = t.Boolean()

export const HyperParameterValueSchema = t.String({ pattern: '.*', maxLength: 2500 })

export const HyperParameterSpecificationSchema = t.Object(
  {
    Name: t.Intersect([ParameterNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Type: t.Intersect([ParameterTypeSchema, t.Unknown()]),
    Range: t.Optional(t.Intersect([ParameterRangeSchema, t.Unknown()])),
    IsTunable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IsRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([HyperParameterValueSchema, t.Unknown()])),
  },
  { description: 'Defines a hyperparameter to be used by an algorithm.' },
)

export const HyperParameterSpecificationsSchema = t.Array(HyperParameterSpecificationSchema, {
  minItems: 0,
  maxItems: 100,
})

export const TrainingInstanceTypeSchema = t.UnionEnum(
  [
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.p3dn.24xlarge',
    'ml.p4d.24xlarge',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.c5n.xlarge',
    'ml.c5n.2xlarge',
    'ml.c5n.4xlarge',
    'ml.c5n.9xlarge',
    'ml.c5n.18xlarge',
    'ml.g5.xlarge',
    'ml.g5.2xlarge',
    'ml.g5.4xlarge',
    'ml.g5.8xlarge',
    'ml.g5.16xlarge',
    'ml.g5.12xlarge',
    'ml.g5.24xlarge',
    'ml.g5.48xlarge',
    'ml.trn1.2xlarge',
    'ml.trn1.32xlarge',
  ],
  { default: undefined },
)

export const TrainingInstanceTypesSchema = t.Array(TrainingInstanceTypeSchema)

export const MetricNameSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 255 })

export const MetricRegexSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 500 })

export const MetricDefinitionSchema = t.Object(
  {
    Name: t.Intersect([MetricNameSchema, t.Unknown()]),
    Regex: t.Intersect([MetricRegexSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a metric that the training algorithm writes to <code>stderr</code> or <code>stdout</code>. You can view these logs to understand how your training job performs and check for any errors encountered during training. SageMaker hyperparameter tuning captures all defined metrics. Specify one of the defined metrics to use as an objective metric using the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTrainingJobDefinition.html#sagemaker-Type-HyperParameterTrainingJobDefinition-TuningObjective">TuningObjective</a> parameter in the <code>HyperParameterTrainingJobDefinition</code> API to evaluate job performance during hyperparameter tuning.',
  },
)

export const MetricDefinitionListSchema = t.Array(MetricDefinitionSchema, {
  minItems: 0,
  maxItems: 40,
})

export const ChannelNameSchema = t.String({
  pattern: '[A-Za-z0-9\\.\\-_]+',
  minLength: 1,
  maxLength: 64,
})

export const CompressionTypeSchema = t.UnionEnum(['None', 'Gzip'], { default: undefined })

export const CompressionTypesSchema = t.Array(CompressionTypeSchema)

export const TrainingInputModeSchema = t.UnionEnum(['Pipe', 'File', 'FastFile'], {
  description:
    '<p>The training input mode that the algorithm supports. For more information about input modes, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html">Algorithms</a>.</p> <p> <b>Pipe mode</b> </p> <p>If an algorithm supports <code>Pipe</code> mode, Amazon SageMaker streams data directly from Amazon S3 to the container.</p> <p> <b>File mode</b> </p> <p>If an algorithm supports <code>File</code> mode, SageMaker downloads the training data from S3 to the provisioned ML storage volume, and mounts the directory to the Docker volume for the training container.</p> <p>You must provision the ML storage volume with sufficient capacity to accommodate the data downloaded from S3. In addition to the training data, the ML storage volume also stores the output model. The algorithm container uses the ML storage volume to also store intermediate information, if any.</p> <p>For distributed algorithms, training data is distributed uniformly. Your training duration is predictable if the input data objects sizes are approximately the same. SageMaker does not split the files any further for model training. If the object sizes are skewed, training won\'t be optimal as the data distribution is also skewed when one host in a training cluster is overloaded, thus becoming a bottleneck in training.</p> <p> <b>FastFile mode</b> </p> <p>If an algorithm supports <code>FastFile</code> mode, SageMaker streams data directly from S3 to the container with no code changes, and provides file system access to the data. Users can author their training script to interact with these files as if they were stored on disk.</p> <p> <code>FastFile</code> mode works best when the data is read sequentially. Augmented manifest files aren\'t supported. The startup time is lower when there are fewer files in the S3 bucket provided.</p>',
  default: undefined,
})

export const InputModesSchema = t.Array(TrainingInputModeSchema, { minItems: 1 })

export const ChannelSpecificationSchema = t.Object(
  {
    Name: t.Intersect([ChannelNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    IsRequired: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SupportedContentTypes: t.Intersect([ContentTypesSchema, t.Unknown()]),
    SupportedCompressionTypes: t.Optional(t.Intersect([CompressionTypesSchema, t.Unknown()])),
    SupportedInputModes: t.Intersect([InputModesSchema, t.Unknown()]),
  },
  { description: 'Defines a named input source, called a channel, to be used by an algorithm.' },
)

export const ChannelSpecificationsSchema = t.Array(ChannelSpecificationSchema, {
  minItems: 1,
  maxItems: 8,
})

export const HyperParameterTuningJobObjectiveTypeSchema = t.UnionEnum(['Maximize', 'Minimize'], {
  default: undefined,
})

export const HyperParameterTuningJobObjectiveSchema = t.Object(
  {
    Type: t.Intersect([HyperParameterTuningJobObjectiveTypeSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the objective metric for a hyperparameter tuning job. Hyperparameter tuning uses the value of this metric to evaluate the training jobs it launches, and returns the training job that results in either the highest or lowest value for this metric, depending on the value you specify for the <code>Type</code> parameter.',
  },
)

export const HyperParameterTuningJobObjectivesSchema = t.Array(
  HyperParameterTuningJobObjectiveSchema,
)

export const TrainingSpecificationSchema = t.Object(
  {
    TrainingImage: t.Intersect([ContainerImageSchema, t.Unknown()]),
    TrainingImageDigest: t.Optional(t.Intersect([ImageDigestSchema, t.Unknown()])),
    SupportedHyperParameters: t.Optional(
      t.Intersect([HyperParameterSpecificationsSchema, t.Unknown()]),
    ),
    SupportedTrainingInstanceTypes: t.Intersect([TrainingInstanceTypesSchema, t.Unknown()]),
    SupportsDistributedTraining: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MetricDefinitions: t.Optional(t.Intersect([MetricDefinitionListSchema, t.Unknown()])),
    TrainingChannels: t.Intersect([ChannelSpecificationsSchema, t.Unknown()]),
    SupportedTuningJobObjectiveMetrics: t.Optional(
      t.Intersect([HyperParameterTuningJobObjectivesSchema, t.Unknown()]),
    ),
  },
  { description: 'Defines how the algorithm is used for a training job.' },
)

export const RoleArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const HyperParametersSchema = t.Record(t.String(), HyperParameterValueSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const S3DataTypeSchema = t.UnionEnum(['ManifestFile', 'S3Prefix', 'AugmentedManifestFile'], {
  default: undefined,
})

export const S3UriSchema = t.String({ pattern: '^(https|s3)://([^/]+)/?(.*)$', maxLength: 1024 })

export const S3DataDistributionSchema = t.UnionEnum(['FullyReplicated', 'ShardedByS3Key'], {
  default: undefined,
})

export const AttributeNameSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 256 })

export const AttributeNamesSchema = t.Array(AttributeNameSchema, { maxItems: 16 })

export const InstanceGroupNameSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 64 })

export const InstanceGroupNamesSchema = t.Array(InstanceGroupNameSchema, { maxItems: 5 })

export const S3DataSourceSchema = t.Object(
  {
    S3DataType: t.Intersect([S3DataTypeSchema, t.Unknown()]),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    S3DataDistributionType: t.Optional(t.Intersect([S3DataDistributionSchema, t.Unknown()])),
    AttributeNames: t.Optional(t.Intersect([AttributeNamesSchema, t.Unknown()])),
    InstanceGroupNames: t.Optional(t.Intersect([InstanceGroupNamesSchema, t.Unknown()])),
  },
  { description: 'Describes the S3 data source.' },
)

export const FileSystemIdSchema = t.String({ pattern: '.*', minLength: 11 })

export const FileSystemAccessModeSchema = t.UnionEnum(['rw', 'ro'], { default: undefined })

export const FileSystemTypeSchema = t.UnionEnum(['EFS', 'FSxLustre'], { default: undefined })

export const DirectoryPathSchema = t.String({ pattern: '.*', maxLength: 4096 })

export const FileSystemDataSourceSchema = t.Object(
  {
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    FileSystemAccessMode: t.Intersect([FileSystemAccessModeSchema, t.Unknown()]),
    FileSystemType: t.Intersect([FileSystemTypeSchema, t.Unknown()]),
    DirectoryPath: t.Intersect([DirectoryPathSchema, t.Unknown()]),
  },
  { description: 'Specifies a file system data source for a channel.' },
)

export const DataSourceSchema = t.Object(
  {
    S3DataSource: t.Optional(t.Intersect([S3DataSourceSchema, t.Unknown()])),
    FileSystemDataSource: t.Optional(t.Intersect([FileSystemDataSourceSchema, t.Unknown()])),
  },
  { description: 'Describes the location of the channel data.' },
)

export const RecordWrapperSchema = t.UnionEnum(['None', 'RecordIO'], { default: undefined })

export const SeedSchema = t.Integer({ maximum: 9007199254740991 })

export const ShuffleConfigSchema = t.Object(
  { Seed: t.Intersect([SeedSchema, t.Unknown()]) },
  {
    description:
      '<p>A configuration for a shuffle option for input data in a channel. If you use <code>S3Prefix</code> for <code>S3DataType</code>, the results of the S3 key prefix matches are shuffled. If you use <code>ManifestFile</code>, the order of the S3 object references in the <code>ManifestFile</code> is shuffled. If you use <code>AugmentedManifestFile</code>, the order of the JSON lines in the <code>AugmentedManifestFile</code> is shuffled. The shuffling order is determined using the <code>Seed</code> value.</p> <p>For Pipe input mode, when <code>ShuffleConfig</code> is specified shuffling is done at the start of every epoch. With large datasets, this ensures that the order of the training data is different for each epoch, and it helps reduce bias and possible overfitting. In a multi-node training job when <code>ShuffleConfig</code> is combined with <code>S3DataDistributionType</code> of <code>ShardedByS3Key</code>, the data is shuffled across nodes so that the content sent to a particular node on the first epoch might be sent to a different node on the second epoch.</p>',
  },
)

export const ChannelSchema = t.Object(
  {
    ChannelName: t.Intersect([ChannelNameSchema, t.Unknown()]),
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    RecordWrapperType: t.Optional(t.Intersect([RecordWrapperSchema, t.Unknown()])),
    InputMode: t.Optional(t.Intersect([TrainingInputModeSchema, t.Unknown()])),
    ShuffleConfig: t.Optional(t.Intersect([ShuffleConfigSchema, t.Unknown()])),
  },
  { description: 'A channel is a named input source that training algorithms can consume. ' },
)

export const InputDataConfigSchema = t.Array(ChannelSchema, { minItems: 1, maxItems: 20 })

export const KmsKeyIdSchema = t.String({ pattern: '.*', maxLength: 2048 })

export const OutputDataConfigSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about how to store model training results (model artifacts).',
  },
)

export const TrainingInstanceCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const VolumeSizeInGBSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const InstanceGroupSchema = t.Object(
  {
    InstanceType: t.Intersect([TrainingInstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([TrainingInstanceCountSchema, t.Unknown()]),
    InstanceGroupName: t.Intersect([InstanceGroupNameSchema, t.Unknown()]),
  },
  {
    description:
      'Defines an instance group for heterogeneous cluster training. When requesting a training job using the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html">CreateTrainingJob</a> API, you can configure multiple instance groups .',
  },
)

export const InstanceGroupsSchema = t.Array(InstanceGroupSchema, { maxItems: 5 })

export const KeepAlivePeriodInSecondsSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const ResourceConfigSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([TrainingInstanceTypeSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([TrainingInstanceCountSchema, t.Unknown()])),
    VolumeSizeInGB: t.Intersect([VolumeSizeInGBSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    InstanceGroups: t.Optional(t.Intersect([InstanceGroupsSchema, t.Unknown()])),
    KeepAlivePeriodInSeconds: t.Optional(
      t.Intersect([KeepAlivePeriodInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the resources, including machine learning (ML) compute instances and ML storage volumes, to use for model training. ',
  },
)

export const MaxRuntimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxWaitTimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const StoppingConditionSchema = t.Object(
  {
    MaxRuntimeInSeconds: t.Optional(t.Intersect([MaxRuntimeInSecondsSchema, t.Unknown()])),
    MaxWaitTimeInSeconds: t.Optional(t.Intersect([MaxWaitTimeInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies a limit to how long a model training job or model compilation job can run. It also specifies how long a managed spot training job has to complete. When the job reaches the time limit, SageMaker ends the training or compilation job. Use this API to cap model training costs.</p> <p>To stop a training job, SageMaker sends the algorithm the <code>SIGTERM</code> signal, which delays job termination for 120 seconds. Algorithms can use this 120-second window to save the model artifacts, so the results of training are not lost. </p> <p>The training algorithms provided by SageMaker automatically save the intermediate results of a model training job when possible. This attempt to save artifacts is only a best effort case as model might not be in a state from which it can be saved. For example, if training has just started, the model might not be ready to save. When saved, this intermediate data is a valid model artifact. You can use it to create a model with <code>CreateModel</code>.</p> <note> <p>The Neural Topic Model (NTM) currently does not support saving intermediate model artifacts. When training NTMs, make sure that the maximum runtime is sufficient for the training job to complete.</p> </note>',
  },
)

export const TrainingJobDefinitionSchema = t.Object(
  {
    TrainingInputMode: TrainingInputModeSchema,
    HyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    ResourceConfig: t.Intersect([ResourceConfigSchema, t.Unknown()]),
    StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
  },
  { description: 'Defines the input needed to run a training job using the algorithm.' },
)

export const MaxConcurrentTransformsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const MaxPayloadInMBSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BatchStrategySchema = t.UnionEnum(['MultiRecord', 'SingleRecord'], {
  default: undefined,
})

export const TransformEnvironmentValueSchema = t.String({ pattern: '[\\S\\s]*', maxLength: 10240 })

export const TransformEnvironmentMapSchema = t.Record(t.String(), TransformEnvironmentValueSchema, {
  maxProperties: 16,
})

export const TransformS3DataSourceSchema = t.Object(
  {
    S3DataType: t.Intersect([S3DataTypeSchema, t.Unknown()]),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  { description: 'Describes the S3 data source.' },
)

export const TransformDataSourceSchema = t.Object(
  { S3DataSource: t.Intersect([TransformS3DataSourceSchema, t.Unknown()]) },
  { description: 'Describes the location of the channel data.' },
)

export const SplitTypeSchema = t.UnionEnum(['None', 'Line', 'RecordIO', 'TFRecord'], {
  default: undefined,
})

export const TransformInputSchema = t.Object(
  {
    DataSource: t.Intersect([TransformDataSourceSchema, t.Unknown()]),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    SplitType: t.Optional(t.Intersect([SplitTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the input source of a transform job and the way the transform job consumes it.',
  },
)

export const AcceptSchema = t.String({ pattern: '.*', maxLength: 256 })

export const AssemblyTypeSchema = t.UnionEnum(['None', 'Line'], { default: undefined })

export const TransformOutputSchema = t.Object(
  {
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
    Accept: t.Optional(t.Intersect([AcceptSchema, t.Unknown()])),
    AssembleWith: t.Optional(t.Intersect([AssemblyTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Describes the results of a transform job.' },
)

export const TransformInstanceCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TransformResourcesSchema = t.Object(
  {
    InstanceType: t.Intersect([TransformInstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([TransformInstanceCountSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the resources, including ML instance types and ML instance count, to use for transform job.',
  },
)

export const TransformJobDefinitionSchema = t.Object(
  {
    MaxConcurrentTransforms: t.Optional(t.Intersect([MaxConcurrentTransformsSchema, t.Unknown()])),
    MaxPayloadInMB: t.Optional(t.Intersect([MaxPayloadInMBSchema, t.Unknown()])),
    BatchStrategy: t.Optional(t.Intersect([BatchStrategySchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([TransformEnvironmentMapSchema, t.Unknown()])),
    TransformInput: t.Intersect([TransformInputSchema, t.Unknown()]),
    TransformOutput: t.Intersect([TransformOutputSchema, t.Unknown()]),
    TransformResources: t.Intersect([TransformResourcesSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the input needed to run a transform job using the inference specification specified in the algorithm.',
  },
)

export const AlgorithmValidationProfileSchema = t.Object(
  {
    ProfileName: t.Intersect([EntityNameSchema, t.Unknown()]),
    TrainingJobDefinition: t.Intersect([TrainingJobDefinitionSchema, t.Unknown()]),
    TransformJobDefinition: t.Optional(t.Intersect([TransformJobDefinitionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Defines a training job and a batch transform job that SageMaker runs to validate your algorithm.</p> <p>The data provided in the validation profile is made available to your buyers on Amazon Web Services Marketplace.</p>',
  },
)

export const AlgorithmValidationProfilesSchema = t.Array(AlgorithmValidationProfileSchema, {
  minItems: 1,
  maxItems: 1,
})

export const AlgorithmValidationSpecificationSchema = t.Object(
  {
    ValidationRole: t.Intersect([RoleArnSchema, t.Unknown()]),
    ValidationProfiles: t.Intersect([AlgorithmValidationProfilesSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies configurations for one or more training jobs that SageMaker runs to test the algorithm.',
  },
)

export const CertifyForMarketplaceSchema = t.Boolean()

export const CreateAlgorithmInputSchema = t.Object(
  {
    AlgorithmName: t.Intersect([EntityNameSchema, t.Unknown()]),
    AlgorithmDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    TrainingSpecification: t.Intersect([TrainingSpecificationSchema, t.Unknown()]),
    InferenceSpecification: t.Optional(t.Intersect([InferenceSpecificationSchema, t.Unknown()])),
    ValidationSpecification: t.Optional(
      t.Intersect([AlgorithmValidationSpecificationSchema, t.Unknown()]),
    ),
    CertifyForMarketplace: t.Optional(t.Intersect([CertifyForMarketplaceSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAlgorithmInput' },
)

export const AppArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app/.*',
  maxLength: 256,
})

export const CreateAppResponseSchema = t.Object({
  AppArn: t.Optional(t.Intersect([AppArnSchema, t.Unknown()])),
})

export const DomainIdSchema = t.String({ maxLength: 63 })

export const UserProfileNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const AppTypeSchema = t.UnionEnum(
  ['JupyterServer', 'KernelGateway', 'TensorBoard', 'RStudioServerPro', 'RSessionGateway'],
  { default: undefined },
)

export const AppNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const ImageArnSchema = t.String({
  pattern: '^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image/[a-z0-9]([-.]?[a-z0-9])*$',
  maxLength: 256,
})

export const ImageVersionArnSchema = t.String({
  pattern:
    '^arn:aws(-[\\w]+)*:sagemaker:.+:[0-9]{12}:image-version/[a-z0-9]([-.]?[a-z0-9])*/[0-9]+$',
  maxLength: 256,
})

export const AppInstanceTypeSchema = t.UnionEnum(
  [
    'system',
    'ml.t3.micro',
    'ml.t3.small',
    'ml.t3.medium',
    'ml.t3.large',
    'ml.t3.xlarge',
    'ml.t3.2xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.8xlarge',
    'ml.m5.12xlarge',
    'ml.m5.16xlarge',
    'ml.m5.24xlarge',
    'ml.m5d.large',
    'ml.m5d.xlarge',
    'ml.m5d.2xlarge',
    'ml.m5d.4xlarge',
    'ml.m5d.8xlarge',
    'ml.m5d.12xlarge',
    'ml.m5d.16xlarge',
    'ml.m5d.24xlarge',
    'ml.c5.large',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.12xlarge',
    'ml.c5.18xlarge',
    'ml.c5.24xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.p3dn.24xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
    'ml.r5.large',
    'ml.r5.xlarge',
    'ml.r5.2xlarge',
    'ml.r5.4xlarge',
    'ml.r5.8xlarge',
    'ml.r5.12xlarge',
    'ml.r5.16xlarge',
    'ml.r5.24xlarge',
    'ml.g5.xlarge',
    'ml.g5.2xlarge',
    'ml.g5.4xlarge',
    'ml.g5.8xlarge',
    'ml.g5.16xlarge',
    'ml.g5.12xlarge',
    'ml.g5.24xlarge',
    'ml.g5.48xlarge',
    'ml.geospatial.interactive',
  ],
  { default: undefined },
)

export const StudioLifecycleConfigArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:studio-lifecycle-config/.*',
  maxLength: 256,
})

export const ResourceSpecSchema = t.Object(
  {
    SageMakerImageArn: t.Optional(t.Intersect([ImageArnSchema, t.Unknown()])),
    SageMakerImageVersionArn: t.Optional(t.Intersect([ImageVersionArnSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([AppInstanceTypeSchema, t.Unknown()])),
    LifecycleConfigArn: t.Optional(t.Intersect([StudioLifecycleConfigArnSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the ARN's of a SageMaker image and SageMaker image version, and the instance type that the version runs on.",
  },
)

export const SpaceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const CreateAppRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    AppType: t.Intersect([AppTypeSchema, t.Unknown()]),
    AppName: t.Intersect([AppNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ResourceSpec: t.Optional(t.Intersect([ResourceSpecSchema, t.Unknown()])),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'CreateAppRequest' },
)

export const ResourceInUseSchema = t.Unknown()

export const AppImageConfigArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:app-image-config/.*',
  maxLength: 256,
})

export const CreateAppImageConfigResponseSchema = t.Object({
  AppImageConfigArn: t.Optional(t.Intersect([AppImageConfigArnSchema, t.Unknown()])),
})

export const AppImageConfigNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const KernelNameSchema = t.String({ maxLength: 1024 })

export const KernelDisplayNameSchema = t.String({ maxLength: 1024 })

export const KernelSpecSchema = t.Object(
  {
    Name: t.Intersect([KernelNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([KernelDisplayNameSchema, t.Unknown()])),
  },
  { description: 'The specification of a Jupyter kernel.' },
)

export const KernelSpecsSchema = t.Array(KernelSpecSchema, { minItems: 1, maxItems: 1 })

export const MountPathSchema = t.String({ pattern: '^\\/.*', maxLength: 1024 })

export const DefaultUidSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const DefaultGidSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const FileSystemConfigSchema = t.Object(
  {
    MountPath: t.Optional(t.Intersect([MountPathSchema, t.Unknown()])),
    DefaultUid: t.Optional(t.Intersect([DefaultUidSchema, t.Unknown()])),
    DefaultGid: t.Optional(t.Intersect([DefaultGidSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Elastic File System (EFS) storage configuration for a SageMaker image.',
  },
)

export const KernelGatewayImageConfigSchema = t.Object(
  {
    KernelSpecs: t.Intersect([KernelSpecsSchema, t.Unknown()]),
    FileSystemConfig: t.Optional(t.Intersect([FileSystemConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for the file system and kernels in a SageMaker image running as a KernelGateway app.',
  },
)

export const CreateAppImageConfigRequestSchema = t.Object(
  {
    AppImageConfigName: t.Intersect([AppImageConfigNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KernelGatewayImageConfig: t.Optional(
      t.Intersect([KernelGatewayImageConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateAppImageConfigRequest' },
)

export const ArtifactArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:artifact/.*',
  maxLength: 256,
})

export const CreateArtifactResponseSchema = t.Object({
  ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
})

export const ArtifactSourceIdTypeSchema = t.UnionEnum(
  ['MD5Hash', 'S3ETag', 'S3Version', 'Custom'],
  { default: undefined },
)

export const ArtifactSourceTypeSchema = t.Object(
  {
    SourceIdType: t.Intersect([ArtifactSourceIdTypeSchema, t.Unknown()]),
    Value: t.Intersect([String256Schema, t.Unknown()]),
  },
  { description: 'The ID and ID type of an artifact source.' },
)

export const ArtifactSourceTypesSchema = t.Array(ArtifactSourceTypeSchema)

export const ArtifactSourceSchema = t.Object(
  {
    SourceUri: t.Intersect([String2048Schema, t.Unknown()]),
    SourceTypes: t.Optional(t.Intersect([ArtifactSourceTypesSchema, t.Unknown()])),
  },
  { description: 'A structure describing the source of an artifact.' },
)

export const CreateArtifactRequestSchema = t.Object(
  {
    ArtifactName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Intersect([ArtifactSourceSchema, t.Unknown()]),
    ArtifactType: t.Intersect([String256Schema, t.Unknown()]),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateArtifactRequest' },
)

export const AutoMLJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:automl-job/.*',
  minLength: 1,
  maxLength: 256,
})

export const CreateAutoMLJobResponseSchema = t.Object({
  AutoMLJobArn: t.Intersect([AutoMLJobArnSchema, t.Unknown()]),
})

export const AutoMLJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,31}',
  minLength: 1,
  maxLength: 32,
})

export const AutoMLS3DataTypeSchema = t.UnionEnum(
  ['ManifestFile', 'S3Prefix', 'AugmentedManifestFile'],
  { default: undefined },
)

export const AutoMLS3DataSourceSchema = t.Object(
  {
    S3DataType: t.Intersect([AutoMLS3DataTypeSchema, t.Unknown()]),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  { description: 'Describes the Amazon S3 data source.' },
)

export const AutoMLDataSourceSchema = t.Object(
  { S3DataSource: t.Intersect([AutoMLS3DataSourceSchema, t.Unknown()]) },
  { description: 'The data source for the Autopilot job.' },
)

export const TargetAttributeNameSchema = t.String({ minLength: 1 })

export const AutoMLChannelTypeSchema = t.UnionEnum(['training', 'validation'], {
  default: undefined,
})

export const AutoMLChannelSchema = t.Object(
  {
    DataSource: t.Intersect([AutoMLDataSourceSchema, t.Unknown()]),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    TargetAttributeName: t.Intersect([TargetAttributeNameSchema, t.Unknown()]),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([AutoMLChannelTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A channel is a named input source that training algorithms can consume. The validation dataset size is limited to less than 2 GB. The training dataset size must be less than 100 GB. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Channel.html"> Channel</a>.</p> <note> <p>A validation dataset must contain the same headers as the training dataset.</p> </note> <p/>',
  },
)

export const AutoMLInputDataConfigSchema = t.Array(AutoMLChannelSchema, {
  minItems: 1,
  maxItems: 2,
})

export const AutoMLOutputDataConfigSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  { description: 'The output data configuration.' },
)

export const ProblemTypeSchema = t.UnionEnum(
  ['BinaryClassification', 'MulticlassClassification', 'Regression'],
  { default: undefined },
)

export const AutoMLMetricEnumSchema = t.UnionEnum(
  [
    'Accuracy',
    'MSE',
    'F1',
    'F1macro',
    'AUC',
    'RMSE',
    'MAE',
    'R2',
    'BalancedAccuracy',
    'Precision',
    'PrecisionMacro',
    'Recall',
    'RecallMacro',
  ],
  { default: undefined },
)

export const AutoMLJobObjectiveSchema = t.Object(
  { MetricName: t.Intersect([AutoMLMetricEnumSchema, t.Unknown()]) },
  {
    description:
      'Specifies a metric to minimize or maximize as the objective of a job. V2 API jobs (for example jobs created by calling <code>CreateAutoMLJobV2</code>), support <code>Accuracy</code> only.',
  },
)

export const MaxCandidatesSchema = t.Integer({ minimum: 1, maximum: 750 })

export const MaxRuntimePerTrainingJobInSecondsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const MaxAutoMLJobRuntimeInSecondsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const AutoMLJobCompletionCriteriaSchema = t.Object(
  {
    MaxCandidates: t.Optional(t.Intersect([MaxCandidatesSchema, t.Unknown()])),
    MaxRuntimePerTrainingJobInSeconds: t.Optional(
      t.Intersect([MaxRuntimePerTrainingJobInSecondsSchema, t.Unknown()]),
    ),
    MaxAutoMLJobRuntimeInSeconds: t.Optional(
      t.Intersect([MaxAutoMLJobRuntimeInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'How long a job is allowed to run, or how many candidates a job is allowed to generate.',
  },
)

export const SecurityGroupIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', maxLength: 32 })

export const VpcSecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 5,
})

export const SubnetIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', maxLength: 32 })

export const SubnetsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 16 })

export const VpcConfigSchema = t.Object(
  {
    SecurityGroupIds: t.Intersect([VpcSecurityGroupIdsSchema, t.Unknown()]),
    Subnets: t.Intersect([SubnetsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a VPC that your training jobs and hosted models have access to. Control access to and from your training and model containers by configuring the VPC. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html">Protect Endpoints by Using an Amazon Virtual Private Cloud</a> and <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html">Protect Training Jobs by Using an Amazon Virtual Private Cloud</a>. ',
  },
)

export const AutoMLSecurityConfigSchema = t.Object(
  {
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Security options.' },
)

export const ValidationFractionSchema = t.Number({ format: 'float', minimum: 0, maximum: 1 })

export const AutoMLDataSplitConfigSchema = t.Object(
  { ValidationFraction: t.Optional(t.Intersect([ValidationFractionSchema, t.Unknown()])) },
  {
    description:
      '<p>This structure specifies how to split the data into train and validation datasets.</p> <p>If you are using the V1 API (for example <code>CreateAutoMLJob</code>) or the V2 API for Natural Language Processing problems (for example <code>CreateAutoMLJobV2</code> with a <code>TextClassificationJobConfig</code> problem type), the validation and training datasets must contain the same headers. Also, for V1 API jobs, the validation dataset must be less than 2 GB in size.</p>',
  },
)

export const AutoMLAlgorithmSchema = t.UnionEnum(
  [
    'xgboost',
    'linear-learner',
    'mlp',
    'lightgbm',
    'catboost',
    'randomforest',
    'extra-trees',
    'nn-torch',
    'fastai',
  ],
  { default: undefined },
)

export const AutoMLAlgorithmsSchema = t.Array(AutoMLAlgorithmSchema, { maxItems: 11 })

export const AutoMLAlgorithmConfigSchema = t.Object(
  { AutoMLAlgorithms: t.Intersect([AutoMLAlgorithmsSchema, t.Unknown()]) },
  {
    description:
      'The collection of algorithms run on a dataset for training the model candidates of an Autopilot job.',
  },
)

export const AutoMLAlgorithmsConfigSchema = t.Array(AutoMLAlgorithmConfigSchema, { maxItems: 1 })

export const AutoMLCandidateGenerationConfigSchema = t.Object(
  {
    FeatureSpecificationS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    AlgorithmsConfig: t.Optional(t.Intersect([AutoMLAlgorithmsConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Stores the configuration information for how a candidate is generated (optional).',
  },
)

export const AutoMLModeSchema = t.UnionEnum(['AUTO', 'ENSEMBLING', 'HYPERPARAMETER_TUNING'], {
  default: undefined,
})

export const AutoMLJobConfigSchema = t.Object(
  {
    CompletionCriteria: t.Optional(t.Intersect([AutoMLJobCompletionCriteriaSchema, t.Unknown()])),
    SecurityConfig: t.Optional(t.Intersect([AutoMLSecurityConfigSchema, t.Unknown()])),
    DataSplitConfig: t.Optional(t.Intersect([AutoMLDataSplitConfigSchema, t.Unknown()])),
    CandidateGenerationConfig: t.Optional(
      t.Intersect([AutoMLCandidateGenerationConfigSchema, t.Unknown()]),
    ),
    Mode: t.Optional(t.Intersect([AutoMLModeSchema, t.Unknown()])),
  },
  { description: 'A collection of settings used for an AutoML job.' },
)

export const GenerateCandidateDefinitionsOnlySchema = t.Boolean()

export const AutoGenerateEndpointNameSchema = t.Boolean()

export const EndpointNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const ModelDeployConfigSchema = t.Object(
  {
    AutoGenerateEndpointName: t.Optional(
      t.Intersect([AutoGenerateEndpointNameSchema, t.Unknown()]),
    ),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies how to generate the endpoint name for an automatic one-click Autopilot model deployment.',
  },
)

export const CreateAutoMLJobRequestSchema = t.Object(
  {
    AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
    InputDataConfig: t.Intersect([AutoMLInputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([AutoMLOutputDataConfigSchema, t.Unknown()]),
    ProblemType: t.Optional(t.Intersect([ProblemTypeSchema, t.Unknown()])),
    AutoMLJobObjective: t.Optional(t.Intersect([AutoMLJobObjectiveSchema, t.Unknown()])),
    AutoMLJobConfig: t.Optional(t.Intersect([AutoMLJobConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    GenerateCandidateDefinitionsOnly: t.Optional(
      t.Intersect([GenerateCandidateDefinitionsOnlySchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ModelDeployConfig: t.Optional(t.Intersect([ModelDeployConfigSchema, t.Unknown()])),
  },
  { title: 'CreateAutoMLJobRequest' },
)

export const CreateAutoMLJobV2ResponseSchema = t.Object({
  AutoMLJobArn: t.Intersect([AutoMLJobArnSchema, t.Unknown()]),
})

export const AutoMLJobChannelSchema = t.Object(
  {
    ChannelType: t.Optional(t.Intersect([AutoMLChannelTypeSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([AutoMLDataSourceSchema, t.Unknown()])),
  },
  {
    description:
      'A channel is a named input source that training algorithms can consume. This channel is used for the non tabular training data of an AutoML job using the V2 API. For tabular training data, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AutoMLChannel.html"> AutoMLChannel</a>. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Channel.html"> Channel</a>.',
  },
)

export const AutoMLJobInputDataConfigSchema = t.Array(AutoMLJobChannelSchema, {
  minItems: 1,
  maxItems: 2,
})

export const ImageClassificationJobConfigSchema = t.Object(
  { CompletionCriteria: t.Optional(t.Intersect([AutoMLJobCompletionCriteriaSchema, t.Unknown()])) },
  {
    description:
      'Stores the configuration information for the image classification problem of an AutoML job using the V2 API.',
  },
)

export const ContentColumnSchema = t.String({ minLength: 1, maxLength: 256 })

export const TargetLabelColumnSchema = t.String({ minLength: 1, maxLength: 256 })

export const TextClassificationJobConfigSchema = t.Object(
  {
    CompletionCriteria: t.Optional(t.Intersect([AutoMLJobCompletionCriteriaSchema, t.Unknown()])),
    ContentColumn: t.Optional(t.Intersect([ContentColumnSchema, t.Unknown()])),
    TargetLabelColumn: t.Optional(t.Intersect([TargetLabelColumnSchema, t.Unknown()])),
  },
  {
    description:
      'Stores the configuration information for the text classification problem of an AutoML job using the V2 API.',
  },
)

export const AutoMLProblemTypeConfigSchema = t.Object(
  {
    ImageClassificationJobConfig: t.Optional(
      t.Intersect([ImageClassificationJobConfigSchema, t.Unknown()]),
    ),
    TextClassificationJobConfig: t.Optional(
      t.Intersect([TextClassificationJobConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A collection of settings specific to the problem type used to configure an AutoML job using the V2 API. There must be one and only one config of the following type.',
  },
)

export const CreateAutoMLJobV2RequestSchema = t.Object(
  {
    AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
    AutoMLJobInputDataConfig: t.Intersect([AutoMLJobInputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([AutoMLOutputDataConfigSchema, t.Unknown()]),
    AutoMLProblemTypeConfig: t.Intersect([AutoMLProblemTypeConfigSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SecurityConfig: t.Optional(t.Intersect([AutoMLSecurityConfigSchema, t.Unknown()])),
    AutoMLJobObjective: t.Optional(t.Intersect([AutoMLJobObjectiveSchema, t.Unknown()])),
    ModelDeployConfig: t.Optional(t.Intersect([ModelDeployConfigSchema, t.Unknown()])),
    DataSplitConfig: t.Optional(t.Intersect([AutoMLDataSplitConfigSchema, t.Unknown()])),
  },
  { title: 'CreateAutoMLJobV2Request' },
)

export const CodeRepositoryArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:code-repository/.*',
  minLength: 1,
  maxLength: 2048,
})

export const CreateCodeRepositoryOutputSchema = t.Object({
  CodeRepositoryArn: t.Intersect([CodeRepositoryArnSchema, t.Unknown()]),
})

export const GitConfigUrlSchema = t.String({ pattern: '^https://([^/]+)/?(.*)$' })

export const BranchSchema = t.String({ pattern: '[^ ~^:?*\\[]+', minLength: 1, maxLength: 1024 })

export const SecretArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:secretsmanager:[a-z0-9\\-]*:[0-9]{12}:secret:.*',
  minLength: 1,
  maxLength: 2048,
})

export const GitConfigSchema = t.Object(
  {
    RepositoryUrl: t.Intersect([GitConfigUrlSchema, t.Unknown()]),
    Branch: t.Optional(t.Intersect([BranchSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies configuration details for a Git repository in your Amazon Web Services account.',
  },
)

export const CreateCodeRepositoryInputSchema = t.Object(
  {
    CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]),
    GitConfig: t.Intersect([GitConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateCodeRepositoryInput' },
)

export const CompilationJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:compilation-job/.*',
  maxLength: 256,
})

export const CreateCompilationJobResponseSchema = t.Object({
  CompilationJobArn: t.Intersect([CompilationJobArnSchema, t.Unknown()]),
})

export const FrameworkSchema = t.UnionEnum(
  ['TENSORFLOW', 'KERAS', 'MXNET', 'ONNX', 'PYTORCH', 'XGBOOST', 'TFLITE', 'DARKNET', 'SKLEARN'],
  { default: undefined },
)

export const FrameworkVersionSchema = t.String({
  pattern: '[0-9]\\.[A-Za-z0-9.]+',
  minLength: 3,
  maxLength: 10,
})

export const InputConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    DataInputConfig: t.Intersect([DataInputConfigSchema, t.Unknown()]),
    Framework: t.Intersect([FrameworkSchema, t.Unknown()]),
    FrameworkVersion: t.Optional(t.Intersect([FrameworkVersionSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the location of input model artifacts, the name and shape of the expected data inputs, and the framework in which the model was trained.',
  },
)

export const TargetDeviceSchema = t.UnionEnum(
  [
    'lambda',
    'ml_m4',
    'ml_m5',
    'ml_c4',
    'ml_c5',
    'ml_p2',
    'ml_p3',
    'ml_g4dn',
    'ml_inf1',
    'ml_eia2',
    'jetson_tx1',
    'jetson_tx2',
    'jetson_nano',
    'jetson_xavier',
    'rasp3b',
    'imx8qm',
    'deeplens',
    'rk3399',
    'rk3288',
    'aisage',
    'sbe_c',
    'qcs605',
    'qcs603',
    'sitara_am57x',
    'amba_cv2',
    'amba_cv22',
    'amba_cv25',
    'x86_win32',
    'x86_win64',
    'coreml',
    'jacinto_tda4vm',
    'imx8mplus',
  ],
  { default: undefined },
)

export const TargetPlatformOsSchema = t.UnionEnum(['ANDROID', 'LINUX'], { default: undefined })

export const TargetPlatformArchSchema = t.UnionEnum(
  ['X86_64', 'X86', 'ARM64', 'ARM_EABI', 'ARM_EABIHF'],
  { default: undefined },
)

export const TargetPlatformAcceleratorSchema = t.UnionEnum(
  ['INTEL_GRAPHICS', 'MALI', 'NVIDIA', 'NNA'],
  { default: undefined },
)

export const TargetPlatformSchema = t.Object(
  {
    Os: t.Intersect([TargetPlatformOsSchema, t.Unknown()]),
    Arch: t.Intersect([TargetPlatformArchSchema, t.Unknown()]),
    Accelerator: t.Optional(t.Intersect([TargetPlatformAcceleratorSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a target platform that you want your model to run on, such as OS, architecture, and accelerators. It is an alternative of <code>TargetDevice</code>.',
  },
)

export const CompilerOptionsSchema = t.String({ pattern: '.*', minLength: 3, maxLength: 1024 })

export const OutputConfigSchema = t.Object(
  {
    S3OutputLocation: t.Intersect([S3UriSchema, t.Unknown()]),
    TargetDevice: t.Optional(t.Intersect([TargetDeviceSchema, t.Unknown()])),
    TargetPlatform: t.Optional(t.Intersect([TargetPlatformSchema, t.Unknown()])),
    CompilerOptions: t.Optional(t.Intersect([CompilerOptionsSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the output location for the compiled model and the target device that the model runs on. <code>TargetDevice</code> and <code>TargetPlatform</code> are mutually exclusive, so you need to choose one between the two to specify your target device or platform. If you cannot find your device you want to use from the <code>TargetDevice</code> list, use <code>TargetPlatform</code> to describe the platform of your edge device and <code>CompilerOptions</code> if there are specific settings that are required or recommended to use for particular TargetPlatform.',
  },
)

export const NeoVpcSecurityGroupIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', maxLength: 32 })

export const NeoVpcSecurityGroupIdsSchema = t.Array(NeoVpcSecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 5,
})

export const NeoVpcSubnetIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', maxLength: 32 })

export const NeoVpcSubnetsSchema = t.Array(NeoVpcSubnetIdSchema, { minItems: 1, maxItems: 16 })

export const NeoVpcConfigSchema = t.Object(
  {
    SecurityGroupIds: t.Intersect([NeoVpcSecurityGroupIdsSchema, t.Unknown()]),
    Subnets: t.Intersect([NeoVpcSubnetsSchema, t.Unknown()]),
  },
  {
    description:
      'The <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_VpcConfig.html">VpcConfig</a> configuration object that specifies the VPC that you want the compilation jobs to connect to. For more information on controlling access to your Amazon S3 buckets used for compilation job, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/neo-vpc.html">Give Amazon SageMaker Compilation Jobs Access to Resources in Your Amazon VPC</a>.',
  },
)

export const CreateCompilationJobRequestSchema = t.Object(
  {
    CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    ModelPackageVersionArn: t.Optional(t.Intersect([ModelPackageArnSchema, t.Unknown()])),
    InputConfig: t.Optional(t.Intersect([InputConfigSchema, t.Unknown()])),
    OutputConfig: t.Intersect([OutputConfigSchema, t.Unknown()]),
    VpcConfig: t.Optional(t.Intersect([NeoVpcConfigSchema, t.Unknown()])),
    StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateCompilationJobRequest' },
)

export const ContextArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:context/.*',
  maxLength: 256,
})

export const CreateContextResponseSchema = t.Object({
  ContextArn: t.Optional(t.Intersect([ContextArnSchema, t.Unknown()])),
})

export const ContextSourceSchema = t.Object(
  {
    SourceUri: t.Intersect([String2048Schema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    SourceId: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  },
  { description: 'A structure describing the source of a context.' },
)

export const CreateContextRequestSchema = t.Object(
  {
    ContextName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    Source: t.Intersect([ContextSourceSchema, t.Unknown()]),
    ContextType: t.Intersect([String256Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateContextRequest' },
)

export const MonitoringJobDefinitionArnSchema = t.String({ pattern: '.*', maxLength: 256 })

export const CreateDataQualityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
})

export const MonitoringJobDefinitionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 63,
})

export const ProcessingJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const MonitoringConstraintsResourceSchema = t.Object(
  { S3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])) },
  { description: 'The constraints resource for a monitoring job.' },
)

export const MonitoringStatisticsResourceSchema = t.Object(
  { S3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])) },
  { description: 'The statistics resource for a monitoring job.' },
)

export const DataQualityBaselineConfigSchema = t.Object(
  {
    BaseliningJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ConstraintsResource: t.Optional(MonitoringConstraintsResourceSchema),
    StatisticsResource: t.Optional(MonitoringStatisticsResourceSchema),
  },
  {
    description:
      'Configuration for monitoring constraints and monitoring statistics. These baseline resources are compared against the results of the current job from the series of jobs scheduled to collect data periodically.',
  },
)

export const ImageUriSchema = t.String({ pattern: '.*', maxLength: 255 })

export const ContainerEntrypointStringSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ContainerEntrypointSchema = t.Array(ContainerEntrypointStringSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ContainerArgumentSchema = t.String({ pattern: '.*', maxLength: 256 })

export const MonitoringContainerArgumentsSchema = t.Array(ContainerArgumentSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ProcessingEnvironmentValueSchema = t.String({ pattern: '[\\S\\s]*', maxLength: 256 })

export const MonitoringEnvironmentMapSchema = t.Record(
  t.String(),
  ProcessingEnvironmentValueSchema,
  { maxProperties: 50 },
)

export const DataQualityAppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ContainerEntrypoint: t.Optional(t.Intersect([ContainerEntrypointSchema, t.Unknown()])),
    ContainerArguments: t.Optional(t.Intersect([MonitoringContainerArgumentsSchema, t.Unknown()])),
    RecordPreprocessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    PostAnalyticsProcessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([MonitoringEnvironmentMapSchema, t.Unknown()])),
  },
  { description: 'Information about the container that a data quality monitoring job runs.' },
)

export const ProcessingLocalPathSchema = t.String({ pattern: '.*', maxLength: 256 })

export const ProcessingS3InputModeSchema = t.UnionEnum(['Pipe', 'File'], { default: undefined })

export const ProcessingS3DataDistributionTypeSchema = t.UnionEnum(
  ['FullyReplicated', 'ShardedByS3Key'],
  { default: undefined },
)

export const ProbabilityThresholdAttributeSchema = t.Number({ format: 'double' })

export const MonitoringTimeOffsetStringSchema = t.String({
  pattern: '^.?P.*',
  minLength: 1,
  maxLength: 15,
})

export const EndpointInputSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    LocalPath: t.Intersect([ProcessingLocalPathSchema, t.Unknown()]),
    S3InputMode: t.Optional(t.Intersect([ProcessingS3InputModeSchema, t.Unknown()])),
    S3DataDistributionType: t.Optional(
      t.Intersect([ProcessingS3DataDistributionTypeSchema, t.Unknown()]),
    ),
    FeaturesAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InferenceAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProbabilityAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProbabilityThresholdAttribute: t.Optional(
      t.Intersect([ProbabilityThresholdAttributeSchema, t.Unknown()]),
    ),
    StartTimeOffset: t.Optional(t.Intersect([MonitoringTimeOffsetStringSchema, t.Unknown()])),
    EndTimeOffset: t.Optional(t.Intersect([MonitoringTimeOffsetStringSchema, t.Unknown()])),
  },
  { description: 'Input object for the endpoint' },
)

export const DestinationS3UriSchema = t.String({
  pattern: '^(https|s3)://([^/])/?(.*)$',
  maxLength: 512,
})

export const MonitoringCsvDatasetFormatSchema = t.Object(
  { Header: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Represents the CSV dataset format used when running a monitoring job.' },
)

export const MonitoringJsonDatasetFormatSchema = t.Object(
  { Line: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Represents the JSON dataset format used when running a monitoring job.' },
)

export const MonitoringParquetDatasetFormatSchema = t.Object(
  {},
  { description: 'Represents the Parquet dataset format used when running a monitoring job.' },
)

export const MonitoringDatasetFormatSchema = t.Object(
  {
    Csv: t.Optional(t.Intersect([MonitoringCsvDatasetFormatSchema, t.Unknown()])),
    Json: t.Optional(t.Intersect([MonitoringJsonDatasetFormatSchema, t.Unknown()])),
    Parquet: t.Optional(t.Intersect([MonitoringParquetDatasetFormatSchema, t.Unknown()])),
  },
  { description: 'Represents the dataset format used when running a monitoring job.' },
)

export const BatchTransformInputSchema = t.Object(
  {
    DataCapturedDestinationS3Uri: t.Intersect([DestinationS3UriSchema, t.Unknown()]),
    DatasetFormat: t.Intersect([MonitoringDatasetFormatSchema, t.Unknown()]),
    LocalPath: t.Intersect([ProcessingLocalPathSchema, t.Unknown()]),
    S3InputMode: t.Optional(t.Intersect([ProcessingS3InputModeSchema, t.Unknown()])),
    S3DataDistributionType: t.Optional(
      t.Intersect([ProcessingS3DataDistributionTypeSchema, t.Unknown()]),
    ),
    FeaturesAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InferenceAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProbabilityAttribute: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProbabilityThresholdAttribute: t.Optional(
      t.Intersect([ProbabilityThresholdAttributeSchema, t.Unknown()]),
    ),
    StartTimeOffset: t.Optional(t.Intersect([MonitoringTimeOffsetStringSchema, t.Unknown()])),
    EndTimeOffset: t.Optional(t.Intersect([MonitoringTimeOffsetStringSchema, t.Unknown()])),
  },
  { description: 'Input object for the batch transform job.' },
)

export const DataQualityJobInputSchema = t.Object(
  {
    EndpointInput: t.Optional(EndpointInputSchema),
    BatchTransformInput: t.Optional(t.Intersect([BatchTransformInputSchema, t.Unknown()])),
  },
  {
    description:
      'The input for the data quality monitoring job. Currently endpoints are supported for input.',
  },
)

export const MonitoringS3UriSchema = t.String({
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  maxLength: 512,
})

export const ProcessingS3UploadModeSchema = t.UnionEnum(['Continuous', 'EndOfJob'], {
  default: undefined,
})

export const MonitoringS3OutputSchema = t.Object(
  {
    S3Uri: t.Intersect([MonitoringS3UriSchema, t.Unknown()]),
    LocalPath: t.Intersect([ProcessingLocalPathSchema, t.Unknown()]),
    S3UploadMode: t.Optional(t.Intersect([ProcessingS3UploadModeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about where and how you want to store the results of a monitoring job.',
  },
)

export const MonitoringOutputSchema = t.Object(
  { S3Output: t.Intersect([MonitoringS3OutputSchema, t.Unknown()]) },
  { description: 'The output object for a monitoring job.' },
)

export const MonitoringOutputsSchema = t.Array(MonitoringOutputSchema, { minItems: 1, maxItems: 1 })

export const MonitoringOutputConfigSchema = t.Object(
  {
    MonitoringOutputs: t.Intersect([MonitoringOutputsSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'The output configuration for monitoring jobs.' },
)

export const ProcessingInstanceCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ProcessingInstanceTypeSchema = t.UnionEnum(
  [
    'ml.t3.medium',
    'ml.t3.large',
    'ml.t3.xlarge',
    'ml.t3.2xlarge',
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.r5.large',
    'ml.r5.xlarge',
    'ml.r5.2xlarge',
    'ml.r5.4xlarge',
    'ml.r5.8xlarge',
    'ml.r5.12xlarge',
    'ml.r5.16xlarge',
    'ml.r5.24xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
  ],
  { default: undefined },
)

export const ProcessingVolumeSizeInGBSchema = t.Integer({ minimum: 1, maximum: 16384 })

export const MonitoringClusterConfigSchema = t.Object(
  {
    InstanceCount: t.Intersect([ProcessingInstanceCountSchema, t.Unknown()]),
    InstanceType: t.Intersect([ProcessingInstanceTypeSchema, t.Unknown()]),
    VolumeSizeInGB: t.Intersect([ProcessingVolumeSizeInGBSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Configuration for the cluster used to run model monitoring jobs.' },
)

export const MonitoringResourcesSchema = t.Object(
  { ClusterConfig: t.Intersect([MonitoringClusterConfigSchema, t.Unknown()]) },
  { description: 'Identifies the resources to deploy for a monitoring job.' },
)

export const MonitoringNetworkConfigSchema = t.Object(
  {
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  { description: 'The networking configuration for the monitoring job.' },
)

export const MonitoringMaxRuntimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 86400 })

export const MonitoringStoppingConditionSchema = t.Object(
  { MaxRuntimeInSeconds: t.Intersect([MonitoringMaxRuntimeInSecondsSchema, t.Unknown()]) },
  {
    description: 'A time limit for how long the monitoring job is allowed to run before stopping.',
  },
)

export const CreateDataQualityJobDefinitionRequestSchema = t.Object(
  {
    JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    DataQualityBaselineConfig: t.Optional(
      t.Intersect([DataQualityBaselineConfigSchema, t.Unknown()]),
    ),
    DataQualityAppSpecification: t.Intersect([DataQualityAppSpecificationSchema, t.Unknown()]),
    DataQualityJobInput: t.Intersect([DataQualityJobInputSchema, t.Unknown()]),
    DataQualityJobOutputConfig: MonitoringOutputConfigSchema,
    JobResources: MonitoringResourcesSchema,
    NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDataQualityJobDefinitionRequest' },
)

export const DeviceFleetDescriptionSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 800,
})

export const EdgePresetDeploymentTypeSchema = t.Literal('GreengrassV2Component')

export const EdgeOutputConfigSchema = t.Object(
  {
    S3OutputLocation: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    PresetDeploymentType: t.Optional(t.Intersect([EdgePresetDeploymentTypeSchema, t.Unknown()])),
    PresetDeploymentConfig: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The output configuration.' },
)

export const EnableIotRoleAliasSchema = t.Boolean()

export const CreateDeviceFleetRequestSchema = t.Object(
  {
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DeviceFleetDescriptionSchema, t.Unknown()])),
    OutputConfig: t.Intersect([EdgeOutputConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EnableIotRoleAlias: t.Optional(t.Intersect([EnableIotRoleAliasSchema, t.Unknown()])),
  },
  { title: 'CreateDeviceFleetRequest' },
)

export const DomainArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:domain/.*',
  maxLength: 256,
})

export const String1024Schema = t.String({ maxLength: 1024 })

export const CreateDomainResponseSchema = t.Object({
  DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
})

export const DomainNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const AuthModeSchema = t.UnionEnum(['SSO', 'IAM'], { default: undefined })

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { maxItems: 5 })

export const NotebookOutputOptionSchema = t.UnionEnum(['Allowed', 'Disabled'], {
  default: undefined,
})

export const SharingSettingsSchema = t.Object(
  {
    NotebookOutputOption: t.Optional(t.Intersect([NotebookOutputOptionSchema, t.Unknown()])),
    S3OutputPath: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    S3KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies options for sharing SageMaker Studio notebooks. These settings are specified as part of <code>DefaultUserSettings</code> when the <code>CreateDomain</code> API is called, and as part of <code>UserSettings</code> when the <code>CreateUserProfile</code> API is called. When <code>SharingSettings</code> is not specified, notebook sharing isn't allowed.",
  },
)

export const LifecycleConfigArnsSchema = t.Array(StudioLifecycleConfigArnSchema)

export const RepositoryUrlSchema = t.String({
  pattern: '^https://([.\\-_a-zA-Z0-9]+/?){3,1016}$',
  maxLength: 1024,
})

export const CodeRepositorySchema = t.Object(
  { RepositoryUrl: t.Intersect([RepositoryUrlSchema, t.Unknown()]) },
  {
    description:
      'A Git repository that SageMaker automatically displays to users for cloning in the JupyterServer application.',
  },
)

export const CodeRepositoriesSchema = t.Array(CodeRepositorySchema, { maxItems: 10 })

export const JupyterServerAppSettingsSchema = t.Object(
  {
    DefaultResourceSpec: t.Optional(t.Intersect([ResourceSpecSchema, t.Unknown()])),
    LifecycleConfigArns: t.Optional(t.Intersect([LifecycleConfigArnsSchema, t.Unknown()])),
    CodeRepositories: t.Optional(t.Intersect([CodeRepositoriesSchema, t.Unknown()])),
  },
  { description: 'The JupyterServer app settings.' },
)

export const ImageNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([-.]?[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const ImageVersionNumberSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CustomImageSchema = t.Object(
  {
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    ImageVersionNumber: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
    AppImageConfigName: t.Intersect([AppImageConfigNameSchema, t.Unknown()]),
  },
  {
    description:
      'A custom SageMaker image. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-byoi.html">Bring your own SageMaker image</a>.',
  },
)

export const CustomImagesSchema = t.Array(CustomImageSchema, { maxItems: 200 })

export const KernelGatewayAppSettingsSchema = t.Object(
  {
    DefaultResourceSpec: t.Optional(t.Intersect([ResourceSpecSchema, t.Unknown()])),
    CustomImages: t.Optional(t.Intersect([CustomImagesSchema, t.Unknown()])),
    LifecycleConfigArns: t.Optional(t.Intersect([LifecycleConfigArnsSchema, t.Unknown()])),
  },
  { description: 'The KernelGateway app settings.' },
)

export const TensorBoardAppSettingsSchema = t.Object(
  { DefaultResourceSpec: t.Optional(t.Intersect([ResourceSpecSchema, t.Unknown()])) },
  { description: 'The TensorBoard app settings.' },
)

export const RStudioServerProAccessStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const RStudioServerProUserGroupSchema = t.UnionEnum(['R_STUDIO_ADMIN', 'R_STUDIO_USER'], {
  default: undefined,
})

export const RStudioServerProAppSettingsSchema = t.Object(
  {
    AccessStatus: t.Optional(t.Intersect([RStudioServerProAccessStatusSchema, t.Unknown()])),
    UserGroup: t.Optional(t.Intersect([RStudioServerProUserGroupSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of settings that configure user interaction with the <code>RStudioServerPro</code> app. <code>RStudioServerProAppSettings</code> cannot be updated. The <code>RStudioServerPro</code> app must be deleted and a new one created to make any changes.',
  },
)

export const RSessionAppSettingsSchema = t.Object(
  {
    DefaultResourceSpec: t.Optional(ResourceSpecSchema),
    CustomImages: t.Optional(t.Intersect([CustomImagesSchema, t.Unknown()])),
  },
  { description: 'A collection of settings that apply to an <code>RSessionGateway</code> app.' },
)

export const FeatureStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const TimeSeriesForecastingSettingsSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    AmazonForecastRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Time series forecast settings for the SageMaker Canvas application.' },
)

export const ModelRegisterSettingsSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([FeatureStatusSchema, t.Unknown()])),
    CrossAccountModelRegisterRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'The model registry settings for the SageMaker Canvas application.' },
)

export const CanvasAppSettingsSchema = t.Object(
  {
    TimeSeriesForecastingSettings: t.Optional(
      t.Intersect([TimeSeriesForecastingSettingsSchema, t.Unknown()]),
    ),
    ModelRegisterSettings: t.Optional(t.Intersect([ModelRegisterSettingsSchema, t.Unknown()])),
  },
  { description: 'The SageMaker Canvas application settings.' },
)

export const UserSettingsSchema = t.Object(
  {
    ExecutionRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    SharingSettings: t.Optional(t.Intersect([SharingSettingsSchema, t.Unknown()])),
    JupyterServerAppSettings: t.Optional(
      t.Intersect([JupyterServerAppSettingsSchema, t.Unknown()]),
    ),
    KernelGatewayAppSettings: t.Optional(
      t.Intersect([KernelGatewayAppSettingsSchema, t.Unknown()]),
    ),
    TensorBoardAppSettings: t.Optional(t.Intersect([TensorBoardAppSettingsSchema, t.Unknown()])),
    RStudioServerProAppSettings: t.Optional(
      t.Intersect([RStudioServerProAppSettingsSchema, t.Unknown()]),
    ),
    RSessionAppSettings: t.Optional(t.Intersect([RSessionAppSettingsSchema, t.Unknown()])),
    CanvasAppSettings: t.Optional(t.Intersect([CanvasAppSettingsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A collection of settings that apply to users of Amazon SageMaker Studio. These settings are specified when the <code>CreateUserProfile</code> API is called, and as <code>DefaultUserSettings</code> when the <code>CreateDomain</code> API is called.</p> <p> <code>SecurityGroups</code> is aggregated when specified in both calls. For all other settings in <code>UserSettings</code>, the values specified in <code>CreateUserProfile</code> take precedence over those specified in <code>CreateDomain</code>.</p>',
  },
)

export const VpcIdSchema = t.String({ pattern: '[-0-9a-zA-Z]+', maxLength: 32 })

export const AppNetworkAccessTypeSchema = t.UnionEnum(['PublicInternetOnly', 'VpcOnly'], {
  default: undefined,
})

export const AppSecurityGroupManagementSchema = t.UnionEnum(['Service', 'Customer'], {
  default: undefined,
})

export const DomainSecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { maxItems: 3 })

export const RStudioServerProDomainSettingsSchema = t.Object(
  {
    DomainExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    RStudioConnectUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RStudioPackageManagerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultResourceSpec: t.Optional(ResourceSpecSchema),
  },
  {
    description:
      'A collection of settings that configure the <code>RStudioServerPro</code> Domain-level app.',
  },
)

export const ExecutionRoleIdentityConfigSchema = t.UnionEnum(['USER_PROFILE_NAME', 'DISABLED'], {
  default: undefined,
})

export const DomainSettingsSchema = t.Object(
  {
    SecurityGroupIds: t.Optional(t.Intersect([DomainSecurityGroupIdsSchema, t.Unknown()])),
    RStudioServerProDomainSettings: t.Optional(
      t.Intersect([RStudioServerProDomainSettingsSchema, t.Unknown()]),
    ),
    ExecutionRoleIdentityConfig: t.Optional(
      t.Intersect([ExecutionRoleIdentityConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A collection of settings that apply to the <code>SageMaker Domain</code>. These settings are specified through the <code>CreateDomain</code> API call.',
  },
)

export const DefaultSpaceSettingsSchema = t.Object(
  {
    ExecutionRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    JupyterServerAppSettings: t.Optional(JupyterServerAppSettingsSchema),
    KernelGatewayAppSettings: t.Optional(KernelGatewayAppSettingsSchema),
  },
  { description: 'A collection of settings that apply to spaces created in the Domain.' },
)

export const CreateDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AuthMode: t.Intersect([AuthModeSchema, t.Unknown()]),
    DefaultUserSettings: t.Intersect([UserSettingsSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetsSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AppNetworkAccessType: t.Optional(t.Intersect([AppNetworkAccessTypeSchema, t.Unknown()])),
    HomeEfsFileSystemKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    AppSecurityGroupManagement: t.Optional(
      t.Intersect([AppSecurityGroupManagementSchema, t.Unknown()]),
    ),
    DomainSettings: t.Optional(t.Intersect([DomainSettingsSchema, t.Unknown()])),
    DefaultSpaceSettings: t.Optional(t.Intersect([DefaultSpaceSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateDomainRequest' },
)

export const EdgeDeploymentPlanArnSchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:sagemaker:[a-z\\-]*:\\d{12}:edge-deployment/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const CreateEdgeDeploymentPlanResponseSchema = t.Object({
  EdgeDeploymentPlanArn: t.Intersect([EdgeDeploymentPlanArnSchema, t.Unknown()]),
})

export const EdgeDeploymentModelConfigSchema = t.Object(
  {
    ModelHandle: t.Intersect([EntityNameSchema, t.Unknown()]),
    EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { description: 'Contains information about the configuration of a model in a deployment.' },
)

export const EdgeDeploymentModelConfigsSchema = t.Array(EdgeDeploymentModelConfigSchema)

export const DeviceSubsetTypeSchema = t.UnionEnum(['PERCENTAGE', 'SELECTION', 'NAMECONTAINS'], {
  default: undefined,
})

export const PercentageSchema = t.Integer({ maximum: 100 })

export const DeviceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const DeviceNamesSchema = t.Array(DeviceNameSchema)

export const DeviceSelectionConfigSchema = t.Object(
  {
    DeviceSubsetType: t.Intersect([DeviceSubsetTypeSchema, t.Unknown()]),
    Percentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    DeviceNames: t.Optional(t.Intersect([DeviceNamesSchema, t.Unknown()])),
    DeviceNameContains: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about the configurations of selected devices.' },
)

export const FailureHandlingPolicySchema = t.UnionEnum(['ROLLBACK_ON_FAILURE', 'DO_NOTHING'], {
  default: undefined,
})

export const EdgeDeploymentConfigSchema = t.Object(
  { FailureHandlingPolicy: t.Intersect([FailureHandlingPolicySchema, t.Unknown()]) },
  { description: 'Contains information about the configuration of a deployment.' },
)

export const DeploymentStageSchema = t.Object(
  {
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceSelectionConfig: t.Intersect([DeviceSelectionConfigSchema, t.Unknown()]),
    DeploymentConfig: t.Optional(t.Intersect([EdgeDeploymentConfigSchema, t.Unknown()])),
  },
  { description: 'Contains information about a stage in an edge deployment plan.' },
)

export const DeploymentStagesSchema = t.Array(DeploymentStageSchema)

export const CreateEdgeDeploymentPlanRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelConfigs: t.Intersect([EdgeDeploymentModelConfigsSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    Stages: t.Optional(t.Intersect([DeploymentStagesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEdgeDeploymentPlanRequest' },
)

export const CreateEdgeDeploymentStageRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    Stages: t.Intersect([DeploymentStagesSchema, t.Unknown()]),
  },
  { title: 'CreateEdgeDeploymentStageRequest' },
)

export const EdgeVersionSchema = t.String({
  pattern: '[a-zA-Z0-9\\ \\_\\.]+',
  minLength: 1,
  maxLength: 30,
})

export const CreateEdgePackagingJobRequestSchema = t.Object(
  {
    EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelVersion: t.Intersect([EdgeVersionSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    OutputConfig: t.Intersect([EdgeOutputConfigSchema, t.Unknown()]),
    ResourceKey: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEdgePackagingJobRequest' },
)

export const EndpointArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:endpoint/.*',
  minLength: 20,
  maxLength: 2048,
})

export const CreateEndpointOutputSchema = t.Object({
  EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
})

export const EndpointConfigNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const TrafficRoutingConfigTypeSchema = t.UnionEnum(['ALL_AT_ONCE', 'CANARY', 'LINEAR'], {
  default: undefined,
})

export const WaitIntervalInSecondsSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const CapacitySizeTypeSchema = t.UnionEnum(['INSTANCE_COUNT', 'CAPACITY_PERCENT'], {
  default: undefined,
})

export const CapacitySizeValueSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CapacitySizeSchema = t.Object(
  {
    Type: t.Intersect([CapacitySizeTypeSchema, t.Unknown()]),
    Value: t.Intersect([CapacitySizeValueSchema, t.Unknown()]),
  },
  { description: 'Specifies the endpoint capacity to activate for production.' },
)

export const TrafficRoutingConfigSchema = t.Object(
  {
    Type: t.Intersect([TrafficRoutingConfigTypeSchema, t.Unknown()]),
    WaitIntervalInSeconds: t.Intersect([WaitIntervalInSecondsSchema, t.Unknown()]),
    CanarySize: t.Optional(t.Intersect([CapacitySizeSchema, t.Unknown()])),
    LinearStepSize: t.Optional(t.Intersect([CapacitySizeSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the traffic routing strategy during an endpoint deployment to shift traffic from the old fleet to the new fleet.',
  },
)

export const TerminationWaitInSecondsSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const MaximumExecutionTimeoutInSecondsSchema = t.Integer({ minimum: 600, maximum: 14400 })

export const BlueGreenUpdatePolicySchema = t.Object(
  {
    TrafficRoutingConfiguration: t.Intersect([TrafficRoutingConfigSchema, t.Unknown()]),
    TerminationWaitInSeconds: t.Optional(
      t.Intersect([TerminationWaitInSecondsSchema, t.Unknown()]),
    ),
    MaximumExecutionTimeoutInSeconds: t.Optional(
      t.Intersect([MaximumExecutionTimeoutInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Update policy for a blue/green deployment. If this update policy is specified, SageMaker creates a new fleet during the deployment while maintaining the old fleet. SageMaker flips traffic to the new fleet according to the specified traffic routing configuration. Only one update policy should be used in the deployment configuration. If no update policy is specified, SageMaker uses a blue/green deployment strategy with all at once traffic shifting by default.',
  },
)

export const AlarmNameSchema = t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 255 })

export const AlarmSchema = t.Object(
  { AlarmName: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])) },
  { description: 'An Amazon CloudWatch alarm configured to monitor metrics on an endpoint.' },
)

export const AlarmListSchema = t.Array(AlarmSchema, { minItems: 1, maxItems: 10 })

export const AutoRollbackConfigSchema = t.Object(
  { Alarms: t.Optional(t.Intersect([AlarmListSchema, t.Unknown()])) },
  {
    description:
      'Automatic rollback configuration for handling endpoint deployment failures and recovery.',
  },
)

export const DeploymentConfigSchema = t.Object(
  {
    BlueGreenUpdatePolicy: t.Intersect([BlueGreenUpdatePolicySchema, t.Unknown()]),
    AutoRollbackConfiguration: t.Optional(t.Intersect([AutoRollbackConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The deployment configuration for an endpoint, which contains the desired deployment strategy and rollback configurations.',
  },
)

export const CreateEndpointInputSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    DeploymentConfig: t.Optional(DeploymentConfigSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointInput' },
)

export const EndpointConfigArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:endpoint-config/.*',
  minLength: 20,
  maxLength: 2048,
})

export const CreateEndpointConfigOutputSchema = t.Object({
  EndpointConfigArn: t.Intersect([EndpointConfigArnSchema, t.Unknown()]),
})

export const VariantNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const ModelNameSchema = t.String({ pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*', maxLength: 63 })

export const InitialTaskCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const VariantWeightSchema = t.Number({ format: 'float', minimum: 0 })

export const ProductionVariantAcceleratorTypeSchema = t.UnionEnum(
  [
    'ml.eia1.medium',
    'ml.eia1.large',
    'ml.eia1.xlarge',
    'ml.eia2.medium',
    'ml.eia2.large',
    'ml.eia2.xlarge',
  ],
  { default: undefined },
)

export const ProductionVariantCoreDumpConfigSchema = t.Object(
  {
    DestinationS3Uri: t.Intersect([DestinationS3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies configuration for a core dump from the model container when the process crashes.',
  },
)

export const ServerlessMemorySizeInMBSchema = t.Integer({ minimum: 1024, maximum: 6144 })

export const ServerlessMaxConcurrencySchema = t.Integer({ minimum: 1, maximum: 200 })

export const ProductionVariantServerlessConfigSchema = t.Object(
  {
    MemorySizeInMB: t.Intersect([ServerlessMemorySizeInMBSchema, t.Unknown()]),
    MaxConcurrency: t.Intersect([ServerlessMaxConcurrencySchema, t.Unknown()]),
  },
  { description: 'Specifies the serverless configuration for an endpoint variant.' },
)

export const ProductionVariantVolumeSizeInGBSchema = t.Integer({ minimum: 1, maximum: 512 })

export const ProductionVariantModelDataDownloadTimeoutInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 3600,
})

export const ProductionVariantContainerStartupHealthCheckTimeoutInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 3600,
})

export const ProductionVariantSSMAccessSchema = t.Boolean()

export const ProductionVariantSchema = t.Object(
  {
    VariantName: t.Intersect([VariantNameSchema, t.Unknown()]),
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    InitialInstanceCount: t.Optional(t.Intersect([InitialTaskCountSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([ProductionVariantInstanceTypeSchema, t.Unknown()])),
    InitialVariantWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    AcceleratorType: t.Optional(t.Intersect([ProductionVariantAcceleratorTypeSchema, t.Unknown()])),
    CoreDumpConfig: t.Optional(t.Intersect([ProductionVariantCoreDumpConfigSchema, t.Unknown()])),
    ServerlessConfig: t.Optional(
      t.Intersect([ProductionVariantServerlessConfigSchema, t.Unknown()]),
    ),
    VolumeSizeInGB: t.Optional(t.Intersect([ProductionVariantVolumeSizeInGBSchema, t.Unknown()])),
    ModelDataDownloadTimeoutInSeconds: t.Optional(
      t.Intersect([ProductionVariantModelDataDownloadTimeoutInSecondsSchema, t.Unknown()]),
    ),
    ContainerStartupHealthCheckTimeoutInSeconds: t.Optional(
      t.Intersect([
        ProductionVariantContainerStartupHealthCheckTimeoutInSecondsSchema,
        t.Unknown(),
      ]),
    ),
    EnableSSMAccess: t.Optional(t.Intersect([ProductionVariantSSMAccessSchema, t.Unknown()])),
  },
  {
    description:
      ' Identifies a model that you want to host and the resources chosen to deploy for hosting it. If you are deploying multiple models, tell SageMaker how to distribute traffic among the models by specifying variant weights. For more information on production variants, check <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html"> Production variants</a>. ',
  },
)

export const ProductionVariantListSchema = t.Array(ProductionVariantSchema, {
  minItems: 1,
  maxItems: 10,
})

export const EnableCaptureSchema = t.Boolean()

export const SamplingPercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const CaptureModeSchema = t.UnionEnum(['Input', 'Output'], { default: undefined })

export const CaptureOptionSchema = t.Object(
  { CaptureMode: t.Intersect([CaptureModeSchema, t.Unknown()]) },
  { description: 'Specifies data Model Monitor will capture.' },
)

export const CaptureOptionListSchema = t.Array(CaptureOptionSchema, { minItems: 1, maxItems: 2 })

export const CsvContentTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9.])*',
  minLength: 1,
  maxLength: 256,
})

export const CsvContentTypesSchema = t.Array(CsvContentTypeSchema, { minItems: 1, maxItems: 10 })

export const JsonContentTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9.])*',
  minLength: 1,
  maxLength: 256,
})

export const JsonContentTypesSchema = t.Array(JsonContentTypeSchema, { minItems: 1, maxItems: 10 })

export const CaptureContentTypeHeaderSchema = t.Object(
  {
    CsvContentTypes: t.Optional(t.Intersect([CsvContentTypesSchema, t.Unknown()])),
    JsonContentTypes: t.Optional(t.Intersect([JsonContentTypesSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration specifying how to treat different headers. If no headers are specified SageMaker will by default base64 encode when capturing the data.',
  },
)

export const DataCaptureConfigSchema = t.Object(
  {
    EnableCapture: t.Optional(t.Intersect([EnableCaptureSchema, t.Unknown()])),
    InitialSamplingPercentage: t.Intersect([SamplingPercentageSchema, t.Unknown()]),
    DestinationS3Uri: t.Intersect([DestinationS3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    CaptureOptions: t.Intersect([CaptureOptionListSchema, t.Unknown()]),
    CaptureContentTypeHeader: t.Optional(
      t.Intersect([CaptureContentTypeHeaderSchema, t.Unknown()]),
    ),
  },
  { description: 'Configuration to control how SageMaker captures inference data.' },
)

export const MaxConcurrentInvocationsPerInstanceSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const AsyncInferenceClientConfigSchema = t.Object(
  {
    MaxConcurrentInvocationsPerInstance: t.Optional(
      t.Intersect([MaxConcurrentInvocationsPerInstanceSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configures the behavior of the client used by SageMaker to interact with the model container during asynchronous inference.',
  },
)

export const SnsTopicArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sns:[a-z0-9\\-]*:[0-9]{12}:[a-zA-Z0-9_.-]+',
  maxLength: 2048,
})

export const AsyncNotificationTopicTypesSchema = t.UnionEnum(
  ['SUCCESS_NOTIFICATION_TOPIC', 'ERROR_NOTIFICATION_TOPIC'],
  { default: undefined },
)

export const AsyncNotificationTopicTypeListSchema = t.Array(AsyncNotificationTopicTypesSchema, {
  minItems: 0,
  maxItems: 2,
})

export const AsyncInferenceNotificationConfigSchema = t.Object(
  {
    SuccessTopic: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    ErrorTopic: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    IncludeInferenceResponseIn: t.Optional(
      t.Intersect([AsyncNotificationTopicTypeListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the configuration for notifications of inference results for asynchronous inference.',
  },
)

export const AsyncInferenceOutputConfigSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    S3OutputPath: t.Optional(t.Intersect([DestinationS3UriSchema, t.Unknown()])),
    NotificationConfig: t.Optional(
      t.Intersect([AsyncInferenceNotificationConfigSchema, t.Unknown()]),
    ),
    S3FailurePath: t.Optional(t.Intersect([DestinationS3UriSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration for asynchronous inference invocation outputs.' },
)

export const AsyncInferenceConfigSchema = t.Object(
  {
    ClientConfig: t.Optional(t.Intersect([AsyncInferenceClientConfigSchema, t.Unknown()])),
    OutputConfig: t.Intersect([AsyncInferenceOutputConfigSchema, t.Unknown()]),
  },
  { description: 'Specifies configuration for how an endpoint performs asynchronous inference.' },
)

export const ClarifyEnableExplanationsSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
})

export const ClarifyFeaturesAttributeSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
})

export const ClarifyContentTemplateSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export const ClarifyMaxRecordCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ClarifyMaxPayloadInMBSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ClarifyProbabilityIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ClarifyLabelIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ClarifyProbabilityAttributeSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
})

export const ClarifyLabelAttributeSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export const ClarifyHeaderSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export const ClarifyLabelHeadersSchema = t.Array(ClarifyHeaderSchema, { minItems: 1, maxItems: 16 })

export const ClarifyFeatureHeadersSchema = t.Array(ClarifyHeaderSchema, {
  minItems: 1,
  maxItems: 256,
})

export const ClarifyFeatureTypeSchema = t.UnionEnum(['numerical', 'categorical', 'text'], {
  default: undefined,
})

export const ClarifyFeatureTypesSchema = t.Array(ClarifyFeatureTypeSchema, {
  minItems: 1,
  maxItems: 256,
})

export const ClarifyInferenceConfigSchema = t.Object(
  {
    FeaturesAttribute: t.Optional(t.Intersect([ClarifyFeaturesAttributeSchema, t.Unknown()])),
    ContentTemplate: t.Optional(t.Intersect([ClarifyContentTemplateSchema, t.Unknown()])),
    MaxRecordCount: t.Optional(t.Intersect([ClarifyMaxRecordCountSchema, t.Unknown()])),
    MaxPayloadInMB: t.Optional(t.Intersect([ClarifyMaxPayloadInMBSchema, t.Unknown()])),
    ProbabilityIndex: t.Optional(t.Intersect([ClarifyProbabilityIndexSchema, t.Unknown()])),
    LabelIndex: t.Optional(t.Intersect([ClarifyLabelIndexSchema, t.Unknown()])),
    ProbabilityAttribute: t.Optional(t.Intersect([ClarifyProbabilityAttributeSchema, t.Unknown()])),
    LabelAttribute: t.Optional(t.Intersect([ClarifyLabelAttributeSchema, t.Unknown()])),
    LabelHeaders: t.Optional(t.Intersect([ClarifyLabelHeadersSchema, t.Unknown()])),
    FeatureHeaders: t.Optional(t.Intersect([ClarifyFeatureHeadersSchema, t.Unknown()])),
    FeatureTypes: t.Optional(t.Intersect([ClarifyFeatureTypesSchema, t.Unknown()])),
  },
  { description: 'The inference configuration parameter for the model container.' },
)

export const ClarifyMimeTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/[a-zA-Z0-9](-*[a-zA-Z0-9+.])*',
  maxLength: 255,
})

export const ClarifyShapBaselineSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 4096,
})

export const ClarifyShapBaselineConfigSchema = t.Object(
  {
    MimeType: t.Optional(t.Intersect([ClarifyMimeTypeSchema, t.Unknown()])),
    ShapBaseline: t.Optional(t.Intersect([ClarifyShapBaselineSchema, t.Unknown()])),
    ShapBaselineUri: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration for the <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-feature-attribute-shap-baselines.html">SHAP baseline</a> (also called the background or reference dataset) of the Kernal SHAP algorithm.</p> <note> <ul> <li> <p>The number of records in the baseline data determines the size of the synthetic dataset, which has an impact on latency of explainability requests. For more information, see the <b>Synthetic data</b> of <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-create-endpoint.html">Configure and create an endpoint</a>.</p> </li> <li> <p> <code>ShapBaseline</code> and <code>ShapBaselineUri</code> are mutually exclusive parameters. One or the either is required to configure a SHAP baseline. </p> </li> </ul> </note>',
  },
)

export const ClarifyShapNumberOfSamplesSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ClarifyShapUseLogitSchema = t.Boolean()

export const ClarifyShapSeedSchema = t.Integer({ maximum: 9007199254740991 })

export const ClarifyTextLanguageSchema = t.UnionEnum(
  [
    'af',
    'sq',
    'ar',
    'hy',
    'eu',
    'bn',
    'bg',
    'ca',
    'zh',
    'hr',
    'cs',
    'da',
    'nl',
    'en',
    'et',
    'fi',
    'fr',
    'de',
    'el',
    'gu',
    'he',
    'hi',
    'hu',
    'is',
    'id',
    'ga',
    'it',
    'kn',
    'ky',
    'lv',
    'lt',
    'lb',
    'mk',
    'ml',
    'mr',
    'ne',
    'nb',
    'fa',
    'pl',
    'pt',
    'ro',
    'ru',
    'sa',
    'sr',
    'tn',
    'si',
    'sk',
    'sl',
    'es',
    'sv',
    'tl',
    'ta',
    'tt',
    'te',
    'tr',
    'uk',
    'ur',
    'yo',
    'lij',
    'xx',
  ],
  { default: undefined },
)

export const ClarifyTextGranularitySchema = t.UnionEnum(['token', 'sentence', 'paragraph'], {
  default: undefined,
})

export const ClarifyTextConfigSchema = t.Object(
  {
    Language: t.Intersect([ClarifyTextLanguageSchema, t.Unknown()]),
    Granularity: t.Intersect([ClarifyTextGranularitySchema, t.Unknown()]),
  },
  {
    description:
      'A parameter used to configure the SageMaker Clarify explainer to treat text features as text so that explanations are provided for individual units of text. Required only for natural language processing (NLP) explainability. ',
  },
)

export const ClarifyShapConfigSchema = t.Object(
  {
    ShapBaselineConfig: t.Intersect([ClarifyShapBaselineConfigSchema, t.Unknown()]),
    NumberOfSamples: t.Optional(t.Intersect([ClarifyShapNumberOfSamplesSchema, t.Unknown()])),
    UseLogit: t.Optional(t.Intersect([ClarifyShapUseLogitSchema, t.Unknown()])),
    Seed: t.Optional(t.Intersect([ClarifyShapSeedSchema, t.Unknown()])),
    TextConfig: t.Optional(t.Intersect([ClarifyTextConfigSchema, t.Unknown()])),
  },
  { description: 'The configuration for SHAP analysis using SageMaker Clarify Explainer.' },
)

export const ClarifyExplainerConfigSchema = t.Object(
  {
    EnableExplanations: t.Optional(t.Intersect([ClarifyEnableExplanationsSchema, t.Unknown()])),
    InferenceConfig: t.Optional(t.Intersect([ClarifyInferenceConfigSchema, t.Unknown()])),
    ShapConfig: t.Intersect([ClarifyShapConfigSchema, t.Unknown()]),
  },
  { description: 'The configuration parameters for the SageMaker Clarify explainer.' },
)

export const ExplainerConfigSchema = t.Object(
  { ClarifyExplainerConfig: t.Optional(t.Intersect([ClarifyExplainerConfigSchema, t.Unknown()])) },
  { description: 'A parameter to activate explainers.' },
)

export const CreateEndpointConfigInputSchema = t.Object(
  {
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    ProductionVariants: t.Intersect([ProductionVariantListSchema, t.Unknown()]),
    DataCaptureConfig: t.Optional(DataCaptureConfigSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    AsyncInferenceConfig: t.Optional(t.Intersect([AsyncInferenceConfigSchema, t.Unknown()])),
    ExplainerConfig: t.Optional(t.Intersect([ExplainerConfigSchema, t.Unknown()])),
    ShadowProductionVariants: t.Optional(t.Intersect([ProductionVariantListSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointConfigInput' },
)

export const ExperimentArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:experiment/.*',
  maxLength: 256,
})

export const CreateExperimentResponseSchema = t.Object({
  ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
})

export const CreateExperimentRequestSchema = t.Object(
  {
    ExperimentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateExperimentRequest' },
)

export const FeatureGroupArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:feature-group/.*',
  maxLength: 256,
})

export const CreateFeatureGroupResponseSchema = t.Object({
  FeatureGroupArn: t.Intersect([FeatureGroupArnSchema, t.Unknown()]),
})

export const FeatureGroupNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([_-]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const FeatureNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const FeatureTypeSchema = t.UnionEnum(['Integral', 'Fractional', 'String'], {
  default: undefined,
})

export const FeatureDefinitionSchema = t.Object(
  {
    FeatureName: t.Optional(t.Intersect([FeatureNameSchema, t.Unknown()])),
    FeatureType: t.Optional(t.Intersect([FeatureTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A list of features. You must include <code>FeatureName</code> and <code>FeatureType</code>. Valid feature <code>FeatureType</code>s are <code>Integral</code>, <code>Fractional</code> and <code>String</code>. ',
  },
)

export const FeatureDefinitionsSchema = t.Array(FeatureDefinitionSchema, {
  minItems: 1,
  maxItems: 2500,
})

export const OnlineStoreSecurityConfigSchema = t.Object(
  { KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])) },
  { description: 'The security configuration for <code>OnlineStore</code>.' },
)

export const OnlineStoreConfigSchema = t.Object(
  {
    SecurityConfig: t.Optional(t.Intersect([OnlineStoreSecurityConfigSchema, t.Unknown()])),
    EnableOnlineStore: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Use this to specify the Amazon Web Services Key Management Service (KMS) Key ID, or <code>KMSKeyId</code>, for at rest data encryption. You can turn <code>OnlineStore</code> on or off by specifying the <code>EnableOnlineStore</code> flag at General Assembly.</p> <p>The default value is <code>False</code>.</p>',
  },
)

export const S3StorageConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ResolvedOutputS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon Simple Storage (Amazon S3) location and and security configuration for <code>OfflineStore</code>.',
  },
)

export const TableNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CatalogSchema = t.String({ minLength: 1, maxLength: 255 })

export const DatabaseSchema = t.String({ minLength: 1, maxLength: 255 })

export const DataCatalogConfigSchema = t.Object(
  {
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    Catalog: t.Intersect([CatalogSchema, t.Unknown()]),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
  },
  {
    description:
      'The meta data of the Glue table which serves as data catalog for the <code>OfflineStore</code>. ',
  },
)

export const TableFormatSchema = t.UnionEnum(['Glue', 'Iceberg'], { default: undefined })

export const OfflineStoreConfigSchema = t.Object(
  {
    S3StorageConfig: t.Intersect([S3StorageConfigSchema, t.Unknown()]),
    DisableGlueTableCreation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataCatalogConfig: t.Optional(t.Intersect([DataCatalogConfigSchema, t.Unknown()])),
    TableFormat: t.Optional(t.Intersect([TableFormatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration of an <code>OfflineStore</code>.</p> <p>Provide an <code>OfflineStoreConfig</code> in a request to <code>CreateFeatureGroup</code> to create an <code>OfflineStore</code>.</p> <p>To encrypt an <code>OfflineStore</code> using at rest data encryption, specify Amazon Web Services Key Management Service (KMS) key ID, or <code>KMSKeyId</code>, in <code>S3StorageConfig</code>.</p>',
  },
)

export const DescriptionSchema = t.String({ maxLength: 128 })

export const CreateFeatureGroupRequestSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    RecordIdentifierFeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
    EventTimeFeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
    FeatureDefinitions: t.Intersect([FeatureDefinitionsSchema, t.Unknown()]),
    OnlineStoreConfig: t.Optional(t.Intersect([OnlineStoreConfigSchema, t.Unknown()])),
    OfflineStoreConfig: t.Optional(t.Intersect([OfflineStoreConfigSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFeatureGroupRequest' },
)

export const FlowDefinitionArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
  maxLength: 1024,
})

export const CreateFlowDefinitionResponseSchema = t.Object({
  FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
})

export const FlowDefinitionNameSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const AwsManagedHumanLoopRequestSourceSchema = t.UnionEnum(
  ['AWS/Rekognition/DetectModerationLabels/Image/V3', 'AWS/Textract/AnalyzeDocument/Forms/V1'],
  { default: undefined },
)

export const HumanLoopRequestSourceSchema = t.Object(
  {
    AwsManagedHumanLoopRequestSource: t.Intersect([
      AwsManagedHumanLoopRequestSourceSchema,
      t.Unknown(),
    ]),
  },
  { description: 'Container for configuring the source of human task requests.' },
)

export const HumanLoopActivationConditionsSchema = t.String({ maxLength: 10240 })

export const HumanLoopActivationConditionsConfigSchema = t.Object(
  {
    HumanLoopActivationConditions: t.Intersect([HumanLoopActivationConditionsSchema, t.Unknown()]),
  },
  {
    description:
      'Defines under what conditions SageMaker creates a human loop. Used within <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateFlowDefinition.html">CreateFlowDefinition</a>. See <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HumanLoopActivationConditionsConfig.html">HumanLoopActivationConditionsConfig</a> for the required format of activation conditions.',
  },
)

export const HumanLoopActivationConfigSchema = t.Object(
  {
    HumanLoopActivationConditionsConfig: t.Intersect([
      HumanLoopActivationConditionsConfigSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'Provides information about how and under what conditions SageMaker creates a human loop. If <code>HumanLoopActivationConfig</code> is not given, then all requests go to humans.',
  },
)

export const WorkteamArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:workteam/.*',
  maxLength: 256,
})

export const HumanTaskUiArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:human-task-ui/.*',
  maxLength: 1024,
})

export const FlowDefinitionTaskTitleSchema = t.String({
  pattern: '^[\\t\\n\\r -\\uD7FF\\uE000-\\uFFFD]*$',
  minLength: 1,
  maxLength: 128,
})

export const FlowDefinitionTaskDescriptionSchema = t.String({
  pattern: '.+',
  minLength: 1,
  maxLength: 255,
})

export const FlowDefinitionTaskCountSchema = t.Integer({ minimum: 1, maximum: 3 })

export const FlowDefinitionTaskAvailabilityLifetimeInSecondsSchema = t.Integer({
  minimum: 1,
  maximum: 864000,
})

export const FlowDefinitionTaskTimeLimitInSecondsSchema = t.Integer({ minimum: 30, maximum: 28800 })

export const FlowDefinitionTaskKeywordSchema = t.String({
  pattern: '^[A-Za-z0-9]+( [A-Za-z0-9]+)*$',
  minLength: 1,
  maxLength: 30,
})

export const FlowDefinitionTaskKeywordsSchema = t.Array(FlowDefinitionTaskKeywordSchema, {
  minItems: 1,
  maxItems: 5,
})

export const DollarsSchema = t.Integer({ minimum: 0, maximum: 2 })

export const CentsSchema = t.Integer({ minimum: 0, maximum: 99 })

export const TenthFractionsOfACentSchema = t.Integer({ minimum: 0, maximum: 9 })

export const USDSchema = t.Object(
  {
    Dollars: t.Optional(t.Intersect([DollarsSchema, t.Unknown()])),
    Cents: t.Optional(t.Intersect([CentsSchema, t.Unknown()])),
    TenthFractionsOfACent: t.Optional(t.Intersect([TenthFractionsOfACentSchema, t.Unknown()])),
  },
  { description: 'Represents an amount of money in United States dollars.' },
)

export const PublicWorkforceTaskPriceSchema = t.Object(
  { AmountInUsd: t.Optional(t.Intersect([USDSchema, t.Unknown()])) },
  {
    description:
      '<p>Defines the amount of money paid to an Amazon Mechanical Turk worker for each task performed. </p> <p>Use one of the following prices for bounding box tasks. Prices are in US dollars and should be based on the complexity of the task; the longer it takes in your initial testing, the more you should offer.</p> <ul> <li> <p>0.036</p> </li> <li> <p>0.048</p> </li> <li> <p>0.060</p> </li> <li> <p>0.072</p> </li> <li> <p>0.120</p> </li> <li> <p>0.240</p> </li> <li> <p>0.360</p> </li> <li> <p>0.480</p> </li> <li> <p>0.600</p> </li> <li> <p>0.720</p> </li> <li> <p>0.840</p> </li> <li> <p>0.960</p> </li> <li> <p>1.080</p> </li> <li> <p>1.200</p> </li> </ul> <p>Use one of the following prices for image classification, text classification, and custom tasks. Prices are in US dollars.</p> <ul> <li> <p>0.012</p> </li> <li> <p>0.024</p> </li> <li> <p>0.036</p> </li> <li> <p>0.048</p> </li> <li> <p>0.060</p> </li> <li> <p>0.072</p> </li> <li> <p>0.120</p> </li> <li> <p>0.240</p> </li> <li> <p>0.360</p> </li> <li> <p>0.480</p> </li> <li> <p>0.600</p> </li> <li> <p>0.720</p> </li> <li> <p>0.840</p> </li> <li> <p>0.960</p> </li> <li> <p>1.080</p> </li> <li> <p>1.200</p> </li> </ul> <p>Use one of the following prices for semantic segmentation tasks. Prices are in US dollars.</p> <ul> <li> <p>0.840</p> </li> <li> <p>0.960</p> </li> <li> <p>1.080</p> </li> <li> <p>1.200</p> </li> </ul> <p>Use one of the following prices for Textract AnalyzeDocument Important Form Key Amazon Augmented AI review tasks. Prices are in US dollars.</p> <ul> <li> <p>2.400 </p> </li> <li> <p>2.280 </p> </li> <li> <p>2.160 </p> </li> <li> <p>2.040 </p> </li> <li> <p>1.920 </p> </li> <li> <p>1.800 </p> </li> <li> <p>1.680 </p> </li> <li> <p>1.560 </p> </li> <li> <p>1.440 </p> </li> <li> <p>1.320 </p> </li> <li> <p>1.200 </p> </li> <li> <p>1.080 </p> </li> <li> <p>0.960 </p> </li> <li> <p>0.840 </p> </li> <li> <p>0.720 </p> </li> <li> <p>0.600 </p> </li> <li> <p>0.480 </p> </li> <li> <p>0.360 </p> </li> <li> <p>0.240 </p> </li> <li> <p>0.120 </p> </li> <li> <p>0.072 </p> </li> <li> <p>0.060 </p> </li> <li> <p>0.048 </p> </li> <li> <p>0.036 </p> </li> <li> <p>0.024 </p> </li> <li> <p>0.012 </p> </li> </ul> <p>Use one of the following prices for Rekognition DetectModerationLabels Amazon Augmented AI review tasks. Prices are in US dollars.</p> <ul> <li> <p>1.200 </p> </li> <li> <p>1.080 </p> </li> <li> <p>0.960 </p> </li> <li> <p>0.840 </p> </li> <li> <p>0.720 </p> </li> <li> <p>0.600 </p> </li> <li> <p>0.480 </p> </li> <li> <p>0.360 </p> </li> <li> <p>0.240 </p> </li> <li> <p>0.120 </p> </li> <li> <p>0.072 </p> </li> <li> <p>0.060 </p> </li> <li> <p>0.048 </p> </li> <li> <p>0.036 </p> </li> <li> <p>0.024 </p> </li> <li> <p>0.012 </p> </li> </ul> <p>Use one of the following prices for Amazon Augmented AI custom human review tasks. Prices are in US dollars.</p> <ul> <li> <p>1.200 </p> </li> <li> <p>1.080 </p> </li> <li> <p>0.960 </p> </li> <li> <p>0.840 </p> </li> <li> <p>0.720 </p> </li> <li> <p>0.600 </p> </li> <li> <p>0.480 </p> </li> <li> <p>0.360 </p> </li> <li> <p>0.240 </p> </li> <li> <p>0.120 </p> </li> <li> <p>0.072 </p> </li> <li> <p>0.060 </p> </li> <li> <p>0.048 </p> </li> <li> <p>0.036 </p> </li> <li> <p>0.024 </p> </li> <li> <p>0.012 </p> </li> </ul>',
  },
)

export const HumanLoopConfigSchema = t.Object(
  {
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    HumanTaskUiArn: t.Intersect([HumanTaskUiArnSchema, t.Unknown()]),
    TaskTitle: t.Intersect([FlowDefinitionTaskTitleSchema, t.Unknown()]),
    TaskDescription: t.Intersect([FlowDefinitionTaskDescriptionSchema, t.Unknown()]),
    TaskCount: t.Intersect([FlowDefinitionTaskCountSchema, t.Unknown()]),
    TaskAvailabilityLifetimeInSeconds: t.Optional(
      t.Intersect([FlowDefinitionTaskAvailabilityLifetimeInSecondsSchema, t.Unknown()]),
    ),
    TaskTimeLimitInSeconds: t.Optional(
      t.Intersect([FlowDefinitionTaskTimeLimitInSecondsSchema, t.Unknown()]),
    ),
    TaskKeywords: t.Optional(t.Intersect([FlowDefinitionTaskKeywordsSchema, t.Unknown()])),
    PublicWorkforceTaskPrice: t.Optional(PublicWorkforceTaskPriceSchema),
  },
  { description: 'Describes the work to be performed by human workers.' },
)

export const FlowDefinitionOutputConfigSchema = t.Object(
  {
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Contains information about where human output will be stored.' },
)

export const CreateFlowDefinitionRequestSchema = t.Object(
  {
    FlowDefinitionName: t.Intersect([FlowDefinitionNameSchema, t.Unknown()]),
    HumanLoopRequestSource: t.Optional(t.Intersect([HumanLoopRequestSourceSchema, t.Unknown()])),
    HumanLoopActivationConfig: t.Optional(
      t.Intersect([HumanLoopActivationConfigSchema, t.Unknown()]),
    ),
    HumanLoopConfig: t.Intersect([HumanLoopConfigSchema, t.Unknown()]),
    OutputConfig: t.Intersect([FlowDefinitionOutputConfigSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFlowDefinitionRequest' },
)

export const HubArnSchema = t.String({ pattern: '.*', maxLength: 255 })

export const CreateHubResponseSchema = t.Object({
  HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
})

export const HubNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const HubDescriptionSchema = t.String({ pattern: '.*', maxLength: 1023 })

export const HubDisplayNameSchema = t.String({ pattern: '.*', maxLength: 255 })

export const HubSearchKeywordSchema = t.String({ pattern: '^[^A-Z]*$', maxLength: 255 })

export const HubSearchKeywordListSchema = t.Array(HubSearchKeywordSchema, { maxItems: 50 })

export const S3OutputPathSchema = t.String({
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  maxLength: 1024,
})

export const HubS3StorageConfigSchema = t.Object(
  { S3OutputPath: t.Optional(t.Intersect([S3OutputPathSchema, t.Unknown()])) },
  { description: 'The Amazon S3 storage configuration of a hub.' },
)

export const CreateHubRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubDescription: t.Intersect([HubDescriptionSchema, t.Unknown()]),
    HubDisplayName: t.Optional(t.Intersect([HubDisplayNameSchema, t.Unknown()])),
    HubSearchKeywords: t.Optional(t.Intersect([HubSearchKeywordListSchema, t.Unknown()])),
    S3StorageConfig: t.Optional(t.Intersect([HubS3StorageConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHubRequest' },
)

export const CreateHumanTaskUiResponseSchema = t.Object({
  HumanTaskUiArn: t.Intersect([HumanTaskUiArnSchema, t.Unknown()]),
})

export const HumanTaskUiNameSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export const TemplateContentSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 128000,
})

export const UiTemplateSchema = t.Object(
  { Content: t.Intersect([TemplateContentSchema, t.Unknown()]) },
  { description: 'The Liquid template for the worker user interface.' },
)

export const CreateHumanTaskUiRequestSchema = t.Object(
  {
    HumanTaskUiName: t.Intersect([HumanTaskUiNameSchema, t.Unknown()]),
    UiTemplate: UiTemplateSchema,
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHumanTaskUiRequest' },
)

export const HyperParameterTuningJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:hyper-parameter-tuning-job/.*',
  maxLength: 256,
})

export const CreateHyperParameterTuningJobResponseSchema = t.Object({
  HyperParameterTuningJobArn: t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()]),
})

export const HyperParameterTuningJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,31}',
  minLength: 1,
  maxLength: 32,
})

export const HyperParameterTuningJobStrategyTypeSchema = t.UnionEnum(
  ['Bayesian', 'Random', 'Hyperband', 'Grid'],
  {
    description:
      'The strategy hyperparameter tuning uses to find the best combination of hyperparameters for your model. ',
    default: undefined,
  },
)

export const HyperbandStrategyMinResourceSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const HyperbandStrategyMaxResourceSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const HyperbandStrategyConfigSchema = t.Object(
  {
    MinResource: t.Optional(t.Intersect([HyperbandStrategyMinResourceSchema, t.Unknown()])),
    MaxResource: t.Optional(t.Intersect([HyperbandStrategyMaxResourceSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for <code>Hyperband</code>, a multi-fidelity based hyperparameter tuning strategy. <code>Hyperband</code> uses the final and intermediate results of a training job to dynamically allocate resources to utilized hyperparameter configurations while automatically stopping under-performing configurations. This parameter should be provided only if <code>Hyperband</code> is selected as the <code>StrategyConfig</code> under the <code>HyperParameterTuningJobConfig</code> API.',
  },
)

export const HyperParameterTuningJobStrategyConfigSchema = t.Object(
  {
    HyperbandStrategyConfig: t.Optional(t.Intersect([HyperbandStrategyConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for a training job launched by a hyperparameter tuning job. Choose <code>Bayesian</code> for Bayesian optimization, and <code>Random</code> for random search optimization. For more advanced use cases, use <code>Hyperband</code>, which evaluates objective metrics for training jobs after every epoch. For more information about strategies, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html">How Hyperparameter Tuning Works</a>.',
  },
)

export const MaxNumberOfTrainingJobsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxParallelTrainingJobsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const HyperParameterTuningMaxRuntimeInSecondsSchema = t.Integer({
  minimum: 120,
  maximum: 15768000,
})

export const ResourceLimitsSchema = t.Object(
  {
    MaxNumberOfTrainingJobs: t.Optional(t.Intersect([MaxNumberOfTrainingJobsSchema, t.Unknown()])),
    MaxParallelTrainingJobs: t.Intersect([MaxParallelTrainingJobsSchema, t.Unknown()]),
    MaxRuntimeInSeconds: t.Optional(
      t.Intersect([HyperParameterTuningMaxRuntimeInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the maximum number of training jobs and parallel training jobs that a hyperparameter tuning job can launch.',
  },
)

export const ParameterKeySchema = t.String({ pattern: '.*', maxLength: 256 })

export const HyperParameterScalingTypeSchema = t.UnionEnum(
  ['Auto', 'Linear', 'Logarithmic', 'ReverseLogarithmic'],
  { default: undefined },
)

export const IntegerParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([ParameterKeySchema, t.Unknown()]),
    MinValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    MaxValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    ScalingType: t.Optional(t.Intersect([HyperParameterScalingTypeSchema, t.Unknown()])),
  },
  {
    description:
      'For a hyperparameter of the integer type, specifies the range that a hyperparameter tuning job searches.',
  },
)

export const IntegerParameterRangesSchema = t.Array(IntegerParameterRangeSchema, {
  minItems: 0,
  maxItems: 30,
})

export const ContinuousParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([ParameterKeySchema, t.Unknown()]),
    MinValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    MaxValue: t.Intersect([ParameterValueSchema, t.Unknown()]),
    ScalingType: t.Optional(t.Intersect([HyperParameterScalingTypeSchema, t.Unknown()])),
  },
  { description: 'A list of continuous hyperparameters to tune.' },
)

export const ContinuousParameterRangesSchema = t.Array(ContinuousParameterRangeSchema, {
  minItems: 0,
  maxItems: 30,
})

export const CategoricalParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([ParameterKeySchema, t.Unknown()]),
    Values: t.Intersect([ParameterValuesSchema, t.Unknown()]),
  },
  { description: 'A list of categorical hyperparameters to tune.' },
)

export const CategoricalParameterRangesSchema = t.Array(CategoricalParameterRangeSchema, {
  minItems: 0,
  maxItems: 30,
})

export const ParameterRangesSchema = t.Object(
  {
    IntegerParameterRanges: t.Optional(t.Intersect([IntegerParameterRangesSchema, t.Unknown()])),
    ContinuousParameterRanges: t.Optional(
      t.Intersect([ContinuousParameterRangesSchema, t.Unknown()]),
    ),
    CategoricalParameterRanges: t.Optional(
      t.Intersect([CategoricalParameterRangesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Specifies ranges of integer, continuous, and categorical hyperparameters that a hyperparameter tuning job searches. The hyperparameter tuning job launches training jobs with hyperparameter values within these ranges to find the combination of values that result in the training job with the best performance as measured by the objective metric of the hyperparameter tuning job.</p> <note> <p>The maximum number of items specified for <code>Array Members</code> refers to the maximum number of hyperparameters for each range and also the maximum for the hyperparameter tuning job itself. That is, the sum of the number of hyperparameters for all the ranges can't exceed the maximum number specified.</p> </note>",
  },
)

export const TrainingJobEarlyStoppingTypeSchema = t.UnionEnum(['Off', 'Auto'], {
  default: undefined,
})

export const TargetObjectiveMetricValueSchema = t.Number({ format: 'float' })

export const MaxNumberOfTrainingJobsNotImprovingSchema = t.Integer({
  minimum: 3,
  maximum: 9007199254740991,
})

export const BestObjectiveNotImprovingSchema = t.Object(
  {
    MaxNumberOfTrainingJobsNotImproving: t.Optional(
      t.Intersect([MaxNumberOfTrainingJobsNotImprovingSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A structure that keeps track of which training jobs launched by your hyperparameter tuning job are not improving model performance as evaluated against an objective function.',
  },
)

export const CompleteOnConvergenceSchema = t.UnionEnum(['Disabled', 'Enabled'], {
  default: undefined,
})

export const ConvergenceDetectedSchema = t.Object(
  { CompleteOnConvergence: t.Optional(t.Intersect([CompleteOnConvergenceSchema, t.Unknown()])) },
  {
    description:
      'A flag to indicating that automatic model tuning (AMT) has detected model convergence, defined as a lack of significant improvement (1% or less) against an objective metric.',
  },
)

export const TuningJobCompletionCriteriaSchema = t.Object(
  {
    TargetObjectiveMetricValue: t.Optional(
      t.Intersect([TargetObjectiveMetricValueSchema, t.Unknown()]),
    ),
    BestObjectiveNotImproving: t.Optional(
      t.Intersect([BestObjectiveNotImprovingSchema, t.Unknown()]),
    ),
    ConvergenceDetected: t.Optional(t.Intersect([ConvergenceDetectedSchema, t.Unknown()])),
  },
  { description: 'The job completion criteria.' },
)

export const RandomSeedSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const HyperParameterTuningJobConfigSchema = t.Object(
  {
    Strategy: t.Intersect([HyperParameterTuningJobStrategyTypeSchema, t.Unknown()]),
    StrategyConfig: t.Optional(
      t.Intersect([HyperParameterTuningJobStrategyConfigSchema, t.Unknown()]),
    ),
    HyperParameterTuningJobObjective: t.Optional(
      t.Intersect([HyperParameterTuningJobObjectiveSchema, t.Unknown()]),
    ),
    ResourceLimits: t.Intersect([ResourceLimitsSchema, t.Unknown()]),
    ParameterRanges: t.Optional(t.Intersect([ParameterRangesSchema, t.Unknown()])),
    TrainingJobEarlyStoppingType: t.Optional(
      t.Intersect([TrainingJobEarlyStoppingTypeSchema, t.Unknown()]),
    ),
    TuningJobCompletionCriteria: t.Optional(
      t.Intersect([TuningJobCompletionCriteriaSchema, t.Unknown()]),
    ),
    RandomSeed: t.Optional(t.Intersect([RandomSeedSchema, t.Unknown()])),
  },
  { description: 'Configures a hyperparameter tuning job.' },
)

export const HyperParameterTrainingJobDefinitionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const AlgorithmImageSchema = t.String({ pattern: '.*', maxLength: 255 })

export const ArnOrNameSchema = t.String({
  pattern:
    '(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)$',
  minLength: 1,
  maxLength: 170,
})

export const HyperParameterAlgorithmSpecificationSchema = t.Object(
  {
    TrainingImage: t.Optional(t.Intersect([AlgorithmImageSchema, t.Unknown()])),
    TrainingInputMode: TrainingInputModeSchema,
    AlgorithmName: t.Optional(t.Intersect([ArnOrNameSchema, t.Unknown()])),
    MetricDefinitions: t.Optional(t.Intersect([MetricDefinitionListSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies which training algorithm to use for training jobs that a hyperparameter tuning job launches and the metrics to monitor.',
  },
)

export const CheckpointConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    LocalPath: t.Optional(t.Intersect([DirectoryPathSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the output location for managed spot training checkpoint data. ',
  },
)

export const MaximumRetryAttemptsSchema = t.Integer({ minimum: 1, maximum: 30 })

export const RetryStrategySchema = t.Object(
  { MaximumRetryAttempts: t.Intersect([MaximumRetryAttemptsSchema, t.Unknown()]) },
  {
    description:
      'The retry strategy to use when a training job fails due to an <code>InternalServerError</code>. <code>RetryStrategy</code> is specified as part of the <code>CreateTrainingJob</code> and <code>CreateHyperParameterTuningJob</code> requests. You can add the <code>StoppingCondition</code> parameter to the request to limit the training time for the complete job.',
  },
)

export const OptionalVolumeSizeInGBSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const HyperParameterTuningAllocationStrategySchema = t.Literal('Prioritized')

export const HyperParameterTuningInstanceConfigSchema = t.Object(
  {
    InstanceType: t.Intersect([TrainingInstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([TrainingInstanceCountSchema, t.Unknown()]),
    VolumeSizeInGB: t.Intersect([VolumeSizeInGBSchema, t.Unknown()]),
  },
  {
    description:
      'The configuration for hyperparameter tuning resources for use in training jobs launched by the tuning job. These resources include compute instances and storage volumes. Specify one or more compute instance configurations and allocation strategies to select resources (optional).',
  },
)

export const HyperParameterTuningInstanceConfigsSchema = t.Array(
  HyperParameterTuningInstanceConfigSchema,
  { minItems: 1, maxItems: 6 },
)

export const HyperParameterTuningResourceConfigSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([TrainingInstanceTypeSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([TrainingInstanceCountSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([OptionalVolumeSizeInGBSchema, t.Unknown()])),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    AllocationStrategy: t.Optional(
      t.Intersect([HyperParameterTuningAllocationStrategySchema, t.Unknown()]),
    ),
    InstanceConfigs: t.Optional(
      t.Intersect([HyperParameterTuningInstanceConfigsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The configuration of resources, including compute instances and storage volumes for use in training jobs launched by hyperparameter tuning jobs. <code>HyperParameterTuningResourceConfig</code> is similar to <code>ResourceConfig</code>, but has the additional <code>InstanceConfigs</code> and <code>AllocationStrategy</code> fields to allow for flexible instance management. Specify one or more instance types, count, and the allocation strategy for instance selection.</p> <note> <p> <code>HyperParameterTuningResourceConfig</code> supports the capabilities of <code>ResourceConfig</code> with the exception of <code>KeepAlivePeriodInSeconds</code>. Hyperparameter tuning jobs use warm pools by default, which reuse clusters between training jobs.</p> </note>',
  },
)

export const HyperParameterTrainingJobEnvironmentValueSchema = t.String({
  pattern: '[\\S\\s]*',
  maxLength: 512,
})

export const HyperParameterTrainingJobEnvironmentMapSchema = t.Record(
  t.String(),
  HyperParameterTrainingJobEnvironmentValueSchema,
  { maxProperties: 48 },
)

export const HyperParameterTrainingJobDefinitionSchema = t.Object(
  {
    DefinitionName: t.Optional(
      t.Intersect([HyperParameterTrainingJobDefinitionNameSchema, t.Unknown()]),
    ),
    TuningObjective: t.Optional(HyperParameterTuningJobObjectiveSchema),
    HyperParameterRanges: t.Optional(ParameterRangesSchema),
    StaticHyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    AlgorithmSpecification: t.Intersect([HyperParameterAlgorithmSpecificationSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    ResourceConfig: t.Optional(t.Intersect([ResourceConfigSchema, t.Unknown()])),
    StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableManagedSpotTraining: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CheckpointConfig: t.Optional(CheckpointConfigSchema),
    RetryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    HyperParameterTuningResourceConfig: t.Optional(
      t.Intersect([HyperParameterTuningResourceConfigSchema, t.Unknown()]),
    ),
    Environment: t.Optional(
      t.Intersect([HyperParameterTrainingJobEnvironmentMapSchema, t.Unknown()]),
    ),
  },
  { description: 'Defines the training jobs launched by a hyperparameter tuning job.' },
)

export const HyperParameterTrainingJobDefinitionsSchema = t.Array(
  HyperParameterTrainingJobDefinitionSchema,
  { minItems: 1, maxItems: 10 },
)

export const ParentHyperParameterTuningJobSchema = t.Object(
  {
    HyperParameterTuningJobName: t.Optional(
      t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A previously completed or stopped hyperparameter tuning job to be used as a starting point for a new hyperparameter tuning job.',
  },
)

export const ParentHyperParameterTuningJobsSchema = t.Array(ParentHyperParameterTuningJobSchema, {
  minItems: 1,
  maxItems: 5,
})

export const HyperParameterTuningJobWarmStartTypeSchema = t.UnionEnum(
  ['IdenticalDataAndAlgorithm', 'TransferLearning'],
  { default: undefined },
)

export const HyperParameterTuningJobWarmStartConfigSchema = t.Object(
  {
    ParentHyperParameterTuningJobs: t.Intersect([
      ParentHyperParameterTuningJobsSchema,
      t.Unknown(),
    ]),
    WarmStartType: t.Intersect([HyperParameterTuningJobWarmStartTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Specifies the configuration for a hyperparameter tuning job that uses one or more previous hyperparameter tuning jobs as a starting point. The results of previous tuning jobs are used to inform which combinations of hyperparameters to search over in the new tuning job.</p> <p>All training jobs launched by the new hyperparameter tuning job are evaluated by using the objective metric, and the training job that performs the best is compared to the best training jobs from the parent tuning jobs. From these, the training job that performs the best as measured by the objective metric is returned as the overall best training job.</p> <note> <p>All training jobs launched by parent hyperparameter tuning jobs and the new hyperparameter tuning jobs count against the limit of training jobs for the tuning job.</p> </note>',
  },
)

export const CreateHyperParameterTuningJobRequestSchema = t.Object(
  {
    HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
    HyperParameterTuningJobConfig: t.Intersect([HyperParameterTuningJobConfigSchema, t.Unknown()]),
    TrainingJobDefinition: t.Optional(
      t.Intersect([HyperParameterTrainingJobDefinitionSchema, t.Unknown()]),
    ),
    TrainingJobDefinitions: t.Optional(
      t.Intersect([HyperParameterTrainingJobDefinitionsSchema, t.Unknown()]),
    ),
    WarmStartConfig: t.Optional(
      t.Intersect([HyperParameterTuningJobWarmStartConfigSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateHyperParameterTuningJobRequest' },
)

export const CreateImageResponseSchema = t.Object({
  ImageArn: t.Optional(t.Intersect([ImageArnSchema, t.Unknown()])),
})

export const ImageDescriptionSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const ImageDisplayNameSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 128,
})

export const CreateImageRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([ImageDescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ImageDisplayNameSchema, t.Unknown()])),
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateImageRequest' },
)

export const CreateImageVersionResponseSchema = t.Object({
  ImageVersionArn: t.Optional(t.Intersect([ImageVersionArnSchema, t.Unknown()])),
})

export const ImageBaseImageSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const ClientTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 36,
})

export const SageMakerImageVersionAliasSchema = t.String({
  pattern: '(?!^[.-])^([a-zA-Z0-9-_.]+)$',
  minLength: 1,
  maxLength: 128,
})

export const SageMakerImageVersionAliasesSchema = t.Array(SageMakerImageVersionAliasSchema)

export const VendorGuidanceSchema = t.UnionEnum(
  ['NOT_PROVIDED', 'STABLE', 'TO_BE_ARCHIVED', 'ARCHIVED'],
  { default: undefined },
)

export const JobTypeSchema = t.UnionEnum(['TRAINING', 'INFERENCE', 'NOTEBOOK_KERNEL'], {
  default: undefined,
})

export const MLFrameworkSchema = t.String({
  pattern: '^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$',
  minLength: 1,
  maxLength: 128,
})

export const ProgrammingLangSchema = t.String({
  pattern: '^[a-zA-Z]+ ?\\d+\\.\\d+(\\.\\d+)?$',
  minLength: 1,
  maxLength: 128,
})

export const ProcessorSchema = t.UnionEnum(['CPU', 'GPU'], { default: undefined })

export const HorovodSchema = t.Boolean()

export const ReleaseNotesSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const CreateImageVersionRequestSchema = t.Object(
  {
    BaseImage: t.Intersect([ImageBaseImageSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    Aliases: t.Optional(t.Intersect([SageMakerImageVersionAliasesSchema, t.Unknown()])),
    VendorGuidance: t.Optional(t.Intersect([VendorGuidanceSchema, t.Unknown()])),
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    MLFramework: t.Optional(t.Intersect([MLFrameworkSchema, t.Unknown()])),
    ProgrammingLang: t.Optional(t.Intersect([ProgrammingLangSchema, t.Unknown()])),
    Processor: t.Optional(t.Intersect([ProcessorSchema, t.Unknown()])),
    Horovod: t.Optional(t.Intersect([HorovodSchema, t.Unknown()])),
    ReleaseNotes: t.Optional(t.Intersect([ReleaseNotesSchema, t.Unknown()])),
  },
  { title: 'CreateImageVersionRequest' },
)

export const InferenceExperimentArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:inference-experiment/.*',
  maxLength: 256,
})

export const CreateInferenceExperimentResponseSchema = t.Object({
  InferenceExperimentArn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
})

export const InferenceExperimentNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,119}',
  minLength: 1,
  maxLength: 120,
})

export const InferenceExperimentTypeSchema = t.Literal('ShadowMode')

export const TimestampSchema = t.Date()

export const InferenceExperimentScheduleSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The start and end times of an inference experiment.</p> <p>The maximum duration that you can set for an inference experiment is 30 days.</p>',
  },
)

export const InferenceExperimentDescriptionSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const ModelVariantNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([\\-a-zA-Z0-9]*[a-zA-Z0-9])?',
  maxLength: 63,
})

export const ModelInfrastructureTypeSchema = t.Literal('RealTimeInference')

export const InstanceTypeSchema = t.UnionEnum(
  [
    'ml.t2.medium',
    'ml.t2.large',
    'ml.t2.xlarge',
    'ml.t2.2xlarge',
    'ml.t3.medium',
    'ml.t3.large',
    'ml.t3.xlarge',
    'ml.t3.2xlarge',
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.m5d.large',
    'ml.m5d.xlarge',
    'ml.m5d.2xlarge',
    'ml.m5d.4xlarge',
    'ml.m5d.8xlarge',
    'ml.m5d.12xlarge',
    'ml.m5d.16xlarge',
    'ml.m5d.24xlarge',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.c5d.xlarge',
    'ml.c5d.2xlarge',
    'ml.c5d.4xlarge',
    'ml.c5d.9xlarge',
    'ml.c5d.18xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.p3dn.24xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
    'ml.r5.large',
    'ml.r5.xlarge',
    'ml.r5.2xlarge',
    'ml.r5.4xlarge',
    'ml.r5.8xlarge',
    'ml.r5.12xlarge',
    'ml.r5.16xlarge',
    'ml.r5.24xlarge',
    'ml.g5.xlarge',
    'ml.g5.2xlarge',
    'ml.g5.4xlarge',
    'ml.g5.8xlarge',
    'ml.g5.16xlarge',
    'ml.g5.12xlarge',
    'ml.g5.24xlarge',
    'ml.g5.48xlarge',
  ],
  { default: undefined },
)

export const TaskCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const RealTimeInferenceConfigSchema = t.Object(
  {
    InstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    InstanceCount: t.Intersect([TaskCountSchema, t.Unknown()]),
  },
  {
    description:
      'The infrastructure configuration for deploying the model to a real-time inference endpoint.',
  },
)

export const ModelInfrastructureConfigSchema = t.Object(
  {
    InfrastructureType: t.Intersect([ModelInfrastructureTypeSchema, t.Unknown()]),
    RealTimeInferenceConfig: t.Intersect([RealTimeInferenceConfigSchema, t.Unknown()]),
  },
  { description: 'The configuration for the infrastructure that the model will be deployed to.' },
)

export const ModelVariantConfigSchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    VariantName: t.Intersect([ModelVariantNameSchema, t.Unknown()]),
    InfrastructureConfig: t.Intersect([ModelInfrastructureConfigSchema, t.Unknown()]),
  },
  { description: 'Contains information about the deployment options of a model.' },
)

export const ModelVariantConfigListSchema = t.Array(ModelVariantConfigSchema, {
  minItems: 1,
  maxItems: 2,
})

export const InferenceExperimentDataStorageConfigSchema = t.Object(
  {
    Destination: t.Intersect([DestinationS3UriSchema, t.Unknown()]),
    KmsKey: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ContentType: t.Optional(CaptureContentTypeHeaderSchema),
  },
  {
    description:
      'The Amazon S3 location and configuration for storing inference request and response data.',
  },
)

export const ShadowModelVariantConfigSchema = t.Object(
  {
    ShadowModelVariantName: t.Intersect([ModelVariantNameSchema, t.Unknown()]),
    SamplingPercentage: t.Intersect([PercentageSchema, t.Unknown()]),
  },
  { description: 'The name and sampling percentage of a shadow variant.' },
)

export const ShadowModelVariantConfigListSchema = t.Array(ShadowModelVariantConfigSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ShadowModeConfigSchema = t.Object(
  {
    SourceModelVariantName: t.Intersect([ModelVariantNameSchema, t.Unknown()]),
    ShadowModelVariants: t.Intersect([ShadowModelVariantConfigListSchema, t.Unknown()]),
  },
  {
    description:
      ' The configuration of <code>ShadowMode</code> inference experiment type, which specifies a production variant to take all the inference requests, and a shadow variant to which Amazon SageMaker replicates a percentage of the inference requests. For the shadow variant it also specifies the percentage of requests that Amazon SageMaker replicates. ',
  },
)

export const CreateInferenceExperimentRequestSchema = t.Object(
  {
    Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]),
    Type: t.Intersect([InferenceExperimentTypeSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([InferenceExperimentScheduleSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([InferenceExperimentDescriptionSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    ModelVariants: t.Intersect([ModelVariantConfigListSchema, t.Unknown()]),
    DataStorageConfig: t.Optional(
      t.Intersect([InferenceExperimentDataStorageConfigSchema, t.Unknown()]),
    ),
    ShadowModeConfig: t.Intersect([ShadowModeConfigSchema, t.Unknown()]),
    KmsKey: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateInferenceExperimentRequest' },
)

export const RecommendationJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:inference-recommendations-job/.*',
  maxLength: 256,
})

export const CreateInferenceRecommendationsJobResponseSchema = t.Object({
  JobArn: t.Intersect([RecommendationJobArnSchema, t.Unknown()]),
})

export const RecommendationJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}',
  minLength: 1,
  maxLength: 64,
})

export const RecommendationJobTypeSchema = t.UnionEnum(['Default', 'Advanced'], {
  default: undefined,
})

export const JobDurationInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const TrafficTypeSchema = t.Literal('PHASES')

export const InitialNumberOfUsersSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const SpawnRateSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TrafficDurationInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PhaseSchema = t.Object(
  {
    InitialNumberOfUsers: t.Optional(t.Intersect([InitialNumberOfUsersSchema, t.Unknown()])),
    SpawnRate: t.Optional(t.Intersect([SpawnRateSchema, t.Unknown()])),
    DurationInSeconds: t.Optional(t.Intersect([TrafficDurationInSecondsSchema, t.Unknown()])),
  },
  { description: 'Defines the traffic pattern.' },
)

export const PhasesSchema = t.Array(PhaseSchema, { minItems: 1 })

export const TrafficPatternSchema = t.Object(
  {
    TrafficType: t.Optional(t.Intersect([TrafficTypeSchema, t.Unknown()])),
    Phases: t.Optional(t.Intersect([PhasesSchema, t.Unknown()])),
  },
  { description: 'Defines the traffic pattern of the load test.' },
)

export const MaxNumberOfTestsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxParallelOfTestsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RecommendationJobResourceLimitSchema = t.Object(
  {
    MaxNumberOfTests: t.Optional(t.Intersect([MaxNumberOfTestsSchema, t.Unknown()])),
    MaxParallelOfTests: t.Optional(t.Intersect([MaxParallelOfTestsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the maximum number of jobs that can run in parallel and the maximum number of jobs that can run.',
  },
)

export const InferenceSpecificationNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const String64Schema = t.String({ maxLength: 64 })

export const String128Schema = t.String({ maxLength: 128 })

export const CategoricalParameterRangeValuesSchema = t.Array(String128Schema, {
  minItems: 1,
  maxItems: 3,
})

export const CategoricalParameterSchema = t.Object(
  {
    Name: t.Intersect([String64Schema, t.Unknown()]),
    Value: t.Intersect([CategoricalParameterRangeValuesSchema, t.Unknown()]),
  },
  { description: 'Environment parameters you want to benchmark your load test against.' },
)

export const CategoricalParametersSchema = t.Array(CategoricalParameterSchema, {
  minItems: 1,
  maxItems: 5,
})

export const EnvironmentParameterRangesSchema = t.Object(
  {
    CategoricalParameterRanges: t.Optional(t.Intersect([CategoricalParametersSchema, t.Unknown()])),
  },
  { description: 'Specifies the range of environment parameters' },
)

export const EndpointInputConfigurationSchema = t.Object(
  {
    InstanceType: t.Intersect([ProductionVariantInstanceTypeSchema, t.Unknown()]),
    InferenceSpecificationName: t.Optional(
      t.Intersect([InferenceSpecificationNameSchema, t.Unknown()]),
    ),
    EnvironmentParameterRanges: t.Optional(
      t.Intersect([EnvironmentParameterRangesSchema, t.Unknown()]),
    ),
  },
  { description: 'The endpoint configuration for the load test.' },
)

export const EndpointInputConfigurationsSchema = t.Array(EndpointInputConfigurationSchema, {
  minItems: 1,
  maxItems: 10,
})

export const RecommendationJobSupportedContentTypesSchema = t.Array(StringSchema)

export const RecommendationJobPayloadConfigSchema = t.Object(
  {
    SamplePayloadUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedContentTypes: t.Optional(
      t.Intersect([RecommendationJobSupportedContentTypesSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for the payload for a recommendation job.' },
)

export const RecommendationJobSupportedInstanceTypesSchema = t.Array(StringSchema)

export const RecommendationJobDataInputConfigSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 1024,
})

export const RecommendationJobContainerConfigSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Framework: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FrameworkVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PayloadConfig: t.Optional(t.Intersect([RecommendationJobPayloadConfigSchema, t.Unknown()])),
    NearestModelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SupportedInstanceTypes: t.Optional(
      t.Intersect([RecommendationJobSupportedInstanceTypesSchema, t.Unknown()]),
    ),
    DataInputConfig: t.Optional(t.Intersect([RecommendationJobDataInputConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies mandatory fields for running an Inference Recommender job directly in the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateInferenceRecommendationsJob.html">CreateInferenceRecommendationsJob</a> API. The fields specified in <code>ContainerConfig</code> override the corresponding fields in the model package. Use <code>ContainerConfig</code> if you want to specify these fields for the recommendation job but don\'t want to edit them in your model package.',
  },
)

export const EndpointInfoSchema = t.Object(
  { EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]) },
  {
    description:
      'Details about a customer endpoint that was compared in an Inference Recommender job.',
  },
)

export const EndpointsSchema = t.Array(EndpointInfoSchema, { maxItems: 1 })

export const RecommendationJobVpcSecurityGroupIdSchema = t.String({
  pattern: '[-0-9a-zA-Z]+',
  maxLength: 32,
})

export const RecommendationJobVpcSecurityGroupIdsSchema = t.Array(
  RecommendationJobVpcSecurityGroupIdSchema,
  { minItems: 1, maxItems: 5 },
)

export const RecommendationJobVpcSubnetIdSchema = t.String({
  pattern: '[-0-9a-zA-Z]+',
  maxLength: 32,
})

export const RecommendationJobVpcSubnetsSchema = t.Array(RecommendationJobVpcSubnetIdSchema, {
  minItems: 1,
  maxItems: 16,
})

export const RecommendationJobVpcConfigSchema = t.Object(
  {
    SecurityGroupIds: t.Intersect([RecommendationJobVpcSecurityGroupIdsSchema, t.Unknown()]),
    Subnets: t.Intersect([RecommendationJobVpcSubnetsSchema, t.Unknown()]),
  },
  {
    description:
      'Inference Recommender provisions SageMaker endpoints with access to VPC in the inference recommendation job.',
  },
)

export const RecommendationJobInputConfigSchema = t.Object(
  {
    ModelPackageVersionArn: t.Optional(t.Intersect([ModelPackageArnSchema, t.Unknown()])),
    JobDurationInSeconds: t.Optional(t.Intersect([JobDurationInSecondsSchema, t.Unknown()])),
    TrafficPattern: t.Optional(t.Intersect([TrafficPatternSchema, t.Unknown()])),
    ResourceLimit: t.Optional(t.Intersect([RecommendationJobResourceLimitSchema, t.Unknown()])),
    EndpointConfigurations: t.Optional(
      t.Intersect([EndpointInputConfigurationsSchema, t.Unknown()]),
    ),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ContainerConfig: t.Optional(t.Intersect([RecommendationJobContainerConfigSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([RecommendationJobVpcConfigSchema, t.Unknown()])),
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  },
  { description: 'The input configuration of the recommendation job.' },
)

export const RecommendationJobDescriptionSchema = t.String({ maxLength: 128 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ModelLatencyThresholdSchema = t.Object(
  {
    Percentile: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    ValueInMilliseconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The model latency threshold.' },
)

export const ModelLatencyThresholdsSchema = t.Array(ModelLatencyThresholdSchema, {
  minItems: 1,
  maxItems: 1,
})

export const RecommendationJobStoppingConditionsSchema = t.Object(
  {
    MaxInvocations: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ModelLatencyThresholds: t.Optional(t.Intersect([ModelLatencyThresholdsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies conditions for stopping a job. When a job reaches a stopping condition limit, SageMaker ends the job.',
  },
)

export const RecommendationJobCompiledOutputConfigSchema = t.Object(
  { S3OutputUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])) },
  { description: 'Provides information about the output configuration for the compiled model.' },
)

export const RecommendationJobOutputConfigSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    CompiledOutputConfig: t.Optional(
      t.Intersect([RecommendationJobCompiledOutputConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides information about the output configuration for the compiled model.' },
)

export const CreateInferenceRecommendationsJobRequestSchema = t.Object(
  {
    JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]),
    JobType: t.Intersect([RecommendationJobTypeSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    InputConfig: t.Intersect([RecommendationJobInputConfigSchema, t.Unknown()]),
    JobDescription: t.Optional(t.Intersect([RecommendationJobDescriptionSchema, t.Unknown()])),
    StoppingConditions: t.Optional(
      t.Intersect([RecommendationJobStoppingConditionsSchema, t.Unknown()]),
    ),
    OutputConfig: t.Optional(t.Intersect([RecommendationJobOutputConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateInferenceRecommendationsJobRequest' },
)

export const LabelingJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:labeling-job/.*',
  maxLength: 2048,
})

export const CreateLabelingJobResponseSchema = t.Object({
  LabelingJobArn: t.Intersect([LabelingJobArnSchema, t.Unknown()]),
})

export const LabelingJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const LabelAttributeNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,126}',
  minLength: 1,
  maxLength: 127,
})

export const LabelingJobS3DataSourceSchema = t.Object(
  { ManifestS3Uri: t.Intersect([S3UriSchema, t.Unknown()]) },
  { description: 'The Amazon S3 location of the input data objects.' },
)

export const LabelingJobSnsDataSourceSchema = t.Object(
  { SnsTopicArn: t.Intersect([SnsTopicArnSchema, t.Unknown()]) },
  { description: 'An Amazon SNS data source used for streaming labeling jobs.' },
)

export const LabelingJobDataSourceSchema = t.Object(
  {
    S3DataSource: t.Optional(t.Intersect([LabelingJobS3DataSourceSchema, t.Unknown()])),
    SnsDataSource: t.Optional(t.Intersect([LabelingJobSnsDataSourceSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides information about the location of input data.</p> <p>You must specify at least one of the following: <code>S3DataSource</code> or <code>SnsDataSource</code>.</p> <p>Use <code>SnsDataSource</code> to specify an SNS input topic for a streaming labeling job. If you do not specify and SNS input topic ARN, Ground Truth will create a one-time labeling job.</p> <p>Use <code>S3DataSource</code> to specify an input manifest file for both streaming and one-time labeling jobs. Adding an <code>S3DataSource</code> is optional if you use <code>SnsDataSource</code> to create a streaming labeling job.</p>',
  },
)

export const ContentClassifierSchema = t.UnionEnum(
  ['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent'],
  { default: undefined },
)

export const ContentClassifiersSchema = t.Array(ContentClassifierSchema, { maxItems: 256 })

export const LabelingJobDataAttributesSchema = t.Object(
  { ContentClassifiers: t.Optional(t.Intersect([ContentClassifiersSchema, t.Unknown()])) },
  {
    description:
      'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
  },
)

export const LabelingJobInputConfigSchema = t.Object(
  {
    DataSource: t.Intersect([LabelingJobDataSourceSchema, t.Unknown()]),
    DataAttributes: t.Optional(t.Intersect([LabelingJobDataAttributesSchema, t.Unknown()])),
  },
  { description: 'Input configuration information for a labeling job.' },
)

export const LabelingJobOutputConfigSchema = t.Object(
  {
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
  },
  { description: 'Output configuration information for a labeling job.' },
)

export const MaxHumanLabeledObjectCountSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MaxPercentageOfInputDatasetLabeledSchema = t.Integer({ minimum: 1, maximum: 100 })

export const LabelingJobStoppingConditionsSchema = t.Object(
  {
    MaxHumanLabeledObjectCount: t.Optional(
      t.Intersect([MaxHumanLabeledObjectCountSchema, t.Unknown()]),
    ),
    MaxPercentageOfInputDatasetLabeled: t.Optional(
      t.Intersect([MaxPercentageOfInputDatasetLabeledSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A set of conditions for stopping a labeling job. If any of the conditions are met, the job is automatically stopped. You can use these conditions to control the cost of data labeling.</p> <note> <p>Labeling jobs fail after 30 days with an appropriate client error message.</p> </note>',
  },
)

export const LabelingJobAlgorithmSpecificationArnSchema = t.String({
  pattern: 'arn:.*',
  maxLength: 2048,
})

export const ModelArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model/.*',
  minLength: 20,
  maxLength: 2048,
})

export const LabelingJobResourceConfigSchema = t.Object(
  {
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  {
    description:
      'Configure encryption on the storage volume attached to the ML compute instance used to run automated data labeling model training and inference. ',
  },
)

export const LabelingJobAlgorithmsConfigSchema = t.Object(
  {
    LabelingJobAlgorithmSpecificationArn: t.Intersect([
      LabelingJobAlgorithmSpecificationArnSchema,
      t.Unknown(),
    ]),
    InitialActiveLearningModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    LabelingJobResourceConfig: t.Optional(
      t.Intersect([LabelingJobResourceConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides configuration information for auto-labeling of your data objects. A <code>LabelingJobAlgorithmsConfig</code> object must be supplied in order to use auto-labeling.',
  },
)

export const UiConfigSchema = t.Object(
  {
    UiTemplateS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    HumanTaskUiArn: t.Optional(t.Intersect([HumanTaskUiArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provided configuration information for the worker UI for a labeling job. Provide either <code>HumanTaskUiArn</code> or <code>UiTemplateS3Uri</code>.</p> <p>For named entity recognition, 3D point cloud and video frame labeling jobs, use <code>HumanTaskUiArn</code>.</p> <p>For all other Ground Truth built-in task types and custom task types, use <code>UiTemplateS3Uri</code> to specify the location of a worker task template in Amazon S3.</p>',
  },
)

export const LambdaFunctionArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:lambda:[a-z0-9\\-]*:[0-9]{12}:function:.*',
  maxLength: 2048,
})

export const TaskKeywordSchema = t.String({
  pattern: '^[A-Za-z0-9]+( [A-Za-z0-9]+)*$',
  minLength: 1,
  maxLength: 30,
})

export const TaskKeywordsSchema = t.Array(TaskKeywordSchema, { minItems: 1, maxItems: 5 })

export const TaskTitleSchema = t.String({
  pattern: '^[\\t\\n\\r -\\uD7FF\\uE000-\\uFFFD]*$',
  minLength: 1,
  maxLength: 128,
})

export const TaskDescriptionSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 255 })

export const NumberOfHumanWorkersPerDataObjectSchema = t.Integer({ minimum: 1, maximum: 9 })

export const TaskTimeLimitInSecondsSchema = t.Integer({ minimum: 30, maximum: 9007199254740991 })

export const TaskAvailabilityLifetimeInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 9007199254740991,
})

export const MaxConcurrentTaskCountSchema = t.Integer({ minimum: 1, maximum: 5000 })

export const AnnotationConsolidationConfigSchema = t.Object(
  { AnnotationConsolidationLambdaArn: t.Intersect([LambdaFunctionArnSchema, t.Unknown()]) },
  {
    description:
      'Configures how labels are consolidated across human workers and processes output data. ',
  },
)

export const HumanTaskConfigSchema = t.Object(
  {
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    UiConfig: t.Intersect([UiConfigSchema, t.Unknown()]),
    PreHumanTaskLambdaArn: t.Intersect([LambdaFunctionArnSchema, t.Unknown()]),
    TaskKeywords: t.Optional(t.Intersect([TaskKeywordsSchema, t.Unknown()])),
    TaskTitle: t.Intersect([TaskTitleSchema, t.Unknown()]),
    TaskDescription: t.Intersect([TaskDescriptionSchema, t.Unknown()]),
    NumberOfHumanWorkersPerDataObject: t.Intersect([
      NumberOfHumanWorkersPerDataObjectSchema,
      t.Unknown(),
    ]),
    TaskTimeLimitInSeconds: t.Intersect([TaskTimeLimitInSecondsSchema, t.Unknown()]),
    TaskAvailabilityLifetimeInSeconds: t.Optional(
      t.Intersect([TaskAvailabilityLifetimeInSecondsSchema, t.Unknown()]),
    ),
    MaxConcurrentTaskCount: t.Optional(t.Intersect([MaxConcurrentTaskCountSchema, t.Unknown()])),
    AnnotationConsolidationConfig: t.Intersect([AnnotationConsolidationConfigSchema, t.Unknown()]),
    PublicWorkforceTaskPrice: t.Optional(
      t.Intersect([PublicWorkforceTaskPriceSchema, t.Unknown()]),
    ),
  },
  { description: 'Information required for human workers to complete a labeling task.' },
)

export const CreateLabelingJobRequestSchema = t.Object(
  {
    LabelingJobName: t.Intersect([LabelingJobNameSchema, t.Unknown()]),
    LabelAttributeName: t.Intersect([LabelAttributeNameSchema, t.Unknown()]),
    InputConfig: t.Intersect([LabelingJobInputConfigSchema, t.Unknown()]),
    OutputConfig: t.Intersect([LabelingJobOutputConfigSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    LabelCategoryConfigS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    StoppingConditions: t.Optional(t.Intersect([LabelingJobStoppingConditionsSchema, t.Unknown()])),
    LabelingJobAlgorithmsConfig: t.Optional(
      t.Intersect([LabelingJobAlgorithmsConfigSchema, t.Unknown()]),
    ),
    HumanTaskConfig: t.Intersect([HumanTaskConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLabelingJobRequest' },
)

export const CreateModelOutputSchema = t.Object({
  ModelArn: t.Intersect([ModelArnSchema, t.Unknown()]),
})

export const RepositoryAccessModeSchema = t.UnionEnum(['Platform', 'Vpc'], { default: undefined })

export const RepositoryCredentialsProviderArnSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 2048,
})

export const RepositoryAuthConfigSchema = t.Object(
  {
    RepositoryCredentialsProviderArn: t.Intersect([
      RepositoryCredentialsProviderArnSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'Specifies an authentication configuration for the private docker registry where your model image is hosted. Specify a value for this property only if you specified <code>Vpc</code> as the value for the <code>RepositoryAccessMode</code> field of the <code>ImageConfig</code> object that you passed to a call to <code>CreateModel</code> and the private Docker registry where the model image is hosted requires authentication.',
  },
)

export const ImageConfigSchema = t.Object(
  {
    RepositoryAccessMode: t.Intersect([RepositoryAccessModeSchema, t.Unknown()]),
    RepositoryAuthConfig: t.Optional(t.Intersect([RepositoryAuthConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies whether the model container is in Amazon ECR or a private Docker registry accessible from your Amazon Virtual Private Cloud (VPC).',
  },
)

export const ContainerModeSchema = t.UnionEnum(['SingleModel', 'MultiModel'], {
  default: undefined,
})

export const VersionedArnOrNameSchema = t.String({
  pattern:
    '(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-]*\\/)?([a-zA-Z0-9]([a-zA-Z0-9-]){0,62})(?<!-)(\\/[0-9]{1,5})?$',
  minLength: 1,
  maxLength: 176,
})

export const ModelCacheSettingSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const MultiModelConfigSchema = t.Object(
  { ModelCacheSetting: t.Optional(t.Intersect([ModelCacheSettingSchema, t.Unknown()])) },
  { description: 'Specifies additional configuration for hosting multi-model endpoints.' },
)

export const ContainerDefinitionSchema = t.Object(
  {
    ContainerHostname: t.Optional(t.Intersect([ContainerHostnameSchema, t.Unknown()])),
    Image: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
    ImageConfig: t.Optional(t.Intersect([ImageConfigSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([ContainerModeSchema, t.Unknown()])),
    ModelDataUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([EnvironmentMapSchema, t.Unknown()])),
    ModelPackageName: t.Optional(t.Intersect([VersionedArnOrNameSchema, t.Unknown()])),
    InferenceSpecificationName: t.Optional(
      t.Intersect([InferenceSpecificationNameSchema, t.Unknown()]),
    ),
    MultiModelConfig: t.Optional(t.Intersect([MultiModelConfigSchema, t.Unknown()])),
  },
  { description: 'Describes the container, as part of model definition.' },
)

export const ContainerDefinitionListSchema = t.Array(ContainerDefinitionSchema, { maxItems: 15 })

export const InferenceExecutionModeSchema = t.UnionEnum(['Serial', 'Direct'], {
  default: undefined,
})

export const InferenceExecutionConfigSchema = t.Object(
  { Mode: t.Intersect([InferenceExecutionModeSchema, t.Unknown()]) },
  { description: 'Specifies details about how containers in a multi-container endpoint are run.' },
)

export const CreateModelInputSchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    PrimaryContainer: t.Optional(t.Intersect([ContainerDefinitionSchema, t.Unknown()])),
    Containers: t.Optional(t.Intersect([ContainerDefinitionListSchema, t.Unknown()])),
    InferenceExecutionConfig: t.Optional(
      t.Intersect([InferenceExecutionConfigSchema, t.Unknown()]),
    ),
    ExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateModelInput' },
)

export const CreateModelBiasJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
})

export const ModelBiasBaselineConfigSchema = t.Object(
  {
    BaseliningJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ConstraintsResource: t.Optional(MonitoringConstraintsResourceSchema),
  },
  { description: 'The configuration for a baseline model bias job.' },
)

export const ModelBiasAppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ConfigUri: t.Intersect([S3UriSchema, t.Unknown()]),
    Environment: t.Optional(t.Intersect([MonitoringEnvironmentMapSchema, t.Unknown()])),
  },
  { description: 'Docker container image configuration object for the model bias job.' },
)

export const MonitoringGroundTruthS3InputSchema = t.Object(
  { S3Uri: t.Optional(t.Intersect([MonitoringS3UriSchema, t.Unknown()])) },
  { description: 'The ground truth labels for the dataset used for the monitoring job.' },
)

export const ModelBiasJobInputSchema = t.Object(
  {
    EndpointInput: t.Optional(EndpointInputSchema),
    BatchTransformInput: t.Optional(t.Intersect([BatchTransformInputSchema, t.Unknown()])),
    GroundTruthS3Input: t.Intersect([MonitoringGroundTruthS3InputSchema, t.Unknown()]),
  },
  { description: 'Inputs for the model bias job.' },
)

export const CreateModelBiasJobDefinitionRequestSchema = t.Object(
  {
    JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ModelBiasBaselineConfig: t.Optional(t.Intersect([ModelBiasBaselineConfigSchema, t.Unknown()])),
    ModelBiasAppSpecification: t.Intersect([ModelBiasAppSpecificationSchema, t.Unknown()]),
    ModelBiasJobInput: t.Intersect([ModelBiasJobInputSchema, t.Unknown()]),
    ModelBiasJobOutputConfig: MonitoringOutputConfigSchema,
    JobResources: MonitoringResourcesSchema,
    NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelBiasJobDefinitionRequest' },
)

export const ModelCardArnSchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  maxLength: 256,
})

export const CreateModelCardResponseSchema = t.Object({
  ModelCardArn: t.Intersect([ModelCardArnSchema, t.Unknown()]),
})

export const ModelCardSecurityConfigSchema = t.Object(
  { KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])) },
  { description: 'Configure the security settings to protect model card data.' },
)

export const ModelCardContentSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 100000 })

export const ModelCardStatusSchema = t.UnionEnum(
  ['Draft', 'PendingReview', 'Approved', 'Archived'],
  { default: undefined },
)

export const CreateModelCardRequestSchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    SecurityConfig: t.Optional(t.Intersect([ModelCardSecurityConfigSchema, t.Unknown()])),
    Content: t.Intersect([ModelCardContentSchema, t.Unknown()]),
    ModelCardStatus: t.Intersect([ModelCardStatusSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelCardRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const ModelCardExportJobArnSchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]{9,16}:[0-9]{12}:model-card/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}/export-job/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  maxLength: 256,
})

export const CreateModelCardExportJobResponseSchema = t.Object({
  ModelCardExportJobArn: t.Intersect([ModelCardExportJobArnSchema, t.Unknown()]),
})

export const ModelCardExportOutputConfigSchema = t.Object(
  { S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]) },
  { description: 'Configure the export output details for an Amazon SageMaker Model Card.' },
)

export const CreateModelCardExportJobRequestSchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ModelCardExportJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    OutputConfig: t.Intersect([ModelCardExportOutputConfigSchema, t.Unknown()]),
  },
  { title: 'CreateModelCardExportJobRequest' },
)

export const CreateModelExplainabilityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
})

export const ModelExplainabilityBaselineConfigSchema = t.Object(
  {
    BaseliningJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ConstraintsResource: t.Optional(MonitoringConstraintsResourceSchema),
  },
  { description: 'The configuration for a baseline model explainability job.' },
)

export const ModelExplainabilityAppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ConfigUri: t.Intersect([S3UriSchema, t.Unknown()]),
    Environment: t.Optional(t.Intersect([MonitoringEnvironmentMapSchema, t.Unknown()])),
  },
  { description: 'Docker container image configuration object for the model explainability job.' },
)

export const ModelExplainabilityJobInputSchema = t.Object(
  {
    EndpointInput: t.Optional(EndpointInputSchema),
    BatchTransformInput: t.Optional(t.Intersect([BatchTransformInputSchema, t.Unknown()])),
  },
  { description: 'Inputs for the model explainability job.' },
)

export const CreateModelExplainabilityJobDefinitionRequestSchema = t.Object(
  {
    JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ModelExplainabilityBaselineConfig: t.Optional(
      t.Intersect([ModelExplainabilityBaselineConfigSchema, t.Unknown()]),
    ),
    ModelExplainabilityAppSpecification: t.Intersect([
      ModelExplainabilityAppSpecificationSchema,
      t.Unknown(),
    ]),
    ModelExplainabilityJobInput: t.Intersect([ModelExplainabilityJobInputSchema, t.Unknown()]),
    ModelExplainabilityJobOutputConfig: MonitoringOutputConfigSchema,
    JobResources: MonitoringResourcesSchema,
    NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelExplainabilityJobDefinitionRequest' },
)

export const CreateModelPackageOutputSchema = t.Object({
  ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
})

export const ModelPackageValidationProfileSchema = t.Object(
  {
    ProfileName: t.Intersect([EntityNameSchema, t.Unknown()]),
    TransformJobDefinition: t.Intersect([TransformJobDefinitionSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains data, such as the inputs and targeted instance types that are used in the process of validating the model package.</p> <p>The data provided in the validation profile is made available to your buyers on Amazon Web Services Marketplace.</p>',
  },
)

export const ModelPackageValidationProfilesSchema = t.Array(ModelPackageValidationProfileSchema, {
  minItems: 1,
  maxItems: 1,
})

export const ModelPackageValidationSpecificationSchema = t.Object(
  {
    ValidationRole: t.Intersect([RoleArnSchema, t.Unknown()]),
    ValidationProfiles: t.Intersect([ModelPackageValidationProfilesSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies batch transform jobs that SageMaker runs to validate your model package.',
  },
)

export const SourceAlgorithmSchema = t.Object(
  {
    ModelDataUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    AlgorithmName: t.Intersect([ArnOrNameSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies an algorithm that was used to create the model package. The algorithm must be either an algorithm resource in your SageMaker account or an algorithm in Amazon Web Services Marketplace that you are subscribed to.',
  },
)

export const SourceAlgorithmListSchema = t.Array(SourceAlgorithmSchema, {
  minItems: 1,
  maxItems: 1,
})

export const SourceAlgorithmSpecificationSchema = t.Object(
  { SourceAlgorithms: t.Intersect([SourceAlgorithmListSchema, t.Unknown()]) },
  { description: 'A list of algorithms that were used to create a model package.' },
)

export const ContentDigestSchema = t.String({
  pattern: '^[Ss][Hh][Aa]256:[0-9a-fA-F]{64}$',
  maxLength: 72,
})

export const MetricsSourceSchema = t.Object(
  {
    ContentType: t.Intersect([ContentTypeSchema, t.Unknown()]),
    ContentDigest: t.Optional(t.Intersect([ContentDigestSchema, t.Unknown()])),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  { description: 'Details about the metrics source.' },
)

export const ModelQualitySchema = t.Object(
  {
    Statistics: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  { description: 'Model quality statistics and constraints.' },
)

export const ModelDataQualitySchema = t.Object(
  {
    Statistics: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  { description: 'Data quality constraints and statistics for a model.' },
)

export const BiasSchema = t.Object(
  {
    Report: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    PreTrainingReport: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    PostTrainingReport: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  { description: 'Contains bias metrics for a model.' },
)

export const ExplainabilitySchema = t.Object(
  { Report: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])) },
  { description: 'Contains explainability metrics for a model.' },
)

export const ModelMetricsSchema = t.Object(
  {
    ModelQuality: t.Optional(t.Intersect([ModelQualitySchema, t.Unknown()])),
    ModelDataQuality: t.Optional(t.Intersect([ModelDataQualitySchema, t.Unknown()])),
    Bias: t.Optional(t.Intersect([BiasSchema, t.Unknown()])),
    Explainability: t.Optional(t.Intersect([ExplainabilitySchema, t.Unknown()])),
  },
  { description: 'Contains metrics captured from a model.' },
)

export const CustomerMetadataValueSchema = t.String({
  pattern: '^\\([\\p\\{L\\}\\p\\{Z\\}\\p\\{N\\}_.:\\/=\\+\\-@]*\\)$\\{1,256\\}',
  minLength: 1,
  maxLength: 256,
})

export const CustomerMetadataMapSchema = t.Record(t.String(), CustomerMetadataValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const FileSourceSchema = t.Object(
  {
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    ContentDigest: t.Optional(t.Intersect([ContentDigestSchema, t.Unknown()])),
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  { description: 'Contains details regarding the file source.' },
)

export const DriftCheckBiasSchema = t.Object(
  {
    ConfigFile: t.Optional(t.Intersect([FileSourceSchema, t.Unknown()])),
    PreTrainingConstraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    PostTrainingConstraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the drift check bias baselines that can be used when the model monitor is set using the model package.',
  },
)

export const DriftCheckExplainabilitySchema = t.Object(
  {
    Constraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    ConfigFile: t.Optional(t.Intersect([FileSourceSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the drift check explainability baselines that can be used when the model monitor is set using the model package. ',
  },
)

export const DriftCheckModelQualitySchema = t.Object(
  {
    Statistics: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the drift check model quality baselines that can be used when the model monitor is set using the model package. ',
  },
)

export const DriftCheckModelDataQualitySchema = t.Object(
  {
    Statistics: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
    Constraints: t.Optional(t.Intersect([MetricsSourceSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the drift check data quality baselines that can be used when the model monitor is set using the model package. ',
  },
)

export const DriftCheckBaselinesSchema = t.Object(
  {
    Bias: t.Optional(t.Intersect([DriftCheckBiasSchema, t.Unknown()])),
    Explainability: t.Optional(t.Intersect([DriftCheckExplainabilitySchema, t.Unknown()])),
    ModelQuality: t.Optional(t.Intersect([DriftCheckModelQualitySchema, t.Unknown()])),
    ModelDataQuality: t.Optional(t.Intersect([DriftCheckModelDataQualitySchema, t.Unknown()])),
  },
  {
    description:
      'Represents the drift check baselines that can be used when the model monitor is set using the model package. ',
  },
)

export const AdditionalInferenceSpecificationDefinitionSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Containers: t.Intersect([ModelPackageContainerDefinitionListSchema, t.Unknown()]),
    SupportedTransformInstanceTypes: t.Optional(
      t.Intersect([TransformInstanceTypesSchema, t.Unknown()]),
    ),
    SupportedRealtimeInferenceInstanceTypes: t.Optional(
      t.Intersect([RealtimeInferenceInstanceTypesSchema, t.Unknown()]),
    ),
    SupportedContentTypes: t.Optional(t.Intersect([ContentTypesSchema, t.Unknown()])),
    SupportedResponseMIMETypes: t.Optional(t.Intersect([ResponseMIMETypesSchema, t.Unknown()])),
  },
  {
    description:
      'A structure of additional Inference Specification. Additional Inference Specification specifies details about inference jobs that can be run with models based on this model package',
  },
)

export const AdditionalInferenceSpecificationsSchema = t.Array(
  AdditionalInferenceSpecificationDefinitionSchema,
  { minItems: 1, maxItems: 15 },
)

export const CreateModelPackageInputSchema = t.Object(
  {
    ModelPackageName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelPackageGroupName: t.Optional(t.Intersect([ArnOrNameSchema, t.Unknown()])),
    ModelPackageDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    InferenceSpecification: t.Optional(t.Intersect([InferenceSpecificationSchema, t.Unknown()])),
    ValidationSpecification: t.Optional(
      t.Intersect([ModelPackageValidationSpecificationSchema, t.Unknown()]),
    ),
    SourceAlgorithmSpecification: t.Optional(
      t.Intersect([SourceAlgorithmSpecificationSchema, t.Unknown()]),
    ),
    CertifyForMarketplace: t.Optional(t.Intersect([CertifyForMarketplaceSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    ModelMetrics: t.Optional(t.Intersect([ModelMetricsSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    CustomerMetadataProperties: t.Optional(t.Intersect([CustomerMetadataMapSchema, t.Unknown()])),
    DriftCheckBaselines: t.Optional(t.Intersect([DriftCheckBaselinesSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SamplePayloadUrl: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    AdditionalInferenceSpecifications: t.Optional(
      t.Intersect([AdditionalInferenceSpecificationsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateModelPackageInput' },
)

export const ModelPackageGroupArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:model-package-group/.*',
  minLength: 1,
  maxLength: 2048,
})

export const CreateModelPackageGroupOutputSchema = t.Object({
  ModelPackageGroupArn: t.Intersect([ModelPackageGroupArnSchema, t.Unknown()]),
})

export const CreateModelPackageGroupInputSchema = t.Object(
  {
    ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelPackageGroupDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelPackageGroupInput' },
)

export const CreateModelQualityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
})

export const ModelQualityBaselineConfigSchema = t.Object(
  {
    BaseliningJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ConstraintsResource: t.Optional(MonitoringConstraintsResourceSchema),
  },
  {
    description:
      'Configuration for monitoring constraints and monitoring statistics. These baseline resources are compared against the results of the current job from the series of jobs scheduled to collect data periodically.',
  },
)

export const MonitoringProblemTypeSchema = t.UnionEnum(
  ['BinaryClassification', 'MulticlassClassification', 'Regression'],
  { default: undefined },
)

export const ModelQualityAppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ContainerEntrypoint: t.Optional(t.Intersect([ContainerEntrypointSchema, t.Unknown()])),
    ContainerArguments: t.Optional(t.Intersect([MonitoringContainerArgumentsSchema, t.Unknown()])),
    RecordPreprocessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    PostAnalyticsProcessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    ProblemType: t.Optional(t.Intersect([MonitoringProblemTypeSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([MonitoringEnvironmentMapSchema, t.Unknown()])),
  },
  { description: 'Container image configuration object for the monitoring job.' },
)

export const ModelQualityJobInputSchema = t.Object(
  {
    EndpointInput: t.Optional(EndpointInputSchema),
    BatchTransformInput: t.Optional(t.Intersect([BatchTransformInputSchema, t.Unknown()])),
    GroundTruthS3Input: t.Intersect([MonitoringGroundTruthS3InputSchema, t.Unknown()]),
  },
  {
    description:
      'The input for the model quality monitoring job. Currently endponts are supported for input for model quality monitoring jobs.',
  },
)

export const CreateModelQualityJobDefinitionRequestSchema = t.Object(
  {
    JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ModelQualityBaselineConfig: t.Optional(
      t.Intersect([ModelQualityBaselineConfigSchema, t.Unknown()]),
    ),
    ModelQualityAppSpecification: t.Intersect([ModelQualityAppSpecificationSchema, t.Unknown()]),
    ModelQualityJobInput: t.Intersect([ModelQualityJobInputSchema, t.Unknown()]),
    ModelQualityJobOutputConfig: MonitoringOutputConfigSchema,
    JobResources: MonitoringResourcesSchema,
    NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelQualityJobDefinitionRequest' },
)

export const MonitoringScheduleArnSchema = t.String({ pattern: '.*', maxLength: 256 })

export const CreateMonitoringScheduleResponseSchema = t.Object({
  MonitoringScheduleArn: t.Intersect([MonitoringScheduleArnSchema, t.Unknown()]),
})

export const MonitoringScheduleNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const ScheduleExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const ScheduleConfigSchema = t.Object(
  { ScheduleExpression: t.Intersect([ScheduleExpressionSchema, t.Unknown()]) },
  { description: 'Configuration details about the monitoring schedule.' },
)

export const MonitoringBaselineConfigSchema = t.Object(
  {
    BaseliningJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ConstraintsResource: t.Optional(
      t.Intersect([MonitoringConstraintsResourceSchema, t.Unknown()]),
    ),
    StatisticsResource: t.Optional(t.Intersect([MonitoringStatisticsResourceSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration for monitoring constraints and monitoring statistics. These baseline resources are compared against the results of the current job from the series of jobs scheduled to collect data periodically.',
  },
)

export const MonitoringInputSchema = t.Object(
  {
    EndpointInput: t.Optional(t.Intersect([EndpointInputSchema, t.Unknown()])),
    BatchTransformInput: t.Optional(t.Intersect([BatchTransformInputSchema, t.Unknown()])),
  },
  { description: 'The inputs for a monitoring job.' },
)

export const MonitoringInputsSchema = t.Array(MonitoringInputSchema, { minItems: 1, maxItems: 1 })

export const MonitoringAppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ContainerEntrypoint: t.Optional(t.Intersect([ContainerEntrypointSchema, t.Unknown()])),
    ContainerArguments: t.Optional(t.Intersect([MonitoringContainerArgumentsSchema, t.Unknown()])),
    RecordPreprocessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    PostAnalyticsProcessorSourceUri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  },
  { description: 'Container image configuration object for the monitoring job.' },
)

export const NetworkConfigSchema = t.Object(
  {
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
  },
  {
    description:
      'Networking options for a job, such as network traffic encryption between containers, whether to allow inbound and outbound network calls to and from containers, and the VPC subnets and security groups to use for VPC-enabled jobs.',
  },
)

export const MonitoringJobDefinitionSchema = t.Object(
  {
    BaselineConfig: t.Optional(t.Intersect([MonitoringBaselineConfigSchema, t.Unknown()])),
    MonitoringInputs: t.Intersect([MonitoringInputsSchema, t.Unknown()]),
    MonitoringOutputConfig: t.Intersect([MonitoringOutputConfigSchema, t.Unknown()]),
    MonitoringResources: t.Intersect([MonitoringResourcesSchema, t.Unknown()]),
    MonitoringAppSpecification: t.Intersect([MonitoringAppSpecificationSchema, t.Unknown()]),
    StoppingCondition: t.Optional(t.Intersect([MonitoringStoppingConditionSchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([MonitoringEnvironmentMapSchema, t.Unknown()])),
    NetworkConfig: t.Optional(t.Intersect([NetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { description: 'Defines the monitoring job.' },
)

export const MonitoringTypeSchema = t.UnionEnum(
  ['DataQuality', 'ModelQuality', 'ModelBias', 'ModelExplainability'],
  { default: undefined },
)

export const MonitoringScheduleConfigSchema = t.Object(
  {
    ScheduleConfig: t.Optional(t.Intersect([ScheduleConfigSchema, t.Unknown()])),
    MonitoringJobDefinition: t.Optional(t.Intersect([MonitoringJobDefinitionSchema, t.Unknown()])),
    MonitoringJobDefinitionName: t.Optional(
      t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ),
    MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  },
  { description: 'Configures the monitoring schedule and defines the monitoring job.' },
)

export const CreateMonitoringScheduleRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    MonitoringScheduleConfig: t.Intersect([MonitoringScheduleConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMonitoringScheduleRequest' },
)

export const NotebookInstanceArnSchema = t.String({ maxLength: 256 })

export const CreateNotebookInstanceOutputSchema = t.Object({
  NotebookInstanceArn: t.Optional(t.Intersect([NotebookInstanceArnSchema, t.Unknown()])),
})

export const NotebookInstanceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export const NotebookInstanceLifecycleConfigNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  maxLength: 63,
})

export const DirectInternetAccessSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const NotebookInstanceVolumeSizeInGBSchema = t.Integer({ minimum: 5, maximum: 16384 })

export const NotebookInstanceAcceleratorTypeSchema = t.UnionEnum(
  [
    'ml.eia1.medium',
    'ml.eia1.large',
    'ml.eia1.xlarge',
    'ml.eia2.medium',
    'ml.eia2.large',
    'ml.eia2.xlarge',
  ],
  { default: undefined },
)

export const NotebookInstanceAcceleratorTypesSchema = t.Array(NotebookInstanceAcceleratorTypeSchema)

export const CodeRepositoryNameOrUrlSchema = t.String({
  pattern: '^https://([^/]+)/?(.*)$|^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 1024,
})

export const AdditionalCodeRepositoryNamesOrUrlsSchema = t.Array(CodeRepositoryNameOrUrlSchema, {
  maxItems: 3,
})

export const RootAccessSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const PlatformIdentifierSchema = t.String({
  pattern: '^(notebook-al1-v1|notebook-al2-v1|notebook-al2-v2)$',
  maxLength: 15,
})

export const MinimumInstanceMetadataServiceVersionSchema = t.String({
  pattern: '1|2',
  maxLength: 1,
})

export const InstanceMetadataServiceConfigurationSchema = t.Object(
  {
    MinimumInstanceMetadataServiceVersion: t.Intersect([
      MinimumInstanceMetadataServiceVersionSchema,
      t.Unknown(),
    ]),
  },
  { description: 'Information on the IMDS configuration of the notebook instance' },
)

export const CreateNotebookInstanceInputSchema = t.Object(
  {
    NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]),
    InstanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    LifecycleConfigName: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
    ),
    DirectInternetAccess: t.Optional(t.Intersect([DirectInternetAccessSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([NotebookInstanceVolumeSizeInGBSchema, t.Unknown()])),
    AcceleratorTypes: t.Optional(
      t.Intersect([NotebookInstanceAcceleratorTypesSchema, t.Unknown()]),
    ),
    DefaultCodeRepository: t.Optional(t.Intersect([CodeRepositoryNameOrUrlSchema, t.Unknown()])),
    AdditionalCodeRepositories: t.Optional(
      t.Intersect([AdditionalCodeRepositoryNamesOrUrlsSchema, t.Unknown()]),
    ),
    RootAccess: t.Optional(t.Intersect([RootAccessSchema, t.Unknown()])),
    PlatformIdentifier: t.Optional(t.Intersect([PlatformIdentifierSchema, t.Unknown()])),
    InstanceMetadataServiceConfiguration: t.Optional(
      t.Intersect([InstanceMetadataServiceConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateNotebookInstanceInput' },
)

export const NotebookInstanceLifecycleConfigArnSchema = t.String({ maxLength: 256 })

export const CreateNotebookInstanceLifecycleConfigOutputSchema = t.Object({
  NotebookInstanceLifecycleConfigArn: t.Optional(
    t.Intersect([NotebookInstanceLifecycleConfigArnSchema, t.Unknown()]),
  ),
})

export const NotebookInstanceLifecycleConfigContentSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 16384,
})

export const NotebookInstanceLifecycleHookSchema = t.Object(
  { Content: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigContentSchema, t.Unknown()])) },
  {
    description:
      '<p>Contains the notebook instance lifecycle configuration script.</p> <p>Each lifecycle configuration script has a limit of 16384 characters.</p> <p>The value of the <code>$PATH</code> environment variable that is available to both scripts is <code>/sbin:bin:/usr/sbin:/usr/bin</code>.</p> <p>View CloudWatch Logs for notebook instance lifecycle configurations in log group <code>/aws/sagemaker/NotebookInstances</code> in log stream <code>[notebook-instance-name]/[LifecycleConfigHook]</code>.</p> <p>Lifecycle configuration scripts cannot run for longer than 5 minutes. If a script runs for longer than 5 minutes, it fails and the notebook instance is not created or started.</p> <p>For information about notebook instance lifestyle configurations, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html">Step 2.1: (Optional) Customize a Notebook Instance</a>.</p>',
  },
)

export const NotebookInstanceLifecycleConfigListSchema = t.Array(
  NotebookInstanceLifecycleHookSchema,
  { maxItems: 1 },
)

export const CreateNotebookInstanceLifecycleConfigInputSchema = t.Object(
  {
    NotebookInstanceLifecycleConfigName: t.Intersect([
      NotebookInstanceLifecycleConfigNameSchema,
      t.Unknown(),
    ]),
    OnCreate: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
    OnStart: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
  },
  { title: 'CreateNotebookInstanceLifecycleConfigInput' },
)

export const PipelineArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:pipeline/.*',
  maxLength: 256,
})

export const CreatePipelineResponseSchema = t.Object({
  PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
})

export const PipelineNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,255}',
  minLength: 1,
  maxLength: 256,
})

export const PipelineDefinitionSchema = t.String({
  pattern: '.*(?:[ \\r\\n\\t].*)*',
  minLength: 1,
  maxLength: 1048576,
})

export const BucketNameSchema = t.String({
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  minLength: 3,
  maxLength: 63,
})

export const KeySchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const VersionIdSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const PipelineDefinitionS3LocationSchema = t.Object(
  {
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    ObjectKey: t.Intersect([KeySchema, t.Unknown()]),
    VersionId: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
  },
  { description: 'The location of the pipeline definition stored in Amazon S3.' },
)

export const PipelineDescriptionSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 3072 })

export const IdempotencyTokenSchema = t.String({ minLength: 32, maxLength: 128 })

export const MaxParallelExecutionStepsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ParallelismConfigurationSchema = t.Object(
  { MaxParallelExecutionSteps: t.Intersect([MaxParallelExecutionStepsSchema, t.Unknown()]) },
  {
    description:
      'Configuration that controls the parallelism of the pipeline. By default, the parallelism configuration specified applies to all executions of the pipeline unless overridden.',
  },
)

export const CreatePipelineRequestSchema = t.Object(
  {
    PipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    PipelineDisplayName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDefinition: t.Optional(t.Intersect([PipelineDefinitionSchema, t.Unknown()])),
    PipelineDefinitionS3Location: t.Optional(
      t.Intersect([PipelineDefinitionS3LocationSchema, t.Unknown()]),
    ),
    PipelineDescription: t.Optional(t.Intersect([PipelineDescriptionSchema, t.Unknown()])),
    ClientRequestToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreatePipelineRequest' },
)

export const PresignedDomainUrlSchema = t.String()

export const CreatePresignedDomainUrlResponseSchema = t.Object({
  AuthorizedUrl: t.Optional(t.Intersect([PresignedDomainUrlSchema, t.Unknown()])),
})

export const SessionExpirationDurationInSecondsSchema = t.Integer({ minimum: 1800, maximum: 43200 })

export const ExpiresInSecondsSchema = t.Integer({ minimum: 5, maximum: 300 })

export const CreatePresignedDomainUrlRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Intersect([UserProfileNameSchema, t.Unknown()]),
    SessionExpirationDurationInSeconds: t.Optional(
      t.Intersect([SessionExpirationDurationInSecondsSchema, t.Unknown()]),
    ),
    ExpiresInSeconds: t.Optional(t.Intersect([ExpiresInSecondsSchema, t.Unknown()])),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'CreatePresignedDomainUrlRequest' },
)

export const NotebookInstanceUrlSchema = t.String()

export const CreatePresignedNotebookInstanceUrlOutputSchema = t.Object({
  AuthorizedUrl: t.Optional(t.Intersect([NotebookInstanceUrlSchema, t.Unknown()])),
})

export const CreatePresignedNotebookInstanceUrlInputSchema = t.Object(
  {
    NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]),
    SessionExpirationDurationInSeconds: t.Optional(
      t.Intersect([SessionExpirationDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreatePresignedNotebookInstanceUrlInput' },
)

export const ProcessingJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:processing-job/.*',
  maxLength: 256,
})

export const CreateProcessingJobResponseSchema = t.Object({
  ProcessingJobArn: t.Intersect([ProcessingJobArnSchema, t.Unknown()]),
})

export const AppManagedSchema = t.Boolean()

export const ProcessingS3DataTypeSchema = t.UnionEnum(['ManifestFile', 'S3Prefix'], {
  default: undefined,
})

export const ProcessingS3CompressionTypeSchema = t.UnionEnum(['None', 'Gzip'], {
  default: undefined,
})

export const ProcessingS3InputSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    LocalPath: t.Optional(t.Intersect([ProcessingLocalPathSchema, t.Unknown()])),
    S3DataType: t.Intersect([ProcessingS3DataTypeSchema, t.Unknown()]),
    S3InputMode: t.Optional(t.Intersect([ProcessingS3InputModeSchema, t.Unknown()])),
    S3DataDistributionType: t.Optional(
      t.Intersect([ProcessingS3DataDistributionTypeSchema, t.Unknown()]),
    ),
    S3CompressionType: t.Optional(t.Intersect([ProcessingS3CompressionTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration for downloading input data from Amazon S3 into the processing container.',
  },
)

export const AthenaCatalogSchema = t.String({
  minLength: 1,
  maxLength: 256,
  description: 'The name of the data catalog used in Athena query execution.',
})

export const AthenaDatabaseSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 255,
  description: 'The name of the database used in the Athena query execution.',
})

export const AthenaQueryStringSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 4096,
  description: 'The SQL query statements, to be executed.',
})

export const AthenaWorkGroupSchema = t.String({
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 1,
  maxLength: 128,
  description: 'The name of the workgroup in which the Athena query is being started.',
})

export const AthenaResultFormatSchema = t.UnionEnum(
  ['PARQUET', 'ORC', 'AVRO', 'JSON', 'TEXTFILE'],
  { description: 'The data storage format for Athena query results.', default: undefined },
)

export const AthenaResultCompressionTypeSchema = t.UnionEnum(['GZIP', 'SNAPPY', 'ZLIB'], {
  description: 'The compression used for Athena query results.',
  default: undefined,
})

export const AthenaDatasetDefinitionSchema = t.Object(
  {
    Catalog: AthenaCatalogSchema,
    Database: AthenaDatabaseSchema,
    QueryString: AthenaQueryStringSchema,
    WorkGroup: t.Optional(AthenaWorkGroupSchema),
    OutputS3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    OutputFormat: AthenaResultFormatSchema,
    OutputCompression: t.Optional(AthenaResultCompressionTypeSchema),
  },
  { description: 'Configuration for Athena Dataset Definition input.' },
)

export const RedshiftClusterIdSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 63,
  description: 'The Redshift cluster Identifier.',
})

export const RedshiftDatabaseSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 64,
  description: 'The name of the Redshift database used in Redshift query execution.',
})

export const RedshiftUserNameSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 128,
  description: 'The database user name used in Redshift query execution.',
})

export const RedshiftQueryStringSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 4096,
  description: 'The SQL query statements to be executed.',
})

export const RedshiftResultFormatSchema = t.UnionEnum(['PARQUET', 'CSV'], {
  description: 'The data storage format for Redshift query results.',
  default: undefined,
})

export const RedshiftResultCompressionTypeSchema = t.UnionEnum(
  ['None', 'GZIP', 'BZIP2', 'ZSTD', 'SNAPPY'],
  { description: 'The compression used for Redshift query results.', default: undefined },
)

export const RedshiftDatasetDefinitionSchema = t.Object(
  {
    ClusterId: RedshiftClusterIdSchema,
    Database: RedshiftDatabaseSchema,
    DbUser: RedshiftUserNameSchema,
    QueryString: RedshiftQueryStringSchema,
    ClusterRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    OutputS3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    OutputFormat: RedshiftResultFormatSchema,
    OutputCompression: t.Optional(RedshiftResultCompressionTypeSchema),
  },
  { description: 'Configuration for Redshift Dataset Definition input.' },
)

export const DataDistributionTypeSchema = t.UnionEnum(['FullyReplicated', 'ShardedByS3Key'], {
  default: undefined,
})

export const InputModeSchema = t.UnionEnum(['Pipe', 'File'], { default: undefined })

export const DatasetDefinitionSchema = t.Object(
  {
    AthenaDatasetDefinition: t.Optional(AthenaDatasetDefinitionSchema),
    RedshiftDatasetDefinition: t.Optional(RedshiftDatasetDefinitionSchema),
    LocalPath: t.Optional(t.Intersect([ProcessingLocalPathSchema, t.Unknown()])),
    DataDistributionType: t.Optional(t.Intersect([DataDistributionTypeSchema, t.Unknown()])),
    InputMode: t.Optional(t.Intersect([InputModeSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration for Dataset Definition inputs. The Dataset Definition input must specify exactly one of either <code>AthenaDatasetDefinition</code> or <code>RedshiftDatasetDefinition</code> types.',
  },
)

export const ProcessingInputSchema = t.Object(
  {
    InputName: t.Intersect([StringSchema, t.Unknown()]),
    AppManaged: t.Optional(t.Intersect([AppManagedSchema, t.Unknown()])),
    S3Input: t.Optional(t.Intersect([ProcessingS3InputSchema, t.Unknown()])),
    DatasetDefinition: t.Optional(t.Intersect([DatasetDefinitionSchema, t.Unknown()])),
  },
  {
    description:
      'The inputs for a processing job. The processing input must specify exactly one of either <code>S3Input</code> or <code>DatasetDefinition</code> types.',
  },
)

export const ProcessingInputsSchema = t.Array(ProcessingInputSchema, { minItems: 0, maxItems: 10 })

export const ProcessingS3OutputSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    LocalPath: t.Intersect([ProcessingLocalPathSchema, t.Unknown()]),
    S3UploadMode: t.Intersect([ProcessingS3UploadModeSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration for uploading output data to Amazon S3 from the processing container.',
  },
)

export const ProcessingFeatureStoreOutputSchema = t.Object(
  { FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]) },
  { description: 'Configuration for processing job outputs in Amazon SageMaker Feature Store.' },
)

export const ProcessingOutputSchema = t.Object(
  {
    OutputName: t.Intersect([StringSchema, t.Unknown()]),
    S3Output: t.Optional(t.Intersect([ProcessingS3OutputSchema, t.Unknown()])),
    FeatureStoreOutput: t.Optional(t.Intersect([ProcessingFeatureStoreOutputSchema, t.Unknown()])),
    AppManaged: t.Optional(t.Intersect([AppManagedSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the results of a processing job. The processing output must specify exactly one of either <code>S3Output</code> or <code>FeatureStoreOutput</code> types.',
  },
)

export const ProcessingOutputsSchema = t.Array(ProcessingOutputSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ProcessingOutputConfigSchema = t.Object(
  {
    Outputs: t.Intersect([ProcessingOutputsSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Configuration for uploading output from the processing container.' },
)

export const ProcessingClusterConfigSchema = t.Object(
  {
    InstanceCount: t.Intersect([ProcessingInstanceCountSchema, t.Unknown()]),
    InstanceType: t.Intersect([ProcessingInstanceTypeSchema, t.Unknown()]),
    VolumeSizeInGB: t.Intersect([ProcessingVolumeSizeInGBSchema, t.Unknown()]),
    VolumeKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Configuration for the cluster used to run a processing job.' },
)

export const ProcessingResourcesSchema = t.Object(
  { ClusterConfig: t.Intersect([ProcessingClusterConfigSchema, t.Unknown()]) },
  {
    description:
      'Identifies the resources, ML compute instances, and ML storage volumes to deploy for a processing job. In distributed training, you specify more than one instance.',
  },
)

export const ProcessingMaxRuntimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 604800 })

export const ProcessingStoppingConditionSchema = t.Object(
  { MaxRuntimeInSeconds: t.Intersect([ProcessingMaxRuntimeInSecondsSchema, t.Unknown()]) },
  {
    description:
      'Configures conditions under which the processing job should be stopped, such as how long the processing job has been running. After the condition is met, the processing job is stopped.',
  },
)

export const ContainerArgumentsSchema = t.Array(ContainerArgumentSchema, {
  minItems: 1,
  maxItems: 100,
})

export const AppSpecificationSchema = t.Object(
  {
    ImageUri: t.Intersect([ImageUriSchema, t.Unknown()]),
    ContainerEntrypoint: t.Optional(t.Intersect([ContainerEntrypointSchema, t.Unknown()])),
    ContainerArguments: t.Optional(t.Intersect([ContainerArgumentsSchema, t.Unknown()])),
  },
  { description: 'Configuration to run a processing job in a specified container image.' },
)

export const ProcessingEnvironmentMapSchema = t.Record(
  t.String(),
  ProcessingEnvironmentValueSchema,
  { maxProperties: 100 },
)

export const ExperimentConfigSchema = t.Object(
  {
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentDisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    RunName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Associates a SageMaker job as a trial component with an experiment and trial. Specified when you call the following APIs:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateProcessingJob.html">CreateProcessingJob</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html">CreateTrainingJob</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTransformJob.html">CreateTransformJob</a> </p> </li> </ul>',
  },
)

export const CreateProcessingJobRequestSchema = t.Object(
  {
    ProcessingInputs: t.Optional(t.Intersect([ProcessingInputsSchema, t.Unknown()])),
    ProcessingOutputConfig: t.Optional(t.Intersect([ProcessingOutputConfigSchema, t.Unknown()])),
    ProcessingJobName: t.Intersect([ProcessingJobNameSchema, t.Unknown()]),
    ProcessingResources: t.Intersect([ProcessingResourcesSchema, t.Unknown()]),
    StoppingCondition: t.Optional(t.Intersect([ProcessingStoppingConditionSchema, t.Unknown()])),
    AppSpecification: t.Intersect([AppSpecificationSchema, t.Unknown()]),
    Environment: t.Optional(t.Intersect([ProcessingEnvironmentMapSchema, t.Unknown()])),
    NetworkConfig: t.Optional(t.Intersect([NetworkConfigSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
  },
  { title: 'CreateProcessingJobRequest' },
)

export const ProjectArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:project:.*',
  minLength: 1,
  maxLength: 2048,
})

export const ProjectIdSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*',
  minLength: 1,
  maxLength: 20,
})

export const CreateProjectOutputSchema = t.Object({
  ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
  ProjectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
})

export const ProjectEntityNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,31}',
  minLength: 1,
  maxLength: 32,
})

export const ServiceCatalogEntityIdSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-]*',
  minLength: 1,
  maxLength: 100,
})

export const ProvisioningParameterKeySchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 1000,
})

export const ProvisioningParameterValueSchema = t.String({ pattern: '.*', maxLength: 4096 })

export const ProvisioningParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ProvisioningParameterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ProvisioningParameterValueSchema, t.Unknown()])),
  },
  {
    description:
      'A key value pair used when you provision a project as a service catalog product. For information, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html">What is Amazon Web Services Service Catalog</a>.',
  },
)

export const ProvisioningParametersSchema = t.Array(ProvisioningParameterSchema)

export const ServiceCatalogProvisioningDetailsSchema = t.Object(
  {
    ProductId: t.Intersect([ServiceCatalogEntityIdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Optional(t.Intersect([ServiceCatalogEntityIdSchema, t.Unknown()])),
    PathId: t.Optional(t.Intersect([ServiceCatalogEntityIdSchema, t.Unknown()])),
    ProvisioningParameters: t.Optional(t.Intersect([ProvisioningParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Details that you specify to provision a service catalog product. For information about service catalog, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html">What is Amazon Web Services Service Catalog</a>.',
  },
)

export const CreateProjectInputSchema = t.Object(
  {
    ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]),
    ProjectDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    ServiceCatalogProvisioningDetails: t.Intersect([
      ServiceCatalogProvisioningDetailsSchema,
      t.Unknown(),
    ]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateProjectInput' },
)

export const SpaceArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:space/.*',
  maxLength: 256,
})

export const CreateSpaceResponseSchema = t.Object({
  SpaceArn: t.Optional(t.Intersect([SpaceArnSchema, t.Unknown()])),
})

export const SpaceSettingsSchema = t.Object(
  {
    JupyterServerAppSettings: t.Optional(JupyterServerAppSettingsSchema),
    KernelGatewayAppSettings: t.Optional(KernelGatewayAppSettingsSchema),
  },
  { description: 'A collection of space settings.' },
)

export const CreateSpaceRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    SpaceName: t.Intersect([SpaceNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SpaceSettings: t.Optional(t.Intersect([SpaceSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateSpaceRequest' },
)

export const CreateStudioLifecycleConfigResponseSchema = t.Object({
  StudioLifecycleConfigArn: t.Optional(t.Intersect([StudioLifecycleConfigArnSchema, t.Unknown()])),
})

export const StudioLifecycleConfigNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const StudioLifecycleConfigContentSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 16384,
})

export const StudioLifecycleConfigAppTypeSchema = t.UnionEnum(['JupyterServer', 'KernelGateway'], {
  default: undefined,
})

export const CreateStudioLifecycleConfigRequestSchema = t.Object(
  {
    StudioLifecycleConfigName: t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()]),
    StudioLifecycleConfigContent: t.Intersect([StudioLifecycleConfigContentSchema, t.Unknown()]),
    StudioLifecycleConfigAppType: t.Intersect([StudioLifecycleConfigAppTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateStudioLifecycleConfigRequest' },
)

export const TrainingJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:training-job/.*',
  maxLength: 256,
})

export const CreateTrainingJobResponseSchema = t.Object({
  TrainingJobArn: t.Intersect([TrainingJobArnSchema, t.Unknown()]),
})

export const TrainingJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const TrainingContainerEntrypointStringSchema = t.String({ pattern: '.*', maxLength: 256 })

export const TrainingContainerEntrypointSchema = t.Array(TrainingContainerEntrypointStringSchema, {
  minItems: 1,
  maxItems: 10,
})

export const TrainingContainerArgumentSchema = t.String({ pattern: '.*', maxLength: 256 })

export const TrainingContainerArgumentsSchema = t.Array(TrainingContainerArgumentSchema, {
  minItems: 1,
  maxItems: 100,
})

export const TrainingRepositoryAccessModeSchema = t.UnionEnum(['Platform', 'Vpc'], {
  default: undefined,
})

export const TrainingRepositoryCredentialsProviderArnSchema = t.String({
  pattern: 'arn:[\\p{Alnum}\\-]+:lambda:[\\p{Alnum}\\-]+:[0-9]{12}:function:.*',
  minLength: 1,
  maxLength: 2048,
})

export const TrainingRepositoryAuthConfigSchema = t.Object(
  {
    TrainingRepositoryCredentialsProviderArn: t.Intersect([
      TrainingRepositoryCredentialsProviderArnSchema,
      t.Unknown(),
    ]),
  },
  { description: 'An object containing authentication information for a private Docker registry.' },
)

export const TrainingImageConfigSchema = t.Object(
  {
    TrainingRepositoryAccessMode: t.Intersect([TrainingRepositoryAccessModeSchema, t.Unknown()]),
    TrainingRepositoryAuthConfig: t.Optional(
      t.Intersect([TrainingRepositoryAuthConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration to use an image from a private Docker registry for a training job.',
  },
)

export const AlgorithmSpecificationSchema = t.Object(
  {
    TrainingImage: t.Optional(t.Intersect([AlgorithmImageSchema, t.Unknown()])),
    AlgorithmName: t.Optional(t.Intersect([ArnOrNameSchema, t.Unknown()])),
    TrainingInputMode: TrainingInputModeSchema,
    MetricDefinitions: t.Optional(t.Intersect([MetricDefinitionListSchema, t.Unknown()])),
    EnableSageMakerMetricsTimeSeries: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ContainerEntrypoint: t.Optional(t.Intersect([TrainingContainerEntrypointSchema, t.Unknown()])),
    ContainerArguments: t.Optional(t.Intersect([TrainingContainerArgumentsSchema, t.Unknown()])),
    TrainingImageConfig: t.Optional(t.Intersect([TrainingImageConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the training algorithm to use in a <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html">CreateTrainingJob</a> request.</p> <p>For more information about algorithms provided by SageMaker, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html">Algorithms</a>. For information about using your own algorithms, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms.html">Using Your Own Algorithms with Amazon SageMaker</a>. </p>',
  },
)

export const ConfigValueSchema = t.String({ pattern: '.*', maxLength: 256 })

export const HookParametersSchema = t.Record(t.String(), ConfigValueSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const CollectionNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 256 })

export const CollectionParametersSchema = t.Record(t.String(), ConfigValueSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const CollectionConfigurationSchema = t.Object(
  {
    CollectionName: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
    CollectionParameters: t.Optional(t.Intersect([CollectionParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information for the Amazon SageMaker Debugger output tensor collections.',
  },
)

export const CollectionConfigurationsSchema = t.Array(CollectionConfigurationSchema, {
  minItems: 0,
  maxItems: 20,
})

export const DebugHookConfigSchema = t.Object(
  {
    LocalPath: t.Optional(t.Intersect([DirectoryPathSchema, t.Unknown()])),
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
    HookParameters: t.Optional(t.Intersect([HookParametersSchema, t.Unknown()])),
    CollectionConfigurations: t.Optional(
      t.Intersect([CollectionConfigurationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configuration information for the Amazon SageMaker Debugger hook parameters, metric and tensor collections, and storage paths. To learn more about how to configure the <code>DebugHookConfig</code> parameter, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html">Use the SageMaker and Debugger Configuration API Operations to Create, Update, and Debug Your Training Job</a>.',
  },
)

export const RuleConfigurationNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 256 })

export const RuleParametersSchema = t.Record(t.String(), ConfigValueSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const DebugRuleConfigurationSchema = t.Object(
  {
    RuleConfigurationName: t.Intersect([RuleConfigurationNameSchema, t.Unknown()]),
    LocalPath: t.Optional(t.Intersect([DirectoryPathSchema, t.Unknown()])),
    S3OutputPath: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    RuleEvaluatorImage: t.Intersect([AlgorithmImageSchema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([ProcessingInstanceTypeSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([OptionalVolumeSizeInGBSchema, t.Unknown()])),
    RuleParameters: t.Optional(t.Intersect([RuleParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information for SageMaker Debugger rules for debugging. To learn more about how to configure the <code>DebugRuleConfiguration</code> parameter, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-createtrainingjob-api.html">Use the SageMaker and Debugger Configuration API Operations to Create, Update, and Debug Your Training Job</a>.',
  },
)

export const DebugRuleConfigurationsSchema = t.Array(DebugRuleConfigurationSchema, {
  minItems: 0,
  maxItems: 20,
})

export const TensorBoardOutputConfigSchema = t.Object(
  {
    LocalPath: t.Optional(t.Intersect([DirectoryPathSchema, t.Unknown()])),
    S3OutputPath: t.Intersect([S3UriSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration of storage locations for the Amazon SageMaker Debugger TensorBoard output data.',
  },
)

export const ProfilingIntervalInMillisecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const ProfilingParametersSchema = t.Record(t.String(), ConfigValueSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const DisableProfilerSchema = t.Boolean()

export const ProfilerConfigSchema = t.Object(
  {
    S3OutputPath: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    ProfilingIntervalInMilliseconds: t.Optional(
      t.Intersect([ProfilingIntervalInMillisecondsSchema, t.Unknown()]),
    ),
    ProfilingParameters: t.Optional(t.Intersect([ProfilingParametersSchema, t.Unknown()])),
    DisableProfiler: t.Optional(t.Intersect([DisableProfilerSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information for Amazon SageMaker Debugger system monitoring, framework profiling, and storage paths.',
  },
)

export const ProfilerRuleConfigurationSchema = t.Object(
  {
    RuleConfigurationName: t.Intersect([RuleConfigurationNameSchema, t.Unknown()]),
    LocalPath: t.Optional(t.Intersect([DirectoryPathSchema, t.Unknown()])),
    S3OutputPath: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    RuleEvaluatorImage: t.Intersect([AlgorithmImageSchema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([ProcessingInstanceTypeSchema, t.Unknown()])),
    VolumeSizeInGB: t.Optional(t.Intersect([OptionalVolumeSizeInGBSchema, t.Unknown()])),
    RuleParameters: t.Optional(t.Intersect([RuleParametersSchema, t.Unknown()])),
  },
  { description: 'Configuration information for profiling rules.' },
)

export const ProfilerRuleConfigurationsSchema = t.Array(ProfilerRuleConfigurationSchema, {
  minItems: 0,
  maxItems: 20,
})

export const TrainingEnvironmentValueSchema = t.String({ pattern: '[\\S\\s]*', maxLength: 512 })

export const TrainingEnvironmentMapSchema = t.Record(t.String(), TrainingEnvironmentValueSchema, {
  maxProperties: 48,
})

export const CreateTrainingJobRequestSchema = t.Object(
  {
    TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]),
    HyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    AlgorithmSpecification: t.Intersect([AlgorithmSpecificationSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    ResourceConfig: t.Intersect([ResourceConfigSchema, t.Unknown()]),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableManagedSpotTraining: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CheckpointConfig: t.Optional(t.Intersect([CheckpointConfigSchema, t.Unknown()])),
    DebugHookConfig: t.Optional(DebugHookConfigSchema),
    DebugRuleConfigurations: t.Optional(t.Intersect([DebugRuleConfigurationsSchema, t.Unknown()])),
    TensorBoardOutputConfig: t.Optional(TensorBoardOutputConfigSchema),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
    ProfilerConfig: t.Optional(ProfilerConfigSchema),
    ProfilerRuleConfigurations: t.Optional(
      t.Intersect([ProfilerRuleConfigurationsSchema, t.Unknown()]),
    ),
    Environment: t.Optional(t.Intersect([TrainingEnvironmentMapSchema, t.Unknown()])),
    RetryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
  },
  { title: 'CreateTrainingJobRequest' },
)

export const TransformJobArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:transform-job/.*',
  maxLength: 256,
})

export const CreateTransformJobResponseSchema = t.Object({
  TransformJobArn: t.Intersect([TransformJobArnSchema, t.Unknown()]),
})

export const TransformJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const InvocationsTimeoutInSecondsSchema = t.Integer({ minimum: 1, maximum: 3600 })

export const InvocationsMaxRetriesSchema = t.Integer({ minimum: 0, maximum: 3 })

export const ModelClientConfigSchema = t.Object(
  {
    InvocationsTimeoutInSeconds: t.Optional(
      t.Intersect([InvocationsTimeoutInSecondsSchema, t.Unknown()]),
    ),
    InvocationsMaxRetries: t.Optional(t.Intersect([InvocationsMaxRetriesSchema, t.Unknown()])),
  },
  {
    description:
      'Configures the timeout and maximum number of retries for processing a transform job invocation.',
  },
)

export const BatchDataCaptureConfigSchema = t.Object(
  {
    DestinationS3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    GenerateInferenceId: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration to control how SageMaker captures inference data for batch transform jobs.',
  },
)

export const JsonPathSchema = t.String({ minLength: 0, maxLength: 63 })

export const JoinSourceSchema = t.UnionEnum(['Input', 'None'], { default: undefined })

export const DataProcessingSchema = t.Object(
  {
    InputFilter: t.Optional(t.Intersect([JsonPathSchema, t.Unknown()])),
    OutputFilter: t.Optional(t.Intersect([JsonPathSchema, t.Unknown()])),
    JoinSource: t.Optional(t.Intersect([JoinSourceSchema, t.Unknown()])),
  },
  {
    description:
      'The data structure used to specify the data to be used for inference in a batch transform job and to associate the data that is relevant to the prediction results in the output. The input filter provided allows you to exclude input data that is not needed for inference in a batch transform job. The output filter provided allows you to include input data relevant to interpreting the predictions in the output from the job. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform-data-processing.html">Associate Prediction Results with their Corresponding Input Records</a>.',
  },
)

export const CreateTransformJobRequestSchema = t.Object(
  {
    TransformJobName: t.Intersect([TransformJobNameSchema, t.Unknown()]),
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    MaxConcurrentTransforms: t.Optional(t.Intersect([MaxConcurrentTransformsSchema, t.Unknown()])),
    ModelClientConfig: t.Optional(t.Intersect([ModelClientConfigSchema, t.Unknown()])),
    MaxPayloadInMB: t.Optional(t.Intersect([MaxPayloadInMBSchema, t.Unknown()])),
    BatchStrategy: t.Optional(t.Intersect([BatchStrategySchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([TransformEnvironmentMapSchema, t.Unknown()])),
    TransformInput: t.Intersect([TransformInputSchema, t.Unknown()]),
    TransformOutput: t.Intersect([TransformOutputSchema, t.Unknown()]),
    DataCaptureConfig: t.Optional(t.Intersect([BatchDataCaptureConfigSchema, t.Unknown()])),
    TransformResources: t.Intersect([TransformResourcesSchema, t.Unknown()]),
    DataProcessing: t.Optional(t.Intersect([DataProcessingSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
  },
  { title: 'CreateTransformJobRequest' },
)

export const CreateTrialResponseSchema = t.Object({
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
})

export const CreateTrialRequestSchema = t.Object(
  {
    TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    ExperimentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateTrialRequest' },
)

export const CreateTrialComponentResponseSchema = t.Object({
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
})

export const TrialComponentPrimaryStatusSchema = t.UnionEnum(
  ['InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const TrialComponentStatusMessageSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const TrialComponentStatusSchema = t.Object(
  {
    PrimaryStatus: t.Optional(t.Intersect([TrialComponentPrimaryStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([TrialComponentStatusMessageSchema, t.Unknown()])),
  },
  { description: 'The status of the trial component.' },
)

export const DoubleParameterValueSchema = t.Number({ format: 'double' })

export const TrialComponentParameterValueSchema = t.Object(
  {
    StringValue: t.Optional(t.Intersect([StringParameterValueSchema, t.Unknown()])),
    NumberValue: t.Optional(t.Intersect([DoubleParameterValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The value of a hyperparameter. Only one of <code>NumberValue</code> or <code>StringValue</code> can be specified.</p> <p>This object is specified in the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html">CreateTrialComponent</a> request.</p>',
  },
)

export const TrialComponentParametersSchema = t.Record(
  t.String(),
  TrialComponentParameterValueSchema,
  { maxProperties: 150 },
)

export const MediaTypeSchema = t.String({ pattern: '^[-\\w]+\\/[-\\w+]+$', maxLength: 64 })

export const TrialComponentArtifactValueSchema = t.String({ pattern: '.*', maxLength: 2048 })

export const TrialComponentArtifactSchema = t.Object(
  {
    MediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    Value: t.Intersect([TrialComponentArtifactValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents an input or output artifact of a trial component. You specify <code>TrialComponentArtifact</code> as part of the <code>InputArtifacts</code> and <code>OutputArtifacts</code> parameters in the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html">CreateTrialComponent</a> request.</p> <p>Examples of input artifacts are datasets, algorithms, hyperparameters, source code, and instance types. Examples of output artifacts are metrics, snapshots, logs, and images.</p>',
  },
)

export const TrialComponentArtifactsSchema = t.Record(t.String(), TrialComponentArtifactSchema, {
  maxProperties: 30,
})

export const CreateTrialComponentRequestSchema = t.Object(
  {
    TrialComponentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TrialComponentStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([TrialComponentParametersSchema, t.Unknown()])),
    InputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    OutputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateTrialComponentRequest' },
)

export const UserProfileArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:user-profile/.*',
  maxLength: 256,
})

export const CreateUserProfileResponseSchema = t.Object({
  UserProfileArn: t.Optional(t.Intersect([UserProfileArnSchema, t.Unknown()])),
})

export const SingleSignOnUserIdentifierSchema = t.String({ pattern: 'UserName' })

export const CreateUserProfileRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Intersect([UserProfileNameSchema, t.Unknown()]),
    SingleSignOnUserIdentifier: t.Optional(
      t.Intersect([SingleSignOnUserIdentifierSchema, t.Unknown()]),
    ),
    SingleSignOnUserValue: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    UserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
  },
  { title: 'CreateUserProfileRequest' },
)

export const WorkforceArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:workforce/.*',
  maxLength: 256,
})

export const CreateWorkforceResponseSchema = t.Object({
  WorkforceArn: t.Intersect([WorkforceArnSchema, t.Unknown()]),
})

export const CognitoUserPoolSchema = t.String({
  pattern: '[\\w-]+_[0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 55,
})

export const ClientIdSchema = t.String({ pattern: '[ -~]+', minLength: 1, maxLength: 1024 })

export const CognitoConfigSchema = t.Object(
  {
    UserPool: t.Intersect([CognitoUserPoolSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdSchema, t.Unknown()]),
  },
  {
    description:
      'Use this parameter to configure your Amazon Cognito workforce. A single Cognito workforce is created using and corresponds to a single <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html"> Amazon Cognito user pool</a>.',
  },
)

export const ClientSecretSchema = t.String({ pattern: '[ -~]+', minLength: 1, maxLength: 1024 })

export const OidcEndpointSchema = t.String({ pattern: 'https://\\S+', maxLength: 500 })

export const OidcConfigSchema = t.Object(
  {
    ClientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    ClientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    Issuer: t.Intersect([OidcEndpointSchema, t.Unknown()]),
    AuthorizationEndpoint: t.Intersect([OidcEndpointSchema, t.Unknown()]),
    TokenEndpoint: t.Intersect([OidcEndpointSchema, t.Unknown()]),
    UserInfoEndpoint: t.Intersect([OidcEndpointSchema, t.Unknown()]),
    LogoutEndpoint: t.Intersect([OidcEndpointSchema, t.Unknown()]),
    JwksUri: t.Intersect([OidcEndpointSchema, t.Unknown()]),
  },
  { description: 'Use this parameter to configure your OIDC Identity Provider (IdP).' },
)

export const CidrSchema = t.String({
  pattern:
    '(^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[0-9]))$)|(^s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]d|1dd|[1-9]?d)(.(25[0-5]|2[0-4]d|1dd|[1-9]?d)){3}))|:)))(%.+)?s*(\\/(12[0-8]|1[0-1][0-9]|[1-9][0-9]|[0-9]))$)',
  minLength: 4,
  maxLength: 64,
})

export const CidrsSchema = t.Array(CidrSchema)

export const SourceIpConfigSchema = t.Object(
  { Cidrs: t.Intersect([CidrsSchema, t.Unknown()]) },
  {
    description:
      'A list of IP address ranges (<a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">CIDRs</a>). Used to create an allow list of IP addresses for a private workforce. Workers will only be able to login to their worker portal from an IP address within this range. By default, a workforce isn\'t restricted to specific IP addresses.',
  },
)

export const WorkforceNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]([a-zA-Z0-9\\-]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const WorkforceVpcIdSchema = t.String({ pattern: '^vpc-[0-9a-z]*$', maxLength: 32 })

export const WorkforceSecurityGroupIdSchema = t.String({ pattern: '^sg-[0-9a-z]*$', maxLength: 32 })

export const WorkforceSecurityGroupIdsSchema = t.Array(WorkforceSecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 5,
})

export const WorkforceSubnetIdSchema = t.String({ pattern: '^subnet-[0-9a-z]*$', maxLength: 32 })

export const WorkforceSubnetsSchema = t.Array(WorkforceSubnetIdSchema, {
  minItems: 1,
  maxItems: 16,
})

export const WorkforceVpcConfigRequestSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([WorkforceVpcIdSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([WorkforceSecurityGroupIdsSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([WorkforceSubnetsSchema, t.Unknown()])),
  },
  { description: 'The VPC object you use to create or update a workforce.' },
)

export const CreateWorkforceRequestSchema = t.Object(
  {
    CognitoConfig: t.Optional(t.Intersect([CognitoConfigSchema, t.Unknown()])),
    OidcConfig: t.Optional(t.Intersect([OidcConfigSchema, t.Unknown()])),
    SourceIpConfig: t.Optional(SourceIpConfigSchema),
    WorkforceName: t.Intersect([WorkforceNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    WorkforceVpcConfig: t.Optional(t.Intersect([WorkforceVpcConfigRequestSchema, t.Unknown()])),
  },
  { title: 'CreateWorkforceRequest' },
)

export const CreateWorkteamResponseSchema = t.Object({
  WorkteamArn: t.Optional(t.Intersect([WorkteamArnSchema, t.Unknown()])),
})

export const WorkteamNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  minLength: 1,
  maxLength: 63,
})

export const CognitoUserGroupSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export const CognitoMemberDefinitionSchema = t.Object(
  {
    UserPool: t.Intersect([CognitoUserPoolSchema, t.Unknown()]),
    UserGroup: t.Intersect([CognitoUserGroupSchema, t.Unknown()]),
    ClientId: t.Intersect([ClientIdSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies a Amazon Cognito user group. A user group can be used in on or more work teams.',
  },
)

export const GroupSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 63,
})

export const GroupsSchema = t.Array(GroupSchema, { minItems: 1, maxItems: 10 })

export const OidcMemberDefinitionSchema = t.Object(
  { Groups: t.Intersect([GroupsSchema, t.Unknown()]) },
  {
    description:
      'A list of user groups that exist in your OIDC Identity Provider (IdP). One to ten groups can be used to create a single private work team. When you add a user group to the list of <code>Groups</code>, you can add that user group to one or more private work teams. If you add a user group to a private work team, all workers in that user group are added to the work team.',
  },
)

export const MemberDefinitionSchema = t.Object(
  {
    CognitoMemberDefinition: t.Optional(t.Intersect([CognitoMemberDefinitionSchema, t.Unknown()])),
    OidcMemberDefinition: t.Optional(t.Intersect([OidcMemberDefinitionSchema, t.Unknown()])),
  },
  {
    description:
      'Defines an Amazon Cognito or your own OIDC IdP user group that is part of a work team.',
  },
)

export const MemberDefinitionsSchema = t.Array(MemberDefinitionSchema, {
  minItems: 1,
  maxItems: 10,
})

export const String200Schema = t.String({ pattern: '.+', minLength: 1, maxLength: 200 })

export const NotificationTopicArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sns:[a-z0-9\\-]*:[0-9]{12}:[a-zA-Z0-9_.-]*',
})

export const NotificationConfigurationSchema = t.Object(
  { NotificationTopicArn: t.Optional(t.Intersect([NotificationTopicArnSchema, t.Unknown()])) },
  {
    description:
      'Configures Amazon SNS notifications of available or expiring work items for work teams.',
  },
)

export const CreateWorkteamRequestSchema = t.Object(
  {
    WorkteamName: t.Intersect([WorkteamNameSchema, t.Unknown()]),
    WorkforceName: t.Optional(t.Intersect([WorkforceNameSchema, t.Unknown()])),
    MemberDefinitions: t.Intersect([MemberDefinitionsSchema, t.Unknown()]),
    Description: t.Intersect([String200Schema, t.Unknown()]),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWorkteamRequest' },
)

export const DeleteActionResponseSchema = t.Object({
  ActionArn: t.Optional(t.Intersect([ActionArnSchema, t.Unknown()])),
})

export const DeleteActionRequestSchema = t.Object(
  { ActionName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteActionRequest' },
)

export const DeleteAlgorithmInputSchema = t.Object(
  { AlgorithmName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteAlgorithmInput' },
)

export const DeleteAppRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    AppType: t.Intersect([AppTypeSchema, t.Unknown()]),
    AppName: t.Intersect([AppNameSchema, t.Unknown()]),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'DeleteAppRequest' },
)

export const DeleteAppImageConfigRequestSchema = t.Object(
  { AppImageConfigName: t.Intersect([AppImageConfigNameSchema, t.Unknown()]) },
  { title: 'DeleteAppImageConfigRequest' },
)

export const DeleteArtifactResponseSchema = t.Object({
  ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
})

export const DeleteArtifactRequestSchema = t.Object(
  {
    ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([ArtifactSourceSchema, t.Unknown()])),
  },
  { title: 'DeleteArtifactRequest' },
)

export const DeleteAssociationResponseSchema = t.Object({
  SourceArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
  DestinationArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
})

export const DeleteAssociationRequestSchema = t.Object(
  {
    SourceArn: t.Intersect([AssociationEntityArnSchema, t.Unknown()]),
    DestinationArn: t.Intersect([AssociationEntityArnSchema, t.Unknown()]),
  },
  { title: 'DeleteAssociationRequest' },
)

export const DeleteCodeRepositoryInputSchema = t.Object(
  { CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteCodeRepositoryInput' },
)

export const DeleteContextResponseSchema = t.Object({
  ContextArn: t.Optional(t.Intersect([ContextArnSchema, t.Unknown()])),
})

export const DeleteContextRequestSchema = t.Object(
  { ContextName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteContextRequest' },
)

export const DeleteDataQualityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DeleteDataQualityJobDefinitionRequest' },
)

export const DeleteDeviceFleetRequestSchema = t.Object(
  { DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteDeviceFleetRequest' },
)

export const RetentionTypeSchema = t.UnionEnum(['Retain', 'Delete'], { default: undefined })

export const RetentionPolicySchema = t.Object(
  { HomeEfsFileSystem: t.Optional(t.Intersect([RetentionTypeSchema, t.Unknown()])) },
  {
    description:
      'The retention policy for data stored on an Amazon Elastic File System (EFS) volume.',
  },
)

export const DeleteDomainRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    RetentionPolicy: t.Optional(t.Intersect([RetentionPolicySchema, t.Unknown()])),
  },
  { title: 'DeleteDomainRequest' },
)

export const DeleteEdgeDeploymentPlanRequestSchema = t.Object(
  { EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteEdgeDeploymentPlanRequest' },
)

export const DeleteEdgeDeploymentStageRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'DeleteEdgeDeploymentStageRequest' },
)

export const DeleteEndpointInputSchema = t.Object(
  { EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]) },
  { title: 'DeleteEndpointInput' },
)

export const DeleteEndpointConfigInputSchema = t.Object(
  { EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]) },
  { title: 'DeleteEndpointConfigInput' },
)

export const DeleteExperimentResponseSchema = t.Object({
  ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
})

export const DeleteExperimentRequestSchema = t.Object(
  { ExperimentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteExperimentRequest' },
)

export const DeleteFeatureGroupRequestSchema = t.Object(
  { FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]) },
  { title: 'DeleteFeatureGroupRequest' },
)

export const DeleteFlowDefinitionResponseSchema = t.Object({})

export const DeleteFlowDefinitionRequestSchema = t.Object(
  { FlowDefinitionName: t.Intersect([FlowDefinitionNameSchema, t.Unknown()]) },
  { title: 'DeleteFlowDefinitionRequest' },
)

export const DeleteHubRequestSchema = t.Object(
  { HubName: t.Intersect([HubNameSchema, t.Unknown()]) },
  { title: 'DeleteHubRequest' },
)

export const HubContentTypeSchema = t.UnionEnum(['Model', 'Notebook'], { default: undefined })

export const HubContentNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}',
  maxLength: 63,
})

export const HubContentVersionSchema = t.String({
  pattern: '^\\d{1,4}.\\d{1,4}.\\d{1,4}$',
  minLength: 5,
  maxLength: 14,
})

export const DeleteHubContentRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
    HubContentVersion: t.Intersect([HubContentVersionSchema, t.Unknown()]),
  },
  { title: 'DeleteHubContentRequest' },
)

export const DeleteHumanTaskUiResponseSchema = t.Object({})

export const DeleteHumanTaskUiRequestSchema = t.Object(
  { HumanTaskUiName: t.Intersect([HumanTaskUiNameSchema, t.Unknown()]) },
  { title: 'DeleteHumanTaskUiRequest' },
)

export const DeleteImageResponseSchema = t.Object({})

export const DeleteImageRequestSchema = t.Object(
  { ImageName: t.Intersect([ImageNameSchema, t.Unknown()]) },
  { title: 'DeleteImageRequest' },
)

export const DeleteImageVersionResponseSchema = t.Object({})

export const DeleteImageVersionRequestSchema = t.Object(
  {
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([SageMakerImageVersionAliasSchema, t.Unknown()])),
  },
  { title: 'DeleteImageVersionRequest' },
)

export const DeleteInferenceExperimentResponseSchema = t.Object({
  InferenceExperimentArn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
})

export const DeleteInferenceExperimentRequestSchema = t.Object(
  { Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]) },
  { title: 'DeleteInferenceExperimentRequest' },
)

export const DeleteModelInputSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DeleteModelInput' },
)

export const DeleteModelBiasJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DeleteModelBiasJobDefinitionRequest' },
)

export const DeleteModelCardRequestSchema = t.Object(
  { ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteModelCardRequest' },
)

export const DeleteModelExplainabilityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DeleteModelExplainabilityJobDefinitionRequest' },
)

export const DeleteModelPackageInputSchema = t.Object(
  { ModelPackageName: t.Intersect([VersionedArnOrNameSchema, t.Unknown()]) },
  { title: 'DeleteModelPackageInput' },
)

export const DeleteModelPackageGroupInputSchema = t.Object(
  { ModelPackageGroupName: t.Intersect([ArnOrNameSchema, t.Unknown()]) },
  { title: 'DeleteModelPackageGroupInput' },
)

export const DeleteModelPackageGroupPolicyInputSchema = t.Object(
  { ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DeleteModelPackageGroupPolicyInput' },
)

export const DeleteModelQualityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DeleteModelQualityJobDefinitionRequest' },
)

export const DeleteMonitoringScheduleRequestSchema = t.Object(
  { MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]) },
  { title: 'DeleteMonitoringScheduleRequest' },
)

export const DeleteNotebookInstanceInputSchema = t.Object(
  { NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]) },
  { title: 'DeleteNotebookInstanceInput' },
)

export const DeleteNotebookInstanceLifecycleConfigInputSchema = t.Object(
  {
    NotebookInstanceLifecycleConfigName: t.Intersect([
      NotebookInstanceLifecycleConfigNameSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DeleteNotebookInstanceLifecycleConfigInput' },
)

export const DeletePipelineResponseSchema = t.Object({
  PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
})

export const DeletePipelineRequestSchema = t.Object(
  {
    PipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    ClientRequestToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'DeletePipelineRequest' },
)

export const DeleteProjectInputSchema = t.Object(
  { ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteProjectInput' },
)

export const DeleteSpaceRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    SpaceName: t.Intersect([SpaceNameSchema, t.Unknown()]),
  },
  { title: 'DeleteSpaceRequest' },
)

export const DeleteStudioLifecycleConfigRequestSchema = t.Object(
  { StudioLifecycleConfigName: t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()]) },
  { title: 'DeleteStudioLifecycleConfigRequest' },
)

export const DeleteTagsOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const DeleteTagsInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'DeleteTagsInput' },
)

export const DeleteTrialResponseSchema = t.Object({
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
})

export const DeleteTrialRequestSchema = t.Object(
  { TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteTrialRequest' },
)

export const DeleteTrialComponentResponseSchema = t.Object({
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
})

export const DeleteTrialComponentRequestSchema = t.Object(
  { TrialComponentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DeleteTrialComponentRequest' },
)

export const DeleteUserProfileRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Intersect([UserProfileNameSchema, t.Unknown()]),
  },
  { title: 'DeleteUserProfileRequest' },
)

export const DeleteWorkforceResponseSchema = t.Object({})

export const DeleteWorkforceRequestSchema = t.Object(
  { WorkforceName: t.Intersect([WorkforceNameSchema, t.Unknown()]) },
  { title: 'DeleteWorkforceRequest' },
)

export const SuccessSchema = t.Boolean()

export const DeleteWorkteamResponseSchema = t.Object({
  Success: t.Intersect([SuccessSchema, t.Unknown()]),
})

export const DeleteWorkteamRequestSchema = t.Object(
  { WorkteamName: t.Intersect([WorkteamNameSchema, t.Unknown()]) },
  { title: 'DeleteWorkteamRequest' },
)

export const DeregisterDevicesRequestSchema = t.Object(
  {
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceNames: t.Intersect([DeviceNamesSchema, t.Unknown()]),
  },
  { title: 'DeregisterDevicesRequest' },
)

export const ExperimentEntityNameOrArnSchema = t.String({
  pattern:
    '(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:(experiment|experiment-trial|experiment-trial-component|artifact|action|context)\\/)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,119})',
  minLength: 1,
  maxLength: 256,
})

export const IamIdentitySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrincipalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceIdentity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The IAM Identity details associated with the user. These details are associated with model package groups, model packages and project entities only.',
  },
)

export const UserContextSchema = t.Object(
  {
    UserProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamIdentity: t.Optional(t.Intersect([IamIdentitySchema, t.Unknown()])),
  },
  {
    description:
      'Information about the user who created or modified an experiment, trial, trial component, lineage group, project, or model card.',
  },
)

export const LineageGroupArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:lineage-group/.*',
  maxLength: 256,
})

export const DescribeActionResponseSchema = t.Object({
  ActionName: t.Optional(t.Intersect([ExperimentEntityNameOrArnSchema, t.Unknown()])),
  ActionArn: t.Optional(t.Intersect([ActionArnSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([ActionSourceSchema, t.Unknown()])),
  ActionType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
  Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
  MetadataProperties: t.Optional(MetadataPropertiesSchema),
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
})

export const DescribeActionRequestSchema = t.Object(
  { ActionName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DescribeActionRequest' },
)

export const AlgorithmStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Completed', 'Failed', 'Deleting'],
  { default: undefined },
)

export const DetailedAlgorithmStatusSchema = t.UnionEnum(
  ['NotStarted', 'InProgress', 'Completed', 'Failed'],
  { default: undefined },
)

export const AlgorithmStatusItemSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Status: t.Intersect([DetailedAlgorithmStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the overall status of an algorithm.' },
)

export const AlgorithmStatusItemListSchema = t.Array(AlgorithmStatusItemSchema)

export const AlgorithmStatusDetailsSchema = t.Object(
  {
    ValidationStatuses: t.Optional(t.Intersect([AlgorithmStatusItemListSchema, t.Unknown()])),
    ImageScanStatuses: t.Optional(t.Intersect([AlgorithmStatusItemListSchema, t.Unknown()])),
  },
  { description: 'Specifies the validation and image scan statuses of the algorithm.' },
)

export const DescribeAlgorithmOutputSchema = t.Object({
  AlgorithmName: t.Intersect([EntityNameSchema, t.Unknown()]),
  AlgorithmArn: t.Intersect([AlgorithmArnSchema, t.Unknown()]),
  AlgorithmDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  TrainingSpecification: t.Intersect([TrainingSpecificationSchema, t.Unknown()]),
  InferenceSpecification: t.Optional(t.Intersect([InferenceSpecificationSchema, t.Unknown()])),
  ValidationSpecification: t.Optional(
    t.Intersect([AlgorithmValidationSpecificationSchema, t.Unknown()]),
  ),
  AlgorithmStatus: t.Intersect([AlgorithmStatusSchema, t.Unknown()]),
  AlgorithmStatusDetails: t.Intersect([AlgorithmStatusDetailsSchema, t.Unknown()]),
  ProductId: t.Optional(t.Intersect([ProductIdSchema, t.Unknown()])),
  CertifyForMarketplace: t.Optional(t.Intersect([CertifyForMarketplaceSchema, t.Unknown()])),
})

export const DescribeAlgorithmInputSchema = t.Object(
  { AlgorithmName: t.Intersect([ArnOrNameSchema, t.Unknown()]) },
  { title: 'DescribeAlgorithmInput' },
)

export const AppStatusSchema = t.UnionEnum(
  ['Deleted', 'Deleting', 'Failed', 'InService', 'Pending'],
  { default: undefined },
)

export const FailureReasonSchema = t.String({ maxLength: 1024 })

export const DescribeAppResponseSchema = t.Object({
  AppArn: t.Optional(t.Intersect([AppArnSchema, t.Unknown()])),
  AppType: t.Optional(t.Intersect([AppTypeSchema, t.Unknown()])),
  AppName: t.Optional(t.Intersect([AppNameSchema, t.Unknown()])),
  DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
  UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([AppStatusSchema, t.Unknown()])),
  LastHealthCheckTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUserActivityTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ResourceSpec: t.Optional(t.Intersect([ResourceSpecSchema, t.Unknown()])),
  SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
})

export const DescribeAppRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    AppType: t.Intersect([AppTypeSchema, t.Unknown()]),
    AppName: t.Intersect([AppNameSchema, t.Unknown()]),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'DescribeAppRequest' },
)

export const DescribeAppImageConfigResponseSchema = t.Object({
  AppImageConfigArn: t.Optional(t.Intersect([AppImageConfigArnSchema, t.Unknown()])),
  AppImageConfigName: t.Optional(t.Intersect([AppImageConfigNameSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  KernelGatewayImageConfig: t.Optional(t.Intersect([KernelGatewayImageConfigSchema, t.Unknown()])),
})

export const DescribeAppImageConfigRequestSchema = t.Object(
  { AppImageConfigName: t.Intersect([AppImageConfigNameSchema, t.Unknown()]) },
  { title: 'DescribeAppImageConfigRequest' },
)

export const DescribeArtifactResponseSchema = t.Object({
  ArtifactName: t.Optional(t.Intersect([ExperimentEntityNameOrArnSchema, t.Unknown()])),
  ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([ArtifactSourceSchema, t.Unknown()])),
  ArtifactType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
  MetadataProperties: t.Optional(MetadataPropertiesSchema),
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
})

export const DescribeArtifactRequestSchema = t.Object(
  { ArtifactArn: t.Intersect([ArtifactArnSchema, t.Unknown()]) },
  { title: 'DescribeArtifactRequest' },
)

export const AutoMLFailureReasonSchema = t.String({ maxLength: 1024 })

export const AutoMLPartialFailureReasonSchema = t.Object(
  { PartialFailureMessage: t.Optional(t.Intersect([AutoMLFailureReasonSchema, t.Unknown()])) },
  { description: 'The reason for a partial failure of an AutoML job.' },
)

export const AutoMLPartialFailureReasonsSchema = t.Array(AutoMLPartialFailureReasonSchema, {
  minItems: 1,
  maxItems: 5,
})

export const CandidateNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const AutoMLJobObjectiveTypeSchema = t.UnionEnum(['Maximize', 'Minimize'], {
  default: undefined,
})

export const MetricValueSchema = t.Number({ format: 'float' })

export const FinalAutoMLJobObjectiveMetricSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([AutoMLJobObjectiveTypeSchema, t.Unknown()])),
    MetricName: t.Intersect([AutoMLMetricEnumSchema, t.Unknown()]),
    Value: t.Intersect([MetricValueSchema, t.Unknown()]),
    StandardMetricName: t.Optional(t.Intersect([AutoMLMetricEnumSchema, t.Unknown()])),
  },
  { description: 'The best candidate result from an AutoML training job.' },
)

export const ObjectiveStatusSchema = t.UnionEnum(['Succeeded', 'Pending', 'Failed'], {
  default: undefined,
})

export const CandidateStepTypeSchema = t.UnionEnum(
  ['AWS::SageMaker::TrainingJob', 'AWS::SageMaker::TransformJob', 'AWS::SageMaker::ProcessingJob'],
  { default: undefined },
)

export const CandidateStepArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:.*/.*',
  minLength: 1,
  maxLength: 256,
})

export const CandidateStepNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const AutoMLCandidateStepSchema = t.Object(
  {
    CandidateStepType: t.Intersect([CandidateStepTypeSchema, t.Unknown()]),
    CandidateStepArn: t.Intersect([CandidateStepArnSchema, t.Unknown()]),
    CandidateStepName: t.Intersect([CandidateStepNameSchema, t.Unknown()]),
  },
  { description: 'Information about the steps for a candidate and what step it is working on.' },
)

export const CandidateStepsSchema = t.Array(AutoMLCandidateStepSchema)

export const CandidateStatusSchema = t.UnionEnum(
  ['Completed', 'InProgress', 'Failed', 'Stopped', 'Stopping'],
  { default: undefined },
)

export const AutoMLContainerDefinitionSchema = t.Object(
  {
    Image: t.Intersect([ContainerImageSchema, t.Unknown()]),
    ModelDataUrl: t.Intersect([UrlSchema, t.Unknown()]),
    Environment: t.Optional(t.Intersect([EnvironmentMapSchema, t.Unknown()])),
  },
  {
    description:
      'A list of container definitions that describe the different containers that make up an AutoML candidate. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ContainerDefinition.html"> ContainerDefinition</a>.',
  },
)

export const AutoMLContainerDefinitionsSchema = t.Array(AutoMLContainerDefinitionSchema, {
  maxItems: 5,
})

export const ExplainabilityLocationSchema = t.String({ minLength: 1 })

export const ModelInsightsLocationSchema = t.String({ minLength: 1 })

export const CandidateArtifactLocationsSchema = t.Object(
  {
    Explainability: t.Intersect([ExplainabilityLocationSchema, t.Unknown()]),
    ModelInsights: t.Optional(t.Intersect([ModelInsightsLocationSchema, t.Unknown()])),
  },
  { description: 'The location of artifacts for an AutoML candidate job.' },
)

export const FloatSchema = t.Number({ format: 'float' })

export const MetricSetSourceSchema = t.UnionEnum(['Train', 'Validation', 'Test'], {
  default: undefined,
})

export const AutoMLMetricExtendedEnumSchema = t.UnionEnum(
  [
    'Accuracy',
    'MSE',
    'F1',
    'F1macro',
    'AUC',
    'RMSE',
    'MAE',
    'R2',
    'BalancedAccuracy',
    'Precision',
    'PrecisionMacro',
    'Recall',
    'RecallMacro',
    'LogLoss',
    'InferenceLatency',
  ],
  { default: undefined },
)

export const MetricDatumSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([AutoMLMetricEnumSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Set: t.Optional(t.Intersect([MetricSetSourceSchema, t.Unknown()])),
    StandardMetricName: t.Optional(t.Intersect([AutoMLMetricExtendedEnumSchema, t.Unknown()])),
  },
  { description: 'Information about the metric for a candidate produced by an AutoML job.' },
)

export const MetricDataListSchema = t.Array(MetricDatumSchema, { minItems: 0, maxItems: 40 })

export const CandidatePropertiesSchema = t.Object(
  {
    CandidateArtifactLocations: t.Optional(
      t.Intersect([CandidateArtifactLocationsSchema, t.Unknown()]),
    ),
    CandidateMetrics: t.Optional(t.Intersect([MetricDataListSchema, t.Unknown()])),
  },
  { description: 'The properties of an AutoML candidate job.' },
)

export const AutoMLInferenceContainerDefinitionsSchema = t.Record(
  t.String(),
  AutoMLContainerDefinitionsSchema,
  {
    maxProperties: 2,
    description:
      'The mapping of all supported processing unit (CPU, GPU, etc...) to inference container definitions for the candidate. This field is populated for the V2 API only (for example, for jobs created by calling <code>CreateAutoMLJobV2</code>).',
  },
)

export const AutoMLCandidateSchema = t.Object(
  {
    CandidateName: t.Intersect([CandidateNameSchema, t.Unknown()]),
    FinalAutoMLJobObjectiveMetric: t.Optional(FinalAutoMLJobObjectiveMetricSchema),
    ObjectiveStatus: t.Intersect([ObjectiveStatusSchema, t.Unknown()]),
    CandidateSteps: t.Intersect([CandidateStepsSchema, t.Unknown()]),
    CandidateStatus: t.Intersect([CandidateStatusSchema, t.Unknown()]),
    InferenceContainers: t.Optional(t.Intersect([AutoMLContainerDefinitionsSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([AutoMLFailureReasonSchema, t.Unknown()])),
    CandidateProperties: t.Optional(t.Intersect([CandidatePropertiesSchema, t.Unknown()])),
    InferenceContainerDefinitions: t.Optional(
      t.Intersect([AutoMLInferenceContainerDefinitionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about a candidate produced by an AutoML training job, including its status, steps, and other properties.',
  },
)

export const AutoMLJobStatusSchema = t.UnionEnum(
  ['Completed', 'InProgress', 'Failed', 'Stopped', 'Stopping'],
  { default: undefined },
)

export const AutoMLJobSecondaryStatusSchema = t.UnionEnum(
  [
    'Starting',
    'AnalyzingData',
    'FeatureEngineering',
    'ModelTuning',
    'MaxCandidatesReached',
    'Failed',
    'Stopped',
    'MaxAutoMLJobRuntimeReached',
    'Stopping',
    'CandidateDefinitionsGenerated',
    'GeneratingExplainabilityReport',
    'Completed',
    'ExplainabilityError',
    'DeployingModel',
    'ModelDeploymentError',
    'GeneratingModelInsightsReport',
    'ModelInsightsError',
    'TrainingModels',
  ],
  { default: undefined },
)

export const CandidateDefinitionNotebookLocationSchema = t.String({ minLength: 1 })

export const DataExplorationNotebookLocationSchema = t.String({ minLength: 1 })

export const AutoMLJobArtifactsSchema = t.Object(
  {
    CandidateDefinitionNotebookLocation: t.Optional(
      t.Intersect([CandidateDefinitionNotebookLocationSchema, t.Unknown()]),
    ),
    DataExplorationNotebookLocation: t.Optional(
      t.Intersect([DataExplorationNotebookLocationSchema, t.Unknown()]),
    ),
  },
  { description: 'The artifacts that are generated during an AutoML job.' },
)

export const ResolvedAttributesSchema = t.Object(
  {
    AutoMLJobObjective: t.Optional(AutoMLJobObjectiveSchema),
    ProblemType: t.Optional(t.Intersect([ProblemTypeSchema, t.Unknown()])),
    CompletionCriteria: t.Optional(AutoMLJobCompletionCriteriaSchema),
  },
  { description: 'The resolved attributes.' },
)

export const ModelDeployResultSchema = t.Object(
  { EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])) },
  { description: 'Provides information about the endpoint of the model deployment.' },
)

export const DescribeAutoMLJobResponseSchema = t.Object({
  AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
  AutoMLJobArn: t.Intersect([AutoMLJobArnSchema, t.Unknown()]),
  InputDataConfig: t.Intersect([AutoMLInputDataConfigSchema, t.Unknown()]),
  OutputDataConfig: t.Intersect([AutoMLOutputDataConfigSchema, t.Unknown()]),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  AutoMLJobObjective: t.Optional(t.Intersect([AutoMLJobObjectiveSchema, t.Unknown()])),
  ProblemType: t.Optional(t.Intersect([ProblemTypeSchema, t.Unknown()])),
  AutoMLJobConfig: t.Optional(t.Intersect([AutoMLJobConfigSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([AutoMLFailureReasonSchema, t.Unknown()])),
  PartialFailureReasons: t.Optional(t.Intersect([AutoMLPartialFailureReasonsSchema, t.Unknown()])),
  BestCandidate: t.Optional(t.Intersect([AutoMLCandidateSchema, t.Unknown()])),
  AutoMLJobStatus: t.Intersect([AutoMLJobStatusSchema, t.Unknown()]),
  AutoMLJobSecondaryStatus: t.Intersect([AutoMLJobSecondaryStatusSchema, t.Unknown()]),
  GenerateCandidateDefinitionsOnly: t.Optional(
    t.Intersect([GenerateCandidateDefinitionsOnlySchema, t.Unknown()]),
  ),
  AutoMLJobArtifacts: t.Optional(t.Intersect([AutoMLJobArtifactsSchema, t.Unknown()])),
  ResolvedAttributes: t.Optional(t.Intersect([ResolvedAttributesSchema, t.Unknown()])),
  ModelDeployConfig: t.Optional(t.Intersect([ModelDeployConfigSchema, t.Unknown()])),
  ModelDeployResult: t.Optional(t.Intersect([ModelDeployResultSchema, t.Unknown()])),
})

export const DescribeAutoMLJobRequestSchema = t.Object(
  { AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]) },
  { title: 'DescribeAutoMLJobRequest' },
)

export const DescribeAutoMLJobV2ResponseSchema = t.Object({
  AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
  AutoMLJobArn: t.Intersect([AutoMLJobArnSchema, t.Unknown()]),
  AutoMLJobInputDataConfig: t.Intersect([AutoMLJobInputDataConfigSchema, t.Unknown()]),
  OutputDataConfig: t.Intersect([AutoMLOutputDataConfigSchema, t.Unknown()]),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  AutoMLJobObjective: t.Optional(t.Intersect([AutoMLJobObjectiveSchema, t.Unknown()])),
  AutoMLProblemTypeConfig: t.Optional(t.Intersect([AutoMLProblemTypeConfigSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([AutoMLFailureReasonSchema, t.Unknown()])),
  PartialFailureReasons: t.Optional(t.Intersect([AutoMLPartialFailureReasonsSchema, t.Unknown()])),
  BestCandidate: t.Optional(t.Intersect([AutoMLCandidateSchema, t.Unknown()])),
  AutoMLJobStatus: t.Intersect([AutoMLJobStatusSchema, t.Unknown()]),
  AutoMLJobSecondaryStatus: t.Intersect([AutoMLJobSecondaryStatusSchema, t.Unknown()]),
  ModelDeployConfig: t.Optional(t.Intersect([ModelDeployConfigSchema, t.Unknown()])),
  ModelDeployResult: t.Optional(t.Intersect([ModelDeployResultSchema, t.Unknown()])),
  DataSplitConfig: t.Optional(t.Intersect([AutoMLDataSplitConfigSchema, t.Unknown()])),
  SecurityConfig: t.Optional(t.Intersect([AutoMLSecurityConfigSchema, t.Unknown()])),
})

export const DescribeAutoMLJobV2RequestSchema = t.Object(
  { AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]) },
  { title: 'DescribeAutoMLJobV2Request' },
)

export const LastModifiedTimeSchema = t.Date()

export const DescribeCodeRepositoryOutputSchema = t.Object({
  CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]),
  CodeRepositoryArn: t.Intersect([CodeRepositoryArnSchema, t.Unknown()]),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
  GitConfig: t.Optional(t.Intersect([GitConfigSchema, t.Unknown()])),
})

export const DescribeCodeRepositoryInputSchema = t.Object(
  { CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DescribeCodeRepositoryInput' },
)

export const CompilationJobStatusSchema = t.UnionEnum(
  ['INPROGRESS', 'COMPLETED', 'FAILED', 'STARTING', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const InferenceImageSchema = t.String({ maxLength: 256 })

export const ModelArtifactsSchema = t.Object(
  { S3ModelArtifacts: t.Intersect([S3UriSchema, t.Unknown()]) },
  {
    description:
      '<p>Provides information about the location that is configured for storing model artifacts. </p> <p>Model artifacts are the output that results from training a model, and typically consist of trained parameters, a model definition that describes how to compute inferences, and other metadata.</p>',
  },
)

export const ArtifactDigestSchema = t.String({ pattern: '^[\\w:]+$' })

export const ModelDigestsSchema = t.Object(
  { ArtifactDigest: t.Optional(t.Intersect([ArtifactDigestSchema, t.Unknown()])) },
  { description: 'Provides information to verify the integrity of stored model artifacts. ' },
)

export const DescribeCompilationJobResponseSchema = t.Object({
  CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
  CompilationJobArn: t.Intersect([CompilationJobArnSchema, t.Unknown()]),
  CompilationJobStatus: t.Intersect([CompilationJobStatusSchema, t.Unknown()]),
  CompilationStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompilationEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
  InferenceImage: t.Optional(t.Intersect([InferenceImageSchema, t.Unknown()])),
  ModelPackageVersionArn: t.Optional(t.Intersect([ModelPackageArnSchema, t.Unknown()])),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
  FailureReason: t.Intersect([FailureReasonSchema, t.Unknown()]),
  ModelArtifacts: t.Intersect([ModelArtifactsSchema, t.Unknown()]),
  ModelDigests: t.Optional(t.Intersect([ModelDigestsSchema, t.Unknown()])),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  InputConfig: t.Intersect([InputConfigSchema, t.Unknown()]),
  OutputConfig: t.Intersect([OutputConfigSchema, t.Unknown()]),
  VpcConfig: t.Optional(t.Intersect([NeoVpcConfigSchema, t.Unknown()])),
})

export const DescribeCompilationJobRequestSchema = t.Object(
  { CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DescribeCompilationJobRequest' },
)

export const DescribeContextResponseSchema = t.Object({
  ContextName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  ContextArn: t.Optional(t.Intersect([ContextArnSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([ContextSourceSchema, t.Unknown()])),
  ContextType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
  Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
})

export const DescribeContextRequestSchema = t.Object(
  { ContextName: t.Intersect([ExperimentEntityNameOrArnSchema, t.Unknown()]) },
  { title: 'DescribeContextRequest' },
)

export const DescribeDataQualityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
  JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  DataQualityBaselineConfig: t.Optional(
    t.Intersect([DataQualityBaselineConfigSchema, t.Unknown()]),
  ),
  DataQualityAppSpecification: t.Intersect([DataQualityAppSpecificationSchema, t.Unknown()]),
  DataQualityJobInput: t.Intersect([DataQualityJobInputSchema, t.Unknown()]),
  DataQualityJobOutputConfig: MonitoringOutputConfigSchema,
  JobResources: MonitoringResourcesSchema,
  NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
})

export const DescribeDataQualityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DescribeDataQualityJobDefinitionRequest' },
)

export const DeviceArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:[a-z\\-]*:[a-z\\-]*:\\d{12}:[a-z\\-]*/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const DeviceDescriptionSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 40,
})

export const ThingNameSchema = t.String({ pattern: '[a-zA-Z0-9:_-]+', maxLength: 128 })

export const EdgeModelSchema = t.Object(
  {
    ModelName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelVersion: t.Intersect([EdgeVersionSchema, t.Unknown()]),
    LatestSampleTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestInference: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The model on the edge device.' },
)

export const EdgeModelsSchema = t.Array(EdgeModelSchema)

export const NextTokenSchema = t.String({ pattern: '.*', maxLength: 8192 })

export const DescribeDeviceResponseSchema = t.Object({
  DeviceArn: t.Optional(t.Intersect([DeviceArnSchema, t.Unknown()])),
  DeviceName: t.Intersect([EntityNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([DeviceDescriptionSchema, t.Unknown()])),
  DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
  IotThingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
  RegistrationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LatestHeartbeat: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Models: t.Optional(t.Intersect([EdgeModelsSchema, t.Unknown()])),
  MaxModels: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  AgentVersion: t.Optional(t.Intersect([EdgeVersionSchema, t.Unknown()])),
})

export const DescribeDeviceRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    DeviceName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'DescribeDeviceRequest' },
)

export const DeviceFleetArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:device-fleet/?[a-zA-Z_0-9+=,.@\\-_/]+$',
})

export const IotRoleAliasSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:rolealias/?[a-zA-Z_0-9+=,.@\\-_/]+$',
})

export const DescribeDeviceFleetResponseSchema = t.Object({
  DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
  DeviceFleetArn: t.Intersect([DeviceFleetArnSchema, t.Unknown()]),
  OutputConfig: t.Intersect([EdgeOutputConfigSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([DeviceFleetDescriptionSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  IotRoleAlias: t.Optional(t.Intersect([IotRoleAliasSchema, t.Unknown()])),
})

export const DescribeDeviceFleetRequestSchema = t.Object(
  { DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DescribeDeviceFleetRequest' },
)

export const ResourceIdSchema = t.String({ maxLength: 32 })

export const DomainStatusSchema = t.UnionEnum(
  ['Deleting', 'Failed', 'InService', 'Pending', 'Updating', 'Update_Failed', 'Delete_Failed'],
  { default: undefined },
)

export const DescribeDomainResponseSchema = t.Object({
  DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
  DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  HomeEfsFileSystemId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  SingleSignOnManagedApplicationInstanceId: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  Status: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  AuthMode: t.Optional(t.Intersect([AuthModeSchema, t.Unknown()])),
  DefaultUserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
  AppNetworkAccessType: t.Optional(t.Intersect([AppNetworkAccessTypeSchema, t.Unknown()])),
  HomeEfsFileSystemKmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([SubnetsSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  DomainSettings: t.Optional(t.Intersect([DomainSettingsSchema, t.Unknown()])),
  AppSecurityGroupManagement: t.Optional(
    t.Intersect([AppSecurityGroupManagementSchema, t.Unknown()]),
  ),
  SecurityGroupIdForDomainBoundary: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
  DefaultSpaceSettings: t.Optional(t.Intersect([DefaultSpaceSettingsSchema, t.Unknown()])),
})

export const DescribeDomainRequestSchema = t.Object(
  { DomainId: t.Intersect([DomainIdSchema, t.Unknown()]) },
  { title: 'DescribeDomainRequest' },
)

export const StageStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'READYTODEPLOY',
    'STARTING',
    'INPROGRESS',
    'DEPLOYED',
    'FAILED',
    'STOPPING',
    'STOPPED',
  ],
  { default: undefined },
)

export const EdgeDeploymentStatusSchema = t.Object(
  {
    StageStatus: t.Intersect([StageStatusSchema, t.Unknown()]),
    EdgeDeploymentSuccessInStage: t.Intersect([IntegerSchema, t.Unknown()]),
    EdgeDeploymentPendingInStage: t.Intersect([IntegerSchema, t.Unknown()]),
    EdgeDeploymentFailedInStage: t.Intersect([IntegerSchema, t.Unknown()]),
    EdgeDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EdgeDeploymentStageStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information summarizing the deployment stage results.' },
)

export const DeploymentStageStatusSummarySchema = t.Object(
  {
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceSelectionConfig: t.Intersect([DeviceSelectionConfigSchema, t.Unknown()]),
    DeploymentConfig: t.Intersect([EdgeDeploymentConfigSchema, t.Unknown()]),
    DeploymentStatus: t.Intersect([EdgeDeploymentStatusSchema, t.Unknown()]),
  },
  { description: 'Contains information summarizing the deployment stage results.' },
)

export const DeploymentStageStatusSummariesSchema = t.Array(DeploymentStageStatusSummarySchema)

export const DescribeEdgeDeploymentPlanResponseSchema = t.Object({
  EdgeDeploymentPlanArn: t.Intersect([EdgeDeploymentPlanArnSchema, t.Unknown()]),
  EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelConfigs: t.Intersect([EdgeDeploymentModelConfigsSchema, t.Unknown()]),
  DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
  EdgeDeploymentSuccess: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  EdgeDeploymentPending: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  EdgeDeploymentFailed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Stages: t.Intersect([DeploymentStageStatusSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DeploymentStageMaxResultsSchema = t.Integer({ maximum: 10 })

export const DescribeEdgeDeploymentPlanRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DeploymentStageMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeEdgeDeploymentPlanRequest' },
)

export const EdgePackagingJobArnSchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:sagemaker:[a-z\\-]*:\\d{12}:edge-packaging-job/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const EdgePackagingJobStatusSchema = t.UnionEnum(
  ['STARTING', 'INPROGRESS', 'COMPLETED', 'FAILED', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const EdgePresetDeploymentArtifactSchema = t.String({ minLength: 20, maxLength: 2048 })

export const EdgePresetDeploymentStatusSchema = t.UnionEnum(['COMPLETED', 'FAILED'], {
  default: undefined,
})

export const EdgePresetDeploymentOutputSchema = t.Object(
  {
    Type: t.Intersect([EdgePresetDeploymentTypeSchema, t.Unknown()]),
    Artifact: t.Optional(t.Intersect([EdgePresetDeploymentArtifactSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EdgePresetDeploymentStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The output of a SageMaker Edge Manager deployable resource.' },
)

export const DescribeEdgePackagingJobResponseSchema = t.Object({
  EdgePackagingJobArn: t.Intersect([EdgePackagingJobArnSchema, t.Unknown()]),
  EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
  CompilationJobName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
  ModelName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
  ModelVersion: t.Optional(t.Intersect([EdgeVersionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  OutputConfig: t.Optional(t.Intersect([EdgeOutputConfigSchema, t.Unknown()])),
  ResourceKey: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  EdgePackagingJobStatus: t.Intersect([EdgePackagingJobStatusSchema, t.Unknown()]),
  EdgePackagingJobStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ModelArtifact: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  ModelSignature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PresetDeploymentOutput: t.Optional(t.Intersect([EdgePresetDeploymentOutputSchema, t.Unknown()])),
})

export const DescribeEdgePackagingJobRequestSchema = t.Object(
  { EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'DescribeEdgePackagingJobRequest' },
)

export const DeployedImageSchema = t.Object(
  {
    SpecifiedImage: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
    ResolvedImage: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
    ResolutionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Gets the Amazon EC2 Container Registry path of the docker image of the model that is hosted in this <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariant.html">ProductionVariant</a>.</p> <p>If you used the <code>registry/repository[:tag]</code> form to specify the image path of the primary container when you created the model hosted in this <code>ProductionVariant</code>, the path resolves to a path of the form <code>registry/repository[@digest]</code>. A digest is a hash value that identifies a specific version of an image. For information about Amazon ECR paths, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html">Pulling an Image</a> in the <i>Amazon ECR User Guide</i>.</p>',
  },
)

export const DeployedImagesSchema = t.Array(DeployedImageSchema)

export const VariantStatusSchema = t.UnionEnum(
  ['Creating', 'Updating', 'Deleting', 'ActivatingTraffic', 'Baking'],
  { default: undefined },
)

export const VariantStatusMessageSchema = t.String({ maxLength: 1024 })

export const ProductionVariantStatusSchema = t.Object(
  {
    Status: t.Intersect([VariantStatusSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([VariantStatusMessageSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes the status of the production variant.' },
)

export const ProductionVariantStatusListSchema = t.Array(ProductionVariantStatusSchema, {
  minItems: 0,
  maxItems: 5,
})

export const ProductionVariantSummarySchema = t.Object(
  {
    VariantName: t.Intersect([VariantNameSchema, t.Unknown()]),
    DeployedImages: t.Optional(t.Intersect([DeployedImagesSchema, t.Unknown()])),
    CurrentWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    DesiredWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    CurrentInstanceCount: t.Optional(t.Intersect([TaskCountSchema, t.Unknown()])),
    DesiredInstanceCount: t.Optional(t.Intersect([TaskCountSchema, t.Unknown()])),
    VariantStatus: t.Optional(t.Intersect([ProductionVariantStatusListSchema, t.Unknown()])),
    CurrentServerlessConfig: t.Optional(
      t.Intersect([ProductionVariantServerlessConfigSchema, t.Unknown()]),
    ),
    DesiredServerlessConfig: t.Optional(
      t.Intersect([ProductionVariantServerlessConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes weight and capacities for a production variant associated with an endpoint. If you sent a request to the <code>UpdateEndpointWeightsAndCapacities</code> API and the endpoint status is <code>Updating</code>, you get different desired and current values. ',
  },
)

export const ProductionVariantSummaryListSchema = t.Array(ProductionVariantSummarySchema, {
  minItems: 1,
})

export const CaptureStatusSchema = t.UnionEnum(['Started', 'Stopped'], { default: undefined })

export const DataCaptureConfigSummarySchema = t.Object(
  {
    EnableCapture: t.Intersect([EnableCaptureSchema, t.Unknown()]),
    CaptureStatus: t.Intersect([CaptureStatusSchema, t.Unknown()]),
    CurrentSamplingPercentage: t.Intersect([SamplingPercentageSchema, t.Unknown()]),
    DestinationS3Uri: t.Intersect([DestinationS3UriSchema, t.Unknown()]),
    KmsKeyId: t.Intersect([KmsKeyIdSchema, t.Unknown()]),
  },
  { description: 'The currently active data capture configuration used by your Endpoint.' },
)

export const EndpointStatusSchema = t.UnionEnum(
  [
    'OutOfService',
    'Creating',
    'Updating',
    'SystemUpdating',
    'RollingBack',
    'InService',
    'Deleting',
    'Failed',
  ],
  { default: undefined },
)

export const PendingProductionVariantSummarySchema = t.Object(
  {
    VariantName: t.Intersect([VariantNameSchema, t.Unknown()]),
    DeployedImages: t.Optional(t.Intersect([DeployedImagesSchema, t.Unknown()])),
    CurrentWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    DesiredWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    CurrentInstanceCount: t.Optional(t.Intersect([TaskCountSchema, t.Unknown()])),
    DesiredInstanceCount: t.Optional(t.Intersect([TaskCountSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([ProductionVariantInstanceTypeSchema, t.Unknown()])),
    AcceleratorType: t.Optional(t.Intersect([ProductionVariantAcceleratorTypeSchema, t.Unknown()])),
    VariantStatus: t.Optional(t.Intersect([ProductionVariantStatusListSchema, t.Unknown()])),
    CurrentServerlessConfig: t.Optional(
      t.Intersect([ProductionVariantServerlessConfigSchema, t.Unknown()]),
    ),
    DesiredServerlessConfig: t.Optional(
      t.Intersect([ProductionVariantServerlessConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The production variant summary for a deployment when an endpoint is creating or updating with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html">CreateEndpoint</a> or <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html">UpdateEndpoint</a> operations. Describes the <code>VariantStatus </code>, weight and capacity for a production variant associated with an endpoint. ',
  },
)

export const PendingProductionVariantSummaryListSchema = t.Array(
  PendingProductionVariantSummarySchema,
  { minItems: 1 },
)

export const PendingDeploymentSummarySchema = t.Object(
  {
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    ProductionVariants: t.Optional(
      t.Intersect([PendingProductionVariantSummaryListSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ShadowProductionVariants: t.Optional(
      t.Intersect([PendingProductionVariantSummaryListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The summary of an in-progress deployment when an endpoint is creating or updating with a new endpoint configuration.',
  },
)

export const DescribeEndpointOutputSchema = t.Object({
  EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
  EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
  EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
  ProductionVariants: t.Optional(t.Intersect([ProductionVariantSummaryListSchema, t.Unknown()])),
  DataCaptureConfig: t.Optional(DataCaptureConfigSummarySchema),
  EndpointStatus: t.Intersect([EndpointStatusSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastDeploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
  AsyncInferenceConfig: t.Optional(t.Intersect([AsyncInferenceConfigSchema, t.Unknown()])),
  PendingDeploymentSummary: t.Optional(t.Intersect([PendingDeploymentSummarySchema, t.Unknown()])),
  ExplainerConfig: t.Optional(t.Intersect([ExplainerConfigSchema, t.Unknown()])),
  ShadowProductionVariants: t.Optional(
    t.Intersect([ProductionVariantSummaryListSchema, t.Unknown()]),
  ),
})

export const DescribeEndpointInputSchema = t.Object(
  { EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]) },
  { title: 'DescribeEndpointInput' },
)

export const DescribeEndpointConfigOutputSchema = t.Object({
  EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
  EndpointConfigArn: t.Intersect([EndpointConfigArnSchema, t.Unknown()]),
  ProductionVariants: t.Intersect([ProductionVariantListSchema, t.Unknown()]),
  DataCaptureConfig: t.Optional(DataCaptureConfigSchema),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  AsyncInferenceConfig: t.Optional(t.Intersect([AsyncInferenceConfigSchema, t.Unknown()])),
  ExplainerConfig: t.Optional(t.Intersect([ExplainerConfigSchema, t.Unknown()])),
  ShadowProductionVariants: t.Optional(t.Intersect([ProductionVariantListSchema, t.Unknown()])),
})

export const DescribeEndpointConfigInputSchema = t.Object(
  { EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]) },
  { title: 'DescribeEndpointConfigInput' },
)

export const ExperimentSourceArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:.*',
  maxLength: 256,
})

export const SourceTypeSchema = t.String({ maxLength: 128 })

export const ExperimentSourceSchema = t.Object(
  {
    SourceArn: t.Intersect([ExperimentSourceArnSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
  },
  { description: 'The source of the experiment.' },
)

export const DescribeExperimentResponseSchema = t.Object({
  ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([ExperimentSourceSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
})

export const DescribeExperimentRequestSchema = t.Object(
  { ExperimentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DescribeExperimentRequest' },
)

export const FeatureGroupStatusSchema = t.UnionEnum(
  ['Creating', 'Created', 'CreateFailed', 'Deleting', 'DeleteFailed'],
  { default: undefined },
)

export const OfflineStoreStatusValueSchema = t.UnionEnum(['Active', 'Blocked', 'Disabled'], {
  default: undefined,
})

export const BlockedReasonSchema = t.String({ maxLength: 1024 })

export const OfflineStoreStatusSchema = t.Object(
  {
    Status: t.Intersect([OfflineStoreStatusValueSchema, t.Unknown()]),
    BlockedReason: t.Optional(t.Intersect([BlockedReasonSchema, t.Unknown()])),
  },
  { description: 'The status of <code>OfflineStore</code>.' },
)

export const LastUpdateStatusValueSchema = t.UnionEnum(['Successful', 'Failed', 'InProgress'], {
  default: undefined,
})

export const LastUpdateStatusSchema = t.Object(
  {
    Status: t.Intersect([LastUpdateStatusValueSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  { description: 'A value that indicates whether the update was successful.' },
)

export const OnlineStoreTotalSizeBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeFeatureGroupResponseSchema = t.Object({
  FeatureGroupArn: t.Intersect([FeatureGroupArnSchema, t.Unknown()]),
  FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
  RecordIdentifierFeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
  EventTimeFeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
  FeatureDefinitions: t.Intersect([FeatureDefinitionsSchema, t.Unknown()]),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  OnlineStoreConfig: t.Optional(t.Intersect([OnlineStoreConfigSchema, t.Unknown()])),
  OfflineStoreConfig: t.Optional(t.Intersect([OfflineStoreConfigSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  FeatureGroupStatus: t.Optional(t.Intersect([FeatureGroupStatusSchema, t.Unknown()])),
  OfflineStoreStatus: t.Optional(t.Intersect([OfflineStoreStatusSchema, t.Unknown()])),
  LastUpdateStatus: t.Optional(t.Intersect([LastUpdateStatusSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  NextToken: t.Intersect([NextTokenSchema, t.Unknown()]),
  OnlineStoreTotalSizeBytes: t.Optional(
    t.Intersect([OnlineStoreTotalSizeBytesSchema, t.Unknown()]),
  ),
})

export const DescribeFeatureGroupRequestSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeFeatureGroupRequest' },
)

export const FeatureDescriptionSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 255 })

export const FeatureParameterKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$',
  minLength: 1,
  maxLength: 255,
})

export const FeatureParameterValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$',
  minLength: 1,
  maxLength: 255,
})

export const FeatureParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([FeatureParameterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FeatureParameterValueSchema, t.Unknown()])),
  },
  { description: 'A key-value pair that you specify to describe the feature.' },
)

export const FeatureParametersSchema = t.Array(FeatureParameterSchema, {
  minItems: 0,
  maxItems: 25,
})

export const DescribeFeatureMetadataResponseSchema = t.Object({
  FeatureGroupArn: t.Intersect([FeatureGroupArnSchema, t.Unknown()]),
  FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
  FeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
  FeatureType: t.Intersect([FeatureTypeSchema, t.Unknown()]),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([FeatureDescriptionSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([FeatureParametersSchema, t.Unknown()])),
})

export const DescribeFeatureMetadataRequestSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    FeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
  },
  { title: 'DescribeFeatureMetadataRequest' },
)

export const FlowDefinitionStatusSchema = t.UnionEnum(
  ['Initializing', 'Active', 'Failed', 'Deleting'],
  { default: undefined },
)

export const DescribeFlowDefinitionResponseSchema = t.Object({
  FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
  FlowDefinitionName: t.Intersect([FlowDefinitionNameSchema, t.Unknown()]),
  FlowDefinitionStatus: t.Intersect([FlowDefinitionStatusSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  HumanLoopRequestSource: t.Optional(t.Intersect([HumanLoopRequestSourceSchema, t.Unknown()])),
  HumanLoopActivationConfig: t.Optional(
    t.Intersect([HumanLoopActivationConfigSchema, t.Unknown()]),
  ),
  HumanLoopConfig: t.Intersect([HumanLoopConfigSchema, t.Unknown()]),
  OutputConfig: t.Intersect([FlowDefinitionOutputConfigSchema, t.Unknown()]),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
})

export const DescribeFlowDefinitionRequestSchema = t.Object(
  { FlowDefinitionName: t.Intersect([FlowDefinitionNameSchema, t.Unknown()]) },
  { title: 'DescribeFlowDefinitionRequest' },
)

export const HubStatusSchema = t.UnionEnum(
  ['InService', 'Creating', 'Updating', 'Deleting', 'CreateFailed', 'UpdateFailed', 'DeleteFailed'],
  { default: undefined },
)

export const DescribeHubResponseSchema = t.Object({
  HubName: t.Intersect([HubNameSchema, t.Unknown()]),
  HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
  HubDisplayName: t.Optional(t.Intersect([HubDisplayNameSchema, t.Unknown()])),
  HubDescription: t.Optional(t.Intersect([HubDescriptionSchema, t.Unknown()])),
  HubSearchKeywords: t.Optional(t.Intersect([HubSearchKeywordListSchema, t.Unknown()])),
  S3StorageConfig: t.Optional(t.Intersect([HubS3StorageConfigSchema, t.Unknown()])),
  HubStatus: t.Intersect([HubStatusSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DescribeHubRequestSchema = t.Object(
  { HubName: t.Intersect([HubNameSchema, t.Unknown()]) },
  { title: 'DescribeHubRequest' },
)

export const HubContentArnSchema = t.String({ pattern: '.*', maxLength: 255 })

export const DocumentSchemaVersionSchema = t.String({
  pattern: '^\\d{1,4}.\\d{1,4}.\\d{1,4}$',
  minLength: 5,
  maxLength: 14,
})

export const HubContentDisplayNameSchema = t.String({ pattern: '.*', maxLength: 255 })

export const HubContentDescriptionSchema = t.String({ pattern: '.*', maxLength: 1023 })

export const HubContentMarkdownSchema = t.String({ pattern: '.*', maxLength: 65535 })

export const HubContentDocumentSchema = t.String({ pattern: '.*', maxLength: 65535 })

export const HubContentSearchKeywordListSchema = t.Array(HubSearchKeywordSchema, { maxItems: 50 })

export const DependencyOriginPathSchema = t.String({ pattern: '.*', maxLength: 1023 })

export const DependencyCopyPathSchema = t.String({ pattern: '.*', maxLength: 1023 })

export const HubContentDependencySchema = t.Object(
  {
    DependencyOriginPath: t.Optional(t.Intersect([DependencyOriginPathSchema, t.Unknown()])),
    DependencyCopyPath: t.Optional(t.Intersect([DependencyCopyPathSchema, t.Unknown()])),
  },
  {
    description:
      'Any dependencies related to hub content, such as scripts, model artifacts, datasets, or notebooks.',
  },
)

export const HubContentDependencyListSchema = t.Array(HubContentDependencySchema, { maxItems: 50 })

export const HubContentStatusSchema = t.UnionEnum(
  ['Available', 'Importing', 'Deleting', 'ImportFailed', 'DeleteFailed'],
  { default: undefined },
)

export const DescribeHubContentResponseSchema = t.Object({
  HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
  HubContentArn: t.Intersect([HubContentArnSchema, t.Unknown()]),
  HubContentVersion: t.Intersect([HubContentVersionSchema, t.Unknown()]),
  HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
  DocumentSchemaVersion: t.Intersect([DocumentSchemaVersionSchema, t.Unknown()]),
  HubName: t.Intersect([HubNameSchema, t.Unknown()]),
  HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
  HubContentDisplayName: t.Optional(t.Intersect([HubContentDisplayNameSchema, t.Unknown()])),
  HubContentDescription: t.Optional(t.Intersect([HubContentDescriptionSchema, t.Unknown()])),
  HubContentMarkdown: t.Optional(t.Intersect([HubContentMarkdownSchema, t.Unknown()])),
  HubContentDocument: t.Intersect([HubContentDocumentSchema, t.Unknown()]),
  HubContentSearchKeywords: t.Optional(
    t.Intersect([HubContentSearchKeywordListSchema, t.Unknown()]),
  ),
  HubContentDependencies: t.Optional(t.Intersect([HubContentDependencyListSchema, t.Unknown()])),
  HubContentStatus: t.Intersect([HubContentStatusSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const DescribeHubContentRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
    HubContentVersion: t.Optional(t.Intersect([HubContentVersionSchema, t.Unknown()])),
  },
  { title: 'DescribeHubContentRequest' },
)

export const HumanTaskUiStatusSchema = t.UnionEnum(['Active', 'Deleting'], { default: undefined })

export const TemplateUrlSchema = t.String({ minLength: 1, maxLength: 2048 })

export const TemplateContentSha256Schema = t.String({ minLength: 1, maxLength: 128000 })

export const UiTemplateInfoSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([TemplateUrlSchema, t.Unknown()])),
    ContentSha256: t.Optional(t.Intersect([TemplateContentSha256Schema, t.Unknown()])),
  },
  { description: 'Container for user interface template information.' },
)

export const DescribeHumanTaskUiResponseSchema = t.Object({
  HumanTaskUiArn: t.Intersect([HumanTaskUiArnSchema, t.Unknown()]),
  HumanTaskUiName: t.Intersect([HumanTaskUiNameSchema, t.Unknown()]),
  HumanTaskUiStatus: t.Optional(t.Intersect([HumanTaskUiStatusSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  UiTemplate: UiTemplateInfoSchema,
})

export const DescribeHumanTaskUiRequestSchema = t.Object(
  { HumanTaskUiName: t.Intersect([HumanTaskUiNameSchema, t.Unknown()]) },
  { title: 'DescribeHumanTaskUiRequest' },
)

export const HyperParameterTuningJobStatusSchema = t.UnionEnum(
  ['Completed', 'InProgress', 'Failed', 'Stopped', 'Stopping'],
  { default: undefined },
)

export const TrainingJobStatusCounterSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TrainingJobStatusCountersSchema = t.Object(
  {
    Completed: t.Optional(t.Intersect([TrainingJobStatusCounterSchema, t.Unknown()])),
    InProgress: t.Optional(t.Intersect([TrainingJobStatusCounterSchema, t.Unknown()])),
    RetryableError: t.Optional(t.Intersect([TrainingJobStatusCounterSchema, t.Unknown()])),
    NonRetryableError: t.Optional(t.Intersect([TrainingJobStatusCounterSchema, t.Unknown()])),
    Stopped: t.Optional(t.Intersect([TrainingJobStatusCounterSchema, t.Unknown()])),
  },
  {
    description:
      'The numbers of training jobs launched by a hyperparameter tuning job, categorized by status.',
  },
)

export const ObjectiveStatusCounterSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ObjectiveStatusCountersSchema = t.Object(
  {
    Succeeded: t.Optional(t.Intersect([ObjectiveStatusCounterSchema, t.Unknown()])),
    Pending: t.Optional(t.Intersect([ObjectiveStatusCounterSchema, t.Unknown()])),
    Failed: t.Optional(t.Intersect([ObjectiveStatusCounterSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the number of training jobs that this hyperparameter tuning job launched, categorized by the status of their objective metric. The objective metric status shows whether the final objective metric for the training job has been evaluated by the tuning job and used in the hyperparameter tuning process.',
  },
)

export const TrainingJobStatusSchema = t.UnionEnum(
  ['InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const FinalHyperParameterTuningJobObjectiveMetricSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([HyperParameterTuningJobObjectiveTypeSchema, t.Unknown()])),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Value: t.Intersect([MetricValueSchema, t.Unknown()]),
  },
  {
    description:
      'Shows the latest objective metric emitted by a training job that was launched by a hyperparameter tuning job. You define the objective metric in the <code>HyperParameterTuningJobObjective</code> parameter of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobConfig.html">HyperParameterTuningJobConfig</a>.',
  },
)

export const HyperParameterTrainingJobSummarySchema = t.Object(
  {
    TrainingJobDefinitionName: t.Optional(
      t.Intersect([HyperParameterTrainingJobDefinitionNameSchema, t.Unknown()]),
    ),
    TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]),
    TrainingJobArn: t.Intersect([TrainingJobArnSchema, t.Unknown()]),
    TuningJobName: t.Optional(t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    TrainingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingJobStatus: t.Intersect([TrainingJobStatusSchema, t.Unknown()]),
    TunedHyperParameters: t.Intersect([HyperParametersSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    FinalHyperParameterTuningJobObjectiveMetric: t.Optional(
      t.Intersect([FinalHyperParameterTuningJobObjectiveMetricSchema, t.Unknown()]),
    ),
    ObjectiveStatus: t.Optional(t.Intersect([ObjectiveStatusSchema, t.Unknown()])),
  },
  { description: 'The container for the summary information about a training job.' },
)

export const HyperParameterTuningJobCompletionDetailsSchema = t.Object(
  {
    NumberOfTrainingJobsObjectiveNotImproving: t.Optional(
      t.Intersect([IntegerSchema, t.Unknown()]),
    ),
    ConvergenceDetectedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains runtime information about both current and completed hyperparameter tuning jobs.',
  },
)

export const HyperParameterTuningJobConsumedResourcesSchema = t.Object(
  { RuntimeInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'The total resources consumed by your hyperparameter tuning job.' },
)

export const DescribeHyperParameterTuningJobResponseSchema = t.Object({
  HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
  HyperParameterTuningJobArn: t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()]),
  HyperParameterTuningJobConfig: t.Intersect([HyperParameterTuningJobConfigSchema, t.Unknown()]),
  TrainingJobDefinition: t.Optional(
    t.Intersect([HyperParameterTrainingJobDefinitionSchema, t.Unknown()]),
  ),
  TrainingJobDefinitions: t.Optional(
    t.Intersect([HyperParameterTrainingJobDefinitionsSchema, t.Unknown()]),
  ),
  HyperParameterTuningJobStatus: t.Intersect([HyperParameterTuningJobStatusSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  HyperParameterTuningEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TrainingJobStatusCounters: t.Intersect([TrainingJobStatusCountersSchema, t.Unknown()]),
  ObjectiveStatusCounters: t.Intersect([ObjectiveStatusCountersSchema, t.Unknown()]),
  BestTrainingJob: t.Optional(t.Intersect([HyperParameterTrainingJobSummarySchema, t.Unknown()])),
  OverallBestTrainingJob: t.Optional(
    t.Intersect([HyperParameterTrainingJobSummarySchema, t.Unknown()]),
  ),
  WarmStartConfig: t.Optional(
    t.Intersect([HyperParameterTuningJobWarmStartConfigSchema, t.Unknown()]),
  ),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  TuningJobCompletionDetails: t.Optional(
    t.Intersect([HyperParameterTuningJobCompletionDetailsSchema, t.Unknown()]),
  ),
  ConsumedResources: t.Optional(HyperParameterTuningJobConsumedResourcesSchema),
})

export const DescribeHyperParameterTuningJobRequestSchema = t.Object(
  { HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]) },
  { title: 'DescribeHyperParameterTuningJobRequest' },
)

export const ImageStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATED',
    'CREATE_FAILED',
    'UPDATING',
    'UPDATE_FAILED',
    'DELETING',
    'DELETE_FAILED',
  ],
  { default: undefined },
)

export const DescribeImageResponseSchema = t.Object({
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ImageDescriptionSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([ImageDisplayNameSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ImageArn: t.Optional(t.Intersect([ImageArnSchema, t.Unknown()])),
  ImageName: t.Optional(t.Intersect([ImageNameSchema, t.Unknown()])),
  ImageStatus: t.Optional(t.Intersect([ImageStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
})

export const DescribeImageRequestSchema = t.Object(
  { ImageName: t.Intersect([ImageNameSchema, t.Unknown()]) },
  { title: 'DescribeImageRequest' },
)

export const ImageContainerImageSchema = t.String({ minLength: 1, maxLength: 255 })

export const ImageVersionStatusSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'CREATE_FAILED', 'DELETING', 'DELETE_FAILED'],
  { default: undefined },
)

export const DescribeImageVersionResponseSchema = t.Object({
  BaseImage: t.Optional(t.Intersect([ImageBaseImageSchema, t.Unknown()])),
  ContainerImage: t.Optional(t.Intersect([ImageContainerImageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ImageArn: t.Optional(t.Intersect([ImageArnSchema, t.Unknown()])),
  ImageVersionArn: t.Optional(t.Intersect([ImageVersionArnSchema, t.Unknown()])),
  ImageVersionStatus: t.Optional(t.Intersect([ImageVersionStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
  VendorGuidance: t.Optional(t.Intersect([VendorGuidanceSchema, t.Unknown()])),
  JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
  MLFramework: t.Optional(t.Intersect([MLFrameworkSchema, t.Unknown()])),
  ProgrammingLang: t.Optional(t.Intersect([ProgrammingLangSchema, t.Unknown()])),
  Processor: t.Optional(t.Intersect([ProcessorSchema, t.Unknown()])),
  Horovod: t.Optional(t.Intersect([HorovodSchema, t.Unknown()])),
  ReleaseNotes: t.Optional(t.Intersect([ReleaseNotesSchema, t.Unknown()])),
})

export const DescribeImageVersionRequestSchema = t.Object(
  {
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([SageMakerImageVersionAliasSchema, t.Unknown()])),
  },
  { title: 'DescribeImageVersionRequest' },
)

export const InferenceExperimentStatusSchema = t.UnionEnum(
  ['Creating', 'Created', 'Updating', 'Running', 'Starting', 'Stopping', 'Completed', 'Cancelled'],
  { default: undefined },
)

export const InferenceExperimentStatusReasonSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const EndpointMetadataSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointConfigName: t.Optional(t.Intersect([EndpointConfigNameSchema, t.Unknown()])),
    EndpointStatus: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  { description: 'The metadata of the endpoint.' },
)

export const ModelVariantStatusSchema = t.UnionEnum(
  ['Creating', 'Updating', 'InService', 'Deleting', 'Deleted'],
  { default: undefined },
)

export const ModelVariantConfigSummarySchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    VariantName: t.Intersect([ModelVariantNameSchema, t.Unknown()]),
    InfrastructureConfig: t.Intersect([ModelInfrastructureConfigSchema, t.Unknown()]),
    Status: t.Intersect([ModelVariantStatusSchema, t.Unknown()]),
  },
  { description: 'Summary of the deployment configuration of a model.' },
)

export const ModelVariantConfigSummaryListSchema = t.Array(ModelVariantConfigSummarySchema)

export const DescribeInferenceExperimentResponseSchema = t.Object({
  Arn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
  Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]),
  Type: t.Intersect([InferenceExperimentTypeSchema, t.Unknown()]),
  Schedule: t.Optional(t.Intersect([InferenceExperimentScheduleSchema, t.Unknown()])),
  Status: t.Intersect([InferenceExperimentStatusSchema, t.Unknown()]),
  StatusReason: t.Optional(t.Intersect([InferenceExperimentStatusReasonSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([InferenceExperimentDescriptionSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  EndpointMetadata: t.Intersect([EndpointMetadataSchema, t.Unknown()]),
  ModelVariants: t.Intersect([ModelVariantConfigSummaryListSchema, t.Unknown()]),
  DataStorageConfig: t.Optional(
    t.Intersect([InferenceExperimentDataStorageConfigSchema, t.Unknown()]),
  ),
  ShadowModeConfig: t.Optional(t.Intersect([ShadowModeConfigSchema, t.Unknown()])),
  KmsKey: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
})

export const DescribeInferenceExperimentRequestSchema = t.Object(
  { Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]) },
  { title: 'DescribeInferenceExperimentRequest' },
)

export const RecommendationJobStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const UtilizationMetricSchema = t.Number({ format: 'float', minimum: 0 })

export const RecommendationMetricsSchema = t.Object(
  {
    CostPerHour: t.Intersect([FloatSchema, t.Unknown()]),
    CostPerInference: t.Intersect([FloatSchema, t.Unknown()]),
    MaxInvocations: t.Intersect([IntegerSchema, t.Unknown()]),
    ModelLatency: t.Intersect([IntegerSchema, t.Unknown()]),
    CpuUtilization: t.Optional(t.Intersect([UtilizationMetricSchema, t.Unknown()])),
    MemoryUtilization: t.Optional(t.Intersect([UtilizationMetricSchema, t.Unknown()])),
  },
  { description: 'The metrics of recommendations.' },
)

export const EndpointOutputConfigurationSchema = t.Object(
  {
    EndpointName: t.Intersect([StringSchema, t.Unknown()]),
    VariantName: t.Intersect([StringSchema, t.Unknown()]),
    InstanceType: t.Intersect([ProductionVariantInstanceTypeSchema, t.Unknown()]),
    InitialInstanceCount: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'The endpoint configuration made by Inference Recommender during a recommendation job.',
  },
)

export const EnvironmentParameterSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    ValueType: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A list of environment parameters suggested by the Amazon SageMaker Inference Recommender.',
  },
)

export const EnvironmentParametersSchema = t.Array(EnvironmentParameterSchema, {
  minItems: 1,
  maxItems: 10,
})

export const RecommendationJobCompilationJobNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const ModelConfigurationSchema = t.Object(
  {
    InferenceSpecificationName: t.Optional(
      t.Intersect([InferenceSpecificationNameSchema, t.Unknown()]),
    ),
    EnvironmentParameters: t.Optional(t.Intersect([EnvironmentParametersSchema, t.Unknown()])),
    CompilationJobName: t.Optional(
      t.Intersect([RecommendationJobCompilationJobNameSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Defines the model configuration. Includes the specification name and environment parameters.',
  },
)

export const InferenceRecommendationSchema = t.Object(
  {
    Metrics: t.Intersect([RecommendationMetricsSchema, t.Unknown()]),
    EndpointConfiguration: t.Intersect([EndpointOutputConfigurationSchema, t.Unknown()]),
    ModelConfiguration: t.Intersect([ModelConfigurationSchema, t.Unknown()]),
    RecommendationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A list of recommendations made by Amazon SageMaker Inference Recommender.' },
)

export const InferenceRecommendationsSchema = t.Array(InferenceRecommendationSchema, {
  minItems: 1,
  maxItems: 10,
})

export const InferenceMetricsSchema = t.Object(
  {
    MaxInvocations: t.Intersect([IntegerSchema, t.Unknown()]),
    ModelLatency: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'The metrics for an existing endpoint compared in an Inference Recommender job.' },
)

export const EndpointPerformanceSchema = t.Object(
  { Metrics: t.Intersect([InferenceMetricsSchema, t.Unknown()]), EndpointInfo: EndpointInfoSchema },
  {
    description:
      'The performance results from running an Inference Recommender job on an existing endpoint.',
  },
)

export const EndpointPerformancesSchema = t.Array(EndpointPerformanceSchema, { maxItems: 1 })

export const DescribeInferenceRecommendationsJobResponseSchema = t.Object({
  JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]),
  JobDescription: t.Optional(t.Intersect([RecommendationJobDescriptionSchema, t.Unknown()])),
  JobType: t.Intersect([RecommendationJobTypeSchema, t.Unknown()]),
  JobArn: t.Intersect([RecommendationJobArnSchema, t.Unknown()]),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  Status: t.Intersect([RecommendationJobStatusSchema, t.Unknown()]),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  CompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  InputConfig: t.Intersect([RecommendationJobInputConfigSchema, t.Unknown()]),
  StoppingConditions: t.Optional(
    t.Intersect([RecommendationJobStoppingConditionsSchema, t.Unknown()]),
  ),
  InferenceRecommendations: t.Optional(t.Intersect([InferenceRecommendationsSchema, t.Unknown()])),
  EndpointPerformances: t.Optional(t.Intersect([EndpointPerformancesSchema, t.Unknown()])),
})

export const DescribeInferenceRecommendationsJobRequestSchema = t.Object(
  { JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]) },
  { title: 'DescribeInferenceRecommendationsJobRequest' },
)

export const LabelingJobStatusSchema = t.UnionEnum(
  ['Initializing', 'InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const LabelCounterSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LabelCountersSchema = t.Object(
  {
    TotalLabeled: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    HumanLabeled: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    MachineLabeled: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    FailedNonRetryableError: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    Unlabeled: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
  },
  { description: 'Provides a breakdown of the number of objects labeled.' },
)

export const JobReferenceCodeSchema = t.String({ pattern: '.+', minLength: 1 })

export const LabelingJobOutputSchema = t.Object(
  {
    OutputDatasetS3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    FinalActiveLearningModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  },
  { description: 'Specifies the location of the output produced by the labeling job. ' },
)

export const DescribeLabelingJobResponseSchema = t.Object({
  LabelingJobStatus: t.Intersect([LabelingJobStatusSchema, t.Unknown()]),
  LabelCounters: t.Intersect([LabelCountersSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  JobReferenceCode: t.Intersect([JobReferenceCodeSchema, t.Unknown()]),
  LabelingJobName: t.Intersect([LabelingJobNameSchema, t.Unknown()]),
  LabelingJobArn: t.Intersect([LabelingJobArnSchema, t.Unknown()]),
  LabelAttributeName: t.Optional(t.Intersect([LabelAttributeNameSchema, t.Unknown()])),
  InputConfig: t.Intersect([LabelingJobInputConfigSchema, t.Unknown()]),
  OutputConfig: t.Intersect([LabelingJobOutputConfigSchema, t.Unknown()]),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  LabelCategoryConfigS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  StoppingConditions: t.Optional(t.Intersect([LabelingJobStoppingConditionsSchema, t.Unknown()])),
  LabelingJobAlgorithmsConfig: t.Optional(
    t.Intersect([LabelingJobAlgorithmsConfigSchema, t.Unknown()]),
  ),
  HumanTaskConfig: t.Intersect([HumanTaskConfigSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  LabelingJobOutput: t.Optional(t.Intersect([LabelingJobOutputSchema, t.Unknown()])),
})

export const DescribeLabelingJobRequestSchema = t.Object(
  { LabelingJobName: t.Intersect([LabelingJobNameSchema, t.Unknown()]) },
  { title: 'DescribeLabelingJobRequest' },
)

export const DescribeLineageGroupResponseSchema = t.Object({
  LineageGroupName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
})

export const DescribeLineageGroupRequestSchema = t.Object(
  { LineageGroupName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DescribeLineageGroupRequest' },
)

export const DescribeModelOutputSchema = t.Object({
  ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
  PrimaryContainer: t.Optional(t.Intersect([ContainerDefinitionSchema, t.Unknown()])),
  Containers: t.Optional(t.Intersect([ContainerDefinitionListSchema, t.Unknown()])),
  InferenceExecutionConfig: t.Optional(t.Intersect([InferenceExecutionConfigSchema, t.Unknown()])),
  ExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  ModelArn: t.Intersect([ModelArnSchema, t.Unknown()]),
  EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DescribeModelInputSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DescribeModelInput' },
)

export const DescribeModelBiasJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
  JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  ModelBiasBaselineConfig: t.Optional(t.Intersect([ModelBiasBaselineConfigSchema, t.Unknown()])),
  ModelBiasAppSpecification: t.Intersect([ModelBiasAppSpecificationSchema, t.Unknown()]),
  ModelBiasJobInput: t.Intersect([ModelBiasJobInputSchema, t.Unknown()]),
  ModelBiasJobOutputConfig: MonitoringOutputConfigSchema,
  JobResources: MonitoringResourcesSchema,
  NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
})

export const DescribeModelBiasJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DescribeModelBiasJobDefinitionRequest' },
)

export const ModelCardProcessingStatusSchema = t.UnionEnum(
  [
    'DeleteInProgress',
    'DeletePending',
    'ContentDeleted',
    'ExportJobsDeleted',
    'DeleteCompleted',
    'DeleteFailed',
  ],
  { default: undefined },
)

export const DescribeModelCardResponseSchema = t.Object({
  ModelCardArn: t.Intersect([ModelCardArnSchema, t.Unknown()]),
  ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelCardVersion: t.Intersect([IntegerSchema, t.Unknown()]),
  Content: t.Intersect([ModelCardContentSchema, t.Unknown()]),
  ModelCardStatus: t.Intersect([ModelCardStatusSchema, t.Unknown()]),
  SecurityConfig: t.Optional(t.Intersect([ModelCardSecurityConfigSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  CreatedBy: UserContextSchema,
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
  ModelCardProcessingStatus: t.Optional(
    t.Intersect([ModelCardProcessingStatusSchema, t.Unknown()]),
  ),
})

export const DescribeModelCardRequestSchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeModelCardRequest' },
)

export const ModelCardExportJobStatusSchema = t.UnionEnum(['InProgress', 'Completed', 'Failed'], {
  default: undefined,
})

export const ModelCardExportArtifactsSchema = t.Object(
  { S3ExportArtifacts: t.Intersect([S3UriSchema, t.Unknown()]) },
  { description: 'The artifacts of the model card export job.' },
)

export const DescribeModelCardExportJobResponseSchema = t.Object({
  ModelCardExportJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelCardExportJobArn: t.Intersect([ModelCardExportJobArnSchema, t.Unknown()]),
  Status: t.Intersect([ModelCardExportJobStatusSchema, t.Unknown()]),
  ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelCardVersion: t.Intersect([IntegerSchema, t.Unknown()]),
  OutputConfig: t.Intersect([ModelCardExportOutputConfigSchema, t.Unknown()]),
  CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ExportArtifacts: t.Optional(t.Intersect([ModelCardExportArtifactsSchema, t.Unknown()])),
})

export const DescribeModelCardExportJobRequestSchema = t.Object(
  { ModelCardExportJobArn: t.Intersect([ModelCardExportJobArnSchema, t.Unknown()]) },
  { title: 'DescribeModelCardExportJobRequest' },
)

export const DescribeModelExplainabilityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
  JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  ModelExplainabilityBaselineConfig: t.Optional(
    t.Intersect([ModelExplainabilityBaselineConfigSchema, t.Unknown()]),
  ),
  ModelExplainabilityAppSpecification: t.Intersect([
    ModelExplainabilityAppSpecificationSchema,
    t.Unknown(),
  ]),
  ModelExplainabilityJobInput: t.Intersect([ModelExplainabilityJobInputSchema, t.Unknown()]),
  ModelExplainabilityJobOutputConfig: MonitoringOutputConfigSchema,
  JobResources: MonitoringResourcesSchema,
  NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
})

export const DescribeModelExplainabilityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DescribeModelExplainabilityJobDefinitionRequest' },
)

export const DetailedModelPackageStatusSchema = t.UnionEnum(
  ['NotStarted', 'InProgress', 'Completed', 'Failed'],
  { default: undefined },
)

export const ModelPackageStatusItemSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Status: t.Intersect([DetailedModelPackageStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the overall status of a model package.' },
)

export const ModelPackageStatusItemListSchema = t.Array(ModelPackageStatusItemSchema)

export const ModelPackageStatusDetailsSchema = t.Object(
  {
    ValidationStatuses: t.Intersect([ModelPackageStatusItemListSchema, t.Unknown()]),
    ImageScanStatuses: t.Optional(t.Intersect([ModelPackageStatusItemListSchema, t.Unknown()])),
  },
  { description: 'Specifies the validation and image scan statuses of the model package.' },
)

export const ApprovalDescriptionSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const DescribeModelPackageOutputSchema = t.Object({
  ModelPackageName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelPackageGroupName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
  ModelPackageVersion: t.Optional(t.Intersect([ModelPackageVersionSchema, t.Unknown()])),
  ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
  ModelPackageDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  InferenceSpecification: t.Optional(t.Intersect([InferenceSpecificationSchema, t.Unknown()])),
  SourceAlgorithmSpecification: t.Optional(
    t.Intersect([SourceAlgorithmSpecificationSchema, t.Unknown()]),
  ),
  ValidationSpecification: t.Optional(
    t.Intersect([ModelPackageValidationSpecificationSchema, t.Unknown()]),
  ),
  ModelPackageStatus: t.Intersect([ModelPackageStatusSchema, t.Unknown()]),
  ModelPackageStatusDetails: t.Intersect([ModelPackageStatusDetailsSchema, t.Unknown()]),
  CertifyForMarketplace: t.Optional(t.Intersect([CertifyForMarketplaceSchema, t.Unknown()])),
  ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  MetadataProperties: t.Optional(MetadataPropertiesSchema),
  ModelMetrics: t.Optional(t.Intersect([ModelMetricsSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
  ApprovalDescription: t.Optional(t.Intersect([ApprovalDescriptionSchema, t.Unknown()])),
  CustomerMetadataProperties: t.Optional(t.Intersect([CustomerMetadataMapSchema, t.Unknown()])),
  DriftCheckBaselines: t.Optional(t.Intersect([DriftCheckBaselinesSchema, t.Unknown()])),
  Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SamplePayloadUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AdditionalInferenceSpecifications: t.Optional(
    t.Intersect([AdditionalInferenceSpecificationsSchema, t.Unknown()]),
  ),
})

export const DescribeModelPackageInputSchema = t.Object(
  { ModelPackageName: t.Intersect([VersionedArnOrNameSchema, t.Unknown()]) },
  { title: 'DescribeModelPackageInput' },
)

export const ModelPackageGroupStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Completed', 'Failed', 'Deleting', 'DeleteFailed'],
  { default: undefined },
)

export const DescribeModelPackageGroupOutputSchema = t.Object({
  ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]),
  ModelPackageGroupArn: t.Intersect([ModelPackageGroupArnSchema, t.Unknown()]),
  ModelPackageGroupDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
  CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
  CreatedBy: UserContextSchema,
  ModelPackageGroupStatus: t.Intersect([ModelPackageGroupStatusSchema, t.Unknown()]),
})

export const DescribeModelPackageGroupInputSchema = t.Object(
  { ModelPackageGroupName: t.Intersect([ArnOrNameSchema, t.Unknown()]) },
  { title: 'DescribeModelPackageGroupInput' },
)

export const DescribeModelQualityJobDefinitionResponseSchema = t.Object({
  JobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
  JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  ModelQualityBaselineConfig: t.Optional(
    t.Intersect([ModelQualityBaselineConfigSchema, t.Unknown()]),
  ),
  ModelQualityAppSpecification: t.Intersect([ModelQualityAppSpecificationSchema, t.Unknown()]),
  ModelQualityJobInput: t.Intersect([ModelQualityJobInputSchema, t.Unknown()]),
  ModelQualityJobOutputConfig: MonitoringOutputConfigSchema,
  JobResources: MonitoringResourcesSchema,
  NetworkConfig: t.Optional(t.Intersect([MonitoringNetworkConfigSchema, t.Unknown()])),
  RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  StoppingCondition: t.Optional(MonitoringStoppingConditionSchema),
})

export const DescribeModelQualityJobDefinitionRequestSchema = t.Object(
  { JobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]) },
  { title: 'DescribeModelQualityJobDefinitionRequest' },
)

export const ScheduleStatusSchema = t.UnionEnum(['Pending', 'Failed', 'Scheduled', 'Stopped'], {
  default: undefined,
})

export const ExecutionStatusSchema = t.UnionEnum(
  [
    'Pending',
    'Completed',
    'CompletedWithViolations',
    'InProgress',
    'Failed',
    'Stopping',
    'Stopped',
  ],
  { default: undefined },
)

export const MonitoringExecutionSummarySchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    ScheduledTime: t.Intersect([TimestampSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    MonitoringExecutionStatus: t.Intersect([ExecutionStatusSchema, t.Unknown()]),
    ProcessingJobArn: t.Optional(t.Intersect([ProcessingJobArnSchema, t.Unknown()])),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    MonitoringJobDefinitionName: t.Optional(
      t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ),
    MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  },
  { description: 'Summary of information about the last monitoring job to run.' },
)

export const DescribeMonitoringScheduleResponseSchema = t.Object({
  MonitoringScheduleArn: t.Intersect([MonitoringScheduleArnSchema, t.Unknown()]),
  MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
  MonitoringScheduleStatus: t.Intersect([ScheduleStatusSchema, t.Unknown()]),
  MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  MonitoringScheduleConfig: t.Intersect([MonitoringScheduleConfigSchema, t.Unknown()]),
  EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
  LastMonitoringExecutionSummary: t.Optional(
    t.Intersect([MonitoringExecutionSummarySchema, t.Unknown()]),
  ),
})

export const DescribeMonitoringScheduleRequestSchema = t.Object(
  { MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]) },
  { title: 'DescribeMonitoringScheduleRequest' },
)

export const NotebookInstanceStatusSchema = t.UnionEnum(
  ['Pending', 'InService', 'Stopping', 'Stopped', 'Failed', 'Deleting', 'Updating'],
  { default: undefined },
)

export const NetworkInterfaceIdSchema = t.String()

export const DescribeNotebookInstanceOutputSchema = t.Object({
  NotebookInstanceArn: t.Optional(t.Intersect([NotebookInstanceArnSchema, t.Unknown()])),
  NotebookInstanceName: t.Optional(t.Intersect([NotebookInstanceNameSchema, t.Unknown()])),
  NotebookInstanceStatus: t.Optional(t.Intersect([NotebookInstanceStatusSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([NotebookInstanceUrlSchema, t.Unknown()])),
  InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
  SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
  SecurityGroups: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  NotebookInstanceLifecycleConfigName: t.Optional(
    t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
  ),
  DirectInternetAccess: t.Optional(t.Intersect([DirectInternetAccessSchema, t.Unknown()])),
  VolumeSizeInGB: t.Optional(t.Intersect([NotebookInstanceVolumeSizeInGBSchema, t.Unknown()])),
  AcceleratorTypes: t.Optional(t.Intersect([NotebookInstanceAcceleratorTypesSchema, t.Unknown()])),
  DefaultCodeRepository: t.Optional(t.Intersect([CodeRepositoryNameOrUrlSchema, t.Unknown()])),
  AdditionalCodeRepositories: t.Optional(
    t.Intersect([AdditionalCodeRepositoryNamesOrUrlsSchema, t.Unknown()]),
  ),
  RootAccess: t.Optional(t.Intersect([RootAccessSchema, t.Unknown()])),
  PlatformIdentifier: t.Optional(t.Intersect([PlatformIdentifierSchema, t.Unknown()])),
  InstanceMetadataServiceConfiguration: t.Optional(
    t.Intersect([InstanceMetadataServiceConfigurationSchema, t.Unknown()]),
  ),
})

export const DescribeNotebookInstanceInputSchema = t.Object(
  { NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]) },
  { title: 'DescribeNotebookInstanceInput' },
)

export const DescribeNotebookInstanceLifecycleConfigOutputSchema = t.Object({
  NotebookInstanceLifecycleConfigArn: t.Optional(
    t.Intersect([NotebookInstanceLifecycleConfigArnSchema, t.Unknown()]),
  ),
  NotebookInstanceLifecycleConfigName: t.Optional(
    t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
  ),
  OnCreate: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
  OnStart: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
})

export const DescribeNotebookInstanceLifecycleConfigInputSchema = t.Object(
  {
    NotebookInstanceLifecycleConfigName: t.Intersect([
      NotebookInstanceLifecycleConfigNameSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DescribeNotebookInstanceLifecycleConfigInput' },
)

export const PipelineStatusSchema = t.Literal('Active')

export const DescribePipelineResponseSchema = t.Object({
  PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
  PipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
  PipelineDisplayName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
  PipelineDefinition: t.Optional(t.Intersect([PipelineDefinitionSchema, t.Unknown()])),
  PipelineDescription: t.Optional(t.Intersect([PipelineDescriptionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  PipelineStatus: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastRunTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedBy: t.Optional(UserContextSchema),
  ParallelismConfiguration: t.Optional(t.Intersect([ParallelismConfigurationSchema, t.Unknown()])),
})

export const PipelineNameOrArnSchema = t.String({
  pattern:
    '(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:pipeline/.*)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,255})',
  minLength: 1,
  maxLength: 2048,
})

export const DescribePipelineRequestSchema = t.Object(
  { PipelineName: t.Intersect([PipelineNameOrArnSchema, t.Unknown()]) },
  { title: 'DescribePipelineRequest' },
)

export const DescribePipelineDefinitionForExecutionResponseSchema = t.Object({
  PipelineDefinition: t.Optional(t.Intersect([PipelineDefinitionSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PipelineExecutionArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:pipeline\\/.*\\/execution\\/.*$',
  maxLength: 256,
})

export const DescribePipelineDefinitionForExecutionRequestSchema = t.Object(
  { PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]) },
  { title: 'DescribePipelineDefinitionForExecutionRequest' },
)

export const PipelineExecutionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,81}',
  minLength: 1,
  maxLength: 82,
})

export const PipelineExecutionStatusSchema = t.UnionEnum(
  ['Executing', 'Stopping', 'Stopped', 'Failed', 'Succeeded'],
  { default: undefined },
)

export const PipelineExecutionDescriptionSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 3072,
})

export const PipelineExperimentConfigSchema = t.Object(
  {
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  },
  { description: 'Specifies the names of the experiment and trial created by a pipeline.' },
)

export const PipelineExecutionFailureReasonSchema = t.String({ pattern: '.*', maxLength: 1300 })

export const DescribePipelineExecutionResponseSchema = t.Object({
  PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
  PipelineExecutionDisplayName: t.Optional(t.Intersect([PipelineExecutionNameSchema, t.Unknown()])),
  PipelineExecutionStatus: t.Optional(t.Intersect([PipelineExecutionStatusSchema, t.Unknown()])),
  PipelineExecutionDescription: t.Optional(
    t.Intersect([PipelineExecutionDescriptionSchema, t.Unknown()]),
  ),
  PipelineExperimentConfig: t.Optional(PipelineExperimentConfigSchema),
  FailureReason: t.Optional(t.Intersect([PipelineExecutionFailureReasonSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(UserContextSchema),
  LastModifiedBy: t.Optional(UserContextSchema),
  ParallelismConfiguration: t.Optional(t.Intersect([ParallelismConfigurationSchema, t.Unknown()])),
})

export const DescribePipelineExecutionRequestSchema = t.Object(
  { PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]) },
  { title: 'DescribePipelineExecutionRequest' },
)

export const ProcessingJobStatusSchema = t.UnionEnum(
  ['InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const ExitMessageSchema = t.String({ pattern: '[\\S\\s]*', maxLength: 1024 })

export const DescribeProcessingJobResponseSchema = t.Object({
  ProcessingInputs: t.Optional(t.Intersect([ProcessingInputsSchema, t.Unknown()])),
  ProcessingOutputConfig: t.Optional(t.Intersect([ProcessingOutputConfigSchema, t.Unknown()])),
  ProcessingJobName: t.Intersect([ProcessingJobNameSchema, t.Unknown()]),
  ProcessingResources: t.Intersect([ProcessingResourcesSchema, t.Unknown()]),
  StoppingCondition: t.Optional(t.Intersect([ProcessingStoppingConditionSchema, t.Unknown()])),
  AppSpecification: t.Intersect([AppSpecificationSchema, t.Unknown()]),
  Environment: t.Optional(t.Intersect([ProcessingEnvironmentMapSchema, t.Unknown()])),
  NetworkConfig: t.Optional(t.Intersect([NetworkConfigSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ExperimentConfig: t.Optional(t.Intersect([ExperimentConfigSchema, t.Unknown()])),
  ProcessingJobArn: t.Intersect([ProcessingJobArnSchema, t.Unknown()]),
  ProcessingJobStatus: t.Intersect([ProcessingJobStatusSchema, t.Unknown()]),
  ExitMessage: t.Optional(t.Intersect([ExitMessageSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ProcessingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ProcessingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  MonitoringScheduleArn: t.Optional(t.Intersect([MonitoringScheduleArnSchema, t.Unknown()])),
  AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
  TrainingJobArn: t.Optional(t.Intersect([TrainingJobArnSchema, t.Unknown()])),
})

export const DescribeProcessingJobRequestSchema = t.Object(
  { ProcessingJobName: t.Intersect([ProcessingJobNameSchema, t.Unknown()]) },
  { title: 'DescribeProcessingJobRequest' },
)

export const ProvisionedProductStatusMessageSchema = t.String({ pattern: '.*' })

export const ServiceCatalogProvisionedProductDetailsSchema = t.Object(
  {
    ProvisionedProductId: t.Optional(t.Intersect([ServiceCatalogEntityIdSchema, t.Unknown()])),
    ProvisionedProductStatusMessage: t.Optional(
      t.Intersect([ProvisionedProductStatusMessageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Details of a provisioned service catalog product. For information about service catalog, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html">What is Amazon Web Services Service Catalog</a>.',
  },
)

export const ProjectStatusSchema = t.UnionEnum(
  [
    'Pending',
    'CreateInProgress',
    'CreateCompleted',
    'CreateFailed',
    'DeleteInProgress',
    'DeleteFailed',
    'DeleteCompleted',
    'UpdateInProgress',
    'UpdateCompleted',
    'UpdateFailed',
  ],
  { default: undefined },
)

export const DescribeProjectOutputSchema = t.Object({
  ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
  ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]),
  ProjectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
  ProjectDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
  ServiceCatalogProvisioningDetails: t.Intersect([
    ServiceCatalogProvisioningDetailsSchema,
    t.Unknown(),
  ]),
  ServiceCatalogProvisionedProductDetails: t.Optional(
    t.Intersect([ServiceCatalogProvisionedProductDetailsSchema, t.Unknown()]),
  ),
  ProjectStatus: t.Intersect([ProjectStatusSchema, t.Unknown()]),
  CreatedBy: t.Optional(UserContextSchema),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(UserContextSchema),
})

export const DescribeProjectInputSchema = t.Object(
  { ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]) },
  { title: 'DescribeProjectInput' },
)

export const EfsUidSchema = t.String({ pattern: '\\d+', maxLength: 10 })

export const SpaceStatusSchema = t.UnionEnum(
  ['Deleting', 'Failed', 'InService', 'Pending', 'Updating', 'Update_Failed', 'Delete_Failed'],
  { default: undefined },
)

export const DescribeSpaceResponseSchema = t.Object({
  DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
  SpaceArn: t.Optional(t.Intersect([SpaceArnSchema, t.Unknown()])),
  SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  HomeEfsFileSystemUid: t.Optional(t.Intersect([EfsUidSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SpaceStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  SpaceSettings: t.Optional(t.Intersect([SpaceSettingsSchema, t.Unknown()])),
})

export const DescribeSpaceRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    SpaceName: t.Intersect([SpaceNameSchema, t.Unknown()]),
  },
  { title: 'DescribeSpaceRequest' },
)

export const DescribeStudioLifecycleConfigResponseSchema = t.Object({
  StudioLifecycleConfigArn: t.Optional(t.Intersect([StudioLifecycleConfigArnSchema, t.Unknown()])),
  StudioLifecycleConfigName: t.Optional(
    t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()]),
  ),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  StudioLifecycleConfigContent: t.Optional(
    t.Intersect([StudioLifecycleConfigContentSchema, t.Unknown()]),
  ),
  StudioLifecycleConfigAppType: t.Optional(
    t.Intersect([StudioLifecycleConfigAppTypeSchema, t.Unknown()]),
  ),
})

export const DescribeStudioLifecycleConfigRequestSchema = t.Object(
  { StudioLifecycleConfigName: t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()]) },
  { title: 'DescribeStudioLifecycleConfigRequest' },
)

export const SubscribedWorkteamSchema = t.Object(
  {
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    MarketplaceTitle: t.Optional(t.Intersect([String200Schema, t.Unknown()])),
    SellerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MarketplaceDescription: t.Optional(t.Intersect([String200Schema, t.Unknown()])),
    ListingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a work team of a vendor that does the a labelling job.' },
)

export const DescribeSubscribedWorkteamResponseSchema = t.Object({
  SubscribedWorkteam: t.Intersect([SubscribedWorkteamSchema, t.Unknown()]),
})

export const DescribeSubscribedWorkteamRequestSchema = t.Object(
  { WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]) },
  { title: 'DescribeSubscribedWorkteamRequest' },
)

export const SecondaryStatusSchema = t.UnionEnum(
  [
    'Starting',
    'LaunchingMLInstances',
    'PreparingTrainingStack',
    'Downloading',
    'DownloadingTrainingImage',
    'Training',
    'Uploading',
    'Stopping',
    'Stopped',
    'MaxRuntimeExceeded',
    'Completed',
    'Failed',
    'Interrupted',
    'MaxWaitTimeExceeded',
    'Updating',
    'Restarting',
  ],
  { default: undefined },
)

export const StatusMessageSchema = t.String()

export const SecondaryStatusTransitionSchema = t.Object(
  {
    Status: t.Intersect([SecondaryStatusSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An array element of <code>SecondaryStatusTransitions</code> for <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrainingJob.html">DescribeTrainingJob</a>. It provides additional details about a status that the training job has transitioned through. A training job can be in one of several states, for example, starting, downloading, training, or uploading. Within each state, there are a number of intermediate states. For example, within the starting state, SageMaker could be starting the training job or launching the ML instances. These transitional states are referred to as the job\'s secondary status. </p> <p/>',
  },
)

export const SecondaryStatusTransitionsSchema = t.Array(SecondaryStatusTransitionSchema)

export const MetricDataSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The name, value, and date and time of a metric that was emitted to Amazon CloudWatch.',
  },
)

export const FinalMetricDataListSchema = t.Array(MetricDataSchema, { minItems: 0, maxItems: 40 })

export const TrainingTimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const BillableTimeInSecondsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RuleEvaluationStatusSchema = t.UnionEnum(
  ['InProgress', 'NoIssuesFound', 'IssuesFound', 'Error', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const StatusDetailsSchema = t.String({ pattern: '.*', maxLength: 1024 })

export const DebugRuleEvaluationStatusSchema = t.Object(
  {
    RuleConfigurationName: t.Optional(t.Intersect([RuleConfigurationNameSchema, t.Unknown()])),
    RuleEvaluationJobArn: t.Optional(t.Intersect([ProcessingJobArnSchema, t.Unknown()])),
    RuleEvaluationStatus: t.Optional(t.Intersect([RuleEvaluationStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the status of the rule evaluation.' },
)

export const DebugRuleEvaluationStatusesSchema = t.Array(DebugRuleEvaluationStatusSchema, {
  minItems: 0,
  maxItems: 20,
})

export const ProfilerRuleEvaluationStatusSchema = t.Object(
  {
    RuleConfigurationName: t.Optional(t.Intersect([RuleConfigurationNameSchema, t.Unknown()])),
    RuleEvaluationJobArn: t.Optional(t.Intersect([ProcessingJobArnSchema, t.Unknown()])),
    RuleEvaluationStatus: t.Optional(t.Intersect([RuleEvaluationStatusSchema, t.Unknown()])),
    StatusDetails: t.Optional(t.Intersect([StatusDetailsSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about the status of the rule evaluation.' },
)

export const ProfilerRuleEvaluationStatusesSchema = t.Array(ProfilerRuleEvaluationStatusSchema, {
  minItems: 0,
  maxItems: 20,
})

export const ProfilingStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const WarmPoolResourceStatusSchema = t.UnionEnum(
  ['Available', 'Terminated', 'Reused', 'InUse'],
  { default: undefined },
)

export const ResourceRetainedBillableTimeInSecondsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const WarmPoolStatusSchema = t.Object(
  {
    Status: t.Intersect([WarmPoolResourceStatusSchema, t.Unknown()]),
    ResourceRetainedBillableTimeInSeconds: t.Optional(
      t.Intersect([ResourceRetainedBillableTimeInSecondsSchema, t.Unknown()]),
    ),
    ReusedByJob: t.Optional(t.Intersect([TrainingJobNameSchema, t.Unknown()])),
  },
  { description: 'Status and billing information about the warm pool.' },
)

export const DescribeTrainingJobResponseSchema = t.Object({
  TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]),
  TrainingJobArn: t.Intersect([TrainingJobArnSchema, t.Unknown()]),
  TuningJobArn: t.Optional(t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()])),
  LabelingJobArn: t.Optional(t.Intersect([LabelingJobArnSchema, t.Unknown()])),
  AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
  ModelArtifacts: t.Intersect([ModelArtifactsSchema, t.Unknown()]),
  TrainingJobStatus: t.Intersect([TrainingJobStatusSchema, t.Unknown()]),
  SecondaryStatus: t.Intersect([SecondaryStatusSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  HyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
  AlgorithmSpecification: t.Intersect([AlgorithmSpecificationSchema, t.Unknown()]),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
  OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
  ResourceConfig: t.Intersect([ResourceConfigSchema, t.Unknown()]),
  VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  StoppingCondition: t.Intersect([StoppingConditionSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  TrainingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  SecondaryStatusTransitions: t.Optional(
    t.Intersect([SecondaryStatusTransitionsSchema, t.Unknown()]),
  ),
  FinalMetricDataList: t.Optional(t.Intersect([FinalMetricDataListSchema, t.Unknown()])),
  EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  EnableManagedSpotTraining: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CheckpointConfig: t.Optional(CheckpointConfigSchema),
  TrainingTimeInSeconds: t.Optional(t.Intersect([TrainingTimeInSecondsSchema, t.Unknown()])),
  BillableTimeInSeconds: t.Optional(t.Intersect([BillableTimeInSecondsSchema, t.Unknown()])),
  DebugHookConfig: t.Optional(DebugHookConfigSchema),
  ExperimentConfig: t.Optional(ExperimentConfigSchema),
  DebugRuleConfigurations: t.Optional(t.Intersect([DebugRuleConfigurationsSchema, t.Unknown()])),
  TensorBoardOutputConfig: t.Optional(TensorBoardOutputConfigSchema),
  DebugRuleEvaluationStatuses: t.Optional(
    t.Intersect([DebugRuleEvaluationStatusesSchema, t.Unknown()]),
  ),
  ProfilerConfig: t.Optional(ProfilerConfigSchema),
  ProfilerRuleConfigurations: t.Optional(
    t.Intersect([ProfilerRuleConfigurationsSchema, t.Unknown()]),
  ),
  ProfilerRuleEvaluationStatuses: t.Optional(
    t.Intersect([ProfilerRuleEvaluationStatusesSchema, t.Unknown()]),
  ),
  ProfilingStatus: t.Optional(t.Intersect([ProfilingStatusSchema, t.Unknown()])),
  RetryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
  Environment: t.Optional(t.Intersect([TrainingEnvironmentMapSchema, t.Unknown()])),
  WarmPoolStatus: t.Optional(t.Intersect([WarmPoolStatusSchema, t.Unknown()])),
})

export const DescribeTrainingJobRequestSchema = t.Object(
  { TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]) },
  { title: 'DescribeTrainingJobRequest' },
)

export const TransformJobStatusSchema = t.UnionEnum(
  ['InProgress', 'Completed', 'Failed', 'Stopping', 'Stopped'],
  { default: undefined },
)

export const DescribeTransformJobResponseSchema = t.Object({
  TransformJobName: t.Intersect([TransformJobNameSchema, t.Unknown()]),
  TransformJobArn: t.Intersect([TransformJobArnSchema, t.Unknown()]),
  TransformJobStatus: t.Intersect([TransformJobStatusSchema, t.Unknown()]),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
  MaxConcurrentTransforms: t.Optional(t.Intersect([MaxConcurrentTransformsSchema, t.Unknown()])),
  ModelClientConfig: t.Optional(t.Intersect([ModelClientConfigSchema, t.Unknown()])),
  MaxPayloadInMB: t.Optional(t.Intersect([MaxPayloadInMBSchema, t.Unknown()])),
  BatchStrategy: t.Optional(t.Intersect([BatchStrategySchema, t.Unknown()])),
  Environment: t.Optional(t.Intersect([TransformEnvironmentMapSchema, t.Unknown()])),
  TransformInput: t.Intersect([TransformInputSchema, t.Unknown()]),
  TransformOutput: t.Optional(t.Intersect([TransformOutputSchema, t.Unknown()])),
  DataCaptureConfig: t.Optional(t.Intersect([BatchDataCaptureConfigSchema, t.Unknown()])),
  TransformResources: t.Intersect([TransformResourcesSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  TransformStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TransformEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LabelingJobArn: t.Optional(t.Intersect([LabelingJobArnSchema, t.Unknown()])),
  AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
  DataProcessing: t.Optional(DataProcessingSchema),
  ExperimentConfig: t.Optional(ExperimentConfigSchema),
})

export const DescribeTransformJobRequestSchema = t.Object(
  { TransformJobName: t.Intersect([TransformJobNameSchema, t.Unknown()]) },
  { title: 'DescribeTransformJobRequest' },
)

export const TrialSourceArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:.*',
  maxLength: 256,
})

export const TrialSourceSchema = t.Object(
  {
    SourceArn: t.Intersect([TrialSourceArnSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
  },
  { description: 'The source of the trial.' },
)

export const DescribeTrialResponseSchema = t.Object({
  TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([TrialSourceSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  MetadataProperties: t.Optional(MetadataPropertiesSchema),
})

export const DescribeTrialRequestSchema = t.Object(
  { TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]) },
  { title: 'DescribeTrialRequest' },
)

export const TrialComponentSourceArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:.*',
  maxLength: 256,
})

export const TrialComponentSourceSchema = t.Object(
  {
    SourceArn: t.Intersect([TrialComponentSourceArnSchema, t.Unknown()]),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
  },
  {
    description: 'The Amazon Resource Name (ARN) and job type of the source of a trial component.',
  },
)

export const OptionalDoubleSchema = t.Number({ format: 'double' })

export const OptionalIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const TrialComponentMetricSummarySchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([TrialComponentSourceArnSchema, t.Unknown()])),
    TimeStamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([OptionalDoubleSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([OptionalDoubleSchema, t.Unknown()])),
    Last: t.Optional(t.Intersect([OptionalDoubleSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    Avg: t.Optional(t.Intersect([OptionalDoubleSchema, t.Unknown()])),
    StdDev: t.Optional(t.Intersect([OptionalDoubleSchema, t.Unknown()])),
  },
  { description: 'A summary of the metrics of a trial component.' },
)

export const TrialComponentMetricSummariesSchema = t.Array(TrialComponentMetricSummarySchema)

export const TrialComponentSourcesSchema = t.Array(TrialComponentSourceSchema)

export const DescribeTrialComponentResponseSchema = t.Object({
  TrialComponentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([TrialComponentSourceSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TrialComponentStatusSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([TrialComponentParametersSchema, t.Unknown()])),
  InputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
  OutputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
  MetadataProperties: t.Optional(MetadataPropertiesSchema),
  Metrics: t.Optional(t.Intersect([TrialComponentMetricSummariesSchema, t.Unknown()])),
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
  Sources: t.Optional(t.Intersect([TrialComponentSourcesSchema, t.Unknown()])),
})

export const DescribeTrialComponentRequestSchema = t.Object(
  { TrialComponentName: t.Intersect([ExperimentEntityNameOrArnSchema, t.Unknown()]) },
  { title: 'DescribeTrialComponentRequest' },
)

export const UserProfileStatusSchema = t.UnionEnum(
  ['Deleting', 'Failed', 'InService', 'Pending', 'Updating', 'Update_Failed', 'Delete_Failed'],
  { default: undefined },
)

export const DescribeUserProfileResponseSchema = t.Object({
  DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
  UserProfileArn: t.Optional(t.Intersect([UserProfileArnSchema, t.Unknown()])),
  UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
  HomeEfsFileSystemUid: t.Optional(t.Intersect([EfsUidSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([UserProfileStatusSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  SingleSignOnUserIdentifier: t.Optional(
    t.Intersect([SingleSignOnUserIdentifierSchema, t.Unknown()]),
  ),
  SingleSignOnUserValue: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  UserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
})

export const DescribeUserProfileRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Intersect([UserProfileNameSchema, t.Unknown()]),
  },
  { title: 'DescribeUserProfileRequest' },
)

export const OidcConfigForResponseSchema = t.Object(
  {
    ClientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
    AuthorizationEndpoint: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
    TokenEndpoint: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
    UserInfoEndpoint: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
    LogoutEndpoint: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
    JwksUri: t.Optional(t.Intersect([OidcEndpointSchema, t.Unknown()])),
  },
  { description: 'Your OIDC IdP workforce configuration.' },
)

export const WorkforceVpcEndpointIdSchema = t.String({
  pattern: '^vpce-[0-9a-z]*$',
  minLength: 1,
  maxLength: 255,
})

export const WorkforceVpcConfigResponseSchema = t.Object(
  {
    VpcId: t.Intersect([WorkforceVpcIdSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([WorkforceSecurityGroupIdsSchema, t.Unknown()]),
    Subnets: t.Intersect([WorkforceSubnetsSchema, t.Unknown()]),
    VpcEndpointId: t.Optional(t.Intersect([WorkforceVpcEndpointIdSchema, t.Unknown()])),
  },
  {
    description:
      'A VpcConfig object that specifies the VPC that you want your workforce to connect to.',
  },
)

export const WorkforceStatusSchema = t.UnionEnum(
  ['Initializing', 'Updating', 'Deleting', 'Failed', 'Active'],
  { default: undefined },
)

export const WorkforceFailureReasonSchema = t.String({
  pattern: '.+',
  minLength: 1,
  maxLength: 1024,
})

export const WorkforceSchema = t.Object(
  {
    WorkforceName: t.Intersect([WorkforceNameSchema, t.Unknown()]),
    WorkforceArn: t.Intersect([WorkforceArnSchema, t.Unknown()]),
    LastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SourceIpConfig: t.Optional(t.Intersect([SourceIpConfigSchema, t.Unknown()])),
    SubDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CognitoConfig: t.Optional(t.Intersect([CognitoConfigSchema, t.Unknown()])),
    OidcConfig: t.Optional(t.Intersect([OidcConfigForResponseSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    WorkforceVpcConfig: t.Optional(t.Intersect([WorkforceVpcConfigResponseSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([WorkforceStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([WorkforceFailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'A single private workforce, which is automatically created when you create your first private work team. You can create one private work force in each Amazon Web Services Region. By default, any workforce-related API operation used in a specific region will apply to the workforce created in that region. To learn how to create a private workforce, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/sms-workforce-create-private.html">Create a Private Workforce</a>.',
  },
)

export const DescribeWorkforceResponseSchema = t.Object({
  Workforce: t.Intersect([WorkforceSchema, t.Unknown()]),
})

export const DescribeWorkforceRequestSchema = t.Object(
  { WorkforceName: t.Intersect([WorkforceNameSchema, t.Unknown()]) },
  { title: 'DescribeWorkforceRequest' },
)

export const ProductListingsSchema = t.Array(StringSchema)

export const WorkteamSchema = t.Object(
  {
    WorkteamName: t.Intersect([WorkteamNameSchema, t.Unknown()]),
    MemberDefinitions: t.Intersect([MemberDefinitionsSchema, t.Unknown()]),
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    WorkforceArn: t.Optional(t.Intersect([WorkforceArnSchema, t.Unknown()])),
    ProductListingIds: t.Optional(t.Intersect([ProductListingsSchema, t.Unknown()])),
    Description: t.Intersect([String200Schema, t.Unknown()]),
    SubDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides details about a labeling work team.' },
)

export const DescribeWorkteamResponseSchema = t.Object({
  Workteam: t.Intersect([WorkteamSchema, t.Unknown()]),
})

export const DescribeWorkteamRequestSchema = t.Object(
  { WorkteamName: t.Intersect([WorkteamNameSchema, t.Unknown()]) },
  { title: 'DescribeWorkteamRequest' },
)

export const DisableSagemakerServicecatalogPortfolioOutputSchema = t.Object({})

export const DisableSagemakerServicecatalogPortfolioInputSchema = t.Object(
  {},
  { title: 'DisableSagemakerServicecatalogPortfolioInput' },
)

export const DisassociateTrialComponentResponseSchema = t.Object({
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
})

export const DisassociateTrialComponentRequestSchema = t.Object(
  {
    TrialComponentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
  },
  { title: 'DisassociateTrialComponentRequest' },
)

export const EnableSagemakerServicecatalogPortfolioOutputSchema = t.Object({})

export const EnableSagemakerServicecatalogPortfolioInputSchema = t.Object(
  {},
  { title: 'EnableSagemakerServicecatalogPortfolioInput' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DeviceStatsSchema = t.Object(
  {
    ConnectedDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
    RegisteredDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'Status of devices.' },
)

export const AgentVersionSchema = t.Object(
  {
    Version: t.Intersect([EdgeVersionSchema, t.Unknown()]),
    AgentCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'Edge Manager agent version.' },
)

export const AgentVersionsSchema = t.Array(AgentVersionSchema)

export const EdgeModelStatSchema = t.Object(
  {
    ModelName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelVersion: t.Intersect([EdgeVersionSchema, t.Unknown()]),
    OfflineDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
    ConnectedDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
    ActiveDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
    SamplingDeviceCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'Status of edge devices with this model.' },
)

export const EdgeModelStatsSchema = t.Array(EdgeModelStatSchema)

export const GetDeviceFleetReportResponseSchema = t.Object({
  DeviceFleetArn: t.Intersect([DeviceFleetArnSchema, t.Unknown()]),
  DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
  OutputConfig: t.Optional(t.Intersect([EdgeOutputConfigSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DeviceFleetDescriptionSchema, t.Unknown()])),
  ReportGenerated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DeviceStats: t.Optional(t.Intersect([DeviceStatsSchema, t.Unknown()])),
  AgentVersions: t.Optional(t.Intersect([AgentVersionsSchema, t.Unknown()])),
  ModelStats: t.Optional(t.Intersect([EdgeModelStatsSchema, t.Unknown()])),
})

export const GetDeviceFleetReportRequestSchema = t.Object(
  { DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'GetDeviceFleetReportRequest' },
)

export const ResourcePolicyStringSchema = t.String({
  pattern: '.*(?:[ \\r\\n\\t].*)*',
  maxLength: 20480,
})

export const GetLineageGroupPolicyResponseSchema = t.Object({
  LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicyStringSchema, t.Unknown()])),
})

export const LineageGroupNameOrArnSchema = t.String({
  pattern:
    '(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:lineage-group\\/)?([a-zA-Z0-9](-*[a-zA-Z0-9]){0,119})',
  minLength: 1,
  maxLength: 256,
})

export const GetLineageGroupPolicyRequestSchema = t.Object(
  { LineageGroupName: t.Intersect([LineageGroupNameOrArnSchema, t.Unknown()]) },
  { title: 'GetLineageGroupPolicyRequest' },
)

export const PolicyStringSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 20480 })

export const GetModelPackageGroupPolicyOutputSchema = t.Object({
  ResourcePolicy: t.Intersect([PolicyStringSchema, t.Unknown()]),
})

export const GetModelPackageGroupPolicyInputSchema = t.Object(
  { ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'GetModelPackageGroupPolicyInput' },
)

export const SagemakerServicecatalogStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const GetSagemakerServicecatalogPortfolioStatusOutputSchema = t.Object({
  Status: t.Optional(t.Intersect([SagemakerServicecatalogStatusSchema, t.Unknown()])),
})

export const GetSagemakerServicecatalogPortfolioStatusInputSchema = t.Object(
  {},
  { title: 'GetSagemakerServicecatalogPortfolioStatusInput' },
)

export const ResourcePropertyNameSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 255 })

export const PropertyNameSuggestionSchema = t.Object(
  { PropertyName: t.Optional(t.Intersect([ResourcePropertyNameSchema, t.Unknown()])) },
  {
    description:
      'A property name returned from a <code>GetSearchSuggestions</code> call that specifies a value in the <code>PropertyNameQuery</code> field.',
  },
)

export const PropertyNameSuggestionListSchema = t.Array(PropertyNameSuggestionSchema)

export const GetSearchSuggestionsResponseSchema = t.Object({
  PropertyNameSuggestions: t.Optional(t.Intersect([PropertyNameSuggestionListSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.UnionEnum(
  [
    'TrainingJob',
    'Experiment',
    'ExperimentTrial',
    'ExperimentTrialComponent',
    'Endpoint',
    'ModelPackage',
    'ModelPackageGroup',
    'Pipeline',
    'PipelineExecution',
    'FeatureGroup',
    'Project',
    'FeatureMetadata',
    'HyperParameterTuningJob',
    'ModelCard',
    'Model',
  ],
  { default: undefined },
)

export const PropertyNameHintSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 100 })

export const PropertyNameQuerySchema = t.Object(
  { PropertyNameHint: t.Intersect([PropertyNameHintSchema, t.Unknown()]) },
  {
    description:
      'Part of the <code>SuggestionQuery</code> type. Specifies a hint for retrieving property names that begin with the specified text.',
  },
)

export const SuggestionQuerySchema = t.Object(
  { PropertyNameQuery: t.Optional(t.Intersect([PropertyNameQuerySchema, t.Unknown()])) },
  {
    description:
      'Specified in the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_GetSearchSuggestions.html">GetSearchSuggestions</a> request. Limits the property names that are included in the response.',
  },
)

export const GetSearchSuggestionsRequestSchema = t.Object(
  {
    Resource: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    SuggestionQuery: t.Optional(t.Intersect([SuggestionQuerySchema, t.Unknown()])),
  },
  { title: 'GetSearchSuggestionsRequest' },
)

export const ImportHubContentResponseSchema = t.Object({
  HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
  HubContentArn: t.Intersect([HubContentArnSchema, t.Unknown()]),
})

export const ImportHubContentRequestSchema = t.Object(
  {
    HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
    HubContentVersion: t.Optional(t.Intersect([HubContentVersionSchema, t.Unknown()])),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    DocumentSchemaVersion: t.Intersect([DocumentSchemaVersionSchema, t.Unknown()]),
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubContentDisplayName: t.Optional(t.Intersect([HubContentDisplayNameSchema, t.Unknown()])),
    HubContentDescription: t.Optional(t.Intersect([HubContentDescriptionSchema, t.Unknown()])),
    HubContentMarkdown: t.Optional(t.Intersect([HubContentMarkdownSchema, t.Unknown()])),
    HubContentDocument: t.Intersect([HubContentDocumentSchema, t.Unknown()]),
    HubContentSearchKeywords: t.Optional(
      t.Intersect([HubContentSearchKeywordListSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ImportHubContentRequest' },
)

export const ActionSummarySchema = t.Object(
  {
    ActionArn: t.Optional(t.Intersect([ActionArnSchema, t.Unknown()])),
    ActionName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([ActionSourceSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Lists the properties of an <i>action</i>. An action represents an action or activity. Some examples are a workflow step and a model deployment. Generally, an action involves at least one input artifact or output artifact.',
  },
)

export const ActionSummariesSchema = t.Array(ActionSummarySchema)

export const ListActionsResponseSchema = t.Object({
  ActionSummaries: t.Optional(t.Intersect([ActionSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SourceUriSchema = t.String({ pattern: '.*', maxLength: 2048 })

export const SortActionsBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const SortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListActionsRequestSchema = t.Object(
  {
    SourceUri: t.Optional(t.Intersect([SourceUriSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortActionsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListActionsRequest' },
)

export const AlgorithmSummarySchema = t.Object(
  {
    AlgorithmName: t.Intersect([EntityNameSchema, t.Unknown()]),
    AlgorithmArn: t.Intersect([AlgorithmArnSchema, t.Unknown()]),
    AlgorithmDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    AlgorithmStatus: t.Intersect([AlgorithmStatusSchema, t.Unknown()]),
  },
  { description: 'Provides summary information about an algorithm.' },
)

export const AlgorithmSummaryListSchema = t.Array(AlgorithmSummarySchema)

export const ListAlgorithmsOutputSchema = t.Object({
  AlgorithmSummaryList: t.Intersect([AlgorithmSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const NameContainsSchema = t.String({ pattern: '[a-zA-Z0-9\\-]+', maxLength: 63 })

export const AlgorithmSortBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListAlgorithmsInputSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([AlgorithmSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListAlgorithmsInput' },
)

export const ListAliasesResponseSchema = t.Object({
  SageMakerImageVersionAliases: t.Optional(
    t.Intersect([SageMakerImageVersionAliasesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListAliasesRequestSchema = t.Object(
  {
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    Alias: t.Optional(t.Intersect([SageMakerImageVersionAliasSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAliasesRequest' },
)

export const AppImageConfigDetailsSchema = t.Object(
  {
    AppImageConfigArn: t.Optional(t.Intersect([AppImageConfigArnSchema, t.Unknown()])),
    AppImageConfigName: t.Optional(t.Intersect([AppImageConfigNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    KernelGatewayImageConfig: t.Optional(
      t.Intersect([KernelGatewayImageConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for running a SageMaker image as a KernelGateway app.' },
)

export const AppImageConfigListSchema = t.Array(AppImageConfigDetailsSchema)

export const ListAppImageConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  AppImageConfigs: t.Optional(t.Intersect([AppImageConfigListSchema, t.Unknown()])),
})

export const AppImageConfigSortKeySchema = t.UnionEnum(
  ['CreationTime', 'LastModifiedTime', 'Name'],
  { default: undefined },
)

export const ListAppImageConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([AppImageConfigNameSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([AppImageConfigSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListAppImageConfigsRequest' },
)

export const AppDetailsSchema = t.Object(
  {
    DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    AppType: t.Optional(t.Intersect([AppTypeSchema, t.Unknown()])),
    AppName: t.Optional(t.Intersect([AppNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AppStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon SageMaker app.' },
)

export const AppListSchema = t.Array(AppDetailsSchema)

export const ListAppsResponseSchema = t.Object({
  Apps: t.Optional(t.Intersect([AppListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AppSortKeySchema = t.Literal('CreationTime')

export const ListAppsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([AppSortKeySchema, t.Unknown()])),
    DomainIdEquals: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    UserProfileNameEquals: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    SpaceNameEquals: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'ListAppsRequest' },
)

export const ArtifactSummarySchema = t.Object(
  {
    ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
    ArtifactName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([ArtifactSourceSchema, t.Unknown()])),
    ArtifactType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Lists a summary of the properties of an artifact. An artifact represents a URI addressable object or data. Some examples are a dataset and a model.',
  },
)

export const ArtifactSummariesSchema = t.Array(ArtifactSummarySchema)

export const ListArtifactsResponseSchema = t.Object({
  ArtifactSummaries: t.Optional(t.Intersect([ArtifactSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortArtifactsBySchema = t.Literal('CreationTime')

export const ListArtifactsRequestSchema = t.Object(
  {
    SourceUri: t.Optional(t.Intersect([SourceUriSchema, t.Unknown()])),
    ArtifactType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortArtifactsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListArtifactsRequest' },
)

export const AssociationSummarySchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    DestinationType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    AssociationType: t.Optional(t.Intersect([AssociationEdgeTypeSchema, t.Unknown()])),
    SourceName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    DestinationName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
  },
  {
    description:
      'Lists a summary of the properties of an association. An association is an entity that links other lineage or experiment entities. An example would be an association between a training job and a model.',
  },
)

export const AssociationSummariesSchema = t.Array(AssociationSummarySchema)

export const ListAssociationsResponseSchema = t.Object({
  AssociationSummaries: t.Optional(t.Intersect([AssociationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortAssociationsBySchema = t.UnionEnum(
  ['SourceArn', 'DestinationArn', 'SourceType', 'DestinationType', 'CreationTime'],
  { default: undefined },
)

export const ListAssociationsRequestSchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    DestinationType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    AssociationType: t.Optional(t.Intersect([AssociationEdgeTypeSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortAssociationsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssociationsRequest' },
)

export const AutoMLJobSummarySchema = t.Object(
  {
    AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
    AutoMLJobArn: t.Intersect([AutoMLJobArnSchema, t.Unknown()]),
    AutoMLJobStatus: t.Intersect([AutoMLJobStatusSchema, t.Unknown()]),
    AutoMLJobSecondaryStatus: t.Intersect([AutoMLJobSecondaryStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([AutoMLFailureReasonSchema, t.Unknown()])),
    PartialFailureReasons: t.Optional(
      t.Intersect([AutoMLPartialFailureReasonsSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides a summary about an AutoML job.' },
)

export const AutoMLJobSummariesSchema = t.Array(AutoMLJobSummarySchema)

export const ListAutoMLJobsResponseSchema = t.Object({
  AutoMLJobSummaries: t.Intersect([AutoMLJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AutoMLNameContainsSchema = t.String({ pattern: '[a-zA-Z0-9\\-]+', maxLength: 63 })

export const AutoMLSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const AutoMLSortBySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const AutoMLMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAutoMLJobsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([AutoMLNameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([AutoMLJobStatusSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([AutoMLSortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([AutoMLSortBySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([AutoMLMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAutoMLJobsRequest' },
)

export const AutoMLCandidatesSchema = t.Array(AutoMLCandidateSchema)

export const ListCandidatesForAutoMLJobResponseSchema = t.Object({
  Candidates: t.Intersect([AutoMLCandidatesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CandidateSortBySchema = t.UnionEnum(
  ['CreationTime', 'Status', 'FinalObjectiveMetricValue'],
  { default: undefined },
)

export const ListCandidatesForAutoMLJobRequestSchema = t.Object(
  {
    AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]),
    StatusEquals: t.Optional(t.Intersect([CandidateStatusSchema, t.Unknown()])),
    CandidateNameEquals: t.Optional(t.Intersect([CandidateNameSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([AutoMLSortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([CandidateSortBySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([AutoMLMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListCandidatesForAutoMLJobRequest' },
)

export const CodeRepositorySummarySchema = t.Object(
  {
    CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]),
    CodeRepositoryArn: t.Intersect([CodeRepositoryArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
    GitConfig: t.Optional(t.Intersect([GitConfigSchema, t.Unknown()])),
  },
  { description: 'Specifies summary information about a Git repository.' },
)

export const CodeRepositorySummaryListSchema = t.Array(CodeRepositorySummarySchema)

export const ListCodeRepositoriesOutputSchema = t.Object({
  CodeRepositorySummaryList: t.Intersect([CodeRepositorySummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CodeRepositoryNameContainsSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  maxLength: 63,
})

export const CodeRepositorySortBySchema = t.UnionEnum(
  ['Name', 'CreationTime', 'LastModifiedTime'],
  { default: undefined },
)

export const CodeRepositorySortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const ListCodeRepositoriesInputSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([CodeRepositoryNameContainsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([CodeRepositorySortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([CodeRepositorySortOrderSchema, t.Unknown()])),
  },
  { title: 'ListCodeRepositoriesInput' },
)

export const CompilationJobSummarySchema = t.Object(
  {
    CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    CompilationJobArn: t.Intersect([CompilationJobArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    CompilationStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompilationEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompilationTargetDevice: t.Optional(t.Intersect([TargetDeviceSchema, t.Unknown()])),
    CompilationTargetPlatformOs: t.Optional(t.Intersect([TargetPlatformOsSchema, t.Unknown()])),
    CompilationTargetPlatformArch: t.Optional(t.Intersect([TargetPlatformArchSchema, t.Unknown()])),
    CompilationTargetPlatformAccelerator: t.Optional(
      t.Intersect([TargetPlatformAcceleratorSchema, t.Unknown()]),
    ),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    CompilationJobStatus: t.Intersect([CompilationJobStatusSchema, t.Unknown()]),
  },
  { description: 'A summary of a model compilation job.' },
)

export const CompilationJobSummariesSchema = t.Array(CompilationJobSummarySchema)

export const ListCompilationJobsResponseSchema = t.Object({
  CompilationJobSummaries: t.Intersect([CompilationJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListCompilationJobsSortBySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const ListCompilationJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([CompilationJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListCompilationJobsSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListCompilationJobsRequest' },
)

export const ContextSummarySchema = t.Object(
  {
    ContextArn: t.Optional(t.Intersect([ContextArnSchema, t.Unknown()])),
    ContextName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([ContextSourceSchema, t.Unknown()])),
    ContextType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Lists a summary of the properties of a context. A context provides a logical grouping of other entities.',
  },
)

export const ContextSummariesSchema = t.Array(ContextSummarySchema)

export const ListContextsResponseSchema = t.Object({
  ContextSummaries: t.Optional(t.Intersect([ContextSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortContextsBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListContextsRequestSchema = t.Object(
  {
    SourceUri: t.Optional(t.Intersect([SourceUriSchema, t.Unknown()])),
    ContextType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortContextsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListContextsRequest' },
)

export const MonitoringJobDefinitionSummarySchema = t.Object(
  {
    MonitoringJobDefinitionName: t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    MonitoringJobDefinitionArn: t.Intersect([MonitoringJobDefinitionArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
  },
  { description: 'Summary information about a monitoring job.' },
)

export const MonitoringJobDefinitionSummaryListSchema = t.Array(
  MonitoringJobDefinitionSummarySchema,
)

export const ListDataQualityJobDefinitionsResponseSchema = t.Object({
  JobDefinitionSummaries: t.Intersect([MonitoringJobDefinitionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitoringJobDefinitionSortKeySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const ListDataQualityJobDefinitionsRequestSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringJobDefinitionSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListDataQualityJobDefinitionsRequest' },
)

export const DeviceFleetSummarySchema = t.Object(
  {
    DeviceFleetArn: t.Intersect([DeviceFleetArnSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary of the device fleet.' },
)

export const DeviceFleetSummariesSchema = t.Array(DeviceFleetSummarySchema)

export const ListDeviceFleetsResponseSchema = t.Object({
  DeviceFleetSummaries: t.Intersect([DeviceFleetSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMaxResultsSchema = t.Integer({ maximum: 100 })

export const ListDeviceFleetsSortBySchema = t.UnionEnum(
  ['NAME', 'CREATION_TIME', 'LAST_MODIFIED_TIME'],
  { default: undefined },
)

export const ListDeviceFleetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListDeviceFleetsSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListDeviceFleetsRequest' },
)

export const EdgeModelSummarySchema = t.Object(
  {
    ModelName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelVersion: t.Intersect([EdgeVersionSchema, t.Unknown()]),
  },
  { description: 'Summary of model on edge device.' },
)

export const EdgeModelSummariesSchema = t.Array(EdgeModelSummarySchema)

export const DeviceSummarySchema = t.Object(
  {
    DeviceName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DeviceDescriptionSchema, t.Unknown()])),
    DeviceFleetName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    IotThingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    RegistrationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestHeartbeat: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Models: t.Optional(t.Intersect([EdgeModelSummariesSchema, t.Unknown()])),
    AgentVersion: t.Optional(t.Intersect([EdgeVersionSchema, t.Unknown()])),
  },
  { description: 'Summary of the device.' },
)

export const DeviceSummariesSchema = t.Array(DeviceSummarySchema)

export const ListDevicesResponseSchema = t.Object({
  DeviceSummaries: t.Intersect([DeviceSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDevicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    LatestHeartbeatAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModelName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DeviceFleetName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
  },
  { title: 'ListDevicesRequest' },
)

export const DomainDetailsSchema = t.Object(
  {
    DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
    DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
  },
  { description: "The domain's details." },
)

export const DomainListSchema = t.Array(DomainDetailsSchema)

export const ListDomainsResponseSchema = t.Object({
  Domains: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDomainsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDomainsRequest' },
)

export const EdgeDeploymentPlanSummarySchema = t.Object(
  {
    EdgeDeploymentPlanArn: t.Intersect([EdgeDeploymentPlanArnSchema, t.Unknown()]),
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    EdgeDeploymentSuccess: t.Intersect([IntegerSchema, t.Unknown()]),
    EdgeDeploymentPending: t.Intersect([IntegerSchema, t.Unknown()]),
    EdgeDeploymentFailed: t.Intersect([IntegerSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information summarizing an edge deployment plan.' },
)

export const EdgeDeploymentPlanSummariesSchema = t.Array(EdgeDeploymentPlanSummarySchema)

export const ListEdgeDeploymentPlansResponseSchema = t.Object({
  EdgeDeploymentPlanSummaries: t.Intersect([EdgeDeploymentPlanSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEdgeDeploymentPlansSortBySchema = t.UnionEnum(
  ['NAME', 'DEVICE_FLEET_NAME', 'CREATION_TIME', 'LAST_MODIFIED_TIME'],
  { default: undefined },
)

export const ListEdgeDeploymentPlansRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    DeviceFleetNameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListEdgeDeploymentPlansSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListEdgeDeploymentPlansRequest' },
)

export const EdgePackagingJobSummarySchema = t.Object(
  {
    EdgePackagingJobArn: t.Intersect([EdgePackagingJobArnSchema, t.Unknown()]),
    EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    EdgePackagingJobStatus: t.Intersect([EdgePackagingJobStatusSchema, t.Unknown()]),
    CompilationJobName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([EdgeVersionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary of edge packaging job.' },
)

export const EdgePackagingJobSummariesSchema = t.Array(EdgePackagingJobSummarySchema)

export const ListEdgePackagingJobsResponseSchema = t.Object({
  EdgePackagingJobSummaries: t.Intersect([EdgePackagingJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEdgePackagingJobsSortBySchema = t.UnionEnum(
  ['NAME', 'MODEL_NAME', 'CREATION_TIME', 'LAST_MODIFIED_TIME', 'STATUS'],
  { default: undefined },
)

export const ListEdgePackagingJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    ModelNameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([EdgePackagingJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListEdgePackagingJobsSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListEdgePackagingJobsRequest' },
)

export const EndpointConfigSummarySchema = t.Object(
  {
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    EndpointConfigArn: t.Intersect([EndpointConfigArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Provides summary information for an endpoint configuration.' },
)

export const EndpointConfigSummaryListSchema = t.Array(EndpointConfigSummarySchema)

export const PaginationTokenSchema = t.String({ pattern: '.*', maxLength: 8192 })

export const ListEndpointConfigsOutputSchema = t.Object({
  EndpointConfigs: t.Intersect([EndpointConfigSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const EndpointConfigSortKeySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const OrderKeySchema = t.UnionEnum(['Ascending', 'Descending'], { default: undefined })

export const EndpointConfigNameContainsSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  maxLength: 63,
})

export const ListEndpointConfigsInputSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([EndpointConfigSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([OrderKeySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([EndpointConfigNameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListEndpointConfigsInput' },
)

export const EndpointSummarySchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndpointStatus: t.Intersect([EndpointStatusSchema, t.Unknown()]),
  },
  { description: 'Provides summary information for an endpoint.' },
)

export const EndpointSummaryListSchema = t.Array(EndpointSummarySchema)

export const ListEndpointsOutputSchema = t.Object({
  Endpoints: t.Intersect([EndpointSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const EndpointSortKeySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const EndpointNameContainsSchema = t.String({ pattern: '[a-zA-Z0-9-]+', maxLength: 63 })

export const ListEndpointsInputSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([EndpointSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([OrderKeySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([EndpointNameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
  },
  { title: 'ListEndpointsInput' },
)

export const ExperimentSummarySchema = t.Object(
  {
    ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    ExperimentSource: t.Optional(ExperimentSourceSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A summary of the properties of an experiment. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeExperiment.html">DescribeExperiment</a> API and provide the <code>ExperimentName</code>.',
  },
)

export const ExperimentSummariesSchema = t.Array(ExperimentSummarySchema)

export const ListExperimentsResponseSchema = t.Object({
  ExperimentSummaries: t.Optional(t.Intersect([ExperimentSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortExperimentsBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListExperimentsRequestSchema = t.Object(
  {
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortExperimentsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListExperimentsRequest' },
)

export const FeatureGroupSummarySchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    FeatureGroupArn: t.Intersect([FeatureGroupArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FeatureGroupStatus: t.Optional(t.Intersect([FeatureGroupStatusSchema, t.Unknown()])),
    OfflineStoreStatus: t.Optional(t.Intersect([OfflineStoreStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The name, Arn, <code>CreationTime</code>, <code>FeatureGroup</code> values, <code>LastUpdatedTime</code> and <code>EnableOnlineStorage</code> status of a <code>FeatureGroup</code>.',
  },
)

export const FeatureGroupSummariesSchema = t.Array(FeatureGroupSummarySchema)

export const ListFeatureGroupsResponseSchema = t.Object({
  FeatureGroupSummaries: t.Intersect([FeatureGroupSummariesSchema, t.Unknown()]),
  NextToken: t.Intersect([NextTokenSchema, t.Unknown()]),
})

export const FeatureGroupNameContainsSchema = t.String({ minLength: 1, maxLength: 64 })

export const FeatureGroupSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const FeatureGroupSortBySchema = t.UnionEnum(
  ['Name', 'FeatureGroupStatus', 'OfflineStoreStatus', 'CreationTime'],
  { default: undefined },
)

export const FeatureGroupMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListFeatureGroupsRequestSchema = t.Object(
  {
    NameContains: t.Optional(t.Intersect([FeatureGroupNameContainsSchema, t.Unknown()])),
    FeatureGroupStatusEquals: t.Optional(t.Intersect([FeatureGroupStatusSchema, t.Unknown()])),
    OfflineStoreStatusEquals: t.Optional(t.Intersect([OfflineStoreStatusValueSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([FeatureGroupSortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([FeatureGroupSortBySchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([FeatureGroupMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListFeatureGroupsRequest' },
)

export const FlowDefinitionSummarySchema = t.Object(
  {
    FlowDefinitionName: t.Intersect([FlowDefinitionNameSchema, t.Unknown()]),
    FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
    FlowDefinitionStatus: t.Intersect([FlowDefinitionStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about the flow definition.' },
)

export const FlowDefinitionSummariesSchema = t.Array(FlowDefinitionSummarySchema)

export const ListFlowDefinitionsResponseSchema = t.Object({
  FlowDefinitionSummaries: t.Intersect([FlowDefinitionSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListFlowDefinitionsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFlowDefinitionsRequest' },
)

export const HubContentInfoSchema = t.Object(
  {
    HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
    HubContentArn: t.Intersect([HubContentArnSchema, t.Unknown()]),
    HubContentVersion: t.Intersect([HubContentVersionSchema, t.Unknown()]),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    DocumentSchemaVersion: t.Intersect([DocumentSchemaVersionSchema, t.Unknown()]),
    HubContentDisplayName: t.Optional(t.Intersect([HubContentDisplayNameSchema, t.Unknown()])),
    HubContentDescription: t.Optional(t.Intersect([HubContentDescriptionSchema, t.Unknown()])),
    HubContentSearchKeywords: t.Optional(
      t.Intersect([HubContentSearchKeywordListSchema, t.Unknown()]),
    ),
    HubContentStatus: t.Intersect([HubContentStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Information about hub content.' },
)

export const HubContentInfoListSchema = t.Array(HubContentInfoSchema)

export const ListHubContentVersionsResponseSchema = t.Object({
  HubContentSummaries: t.Intersect([HubContentInfoListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HubContentSortBySchema = t.UnionEnum(
  ['HubContentName', 'CreationTime', 'HubContentStatus'],
  { default: undefined },
)

export const ListHubContentVersionsRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    HubContentName: t.Intersect([HubContentNameSchema, t.Unknown()]),
    MinVersion: t.Optional(t.Intersect([HubContentVersionSchema, t.Unknown()])),
    MaxSchemaVersion: t.Optional(t.Intersect([DocumentSchemaVersionSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([HubContentSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListHubContentVersionsRequest' },
)

export const ListHubContentsResponseSchema = t.Object({
  HubContentSummaries: t.Intersect([HubContentInfoListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListHubContentsRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubContentType: t.Intersect([HubContentTypeSchema, t.Unknown()]),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    MaxSchemaVersion: t.Optional(t.Intersect([DocumentSchemaVersionSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([HubContentSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListHubContentsRequest' },
)

export const HubInfoSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
    HubDisplayName: t.Optional(t.Intersect([HubDisplayNameSchema, t.Unknown()])),
    HubDescription: t.Optional(t.Intersect([HubDescriptionSchema, t.Unknown()])),
    HubSearchKeywords: t.Optional(t.Intersect([HubSearchKeywordListSchema, t.Unknown()])),
    HubStatus: t.Intersect([HubStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Information about a hub.' },
)

export const HubInfoListSchema = t.Array(HubInfoSchema)

export const ListHubsResponseSchema = t.Object({
  HubSummaries: t.Intersect([HubInfoListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HubSortBySchema = t.UnionEnum(
  ['HubName', 'CreationTime', 'HubStatus', 'AccountIdOwner'],
  { default: undefined },
)

export const ListHubsRequestSchema = t.Object(
  {
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([HubSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListHubsRequest' },
)

export const HumanTaskUiSummarySchema = t.Object(
  {
    HumanTaskUiName: t.Intersect([HumanTaskUiNameSchema, t.Unknown()]),
    HumanTaskUiArn: t.Intersect([HumanTaskUiArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Container for human task user interface information.' },
)

export const HumanTaskUiSummariesSchema = t.Array(HumanTaskUiSummarySchema)

export const ListHumanTaskUisResponseSchema = t.Object({
  HumanTaskUiSummaries: t.Intersect([HumanTaskUiSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListHumanTaskUisRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListHumanTaskUisRequest' },
)

export const HyperParameterTuningJobSummarySchema = t.Object(
  {
    HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
    HyperParameterTuningJobArn: t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()]),
    HyperParameterTuningJobStatus: t.Intersect([HyperParameterTuningJobStatusSchema, t.Unknown()]),
    Strategy: t.Intersect([HyperParameterTuningJobStrategyTypeSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    HyperParameterTuningEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingJobStatusCounters: t.Intersect([TrainingJobStatusCountersSchema, t.Unknown()]),
    ObjectiveStatusCounters: t.Intersect([ObjectiveStatusCountersSchema, t.Unknown()]),
    ResourceLimits: t.Optional(t.Intersect([ResourceLimitsSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about a hyperparameter tuning job.' },
)

export const HyperParameterTuningJobSummariesSchema = t.Array(HyperParameterTuningJobSummarySchema)

export const ListHyperParameterTuningJobsResponseSchema = t.Object({
  HyperParameterTuningJobSummaries: t.Intersect([
    HyperParameterTuningJobSummariesSchema,
    t.Unknown(),
  ]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HyperParameterTuningJobSortByOptionsSchema = t.UnionEnum(
  ['Name', 'Status', 'CreationTime'],
  { default: undefined },
)

export const ListHyperParameterTuningJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([HyperParameterTuningJobSortByOptionsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([HyperParameterTuningJobStatusSchema, t.Unknown()])),
  },
  { title: 'ListHyperParameterTuningJobsRequest' },
)

export const ImageVersionSchema = t.Object(
  {
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    ImageArn: t.Intersect([ImageArnSchema, t.Unknown()]),
    ImageVersionArn: t.Intersect([ImageVersionArnSchema, t.Unknown()]),
    ImageVersionStatus: t.Intersect([ImageVersionStatusSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Version: t.Intersect([ImageVersionNumberSchema, t.Unknown()]),
  },
  {
    description:
      'A version of a SageMaker <code>Image</code>. A version represents an existing container image.',
  },
)

export const ImageVersionsSchema = t.Array(ImageVersionSchema)

export const ListImageVersionsResponseSchema = t.Object({
  ImageVersions: t.Optional(t.Intersect([ImageVersionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ImageVersionSortBySchema = t.UnionEnum(
  ['CREATION_TIME', 'LAST_MODIFIED_TIME', 'VERSION'],
  { default: undefined },
)

export const ImageVersionSortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], {
  default: undefined,
})

export const ListImageVersionsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ImageVersionSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ImageVersionSortOrderSchema, t.Unknown()])),
  },
  { title: 'ListImageVersionsRequest' },
)

export const ImageSchema = t.Object(
  {
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ImageDescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ImageDisplayNameSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    ImageArn: t.Intersect([ImageArnSchema, t.Unknown()]),
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    ImageStatus: t.Intersect([ImageStatusSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'A SageMaker image. A SageMaker image represents a set of container images that are derived from a common base container image. Each of these container images is represented by a SageMaker <code>ImageVersion</code>.',
  },
)

export const ImagesSchema = t.Array(ImageSchema)

export const ListImagesResponseSchema = t.Object({
  Images: t.Optional(t.Intersect([ImagesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ImageNameContainsSchema = t.String({ pattern: '^[a-zA-Z0-9\\-.]+$', maxLength: 63 })

export const ImageSortBySchema = t.UnionEnum(
  ['CREATION_TIME', 'LAST_MODIFIED_TIME', 'IMAGE_NAME'],
  { default: undefined },
)

export const ImageSortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListImagesRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([ImageNameContainsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ImageSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ImageSortOrderSchema, t.Unknown()])),
  },
  { title: 'ListImagesRequest' },
)

export const InferenceExperimentSummarySchema = t.Object(
  {
    Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]),
    Type: t.Intersect([InferenceExperimentTypeSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([InferenceExperimentScheduleSchema, t.Unknown()])),
    Status: t.Intersect([InferenceExperimentStatusSchema, t.Unknown()]),
    StatusReason: t.Optional(t.Intersect([InferenceExperimentStatusReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([InferenceExperimentDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    CompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Lists a summary of properties of an inference experiment.' },
)

export const InferenceExperimentListSchema = t.Array(InferenceExperimentSummarySchema)

export const ListInferenceExperimentsResponseSchema = t.Object({
  InferenceExperiments: t.Optional(t.Intersect([InferenceExperimentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortInferenceExperimentsBySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const ListInferenceExperimentsRequestSchema = t.Object(
  {
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([InferenceExperimentTypeSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([InferenceExperimentStatusSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortInferenceExperimentsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListInferenceExperimentsRequest' },
)

export const RecommendationStepTypeSchema = t.Literal('BENCHMARK')

export const RecommendationFailureReasonSchema = t.String()

export const RecommendationJobInferenceBenchmarkSchema = t.Object(
  {
    Metrics: t.Optional(RecommendationMetricsSchema),
    EndpointConfiguration: t.Optional(EndpointOutputConfigurationSchema),
    ModelConfiguration: ModelConfigurationSchema,
    FailureReason: t.Optional(t.Intersect([RecommendationFailureReasonSchema, t.Unknown()])),
    EndpointMetrics: t.Optional(InferenceMetricsSchema),
  },
  { description: 'The details for a specific benchmark from an Inference Recommender job.' },
)

export const InferenceRecommendationsJobStepSchema = t.Object(
  {
    StepType: t.Intersect([RecommendationStepTypeSchema, t.Unknown()]),
    JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]),
    Status: t.Intersect([RecommendationJobStatusSchema, t.Unknown()]),
    InferenceBenchmark: t.Optional(
      t.Intersect([RecommendationJobInferenceBenchmarkSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A returned array object for the <code>Steps</code> response field in the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListInferenceRecommendationsJobSteps.html">ListInferenceRecommendationsJobSteps</a> API command.',
  },
)

export const InferenceRecommendationsJobStepsSchema = t.Array(InferenceRecommendationsJobStepSchema)

export const ListInferenceRecommendationsJobStepsResponseSchema = t.Object({
  Steps: t.Optional(t.Intersect([InferenceRecommendationsJobStepsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListInferenceRecommendationsJobStepsRequestSchema = t.Object(
  {
    JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([RecommendationJobStatusSchema, t.Unknown()])),
    StepType: t.Optional(t.Intersect([RecommendationStepTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListInferenceRecommendationsJobStepsRequest' },
)

export const InferenceRecommendationsJobSchema = t.Object(
  {
    JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]),
    JobDescription: t.Intersect([RecommendationJobDescriptionSchema, t.Unknown()]),
    JobType: t.Intersect([RecommendationJobTypeSchema, t.Unknown()]),
    JobArn: t.Intersect([RecommendationJobArnSchema, t.Unknown()]),
    Status: t.Intersect([RecommendationJobStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    CompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([LastModifiedTimeSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  { description: 'A structure that contains a list of recommendation jobs.' },
)

export const InferenceRecommendationsJobsSchema = t.Array(InferenceRecommendationsJobSchema)

export const ListInferenceRecommendationsJobsResponseSchema = t.Object({
  InferenceRecommendationsJobs: t.Intersect([InferenceRecommendationsJobsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListInferenceRecommendationsJobsSortBySchema = t.UnionEnum(
  ['Name', 'CreationTime', 'Status'],
  { default: undefined },
)

export const ListInferenceRecommendationsJobsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([RecommendationJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListInferenceRecommendationsJobsSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListInferenceRecommendationsJobsRequest' },
)

export const LabelingJobSummarySchema = t.Object(
  {
    LabelingJobName: t.Intersect([LabelingJobNameSchema, t.Unknown()]),
    LabelingJobArn: t.Intersect([LabelingJobArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LabelingJobStatus: t.Intersect([LabelingJobStatusSchema, t.Unknown()]),
    LabelCounters: t.Intersect([LabelCountersSchema, t.Unknown()]),
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    PreHumanTaskLambdaArn: t.Intersect([LambdaFunctionArnSchema, t.Unknown()]),
    AnnotationConsolidationLambdaArn: t.Optional(
      t.Intersect([LambdaFunctionArnSchema, t.Unknown()]),
    ),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    LabelingJobOutput: t.Optional(t.Intersect([LabelingJobOutputSchema, t.Unknown()])),
    InputConfig: t.Optional(t.Intersect([LabelingJobInputConfigSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about a labeling job.' },
)

export const LabelingJobSummaryListSchema = t.Array(LabelingJobSummarySchema)

export const ListLabelingJobsResponseSchema = t.Object({
  LabelingJobSummaryList: t.Optional(t.Intersect([LabelingJobSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortBySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], { default: undefined })

export const ListLabelingJobsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([LabelingJobStatusSchema, t.Unknown()])),
  },
  { title: 'ListLabelingJobsRequest' },
)

export const AccountIdSchema = t.String({ pattern: '^\\d+$' })

export const LabelCountersForWorkteamSchema = t.Object(
  {
    HumanLabeled: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    PendingHuman: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([LabelCounterSchema, t.Unknown()])),
  },
  { description: 'Provides counts for human-labeled tasks in the labeling job.' },
)

export const LabelingJobForWorkteamSummarySchema = t.Object(
  {
    LabelingJobName: t.Optional(t.Intersect([LabelingJobNameSchema, t.Unknown()])),
    JobReferenceCode: t.Intersect([JobReferenceCodeSchema, t.Unknown()]),
    WorkRequesterAccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LabelCounters: t.Optional(t.Intersect([LabelCountersForWorkteamSchema, t.Unknown()])),
    NumberOfHumanWorkersPerDataObject: t.Optional(
      t.Intersect([NumberOfHumanWorkersPerDataObjectSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides summary information for a work team.' },
)

export const LabelingJobForWorkteamSummaryListSchema = t.Array(LabelingJobForWorkteamSummarySchema)

export const ListLabelingJobsForWorkteamResponseSchema = t.Object({
  LabelingJobSummaryList: t.Intersect([LabelingJobForWorkteamSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobReferenceCodeContainsSchema = t.String({
  pattern: '.+',
  minLength: 1,
  maxLength: 255,
})

export const ListLabelingJobsForWorkteamSortByOptionsSchema = t.Literal('CreationTime')

export const ListLabelingJobsForWorkteamRequestSchema = t.Object(
  {
    WorkteamArn: t.Intersect([WorkteamArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    JobReferenceCodeContains: t.Optional(
      t.Intersect([JobReferenceCodeContainsSchema, t.Unknown()]),
    ),
    SortBy: t.Optional(t.Intersect([ListLabelingJobsForWorkteamSortByOptionsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListLabelingJobsForWorkteamRequest' },
)

export const LineageGroupSummarySchema = t.Object(
  {
    LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
    LineageGroupName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Lists a summary of the properties of a lineage group. A lineage group provides a group of shareable lineage entity resources.',
  },
)

export const LineageGroupSummariesSchema = t.Array(LineageGroupSummarySchema)

export const ListLineageGroupsResponseSchema = t.Object({
  LineageGroupSummaries: t.Optional(t.Intersect([LineageGroupSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortLineageGroupsBySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const ListLineageGroupsRequestSchema = t.Object(
  {
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortLineageGroupsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListLineageGroupsRequest' },
)

export const ListModelBiasJobDefinitionsResponseSchema = t.Object({
  JobDefinitionSummaries: t.Intersect([MonitoringJobDefinitionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListModelBiasJobDefinitionsRequestSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringJobDefinitionSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListModelBiasJobDefinitionsRequest' },
)

export const ModelCardExportJobSummarySchema = t.Object(
  {
    ModelCardExportJobName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardExportJobArn: t.Intersect([ModelCardExportJobArnSchema, t.Unknown()]),
    Status: t.Intersect([ModelCardExportJobStatusSchema, t.Unknown()]),
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardVersion: t.Intersect([IntegerSchema, t.Unknown()]),
    CreatedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'The summary of the Amazon SageMaker Model Card export job.' },
)

export const ModelCardExportJobSummaryListSchema = t.Array(ModelCardExportJobSummarySchema)

export const ListModelCardExportJobsResponseSchema = t.Object({
  ModelCardExportJobSummaries: t.Intersect([ModelCardExportJobSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelCardExportJobSortBySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  description: 'Attribute by which to sort returned export jobs.',
  default: undefined,
})

export const ModelCardExportJobSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const ListModelCardExportJobsRequestSchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModelCardExportJobNameContains: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([ModelCardExportJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ModelCardExportJobSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ModelCardExportJobSortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListModelCardExportJobsRequest' },
)

export const ModelCardVersionSummarySchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardArn: t.Intersect([ModelCardArnSchema, t.Unknown()]),
    ModelCardStatus: t.Intersect([ModelCardStatusSchema, t.Unknown()]),
    ModelCardVersion: t.Intersect([IntegerSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of a specific version of the model card.' },
)

export const ModelCardVersionSummaryListSchema = t.Array(ModelCardVersionSummarySchema)

export const ListModelCardVersionsResponseSchema = t.Object({
  ModelCardVersionSummaryList: t.Intersect([ModelCardVersionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelCardVersionSortBySchema = t.Literal('Version')

export const ModelCardSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const ListModelCardVersionsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardStatus: t.Optional(t.Intersect([ModelCardStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ModelCardVersionSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ModelCardSortOrderSchema, t.Unknown()])),
  },
  { title: 'ListModelCardVersionsRequest' },
)

export const ModelCardSummarySchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelCardArn: t.Intersect([ModelCardArnSchema, t.Unknown()]),
    ModelCardStatus: t.Intersect([ModelCardStatusSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of the model card.' },
)

export const ModelCardSummaryListSchema = t.Array(ModelCardSummarySchema)

export const ListModelCardsResponseSchema = t.Object({
  ModelCardSummaries: t.Intersect([ModelCardSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelCardSortBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListModelCardsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelCardStatus: t.Optional(t.Intersect([ModelCardStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ModelCardSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ModelCardSortOrderSchema, t.Unknown()])),
  },
  { title: 'ListModelCardsRequest' },
)

export const ListModelExplainabilityJobDefinitionsResponseSchema = t.Object({
  JobDefinitionSummaries: t.Intersect([MonitoringJobDefinitionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListModelExplainabilityJobDefinitionsRequestSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringJobDefinitionSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListModelExplainabilityJobDefinitionsRequest' },
)

export const ModelMetadataSummarySchema = t.Object(
  {
    Domain: t.Intersect([StringSchema, t.Unknown()]),
    Framework: t.Intersect([StringSchema, t.Unknown()]),
    Task: t.Intersect([StringSchema, t.Unknown()]),
    Model: t.Intersect([StringSchema, t.Unknown()]),
    FrameworkVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A summary of the model metadata.' },
)

export const ModelMetadataSummariesSchema = t.Array(ModelMetadataSummarySchema)

export const ListModelMetadataResponseSchema = t.Object({
  ModelMetadataSummaries: t.Intersect([ModelMetadataSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelMetadataFilterTypeSchema = t.UnionEnum(
  ['Domain', 'Framework', 'Task', 'FrameworkVersion'],
  { default: undefined },
)

export const ModelMetadataFilterSchema = t.Object(
  {
    Name: t.Intersect([ModelMetadataFilterTypeSchema, t.Unknown()]),
    Value: t.Intersect([String256Schema, t.Unknown()]),
  },
  {
    description:
      'Part of the search expression. You can specify the name and value (domain, task, framework, framework version, task, and model).',
  },
)

export const ModelMetadataFiltersSchema = t.Array(ModelMetadataFilterSchema, {
  minItems: 1,
  maxItems: 4,
})

export const ModelMetadataSearchExpressionSchema = t.Object(
  { Filters: t.Optional(t.Intersect([ModelMetadataFiltersSchema, t.Unknown()])) },
  {
    description:
      "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results",
  },
)

export const ListModelMetadataRequestSchema = t.Object(
  {
    SearchExpression: t.Optional(t.Intersect([ModelMetadataSearchExpressionSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListModelMetadataRequest' },
)

export const ModelPackageGroupSummarySchema = t.Object(
  {
    ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelPackageGroupArn: t.Intersect([ModelPackageGroupArnSchema, t.Unknown()]),
    ModelPackageGroupDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    ModelPackageGroupStatus: t.Intersect([ModelPackageGroupStatusSchema, t.Unknown()]),
  },
  { description: 'Summary information about a model group.' },
)

export const ModelPackageGroupSummaryListSchema = t.Array(ModelPackageGroupSummarySchema)

export const ListModelPackageGroupsOutputSchema = t.Object({
  ModelPackageGroupSummaryList: t.Intersect([ModelPackageGroupSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelPackageGroupSortBySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const ListModelPackageGroupsInputSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ModelPackageGroupSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListModelPackageGroupsInput' },
)

export const ModelPackageSummarySchema = t.Object(
  {
    ModelPackageName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ModelPackageGroupName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelPackageVersion: t.Optional(t.Intersect([ModelPackageVersionSchema, t.Unknown()])),
    ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
    ModelPackageDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    ModelPackageStatus: t.Intersect([ModelPackageStatusSchema, t.Unknown()]),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about a model package.' },
)

export const ModelPackageSummaryListSchema = t.Array(ModelPackageSummarySchema)

export const ListModelPackagesOutputSchema = t.Object({
  ModelPackageSummaryList: t.Intersect([ModelPackageSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ModelPackageTypeSchema = t.UnionEnum(['Versioned', 'Unversioned', 'Both'], {
  default: undefined,
})

export const ModelPackageSortBySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const ListModelPackagesInputSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
    ModelPackageGroupName: t.Optional(t.Intersect([ArnOrNameSchema, t.Unknown()])),
    ModelPackageType: t.Optional(t.Intersect([ModelPackageTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ModelPackageSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListModelPackagesInput' },
)

export const ListModelQualityJobDefinitionsResponseSchema = t.Object({
  JobDefinitionSummaries: t.Intersect([MonitoringJobDefinitionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListModelQualityJobDefinitionsRequestSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringJobDefinitionSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListModelQualityJobDefinitionsRequest' },
)

export const ModelSummarySchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    ModelArn: t.Intersect([ModelArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Provides summary information about a model.' },
)

export const ModelSummaryListSchema = t.Array(ModelSummarySchema)

export const ListModelsOutputSchema = t.Object({
  Models: t.Intersect([ModelSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ModelSortKeySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ModelNameContainsSchema = t.String({ pattern: '[a-zA-Z0-9-]+', maxLength: 63 })

export const ListModelsInputSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([ModelSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([OrderKeySchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([ModelNameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListModelsInput' },
)

export const MonitoringAlertNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$',
  minLength: 1,
  maxLength: 63,
})

export const MonitoringAlertStatusSchema = t.UnionEnum(['InAlert', 'OK'], { default: undefined })

export const MonitoringAlertHistorySummarySchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    MonitoringAlertName: t.Intersect([MonitoringAlertNameSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    AlertStatus: t.Intersect([MonitoringAlertStatusSchema, t.Unknown()]),
  },
  { description: "Provides summary information of an alert's history." },
)

export const MonitoringAlertHistoryListSchema = t.Array(MonitoringAlertHistorySummarySchema)

export const ListMonitoringAlertHistoryResponseSchema = t.Object({
  MonitoringAlertHistory: t.Optional(t.Intersect([MonitoringAlertHistoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitoringAlertHistorySortKeySchema = t.UnionEnum(['CreationTime', 'Status'], {
  default: undefined,
})

export const ListMonitoringAlertHistoryRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Optional(t.Intersect([MonitoringScheduleNameSchema, t.Unknown()])),
    MonitoringAlertName: t.Optional(t.Intersect([MonitoringAlertNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringAlertHistorySortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([MonitoringAlertStatusSchema, t.Unknown()])),
  },
  { title: 'ListMonitoringAlertHistoryRequest' },
)

export const MonitoringDatapointsToAlertSchema = t.Integer({ minimum: 1, maximum: 100 })

export const MonitoringEvaluationPeriodSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ModelDashboardIndicatorActionSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'An alert action taken to light up an icon on the Amazon SageMaker Model Dashboard when an alert goes into <code>InAlert</code> status.',
  },
)

export const MonitoringAlertActionsSchema = t.Object(
  {
    ModelDashboardIndicator: t.Optional(
      t.Intersect([ModelDashboardIndicatorActionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A list of alert actions taken in response to an alert going into <code>InAlert</code> status.',
  },
)

export const MonitoringAlertSummarySchema = t.Object(
  {
    MonitoringAlertName: t.Intersect([MonitoringAlertNameSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    AlertStatus: t.Intersect([MonitoringAlertStatusSchema, t.Unknown()]),
    DatapointsToAlert: t.Intersect([MonitoringDatapointsToAlertSchema, t.Unknown()]),
    EvaluationPeriod: t.Intersect([MonitoringEvaluationPeriodSchema, t.Unknown()]),
    Actions: t.Intersect([MonitoringAlertActionsSchema, t.Unknown()]),
  },
  { description: 'Provides summary information about a monitor alert.' },
)

export const MonitoringAlertSummaryListSchema = t.Array(MonitoringAlertSummarySchema, {
  minItems: 1,
  maxItems: 100,
})

export const ListMonitoringAlertsResponseSchema = t.Object({
  MonitoringAlertSummaries: t.Optional(
    t.Intersect([MonitoringAlertSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMonitoringAlertsRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMonitoringAlertsRequest' },
)

export const MonitoringExecutionSummaryListSchema = t.Array(MonitoringExecutionSummarySchema)

export const ListMonitoringExecutionsResponseSchema = t.Object({
  MonitoringExecutionSummaries: t.Intersect([MonitoringExecutionSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitoringExecutionSortKeySchema = t.UnionEnum(
  ['CreationTime', 'ScheduledTime', 'Status'],
  { default: undefined },
)

export const ListMonitoringExecutionsRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Optional(t.Intersect([MonitoringScheduleNameSchema, t.Unknown()])),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringExecutionSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    ScheduledTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ScheduledTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    MonitoringJobDefinitionName: t.Optional(
      t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ),
    MonitoringTypeEquals: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  },
  { title: 'ListMonitoringExecutionsRequest' },
)

export const MonitoringScheduleSummarySchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    MonitoringScheduleArn: t.Intersect([MonitoringScheduleArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    MonitoringScheduleStatus: t.Intersect([ScheduleStatusSchema, t.Unknown()]),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    MonitoringJobDefinitionName: t.Optional(
      t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ),
    MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  },
  { description: 'Summarizes the monitoring schedule.' },
)

export const MonitoringScheduleSummaryListSchema = t.Array(MonitoringScheduleSummarySchema)

export const ListMonitoringSchedulesResponseSchema = t.Object({
  MonitoringScheduleSummaries: t.Intersect([MonitoringScheduleSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MonitoringScheduleSortKeySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const ListMonitoringSchedulesRequestSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([MonitoringScheduleSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([ScheduleStatusSchema, t.Unknown()])),
    MonitoringJobDefinitionName: t.Optional(
      t.Intersect([MonitoringJobDefinitionNameSchema, t.Unknown()]),
    ),
    MonitoringTypeEquals: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
  },
  { title: 'ListMonitoringSchedulesRequest' },
)

export const NotebookInstanceLifecycleConfigSummarySchema = t.Object(
  {
    NotebookInstanceLifecycleConfigName: t.Intersect([
      NotebookInstanceLifecycleConfigNameSchema,
      t.Unknown(),
    ]),
    NotebookInstanceLifecycleConfigArn: t.Intersect([
      NotebookInstanceLifecycleConfigArnSchema,
      t.Unknown(),
    ]),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of a notebook instance lifecycle configuration.' },
)

export const NotebookInstanceLifecycleConfigSummaryListSchema = t.Array(
  NotebookInstanceLifecycleConfigSummarySchema,
)

export const ListNotebookInstanceLifecycleConfigsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  NotebookInstanceLifecycleConfigs: t.Optional(
    t.Intersect([NotebookInstanceLifecycleConfigSummaryListSchema, t.Unknown()]),
  ),
})

export const NotebookInstanceLifecycleConfigSortKeySchema = t.UnionEnum(
  ['Name', 'CreationTime', 'LastModifiedTime'],
  { default: undefined },
)

export const NotebookInstanceLifecycleConfigSortOrderSchema = t.UnionEnum(
  ['Ascending', 'Descending'],
  { default: undefined },
)

export const NotebookInstanceLifecycleConfigNameContainsSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  maxLength: 63,
})

export const ListNotebookInstanceLifecycleConfigsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigSortOrderSchema, t.Unknown()]),
    ),
    NameContains: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigNameContainsSchema, t.Unknown()]),
    ),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  },
  { title: 'ListNotebookInstanceLifecycleConfigsInput' },
)

export const NotebookInstanceSummarySchema = t.Object(
  {
    NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]),
    NotebookInstanceArn: t.Intersect([NotebookInstanceArnSchema, t.Unknown()]),
    NotebookInstanceStatus: t.Optional(t.Intersect([NotebookInstanceStatusSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([NotebookInstanceUrlSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    NotebookInstanceLifecycleConfigName: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
    ),
    DefaultCodeRepository: t.Optional(t.Intersect([CodeRepositoryNameOrUrlSchema, t.Unknown()])),
    AdditionalCodeRepositories: t.Optional(
      t.Intersect([AdditionalCodeRepositoryNamesOrUrlsSchema, t.Unknown()]),
    ),
  },
  { description: 'Provides summary information for an SageMaker notebook instance.' },
)

export const NotebookInstanceSummaryListSchema = t.Array(NotebookInstanceSummarySchema)

export const ListNotebookInstancesOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  NotebookInstances: t.Optional(t.Intersect([NotebookInstanceSummaryListSchema, t.Unknown()])),
})

export const NotebookInstanceSortKeySchema = t.UnionEnum(['Name', 'CreationTime', 'Status'], {
  default: undefined,
})

export const NotebookInstanceSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const NotebookInstanceNameContainsSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  maxLength: 63,
})

export const CodeRepositoryContainsSchema = t.String({ pattern: '[a-zA-Z0-9-]+', maxLength: 1024 })

export const ListNotebookInstancesInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([NotebookInstanceSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([NotebookInstanceSortOrderSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NotebookInstanceNameContainsSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([NotebookInstanceStatusSchema, t.Unknown()])),
    NotebookInstanceLifecycleConfigNameContains: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
    ),
    DefaultCodeRepositoryContains: t.Optional(
      t.Intersect([CodeRepositoryContainsSchema, t.Unknown()]),
    ),
    AdditionalCodeRepositoryEquals: t.Optional(
      t.Intersect([CodeRepositoryNameOrUrlSchema, t.Unknown()]),
    ),
  },
  { title: 'ListNotebookInstancesInput' },
)

export const StepNameSchema = t.String({ pattern: '^[A-Za-z0-9\\-_]*$', maxLength: 64 })

export const StepDisplayNameSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 256 })

export const StepDescriptionSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 3072 })

export const StepStatusSchema = t.UnionEnum(
  ['Starting', 'Executing', 'Stopping', 'Stopped', 'Failed', 'Succeeded'],
  { default: undefined },
)

export const CacheHitResultSchema = t.Object(
  {
    SourcePipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
  },
  { description: 'Details on the cache hit of a pipeline execution step.' },
)

export const IntegerValueSchema = t.Integer({ maximum: 9007199254740991 })

export const TrainingJobStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([TrainingJobArnSchema, t.Unknown()])) },
  { description: 'Metadata for a training job step.' },
)

export const ProcessingJobStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([ProcessingJobArnSchema, t.Unknown()])) },
  { description: 'Metadata for a processing job step.' },
)

export const TransformJobStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([TransformJobArnSchema, t.Unknown()])) },
  { description: 'Metadata for a transform job step.' },
)

export const TuningJobStepMetaDataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()])) },
  { description: 'Metadata for a tuning step.' },
)

export const ModelStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([String256Schema, t.Unknown()])) },
  { description: 'Metadata for Model steps.' },
)

export const RegisterModelStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([String256Schema, t.Unknown()])) },
  { description: 'Metadata for a register model job step.' },
)

export const ConditionOutcomeSchema = t.UnionEnum(['True', 'False'], { default: undefined })

export const ConditionStepMetadataSchema = t.Object(
  { Outcome: t.Optional(t.Intersect([ConditionOutcomeSchema, t.Unknown()])) },
  { description: 'Metadata for a Condition step.' },
)

export const CallbackTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9]+$',
  minLength: 10,
  maxLength: 10,
})

export const OutputParameterSchema = t.Object(
  {
    Name: t.Intersect([String256Schema, t.Unknown()]),
    Value: t.Intersect([String1024Schema, t.Unknown()]),
  },
  { description: 'An output parameter of a pipeline step.' },
)

export const OutputParameterListSchema = t.Array(OutputParameterSchema, {
  minItems: 0,
  maxItems: 50,
})

export const CallbackStepMetadataSchema = t.Object(
  {
    CallbackToken: t.Optional(t.Intersect([CallbackTokenSchema, t.Unknown()])),
    SqsQueueUrl: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    OutputParameters: t.Optional(t.Intersect([OutputParameterListSchema, t.Unknown()])),
  },
  { description: 'Metadata about a callback step.' },
)

export const LambdaStepMetadataSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    OutputParameters: t.Optional(t.Intersect([OutputParameterListSchema, t.Unknown()])),
  },
  { description: 'Metadata for a Lambda step.' },
)

export const QualityCheckStepMetadataSchema = t.Object(
  {
    CheckType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    BaselineUsedForDriftCheckStatistics: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    BaselineUsedForDriftCheckConstraints: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    CalculatedBaselineStatistics: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    CalculatedBaselineConstraints: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    ModelPackageGroupName: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    ViolationReport: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    CheckJobArn: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    SkipCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegisterNewBaseline: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Container for the metadata for a Quality check step. For more information, see the topic on <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps.html#step-type-quality-check">QualityCheck step</a> in the <i>Amazon SageMaker Developer Guide</i>. ',
  },
)

export const ClarifyCheckStepMetadataSchema = t.Object(
  {
    CheckType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    BaselineUsedForDriftCheckConstraints: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    CalculatedBaselineConstraints: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    ModelPackageGroupName: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    ViolationReport: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
    CheckJobArn: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    SkipCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegisterNewBaseline: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The container for the metadata for the ClarifyCheck step. For more information, see the topic on <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps.html#step-type-clarify-check">ClarifyCheck step</a> in the <i>Amazon SageMaker Developer Guide</i>. ',
  },
)

export const EMRStepMetadataSchema = t.Object(
  {
    ClusterId: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    StepId: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    StepName: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    LogFilePath: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
  },
  { description: 'The configurations and outcomes of an Amazon EMR step execution.' },
)

export const String3072Schema = t.String({ maxLength: 3072 })

export const FailStepMetadataSchema = t.Object(
  { ErrorMessage: t.Optional(t.Intersect([String3072Schema, t.Unknown()])) },
  { description: 'The container for the metadata for Fail step.' },
)

export const AutoMLJobStepMetadataSchema = t.Object(
  { Arn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])) },
  { description: 'Metadata for an AutoML job step.' },
)

export const PipelineExecutionStepMetadataSchema = t.Object(
  {
    TrainingJob: t.Optional(t.Intersect([TrainingJobStepMetadataSchema, t.Unknown()])),
    ProcessingJob: t.Optional(t.Intersect([ProcessingJobStepMetadataSchema, t.Unknown()])),
    TransformJob: t.Optional(t.Intersect([TransformJobStepMetadataSchema, t.Unknown()])),
    TuningJob: t.Optional(t.Intersect([TuningJobStepMetaDataSchema, t.Unknown()])),
    Model: t.Optional(t.Intersect([ModelStepMetadataSchema, t.Unknown()])),
    RegisterModel: t.Optional(t.Intersect([RegisterModelStepMetadataSchema, t.Unknown()])),
    Condition: t.Optional(t.Intersect([ConditionStepMetadataSchema, t.Unknown()])),
    Callback: t.Optional(t.Intersect([CallbackStepMetadataSchema, t.Unknown()])),
    Lambda: t.Optional(t.Intersect([LambdaStepMetadataSchema, t.Unknown()])),
    QualityCheck: t.Optional(t.Intersect([QualityCheckStepMetadataSchema, t.Unknown()])),
    ClarifyCheck: t.Optional(t.Intersect([ClarifyCheckStepMetadataSchema, t.Unknown()])),
    EMR: t.Optional(t.Intersect([EMRStepMetadataSchema, t.Unknown()])),
    Fail: t.Optional(t.Intersect([FailStepMetadataSchema, t.Unknown()])),
    AutoMLJob: t.Optional(t.Intersect([AutoMLJobStepMetadataSchema, t.Unknown()])),
  },
  { description: 'Metadata for a step execution.' },
)

export const PipelineExecutionStepSchema = t.Object(
  {
    StepName: t.Optional(t.Intersect([StepNameSchema, t.Unknown()])),
    StepDisplayName: t.Optional(t.Intersect([StepDisplayNameSchema, t.Unknown()])),
    StepDescription: t.Optional(t.Intersect([StepDescriptionSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StepStatus: t.Optional(t.Intersect([StepStatusSchema, t.Unknown()])),
    CacheHitResult: t.Optional(t.Intersect([CacheHitResultSchema, t.Unknown()])),
    AttemptCount: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([PipelineExecutionStepMetadataSchema, t.Unknown()])),
  },
  { description: 'An execution of a step in a pipeline.' },
)

export const PipelineExecutionStepListSchema = t.Array(PipelineExecutionStepSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListPipelineExecutionStepsResponseSchema = t.Object({
  PipelineExecutionSteps: t.Optional(t.Intersect([PipelineExecutionStepListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPipelineExecutionStepsRequestSchema = t.Object(
  {
    PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListPipelineExecutionStepsRequest' },
)

export const PipelineExecutionSummarySchema = t.Object(
  {
    PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PipelineExecutionStatus: t.Optional(t.Intersect([PipelineExecutionStatusSchema, t.Unknown()])),
    PipelineExecutionDescription: t.Optional(
      t.Intersect([PipelineExecutionDescriptionSchema, t.Unknown()]),
    ),
    PipelineExecutionDisplayName: t.Optional(
      t.Intersect([PipelineExecutionNameSchema, t.Unknown()]),
    ),
    PipelineExecutionFailureReason: t.Optional(t.Intersect([String3072Schema, t.Unknown()])),
  },
  { description: 'A pipeline execution summary.' },
)

export const PipelineExecutionSummaryListSchema = t.Array(PipelineExecutionSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListPipelineExecutionsResponseSchema = t.Object({
  PipelineExecutionSummaries: t.Optional(
    t.Intersect([PipelineExecutionSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortPipelineExecutionsBySchema = t.UnionEnum(
  ['CreationTime', 'PipelineExecutionArn'],
  { default: undefined },
)

export const ListPipelineExecutionsRequestSchema = t.Object(
  {
    PipelineName: t.Intersect([PipelineNameOrArnSchema, t.Unknown()]),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortPipelineExecutionsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPipelineExecutionsRequest' },
)

export const PipelineParameterNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,255}$',
  minLength: 1,
  maxLength: 256,
})

export const ParameterSchema = t.Object(
  {
    Name: t.Intersect([PipelineParameterNameSchema, t.Unknown()]),
    Value: t.Intersect([String1024Schema, t.Unknown()]),
  },
  { description: 'Assigns a value to a named Pipeline parameter.' },
)

export const ParameterListSchema = t.Array(ParameterSchema, { minItems: 0, maxItems: 50 })

export const ListPipelineParametersForExecutionResponseSchema = t.Object({
  PipelineParameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPipelineParametersForExecutionRequestSchema = t.Object(
  {
    PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPipelineParametersForExecutionRequest' },
)

export const PipelineSummarySchema = t.Object(
  {
    PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    PipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDisplayName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDescription: t.Optional(t.Intersect([PipelineDescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastExecutionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of a pipeline.' },
)

export const PipelineSummaryListSchema = t.Array(PipelineSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListPipelinesResponseSchema = t.Object({
  PipelineSummaries: t.Optional(t.Intersect([PipelineSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortPipelinesBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListPipelinesRequestSchema = t.Object(
  {
    PipelineNamePrefix: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortPipelinesBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPipelinesRequest' },
)

export const ProcessingJobSummarySchema = t.Object(
  {
    ProcessingJobName: t.Intersect([ProcessingJobNameSchema, t.Unknown()]),
    ProcessingJobArn: t.Intersect([ProcessingJobArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ProcessingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ProcessingJobStatus: t.Intersect([ProcessingJobStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    ExitMessage: t.Optional(t.Intersect([ExitMessageSchema, t.Unknown()])),
  },
  { description: 'Summary of information about a processing job.' },
)

export const ProcessingJobSummariesSchema = t.Array(ProcessingJobSummarySchema)

export const ListProcessingJobsResponseSchema = t.Object({
  ProcessingJobSummaries: t.Intersect([ProcessingJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListProcessingJobsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([ProcessingJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListProcessingJobsRequest' },
)

export const ProjectSummarySchema = t.Object(
  {
    ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]),
    ProjectDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    ProjectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ProjectStatus: t.Intersect([ProjectStatusSchema, t.Unknown()]),
  },
  { description: 'Information about a project.' },
)

export const ProjectSummaryListSchema = t.Array(ProjectSummarySchema)

export const ListProjectsOutputSchema = t.Object({
  ProjectSummaryList: t.Intersect([ProjectSummaryListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ProjectSortBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ProjectSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const ListProjectsInputSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([ProjectEntityNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ProjectSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([ProjectSortOrderSchema, t.Unknown()])),
  },
  { title: 'ListProjectsInput' },
)

export const SpaceDetailsSchema = t.Object(
  {
    DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    SpaceName: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SpaceStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  },
  { description: "The space's details." },
)

export const SpaceListSchema = t.Array(SpaceDetailsSchema)

export const ListSpacesResponseSchema = t.Object({
  Spaces: t.Optional(t.Intersect([SpaceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SpaceSortKeySchema = t.UnionEnum(['CreationTime', 'LastModifiedTime'], {
  default: undefined,
})

export const ListSpacesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SpaceSortKeySchema, t.Unknown()])),
    DomainIdEquals: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    SpaceNameContains: t.Optional(t.Intersect([SpaceNameSchema, t.Unknown()])),
  },
  { title: 'ListSpacesRequest' },
)

export const DeviceDeploymentStatusSchema = t.UnionEnum(
  ['READYTODEPLOY', 'INPROGRESS', 'DEPLOYED', 'FAILED', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const DeviceDeploymentSummarySchema = t.Object(
  {
    EdgeDeploymentPlanArn: t.Intersect([EdgeDeploymentPlanArnSchema, t.Unknown()]),
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
    DeployedStageName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DeviceFleetName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    DeviceName: t.Intersect([DeviceNameSchema, t.Unknown()]),
    DeviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
    DeviceDeploymentStatus: t.Optional(t.Intersect([DeviceDeploymentStatusSchema, t.Unknown()])),
    DeviceDeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DeviceDescriptionSchema, t.Unknown()])),
    DeploymentStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information summarizing device details and deployment status.' },
)

export const DeviceDeploymentSummariesSchema = t.Array(DeviceDeploymentSummarySchema)

export const ListStageDevicesResponseSchema = t.Object({
  DeviceDeploymentSummaries: t.Intersect([DeviceDeploymentSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListStageDevicesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListMaxResultsSchema, t.Unknown()])),
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ExcludeDevicesDeployedInOtherStage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'ListStageDevicesRequest' },
)

export const StudioLifecycleConfigDetailsSchema = t.Object(
  {
    StudioLifecycleConfigArn: t.Optional(
      t.Intersect([StudioLifecycleConfigArnSchema, t.Unknown()]),
    ),
    StudioLifecycleConfigName: t.Optional(
      t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StudioLifecycleConfigAppType: t.Optional(
      t.Intersect([StudioLifecycleConfigAppTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Details of the Studio Lifecycle Configuration.' },
)

export const StudioLifecycleConfigsListSchema = t.Array(StudioLifecycleConfigDetailsSchema)

export const ListStudioLifecycleConfigsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  StudioLifecycleConfigs: t.Optional(t.Intersect([StudioLifecycleConfigsListSchema, t.Unknown()])),
})

export const StudioLifecycleConfigSortKeySchema = t.UnionEnum(
  ['CreationTime', 'LastModifiedTime', 'Name'],
  { default: undefined },
)

export const ListStudioLifecycleConfigsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([StudioLifecycleConfigNameSchema, t.Unknown()])),
    AppTypeEquals: t.Optional(t.Intersect([StudioLifecycleConfigAppTypeSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([StudioLifecycleConfigSortKeySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListStudioLifecycleConfigsRequest' },
)

export const SubscribedWorkteamsSchema = t.Array(SubscribedWorkteamSchema)

export const ListSubscribedWorkteamsResponseSchema = t.Object({
  SubscribedWorkteams: t.Intersect([SubscribedWorkteamsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSubscribedWorkteamsRequestSchema = t.Object(
  {
    NameContains: t.Optional(t.Intersect([WorkteamNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSubscribedWorkteamsRequest' },
)

export const ListTagsOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsMaxResultsSchema = t.Integer({ minimum: 50, maximum: 9007199254740991 })

export const ListTagsInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListTagsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsInput' },
)

export const TrainingJobSummarySchema = t.Object(
  {
    TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]),
    TrainingJobArn: t.Intersect([TrainingJobArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingJobStatus: t.Intersect([TrainingJobStatusSchema, t.Unknown()]),
    WarmPoolStatus: t.Optional(t.Intersect([WarmPoolStatusSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about a training job.' },
)

export const TrainingJobSummariesSchema = t.Array(TrainingJobSummarySchema)

export const ListTrainingJobsResponseSchema = t.Object({
  TrainingJobSummaries: t.Intersect([TrainingJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTrainingJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([TrainingJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    WarmPoolStatusEquals: t.Optional(t.Intersect([WarmPoolResourceStatusSchema, t.Unknown()])),
  },
  { title: 'ListTrainingJobsRequest' },
)

export const HyperParameterTrainingJobSummariesSchema = t.Array(
  HyperParameterTrainingJobSummarySchema,
)

export const ListTrainingJobsForHyperParameterTuningJobResponseSchema = t.Object({
  TrainingJobSummaries: t.Intersect([HyperParameterTrainingJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TrainingJobSortByOptionsSchema = t.UnionEnum(
  ['Name', 'CreationTime', 'Status', 'FinalObjectiveMetricValue'],
  { default: undefined },
)

export const ListTrainingJobsForHyperParameterTuningJobRequestSchema = t.Object(
  {
    HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([TrainingJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([TrainingJobSortByOptionsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListTrainingJobsForHyperParameterTuningJobRequest' },
)

export const TransformJobSummarySchema = t.Object(
  {
    TransformJobName: t.Intersect([TransformJobNameSchema, t.Unknown()]),
    TransformJobArn: t.Intersect([TransformJobArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    TransformEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TransformJobStatus: t.Intersect([TransformJobStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of a transform job. Multiple <code>TransformJobSummary</code> objects are returned as a list after in response to a <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTransformJobs.html">ListTransformJobs</a> call.',
  },
)

export const TransformJobSummariesSchema = t.Array(TransformJobSummarySchema)

export const ListTransformJobsResponseSchema = t.Object({
  TransformJobSummaries: t.Intersect([TransformJobSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTransformJobsRequestSchema = t.Object(
  {
    CreationTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([NameContainsSchema, t.Unknown()])),
    StatusEquals: t.Optional(t.Intersect([TransformJobStatusSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTransformJobsRequest' },
)

export const TrialComponentSummarySchema = t.Object(
  {
    TrialComponentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentSource: t.Optional(TrialComponentSourceSchema),
    Status: t.Optional(t.Intersect([TrialComponentStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
  },
  {
    description:
      'A summary of the properties of a trial component. To get all the properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrialComponent.html">DescribeTrialComponent</a> API and provide the <code>TrialComponentName</code>.',
  },
)

export const TrialComponentSummariesSchema = t.Array(TrialComponentSummarySchema)

export const ListTrialComponentsResponseSchema = t.Object({
  TrialComponentSummaries: t.Optional(t.Intersect([TrialComponentSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortTrialComponentsBySchema = t.UnionEnum(['Name', 'CreationTime'], {
  default: undefined,
})

export const ListTrialComponentsRequestSchema = t.Object(
  {
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortTrialComponentsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTrialComponentsRequest' },
)

export const TrialSummarySchema = t.Object(
  {
    TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialSource: t.Optional(TrialSourceSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A summary of the properties of a trial. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrial.html">DescribeTrial</a> API and provide the <code>TrialName</code>.',
  },
)

export const TrialSummariesSchema = t.Array(TrialSummarySchema)

export const ListTrialsResponseSchema = t.Object({
  TrialSummaries: t.Optional(t.Intersect([TrialSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SortTrialsBySchema = t.UnionEnum(['Name', 'CreationTime'], { default: undefined })

export const ListTrialsRequestSchema = t.Object(
  {
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortTrialsBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTrialsRequest' },
)

export const UserProfileDetailsSchema = t.Object(
  {
    DomainId: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    UserProfileName: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UserProfileStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
  },
  { description: 'The user profile details.' },
)

export const UserProfileListSchema = t.Array(UserProfileDetailsSchema)

export const ListUserProfilesResponseSchema = t.Object({
  UserProfiles: t.Optional(t.Intersect([UserProfileListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const UserProfileSortKeySchema = t.UnionEnum(['CreationTime', 'LastModifiedTime'], {
  default: undefined,
})

export const ListUserProfilesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([UserProfileSortKeySchema, t.Unknown()])),
    DomainIdEquals: t.Optional(t.Intersect([DomainIdSchema, t.Unknown()])),
    UserProfileNameContains: t.Optional(t.Intersect([UserProfileNameSchema, t.Unknown()])),
  },
  { title: 'ListUserProfilesRequest' },
)

export const WorkforcesSchema = t.Array(WorkforceSchema)

export const ListWorkforcesResponseSchema = t.Object({
  Workforces: t.Intersect([WorkforcesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWorkforcesSortByOptionsSchema = t.UnionEnum(['Name', 'CreateDate'], {
  default: undefined,
})

export const ListWorkforcesRequestSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([ListWorkforcesSortByOptionsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([WorkforceNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWorkforcesRequest' },
)

export const WorkteamsSchema = t.Array(WorkteamSchema)

export const ListWorkteamsResponseSchema = t.Object({
  Workteams: t.Intersect([WorkteamsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWorkteamsSortByOptionsSchema = t.UnionEnum(['Name', 'CreateDate'], {
  default: undefined,
})

export const ListWorkteamsRequestSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([ListWorkteamsSortByOptionsSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([WorkteamNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWorkteamsRequest' },
)

export const PutModelPackageGroupPolicyOutputSchema = t.Object({
  ModelPackageGroupArn: t.Intersect([ModelPackageGroupArnSchema, t.Unknown()]),
})

export const PutModelPackageGroupPolicyInputSchema = t.Object(
  {
    ModelPackageGroupName: t.Intersect([EntityNameSchema, t.Unknown()]),
    ResourcePolicy: t.Intersect([PolicyStringSchema, t.Unknown()]),
  },
  { title: 'PutModelPackageGroupPolicyInput' },
)

export const String40Schema = t.String({ maxLength: 40 })

export const LineageTypeSchema = t.UnionEnum(['TrialComponent', 'Artifact', 'Context', 'Action'], {
  default: undefined,
})

export const VertexSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([String40Schema, t.Unknown()])),
    LineageType: t.Optional(t.Intersect([LineageTypeSchema, t.Unknown()])),
  },
  { description: 'A lineage entity connected to the starting entity(ies).' },
)

export const VerticesSchema = t.Array(VertexSchema)

export const EdgeSchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    DestinationArn: t.Optional(t.Intersect([AssociationEntityArnSchema, t.Unknown()])),
    AssociationType: t.Optional(t.Intersect([AssociationEdgeTypeSchema, t.Unknown()])),
  },
  { description: 'A directed edge connecting two lineage entities.' },
)

export const EdgesSchema = t.Array(EdgeSchema)

export const String8192Schema = t.String({ maxLength: 8192 })

export const QueryLineageResponseSchema = t.Object({
  Vertices: t.Optional(t.Intersect([VerticesSchema, t.Unknown()])),
  Edges: t.Optional(t.Intersect([EdgesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([String8192Schema, t.Unknown()])),
})

export const QueryLineageStartArnsSchema = t.Array(AssociationEntityArnSchema, {
  minItems: 0,
  maxItems: 1,
})

export const DirectionSchema = t.UnionEnum(['Both', 'Ascendants', 'Descendants'], {
  default: undefined,
})

export const QueryTypesSchema = t.Array(String40Schema, { maxItems: 5 })

export const QueryLineageTypesSchema = t.Array(LineageTypeSchema, { maxItems: 4 })

export const QueryPropertiesSchema = t.Record(t.String(), String256Schema, { maxProperties: 5 })

export const QueryFiltersSchema = t.Object(
  {
    Types: t.Optional(t.Intersect([QueryTypesSchema, t.Unknown()])),
    LineageTypes: t.Optional(t.Intersect([QueryLineageTypesSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([QueryPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'A set of filters to narrow the set of lineage entities connected to the <code>StartArn</code>(s) returned by the <code>QueryLineage</code> API action.',
  },
)

export const QueryLineageMaxDepthSchema = t.Integer({ maximum: 10 })

export const QueryLineageMaxResultsSchema = t.Integer({ maximum: 50 })

export const QueryLineageRequestSchema = t.Object(
  {
    StartArns: t.Optional(t.Intersect([QueryLineageStartArnsSchema, t.Unknown()])),
    Direction: t.Optional(t.Intersect([DirectionSchema, t.Unknown()])),
    IncludeEdges: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([QueryFiltersSchema, t.Unknown()])),
    MaxDepth: t.Optional(t.Intersect([QueryLineageMaxDepthSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([QueryLineageMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([String8192Schema, t.Unknown()])),
  },
  { title: 'QueryLineageRequest' },
)

export const DeviceSchema = t.Object(
  {
    DeviceName: t.Intersect([DeviceNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DeviceDescriptionSchema, t.Unknown()])),
    IotThingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
  },
  { description: 'Information of a particular device.' },
)

export const DevicesSchema = t.Array(DeviceSchema)

export const RegisterDevicesRequestSchema = t.Object(
  {
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    Devices: t.Intersect([DevicesSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'RegisterDevicesRequest' },
)

export const RenderingErrorSchema = t.Object(
  {
    Code: t.Intersect([StringSchema, t.Unknown()]),
    Message: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A description of an error that occurred while rendering the template.' },
)

export const RenderingErrorListSchema = t.Array(RenderingErrorSchema)

export const RenderUiTemplateResponseSchema = t.Object({
  RenderedContent: t.Intersect([StringSchema, t.Unknown()]),
  Errors: t.Intersect([RenderingErrorListSchema, t.Unknown()]),
})

export const TaskInputSchema = t.String({ pattern: '[\\S\\s]+', minLength: 2, maxLength: 128000 })

export const RenderableTaskSchema = t.Object(
  { Input: t.Intersect([TaskInputSchema, t.Unknown()]) },
  { description: 'Contains input values for a task.' },
)

export const RenderUiTemplateRequestSchema = t.Object(
  {
    UiTemplate: t.Optional(t.Intersect([UiTemplateSchema, t.Unknown()])),
    Task: t.Intersect([RenderableTaskSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    HumanTaskUiArn: t.Optional(t.Intersect([HumanTaskUiArnSchema, t.Unknown()])),
  },
  { title: 'RenderUiTemplateRequest' },
)

export const RetryPipelineExecutionResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const RetryPipelineExecutionRequestSchema = t.Object(
  {
    PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]),
    ClientRequestToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'RetryPipelineExecutionRequest' },
)

export const TrainingJobSchema = t.Object(
  {
    TrainingJobName: t.Optional(t.Intersect([TrainingJobNameSchema, t.Unknown()])),
    TrainingJobArn: t.Optional(t.Intersect([TrainingJobArnSchema, t.Unknown()])),
    TuningJobArn: t.Optional(t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()])),
    LabelingJobArn: t.Optional(t.Intersect([LabelingJobArnSchema, t.Unknown()])),
    AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
    ModelArtifacts: t.Optional(t.Intersect([ModelArtifactsSchema, t.Unknown()])),
    TrainingJobStatus: t.Optional(t.Intersect([TrainingJobStatusSchema, t.Unknown()])),
    SecondaryStatus: t.Optional(t.Intersect([SecondaryStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    HyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    AlgorithmSpecification: t.Optional(t.Intersect([AlgorithmSpecificationSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    ResourceConfig: t.Optional(t.Intersect([ResourceConfigSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    StoppingCondition: t.Optional(t.Intersect([StoppingConditionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SecondaryStatusTransitions: t.Optional(
      t.Intersect([SecondaryStatusTransitionsSchema, t.Unknown()]),
    ),
    FinalMetricDataList: t.Optional(t.Intersect([FinalMetricDataListSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableInterContainerTrafficEncryption: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableManagedSpotTraining: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CheckpointConfig: t.Optional(CheckpointConfigSchema),
    TrainingTimeInSeconds: t.Optional(t.Intersect([TrainingTimeInSecondsSchema, t.Unknown()])),
    BillableTimeInSeconds: t.Optional(t.Intersect([BillableTimeInSecondsSchema, t.Unknown()])),
    DebugHookConfig: t.Optional(DebugHookConfigSchema),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
    DebugRuleConfigurations: t.Optional(t.Intersect([DebugRuleConfigurationsSchema, t.Unknown()])),
    TensorBoardOutputConfig: t.Optional(TensorBoardOutputConfigSchema),
    DebugRuleEvaluationStatuses: t.Optional(
      t.Intersect([DebugRuleEvaluationStatusesSchema, t.Unknown()]),
    ),
    Environment: t.Optional(t.Intersect([TrainingEnvironmentMapSchema, t.Unknown()])),
    RetryStrategy: t.Optional(t.Intersect([RetryStrategySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Contains information about a training job.' },
)

export const ExperimentSchema = t.Object(
  {
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Optional(ExperimentSourceSchema),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'The properties of an experiment as returned by the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.',
  },
)

export const TrialComponentSimpleSummarySchema = t.Object(
  {
    TrialComponentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
    TrialComponentSource: t.Optional(TrialComponentSourceSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
  },
  { description: 'A short summary of a trial component.' },
)

export const TrialComponentSimpleSummariesSchema = t.Array(TrialComponentSimpleSummarySchema)

export const TrialSchema = t.Object(
  {
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Source: t.Optional(TrialSourceSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    TrialComponentSummaries: t.Optional(
      t.Intersect([TrialComponentSimpleSummariesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The properties of a trial as returned by the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.',
  },
)

export const ProcessingJobSchema = t.Object(
  {
    ProcessingInputs: t.Optional(t.Intersect([ProcessingInputsSchema, t.Unknown()])),
    ProcessingOutputConfig: t.Optional(ProcessingOutputConfigSchema),
    ProcessingJobName: t.Optional(t.Intersect([ProcessingJobNameSchema, t.Unknown()])),
    ProcessingResources: t.Optional(ProcessingResourcesSchema),
    StoppingCondition: t.Optional(ProcessingStoppingConditionSchema),
    AppSpecification: t.Optional(AppSpecificationSchema),
    Environment: t.Optional(t.Intersect([ProcessingEnvironmentMapSchema, t.Unknown()])),
    NetworkConfig: t.Optional(NetworkConfigSchema),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
    ProcessingJobArn: t.Optional(t.Intersect([ProcessingJobArnSchema, t.Unknown()])),
    ProcessingJobStatus: t.Optional(t.Intersect([ProcessingJobStatusSchema, t.Unknown()])),
    ExitMessage: t.Optional(t.Intersect([ExitMessageSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    ProcessingEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ProcessingStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MonitoringScheduleArn: t.Optional(t.Intersect([MonitoringScheduleArnSchema, t.Unknown()])),
    AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
    TrainingJobArn: t.Optional(t.Intersect([TrainingJobArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon SageMaker processing job that is used to analyze data and evaluate models. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html">Process Data and Evaluate Models</a>.',
  },
)

export const TransformJobSchema = t.Object(
  {
    TransformJobName: t.Optional(t.Intersect([TransformJobNameSchema, t.Unknown()])),
    TransformJobArn: t.Optional(t.Intersect([TransformJobArnSchema, t.Unknown()])),
    TransformJobStatus: t.Optional(t.Intersect([TransformJobStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    MaxConcurrentTransforms: t.Optional(t.Intersect([MaxConcurrentTransformsSchema, t.Unknown()])),
    ModelClientConfig: t.Optional(ModelClientConfigSchema),
    MaxPayloadInMB: t.Optional(t.Intersect([MaxPayloadInMBSchema, t.Unknown()])),
    BatchStrategy: t.Optional(t.Intersect([BatchStrategySchema, t.Unknown()])),
    Environment: t.Optional(t.Intersect([TransformEnvironmentMapSchema, t.Unknown()])),
    TransformInput: t.Optional(TransformInputSchema),
    TransformOutput: t.Optional(TransformOutputSchema),
    TransformResources: t.Optional(TransformResourcesSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TransformStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TransformEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LabelingJobArn: t.Optional(t.Intersect([LabelingJobArnSchema, t.Unknown()])),
    AutoMLJobArn: t.Optional(t.Intersect([AutoMLJobArnSchema, t.Unknown()])),
    DataProcessing: t.Optional(DataProcessingSchema),
    ExperimentConfig: t.Optional(ExperimentConfigSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'A batch transform job. For information about SageMaker batch transform, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html">Use Batch Transform</a>.',
  },
)

export const TrialComponentSourceDetailSchema = t.Object(
  {
    SourceArn: t.Optional(t.Intersect([TrialComponentSourceArnSchema, t.Unknown()])),
    TrainingJob: t.Optional(t.Intersect([TrainingJobSchema, t.Unknown()])),
    ProcessingJob: t.Optional(t.Intersect([ProcessingJobSchema, t.Unknown()])),
    TransformJob: t.Optional(t.Intersect([TransformJobSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about the source of a trial component. Either <code>ProcessingJob</code> or <code>TrainingJob</code> is returned.',
  },
)

export const ParentSchema = t.Object(
  {
    TrialName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    ExperimentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  },
  {
    description:
      'The trial that a trial component is associated with and the experiment the trial is part of. A component might not be associated with a trial. A component can be associated with multiple trials.',
  },
)

export const ParentsSchema = t.Array(ParentSchema)

export const TrialComponentSchema = t.Object(
  {
    TrialComponentName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([TrialComponentSourceSchema, t.Unknown()])),
    Status: t.Optional(TrialComponentStatusSchema),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
    Parameters: t.Optional(t.Intersect([TrialComponentParametersSchema, t.Unknown()])),
    InputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    OutputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([TrialComponentMetricSummariesSchema, t.Unknown()])),
    MetadataProperties: t.Optional(MetadataPropertiesSchema),
    SourceDetail: t.Optional(t.Intersect([TrialComponentSourceDetailSchema, t.Unknown()])),
    LineageGroupArn: t.Optional(t.Intersect([LineageGroupArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Parents: t.Optional(t.Intersect([ParentsSchema, t.Unknown()])),
    RunName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  },
  {
    description:
      'The properties of a trial component as returned by the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.',
  },
)

export const MonitoringScheduleSchema = t.Object(
  {
    MonitoringScheduleArn: t.Optional(t.Intersect([MonitoringScheduleArnSchema, t.Unknown()])),
    MonitoringScheduleName: t.Optional(t.Intersect([MonitoringScheduleNameSchema, t.Unknown()])),
    MonitoringScheduleStatus: t.Optional(t.Intersect([ScheduleStatusSchema, t.Unknown()])),
    MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MonitoringScheduleConfig: t.Optional(MonitoringScheduleConfigSchema),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    LastMonitoringExecutionSummary: t.Optional(MonitoringExecutionSummarySchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'A schedule for a model monitoring job. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
  },
)

export const MonitoringScheduleListSchema = t.Array(MonitoringScheduleSchema)

export const EndpointSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    ProductionVariants: t.Optional(t.Intersect([ProductionVariantSummaryListSchema, t.Unknown()])),
    DataCaptureConfig: t.Optional(DataCaptureConfigSummarySchema),
    EndpointStatus: t.Intersect([EndpointStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    MonitoringSchedules: t.Optional(t.Intersect([MonitoringScheduleListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ShadowProductionVariants: t.Optional(
      t.Intersect([ProductionVariantSummaryListSchema, t.Unknown()]),
    ),
  },
  { description: 'A hosted endpoint for real-time inference.' },
)

export const ModelPackageSchema = t.Object(
  {
    ModelPackageName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelPackageGroupName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelPackageVersion: t.Optional(t.Intersect([ModelPackageVersionSchema, t.Unknown()])),
    ModelPackageArn: t.Optional(t.Intersect([ModelPackageArnSchema, t.Unknown()])),
    ModelPackageDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    InferenceSpecification: t.Optional(t.Intersect([InferenceSpecificationSchema, t.Unknown()])),
    SourceAlgorithmSpecification: t.Optional(
      t.Intersect([SourceAlgorithmSpecificationSchema, t.Unknown()]),
    ),
    ValidationSpecification: t.Optional(
      t.Intersect([ModelPackageValidationSpecificationSchema, t.Unknown()]),
    ),
    ModelPackageStatus: t.Optional(t.Intersect([ModelPackageStatusSchema, t.Unknown()])),
    ModelPackageStatusDetails: t.Optional(
      t.Intersect([ModelPackageStatusDetailsSchema, t.Unknown()]),
    ),
    CertifyForMarketplace: t.Optional(t.Intersect([CertifyForMarketplaceSchema, t.Unknown()])),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    MetadataProperties: t.Optional(t.Intersect([MetadataPropertiesSchema, t.Unknown()])),
    ModelMetrics: t.Optional(t.Intersect([ModelMetricsSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    ApprovalDescription: t.Optional(t.Intersect([ApprovalDescriptionSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SamplePayloadUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdditionalInferenceSpecifications: t.Optional(
      t.Intersect([AdditionalInferenceSpecificationsSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    CustomerMetadataProperties: t.Optional(t.Intersect([CustomerMetadataMapSchema, t.Unknown()])),
    DriftCheckBaselines: t.Optional(t.Intersect([DriftCheckBaselinesSchema, t.Unknown()])),
  },
  { description: 'A versioned model that can be deployed for SageMaker inference.' },
)

export const ModelPackageGroupSchema = t.Object(
  {
    ModelPackageGroupName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelPackageGroupArn: t.Optional(t.Intersect([ModelPackageGroupArnSchema, t.Unknown()])),
    ModelPackageGroupDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
    ModelPackageGroupStatus: t.Optional(t.Intersect([ModelPackageGroupStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'A group of versioned models in the model registry.' },
)

export const PipelineSchema = t.Object(
  {
    PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    PipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDisplayName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDescription: t.Optional(t.Intersect([PipelineDescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    PipelineStatus: t.Optional(t.Intersect([PipelineStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastRunTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
    LastModifiedBy: t.Optional(UserContextSchema),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'A SageMaker Model Building Pipeline instance.' },
)

export const PipelineExecutionSchema = t.Object(
  {
    PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
    PipelineExecutionDisplayName: t.Optional(
      t.Intersect([PipelineExecutionNameSchema, t.Unknown()]),
    ),
    PipelineExecutionStatus: t.Optional(t.Intersect([PipelineExecutionStatusSchema, t.Unknown()])),
    PipelineExecutionDescription: t.Optional(
      t.Intersect([PipelineExecutionDescriptionSchema, t.Unknown()]),
    ),
    PipelineExperimentConfig: t.Optional(PipelineExperimentConfigSchema),
    FailureReason: t.Optional(t.Intersect([PipelineExecutionFailureReasonSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
    LastModifiedBy: t.Optional(UserContextSchema),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
    PipelineParameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
  },
  { description: 'An execution of a pipeline.' },
)

export const FeatureGroupSchema = t.Object(
  {
    FeatureGroupArn: t.Optional(t.Intersect([FeatureGroupArnSchema, t.Unknown()])),
    FeatureGroupName: t.Optional(t.Intersect([FeatureGroupNameSchema, t.Unknown()])),
    RecordIdentifierFeatureName: t.Optional(t.Intersect([FeatureNameSchema, t.Unknown()])),
    EventTimeFeatureName: t.Optional(t.Intersect([FeatureNameSchema, t.Unknown()])),
    FeatureDefinitions: t.Optional(t.Intersect([FeatureDefinitionsSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    OnlineStoreConfig: t.Optional(OnlineStoreConfigSchema),
    OfflineStoreConfig: t.Optional(OfflineStoreConfigSchema),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    FeatureGroupStatus: t.Optional(t.Intersect([FeatureGroupStatusSchema, t.Unknown()])),
    OfflineStoreStatus: t.Optional(OfflineStoreStatusSchema),
    LastUpdateStatus: t.Optional(t.Intersect([LastUpdateStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'Amazon SageMaker Feature Store stores features in a collection called Feature Group. A Feature Group can be visualized as a table which has rows, with a unique identifier for each row where each column in the table is a feature. In principle, a Feature Group is composed of features and values per features.',
  },
)

export const ProjectSchema = t.Object(
  {
    ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectEntityNameSchema, t.Unknown()])),
    ProjectId: t.Optional(t.Intersect([ProjectIdSchema, t.Unknown()])),
    ProjectDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    ServiceCatalogProvisioningDetails: t.Optional(ServiceCatalogProvisioningDetailsSchema),
    ServiceCatalogProvisionedProductDetails: t.Optional(
      ServiceCatalogProvisionedProductDetailsSchema,
    ),
    ProjectStatus: t.Optional(t.Intersect([ProjectStatusSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([UserContextSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
  },
  { description: 'The properties of a project as returned by the Search API.' },
)

export const FeatureMetadataSchema = t.Object(
  {
    FeatureGroupArn: t.Optional(t.Intersect([FeatureGroupArnSchema, t.Unknown()])),
    FeatureGroupName: t.Optional(t.Intersect([FeatureGroupNameSchema, t.Unknown()])),
    FeatureName: t.Optional(t.Intersect([FeatureNameSchema, t.Unknown()])),
    FeatureType: t.Optional(t.Intersect([FeatureTypeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([LastModifiedTimeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([FeatureDescriptionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([FeatureParametersSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata for a feature. It can either be metadata that you specify, or metadata that is updated automatically.',
  },
)

export const HyperParameterTuningJobSearchEntitySchema = t.Object(
  {
    HyperParameterTuningJobName: t.Optional(
      t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]),
    ),
    HyperParameterTuningJobArn: t.Optional(
      t.Intersect([HyperParameterTuningJobArnSchema, t.Unknown()]),
    ),
    HyperParameterTuningJobConfig: t.Optional(HyperParameterTuningJobConfigSchema),
    TrainingJobDefinition: t.Optional(HyperParameterTrainingJobDefinitionSchema),
    TrainingJobDefinitions: t.Optional(
      t.Intersect([HyperParameterTrainingJobDefinitionsSchema, t.Unknown()]),
    ),
    HyperParameterTuningJobStatus: t.Optional(
      t.Intersect([HyperParameterTuningJobStatusSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    HyperParameterTuningEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingJobStatusCounters: t.Optional(TrainingJobStatusCountersSchema),
    ObjectiveStatusCounters: t.Optional(ObjectiveStatusCountersSchema),
    BestTrainingJob: t.Optional(HyperParameterTrainingJobSummarySchema),
    OverallBestTrainingJob: t.Optional(HyperParameterTrainingJobSummarySchema),
    WarmStartConfig: t.Optional(HyperParameterTuningJobWarmStartConfigSchema),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    TuningJobCompletionDetails: t.Optional(
      t.Intersect([HyperParameterTuningJobCompletionDetailsSchema, t.Unknown()]),
    ),
    ConsumedResources: t.Optional(
      t.Intersect([HyperParameterTuningJobConsumedResourcesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An entity returned by the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_SearchRecord.html">SearchRecord</a> API containing the properties of a hyperparameter tuning job.',
  },
)

export const ModelSchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    PrimaryContainer: t.Optional(ContainerDefinitionSchema),
    Containers: t.Optional(t.Intersect([ContainerDefinitionListSchema, t.Unknown()])),
    InferenceExecutionConfig: t.Optional(InferenceExecutionConfigSchema),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigSchema),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    EnableNetworkIsolation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      'The properties of a model as returned by the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.',
  },
)

export const ModelDashboardEndpointSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndpointStatus: t.Intersect([EndpointStatusSchema, t.Unknown()]),
  },
  {
    description:
      'An endpoint that hosts a model displayed in the Amazon SageMaker Model Dashboard.',
  },
)

export const ModelDashboardEndpointsSchema = t.Array(ModelDashboardEndpointSchema)

export const ModelDashboardMonitoringScheduleSchema = t.Object(
  {
    MonitoringScheduleArn: t.Optional(t.Intersect([MonitoringScheduleArnSchema, t.Unknown()])),
    MonitoringScheduleName: t.Optional(t.Intersect([MonitoringScheduleNameSchema, t.Unknown()])),
    MonitoringScheduleStatus: t.Optional(t.Intersect([ScheduleStatusSchema, t.Unknown()])),
    MonitoringType: t.Optional(t.Intersect([MonitoringTypeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MonitoringScheduleConfig: t.Optional(MonitoringScheduleConfigSchema),
    EndpointName: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    MonitoringAlertSummaries: t.Optional(
      t.Intersect([MonitoringAlertSummaryListSchema, t.Unknown()]),
    ),
    LastMonitoringExecutionSummary: t.Optional(MonitoringExecutionSummarySchema),
  },
  {
    description:
      'A monitoring schedule for a model displayed in the Amazon SageMaker Model Dashboard.',
  },
)

export const ModelDashboardMonitoringSchedulesSchema = t.Array(
  ModelDashboardMonitoringScheduleSchema,
)

export const ModelDashboardModelCardSchema = t.Object(
  {
    ModelCardArn: t.Optional(t.Intersect([ModelCardArnSchema, t.Unknown()])),
    ModelCardName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelCardVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ModelCardStatus: t.Optional(t.Intersect([ModelCardStatusSchema, t.Unknown()])),
    SecurityConfig: t.Optional(t.Intersect([ModelCardSecurityConfigSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ModelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RiskRating: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The model card for a model displayed in the Amazon SageMaker Model Dashboard.' },
)

export const ModelDashboardModelSchema = t.Object(
  {
    Model: t.Optional(t.Intersect([ModelSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([ModelDashboardEndpointsSchema, t.Unknown()])),
    LastBatchTransformJob: t.Optional(TransformJobSchema),
    MonitoringSchedules: t.Optional(
      t.Intersect([ModelDashboardMonitoringSchedulesSchema, t.Unknown()]),
    ),
    ModelCard: t.Optional(t.Intersect([ModelDashboardModelCardSchema, t.Unknown()])),
  },
  { description: 'A model displayed in the Amazon SageMaker Model Dashboard.' },
)

export const ModelCardSchema = t.Object(
  {
    ModelCardArn: t.Optional(t.Intersect([ModelCardArnSchema, t.Unknown()])),
    ModelCardName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ModelCardVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ModelCardContentSchema, t.Unknown()])),
    ModelCardStatus: t.Optional(t.Intersect([ModelCardStatusSchema, t.Unknown()])),
    SecurityConfig: t.Optional(t.Intersect([ModelCardSecurityConfigSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedBy: t.Optional(UserContextSchema),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(UserContextSchema),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ModelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RiskRating: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An Amazon SageMaker Model Card.' },
)

export const SearchRecordSchema = t.Object(
  {
    TrainingJob: t.Optional(t.Intersect([TrainingJobSchema, t.Unknown()])),
    Experiment: t.Optional(t.Intersect([ExperimentSchema, t.Unknown()])),
    Trial: t.Optional(t.Intersect([TrialSchema, t.Unknown()])),
    TrialComponent: t.Optional(t.Intersect([TrialComponentSchema, t.Unknown()])),
    Endpoint: t.Optional(EndpointSchema),
    ModelPackage: t.Optional(ModelPackageSchema),
    ModelPackageGroup: t.Optional(ModelPackageGroupSchema),
    Pipeline: t.Optional(PipelineSchema),
    PipelineExecution: t.Optional(PipelineExecutionSchema),
    FeatureGroup: t.Optional(FeatureGroupSchema),
    Project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])),
    FeatureMetadata: t.Optional(t.Intersect([FeatureMetadataSchema, t.Unknown()])),
    HyperParameterTuningJob: t.Optional(
      t.Intersect([HyperParameterTuningJobSearchEntitySchema, t.Unknown()]),
    ),
    Model: t.Optional(ModelDashboardModelSchema),
    ModelCard: t.Optional(t.Intersect([ModelCardSchema, t.Unknown()])),
  },
  {
    description:
      'A single resource returned as part of the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API response.',
  },
)

export const SearchResultsListSchema = t.Array(SearchRecordSchema)

export const SearchResponseSchema = t.Object({
  Results: t.Optional(t.Intersect([SearchResultsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OperatorSchema = t.UnionEnum(
  [
    'Equals',
    'NotEquals',
    'GreaterThan',
    'GreaterThanOrEqualTo',
    'LessThan',
    'LessThanOrEqualTo',
    'Contains',
    'Exists',
    'NotExists',
    'In',
  ],
  { default: undefined },
)

export const FilterValueSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([ResourcePropertyNameSchema, t.Unknown()]),
    Operator: t.Optional(t.Intersect([OperatorSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FilterValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A conditional statement for a search expression that includes a resource property, a Boolean operator, and a value. Resources that match the statement are returned in the results from the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.</p> <p>If you specify a <code>Value</code>, but not an <code>Operator</code>, SageMaker uses the equals operator.</p> <p>In search, there are several property types:</p> <dl> <dt>Metrics</dt> <dd> <p>To define a metric filter, enter a value using the form <code>"Metrics.&lt;name&gt;"</code>, where <code>&lt;name&gt;</code> is a metric name. For example, the following filter searches for training jobs with an <code>"accuracy"</code> metric greater than <code>"0.9"</code>:</p> <p> <code>{</code> </p> <p> <code>"Name": "Metrics.accuracy",</code> </p> <p> <code>"Operator": "GreaterThan",</code> </p> <p> <code>"Value": "0.9"</code> </p> <p> <code>}</code> </p> </dd> <dt>HyperParameters</dt> <dd> <p>To define a hyperparameter filter, enter a value with the form <code>"HyperParameters.&lt;name&gt;"</code>. Decimal hyperparameter values are treated as a decimal in a comparison if the specified <code>Value</code> is also a decimal value. If the specified <code>Value</code> is an integer, the decimal hyperparameter values are treated as integers. For example, the following filter is satisfied by training jobs with a <code>"learning_rate"</code> hyperparameter that is less than <code>"0.5"</code>:</p> <p> <code> {</code> </p> <p> <code> "Name": "HyperParameters.learning_rate",</code> </p> <p> <code> "Operator": "LessThan",</code> </p> <p> <code> "Value": "0.5"</code> </p> <p> <code> }</code> </p> </dd> <dt>Tags</dt> <dd> <p>To define a tag filter, enter a value with the form <code>Tags.&lt;key&gt;</code>.</p> </dd> </dl>',
  },
)

export const FilterListSchema = t.Array(FilterSchema, { minItems: 1, maxItems: 20 })

export const NestedFiltersSchema = t.Object(
  {
    NestedPropertyName: t.Intersect([ResourcePropertyNameSchema, t.Unknown()]),
    Filters: t.Intersect([FilterListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A list of nested <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Filter.html">Filter</a> objects. A resource must satisfy the conditions of all filters to be included in the results returned from the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API.</p> <p>For example, to filter on a training job\'s <code>InputDataConfig</code> property with a specific channel name and <code>S3Uri</code> prefix, define the following filters:</p> <ul> <li> <p> <code>\'{Name:"InputDataConfig.ChannelName", "Operator":"Equals", "Value":"train"}\',</code> </p> </li> <li> <p> <code>\'{Name:"InputDataConfig.DataSource.S3DataSource.S3Uri", "Operator":"Contains", "Value":"mybucket/catdata"}\'</code> </p> </li> </ul>',
  },
)

export const NestedFiltersListSchema = t.Array(NestedFiltersSchema, { minItems: 1, maxItems: 20 })

export const BooleanOperatorSchema = t.UnionEnum(['And', 'Or'], { default: undefined })

export const SearchExpressionSchema = t.Recursive((Self) =>
  t.Object(
    {
      Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
      NestedFilters: t.Optional(t.Intersect([NestedFiltersListSchema, t.Unknown()])),
      SubExpressions: t.Optional(
        t.Intersect([t.Array(Self, { minItems: 1, maxItems: 20 }), t.Unknown()]),
      ),
      Operator: t.Optional(t.Intersect([BooleanOperatorSchema, t.Unknown()])),
    },
    {
      description:
        "<p>A multi-expression that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. You must specify at least one subexpression, filter, or nested filter. A <code>SearchExpression</code> can contain up to twenty elements.</p> <p>A <code>SearchExpression</code> contains the following components:</p> <ul> <li> <p>A list of <code>Filter</code> objects. Each filter defines a simple Boolean expression comprised of a resource property name, Boolean operator, and value.</p> </li> <li> <p>A list of <code>NestedFilter</code> objects. Each nested filter defines a list of Boolean expressions using a list of resource properties. A nested filter is satisfied if a single object in the list satisfies all Boolean expressions.</p> </li> <li> <p>A list of <code>SearchExpression</code> objects. A search expression object can be nested in a list of search expression objects.</p> </li> <li> <p>A Boolean operator: <code>And</code> or <code>Or</code>.</p> </li> </ul>",
    },
  ),
)

export const SearchExpressionListSchema = t.Array(SearchExpressionSchema, {
  minItems: 1,
  maxItems: 20,
})

export const SearchSortOrderSchema = t.UnionEnum(['Ascending', 'Descending'], {
  default: undefined,
})

export const SearchRequestSchema = t.Object(
  {
    Resource: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    SearchExpression: t.Optional(t.Intersect([SearchExpressionSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ResourcePropertyNameSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SearchSortOrderSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchRequest' },
)

export const SendPipelineExecutionStepFailureResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const SendPipelineExecutionStepFailureRequestSchema = t.Object(
  {
    CallbackToken: t.Intersect([CallbackTokenSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'SendPipelineExecutionStepFailureRequest' },
)

export const SendPipelineExecutionStepSuccessResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const SendPipelineExecutionStepSuccessRequestSchema = t.Object(
  {
    CallbackToken: t.Intersect([CallbackTokenSchema, t.Unknown()]),
    OutputParameters: t.Optional(t.Intersect([OutputParameterListSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'SendPipelineExecutionStepSuccessRequest' },
)

export const StartEdgeDeploymentStageRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'StartEdgeDeploymentStageRequest' },
)

export const StartInferenceExperimentResponseSchema = t.Object({
  InferenceExperimentArn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
})

export const StartInferenceExperimentRequestSchema = t.Object(
  { Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]) },
  { title: 'StartInferenceExperimentRequest' },
)

export const StartMonitoringScheduleRequestSchema = t.Object(
  { MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]) },
  { title: 'StartMonitoringScheduleRequest' },
)

export const StartNotebookInstanceInputSchema = t.Object(
  { NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]) },
  { title: 'StartNotebookInstanceInput' },
)

export const StartPipelineExecutionResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const StartPipelineExecutionRequestSchema = t.Object(
  {
    PipelineName: t.Intersect([PipelineNameOrArnSchema, t.Unknown()]),
    PipelineExecutionDisplayName: t.Optional(
      t.Intersect([PipelineExecutionNameSchema, t.Unknown()]),
    ),
    PipelineParameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
    PipelineExecutionDescription: t.Optional(
      t.Intersect([PipelineExecutionDescriptionSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'StartPipelineExecutionRequest' },
)

export const StopAutoMLJobRequestSchema = t.Object(
  { AutoMLJobName: t.Intersect([AutoMLJobNameSchema, t.Unknown()]) },
  { title: 'StopAutoMLJobRequest' },
)

export const StopCompilationJobRequestSchema = t.Object(
  { CompilationJobName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'StopCompilationJobRequest' },
)

export const StopEdgeDeploymentStageRequestSchema = t.Object(
  {
    EdgeDeploymentPlanName: t.Intersect([EntityNameSchema, t.Unknown()]),
    StageName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'StopEdgeDeploymentStageRequest' },
)

export const StopEdgePackagingJobRequestSchema = t.Object(
  { EdgePackagingJobName: t.Intersect([EntityNameSchema, t.Unknown()]) },
  { title: 'StopEdgePackagingJobRequest' },
)

export const StopHyperParameterTuningJobRequestSchema = t.Object(
  { HyperParameterTuningJobName: t.Intersect([HyperParameterTuningJobNameSchema, t.Unknown()]) },
  { title: 'StopHyperParameterTuningJobRequest' },
)

export const StopInferenceExperimentResponseSchema = t.Object({
  InferenceExperimentArn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
})

export const ModelVariantActionSchema = t.UnionEnum(['Retain', 'Remove', 'Promote'], {
  default: undefined,
})

export const ModelVariantActionMapSchema = t.Record(t.String(), ModelVariantActionSchema, {
  minProperties: 1,
  maxProperties: 2,
})

export const InferenceExperimentStopDesiredStateSchema = t.UnionEnum(['Completed', 'Cancelled'], {
  default: undefined,
})

export const StopInferenceExperimentRequestSchema = t.Object(
  {
    Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]),
    ModelVariantActions: t.Intersect([ModelVariantActionMapSchema, t.Unknown()]),
    DesiredModelVariants: t.Optional(t.Intersect([ModelVariantConfigListSchema, t.Unknown()])),
    DesiredState: t.Optional(t.Intersect([InferenceExperimentStopDesiredStateSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([InferenceExperimentStatusReasonSchema, t.Unknown()])),
  },
  { title: 'StopInferenceExperimentRequest' },
)

export const StopInferenceRecommendationsJobRequestSchema = t.Object(
  { JobName: t.Intersect([RecommendationJobNameSchema, t.Unknown()]) },
  { title: 'StopInferenceRecommendationsJobRequest' },
)

export const StopLabelingJobRequestSchema = t.Object(
  { LabelingJobName: t.Intersect([LabelingJobNameSchema, t.Unknown()]) },
  { title: 'StopLabelingJobRequest' },
)

export const StopMonitoringScheduleRequestSchema = t.Object(
  { MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]) },
  { title: 'StopMonitoringScheduleRequest' },
)

export const StopNotebookInstanceInputSchema = t.Object(
  { NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]) },
  { title: 'StopNotebookInstanceInput' },
)

export const StopPipelineExecutionResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const StopPipelineExecutionRequestSchema = t.Object(
  {
    PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]),
    ClientRequestToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'StopPipelineExecutionRequest' },
)

export const StopProcessingJobRequestSchema = t.Object(
  { ProcessingJobName: t.Intersect([ProcessingJobNameSchema, t.Unknown()]) },
  { title: 'StopProcessingJobRequest' },
)

export const StopTrainingJobRequestSchema = t.Object(
  { TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]) },
  { title: 'StopTrainingJobRequest' },
)

export const StopTransformJobRequestSchema = t.Object(
  { TransformJobName: t.Intersect([TransformJobNameSchema, t.Unknown()]) },
  { title: 'StopTransformJobRequest' },
)

export const UpdateActionResponseSchema = t.Object({
  ActionArn: t.Optional(t.Intersect([ActionArnSchema, t.Unknown()])),
})

export const ListLineageEntityParameterKeySchema = t.Array(StringParameterValueSchema)

export const UpdateActionRequestSchema = t.Object(
  {
    ActionName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ActionStatusSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    PropertiesToRemove: t.Optional(t.Intersect([ListLineageEntityParameterKeySchema, t.Unknown()])),
  },
  { title: 'UpdateActionRequest' },
)

export const UpdateAppImageConfigResponseSchema = t.Object({
  AppImageConfigArn: t.Optional(t.Intersect([AppImageConfigArnSchema, t.Unknown()])),
})

export const UpdateAppImageConfigRequestSchema = t.Object(
  {
    AppImageConfigName: t.Intersect([AppImageConfigNameSchema, t.Unknown()]),
    KernelGatewayImageConfig: t.Optional(
      t.Intersect([KernelGatewayImageConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateAppImageConfigRequest' },
)

export const UpdateArtifactResponseSchema = t.Object({
  ArtifactArn: t.Optional(t.Intersect([ArtifactArnSchema, t.Unknown()])),
})

export const UpdateArtifactRequestSchema = t.Object(
  {
    ArtifactArn: t.Intersect([ArtifactArnSchema, t.Unknown()]),
    ArtifactName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    PropertiesToRemove: t.Optional(t.Intersect([ListLineageEntityParameterKeySchema, t.Unknown()])),
  },
  { title: 'UpdateArtifactRequest' },
)

export const UpdateCodeRepositoryOutputSchema = t.Object({
  CodeRepositoryArn: t.Intersect([CodeRepositoryArnSchema, t.Unknown()]),
})

export const GitConfigForUpdateSchema = t.Object(
  { SecretArn: t.Optional(t.Intersect([SecretArnSchema, t.Unknown()])) },
  {
    description:
      'Specifies configuration details for a Git repository when the repository is updated.',
  },
)

export const UpdateCodeRepositoryInputSchema = t.Object(
  {
    CodeRepositoryName: t.Intersect([EntityNameSchema, t.Unknown()]),
    GitConfig: t.Optional(t.Intersect([GitConfigForUpdateSchema, t.Unknown()])),
  },
  { title: 'UpdateCodeRepositoryInput' },
)

export const UpdateContextResponseSchema = t.Object({
  ContextArn: t.Optional(t.Intersect([ContextArnSchema, t.Unknown()])),
})

export const UpdateContextRequestSchema = t.Object(
  {
    ContextName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([LineageEntityParametersSchema, t.Unknown()])),
    PropertiesToRemove: t.Optional(t.Intersect([ListLineageEntityParameterKeySchema, t.Unknown()])),
  },
  { title: 'UpdateContextRequest' },
)

export const UpdateDeviceFleetRequestSchema = t.Object(
  {
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DeviceFleetDescriptionSchema, t.Unknown()])),
    OutputConfig: t.Intersect([EdgeOutputConfigSchema, t.Unknown()]),
    EnableIotRoleAlias: t.Optional(t.Intersect([EnableIotRoleAliasSchema, t.Unknown()])),
  },
  { title: 'UpdateDeviceFleetRequest' },
)

export const UpdateDevicesRequestSchema = t.Object(
  {
    DeviceFleetName: t.Intersect([EntityNameSchema, t.Unknown()]),
    Devices: t.Intersect([DevicesSchema, t.Unknown()]),
  },
  { title: 'UpdateDevicesRequest' },
)

export const UpdateDomainResponseSchema = t.Object({
  DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
})

export const RStudioServerProDomainSettingsForUpdateSchema = t.Object(
  {
    DomainExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    DefaultResourceSpec: t.Optional(ResourceSpecSchema),
    RStudioConnectUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RStudioPackageManagerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of settings that update the current configuration for the <code>RStudioServerPro</code> Domain-level app.',
  },
)

export const DomainSettingsForUpdateSchema = t.Object(
  {
    RStudioServerProDomainSettingsForUpdate: t.Optional(
      t.Intersect([RStudioServerProDomainSettingsForUpdateSchema, t.Unknown()]),
    ),
    ExecutionRoleIdentityConfig: t.Optional(
      t.Intersect([ExecutionRoleIdentityConfigSchema, t.Unknown()]),
    ),
    SecurityGroupIds: t.Optional(t.Intersect([DomainSecurityGroupIdsSchema, t.Unknown()])),
  },
  { description: 'A collection of <code>Domain</code> configuration settings to update.' },
)

export const UpdateDomainRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    DefaultUserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
    DomainSettingsForUpdate: t.Optional(t.Intersect([DomainSettingsForUpdateSchema, t.Unknown()])),
    DefaultSpaceSettings: t.Optional(t.Intersect([DefaultSpaceSettingsSchema, t.Unknown()])),
    AppSecurityGroupManagement: t.Optional(
      t.Intersect([AppSecurityGroupManagementSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDomainRequest' },
)

export const UpdateEndpointOutputSchema = t.Object({
  EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
})

export const VariantPropertyTypeSchema = t.UnionEnum(
  ['DesiredInstanceCount', 'DesiredWeight', 'DataCaptureConfig'],
  { default: undefined },
)

export const VariantPropertySchema = t.Object(
  { VariantPropertyType: t.Intersect([VariantPropertyTypeSchema, t.Unknown()]) },
  {
    description:
      '<p>Specifies a production variant property type for an Endpoint.</p> <p>If you are updating an endpoint with the <code>RetainAllVariantProperties</code> option of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html">UpdateEndpointInput</a> set to <code>true</code>, the <code>VariantProperty</code> objects listed in the <code>ExcludeRetainedVariantProperties</code> parameter of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html">UpdateEndpointInput</a> override the existing variant properties of the endpoint.</p>',
  },
)

export const VariantPropertyListSchema = t.Array(VariantPropertySchema, {
  minItems: 0,
  maxItems: 3,
})

export const UpdateEndpointInputSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    EndpointConfigName: t.Intersect([EndpointConfigNameSchema, t.Unknown()]),
    RetainAllVariantProperties: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ExcludeRetainedVariantProperties: t.Optional(
      t.Intersect([VariantPropertyListSchema, t.Unknown()]),
    ),
    DeploymentConfig: t.Optional(t.Intersect([DeploymentConfigSchema, t.Unknown()])),
    RetainDeploymentConfig: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateEndpointInput' },
)

export const UpdateEndpointWeightsAndCapacitiesOutputSchema = t.Object({
  EndpointArn: t.Intersect([EndpointArnSchema, t.Unknown()]),
})

export const DesiredWeightAndCapacitySchema = t.Object(
  {
    VariantName: t.Intersect([VariantNameSchema, t.Unknown()]),
    DesiredWeight: t.Optional(t.Intersect([VariantWeightSchema, t.Unknown()])),
    DesiredInstanceCount: t.Optional(t.Intersect([TaskCountSchema, t.Unknown()])),
  },
  { description: 'Specifies weight and capacity values for a production variant.' },
)

export const DesiredWeightAndCapacityListSchema = t.Array(DesiredWeightAndCapacitySchema, {
  minItems: 1,
})

export const UpdateEndpointWeightsAndCapacitiesInputSchema = t.Object(
  {
    EndpointName: t.Intersect([EndpointNameSchema, t.Unknown()]),
    DesiredWeightsAndCapacities: t.Intersect([DesiredWeightAndCapacityListSchema, t.Unknown()]),
  },
  { title: 'UpdateEndpointWeightsAndCapacitiesInput' },
)

export const UpdateExperimentResponseSchema = t.Object({
  ExperimentArn: t.Optional(t.Intersect([ExperimentArnSchema, t.Unknown()])),
})

export const UpdateExperimentRequestSchema = t.Object(
  {
    ExperimentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ExperimentDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateExperimentRequest' },
)

export const UpdateFeatureGroupResponseSchema = t.Object({
  FeatureGroupArn: t.Intersect([FeatureGroupArnSchema, t.Unknown()]),
})

export const FeatureAdditionsSchema = t.Array(FeatureDefinitionSchema, {
  minItems: 1,
  maxItems: 100,
})

export const UpdateFeatureGroupRequestSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    FeatureAdditions: t.Optional(t.Intersect([FeatureAdditionsSchema, t.Unknown()])),
  },
  { title: 'UpdateFeatureGroupRequest' },
)

export const FeatureParameterAdditionsSchema = t.Array(FeatureParameterSchema, { maxItems: 25 })

export const FeatureParameterRemovalsSchema = t.Array(FeatureParameterKeySchema, { maxItems: 25 })

export const UpdateFeatureMetadataRequestSchema = t.Object(
  {
    FeatureGroupName: t.Intersect([FeatureGroupNameSchema, t.Unknown()]),
    FeatureName: t.Intersect([FeatureNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([FeatureDescriptionSchema, t.Unknown()])),
    ParameterAdditions: t.Optional(t.Intersect([FeatureParameterAdditionsSchema, t.Unknown()])),
    ParameterRemovals: t.Optional(t.Intersect([FeatureParameterRemovalsSchema, t.Unknown()])),
  },
  { title: 'UpdateFeatureMetadataRequest' },
)

export const UpdateHubResponseSchema = t.Object({
  HubArn: t.Intersect([HubArnSchema, t.Unknown()]),
})

export const UpdateHubRequestSchema = t.Object(
  {
    HubName: t.Intersect([HubNameSchema, t.Unknown()]),
    HubDescription: t.Optional(t.Intersect([HubDescriptionSchema, t.Unknown()])),
    HubDisplayName: t.Optional(t.Intersect([HubDisplayNameSchema, t.Unknown()])),
    HubSearchKeywords: t.Optional(t.Intersect([HubSearchKeywordListSchema, t.Unknown()])),
  },
  { title: 'UpdateHubRequest' },
)

export const UpdateImageResponseSchema = t.Object({
  ImageArn: t.Optional(t.Intersect([ImageArnSchema, t.Unknown()])),
})

export const ImageDeletePropertySchema = t.String({
  pattern: '(^DisplayName$)|(^Description$)',
  minLength: 1,
  maxLength: 11,
})

export const ImageDeletePropertyListSchema = t.Array(ImageDeletePropertySchema, { maxItems: 2 })

export const UpdateImageRequestSchema = t.Object(
  {
    DeleteProperties: t.Optional(t.Intersect([ImageDeletePropertyListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ImageDescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([ImageDisplayNameSchema, t.Unknown()])),
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateImageRequest' },
)

export const UpdateImageVersionResponseSchema = t.Object({
  ImageVersionArn: t.Optional(t.Intersect([ImageVersionArnSchema, t.Unknown()])),
})

export const UpdateImageVersionRequestSchema = t.Object(
  {
    ImageName: t.Intersect([ImageNameSchema, t.Unknown()]),
    Alias: t.Optional(t.Intersect([SageMakerImageVersionAliasSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([ImageVersionNumberSchema, t.Unknown()])),
    AliasesToAdd: t.Optional(t.Intersect([SageMakerImageVersionAliasesSchema, t.Unknown()])),
    AliasesToDelete: t.Optional(t.Intersect([SageMakerImageVersionAliasesSchema, t.Unknown()])),
    VendorGuidance: t.Optional(t.Intersect([VendorGuidanceSchema, t.Unknown()])),
    JobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    MLFramework: t.Optional(t.Intersect([MLFrameworkSchema, t.Unknown()])),
    ProgrammingLang: t.Optional(t.Intersect([ProgrammingLangSchema, t.Unknown()])),
    Processor: t.Optional(t.Intersect([ProcessorSchema, t.Unknown()])),
    Horovod: t.Optional(t.Intersect([HorovodSchema, t.Unknown()])),
    ReleaseNotes: t.Optional(t.Intersect([ReleaseNotesSchema, t.Unknown()])),
  },
  { title: 'UpdateImageVersionRequest' },
)

export const UpdateInferenceExperimentResponseSchema = t.Object({
  InferenceExperimentArn: t.Intersect([InferenceExperimentArnSchema, t.Unknown()]),
})

export const UpdateInferenceExperimentRequestSchema = t.Object(
  {
    Name: t.Intersect([InferenceExperimentNameSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([InferenceExperimentScheduleSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([InferenceExperimentDescriptionSchema, t.Unknown()])),
    ModelVariants: t.Optional(t.Intersect([ModelVariantConfigListSchema, t.Unknown()])),
    DataStorageConfig: t.Optional(
      t.Intersect([InferenceExperimentDataStorageConfigSchema, t.Unknown()]),
    ),
    ShadowModeConfig: t.Optional(t.Intersect([ShadowModeConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateInferenceExperimentRequest' },
)

export const UpdateModelCardResponseSchema = t.Object({
  ModelCardArn: t.Intersect([ModelCardArnSchema, t.Unknown()]),
})

export const UpdateModelCardRequestSchema = t.Object(
  {
    ModelCardName: t.Intersect([EntityNameSchema, t.Unknown()]),
    Content: t.Optional(t.Intersect([ModelCardContentSchema, t.Unknown()])),
    ModelCardStatus: t.Optional(t.Intersect([ModelCardStatusSchema, t.Unknown()])),
  },
  { title: 'UpdateModelCardRequest' },
)

export const UpdateModelPackageOutputSchema = t.Object({
  ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
})

export const CustomerMetadataKeySchema = t.String({
  pattern: '^\\([\\p\\{L\\}\\p\\{Z\\}\\p\\{N\\}_.:\\/=\\+\\-@]*\\)$\\{1,128\\}',
  minLength: 1,
  maxLength: 128,
})

export const CustomerMetadataKeyListSchema = t.Array(CustomerMetadataKeySchema)

export const UpdateModelPackageInputSchema = t.Object(
  {
    ModelPackageArn: t.Intersect([ModelPackageArnSchema, t.Unknown()]),
    ModelApprovalStatus: t.Optional(t.Intersect([ModelApprovalStatusSchema, t.Unknown()])),
    ApprovalDescription: t.Optional(t.Intersect([ApprovalDescriptionSchema, t.Unknown()])),
    CustomerMetadataProperties: t.Optional(t.Intersect([CustomerMetadataMapSchema, t.Unknown()])),
    CustomerMetadataPropertiesToRemove: t.Optional(
      t.Intersect([CustomerMetadataKeyListSchema, t.Unknown()]),
    ),
    AdditionalInferenceSpecificationsToAdd: t.Optional(
      t.Intersect([AdditionalInferenceSpecificationsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateModelPackageInput' },
)

export const UpdateMonitoringAlertResponseSchema = t.Object({
  MonitoringScheduleArn: t.Intersect([MonitoringScheduleArnSchema, t.Unknown()]),
  MonitoringAlertName: t.Optional(t.Intersect([MonitoringAlertNameSchema, t.Unknown()])),
})

export const UpdateMonitoringAlertRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    MonitoringAlertName: t.Intersect([MonitoringAlertNameSchema, t.Unknown()]),
    DatapointsToAlert: t.Intersect([MonitoringDatapointsToAlertSchema, t.Unknown()]),
    EvaluationPeriod: t.Intersect([MonitoringEvaluationPeriodSchema, t.Unknown()]),
  },
  { title: 'UpdateMonitoringAlertRequest' },
)

export const UpdateMonitoringScheduleResponseSchema = t.Object({
  MonitoringScheduleArn: t.Intersect([MonitoringScheduleArnSchema, t.Unknown()]),
})

export const UpdateMonitoringScheduleRequestSchema = t.Object(
  {
    MonitoringScheduleName: t.Intersect([MonitoringScheduleNameSchema, t.Unknown()]),
    MonitoringScheduleConfig: t.Intersect([MonitoringScheduleConfigSchema, t.Unknown()]),
  },
  { title: 'UpdateMonitoringScheduleRequest' },
)

export const UpdateNotebookInstanceOutputSchema = t.Object({})

export const DisassociateNotebookInstanceLifecycleConfigSchema = t.Boolean()

export const DisassociateNotebookInstanceAcceleratorTypesSchema = t.Boolean()

export const DisassociateDefaultCodeRepositorySchema = t.Boolean()

export const DisassociateAdditionalCodeRepositoriesSchema = t.Boolean()

export const UpdateNotebookInstanceInputSchema = t.Object(
  {
    NotebookInstanceName: t.Intersect([NotebookInstanceNameSchema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    LifecycleConfigName: t.Optional(
      t.Intersect([NotebookInstanceLifecycleConfigNameSchema, t.Unknown()]),
    ),
    DisassociateLifecycleConfig: t.Optional(
      t.Intersect([DisassociateNotebookInstanceLifecycleConfigSchema, t.Unknown()]),
    ),
    VolumeSizeInGB: t.Optional(t.Intersect([NotebookInstanceVolumeSizeInGBSchema, t.Unknown()])),
    DefaultCodeRepository: t.Optional(t.Intersect([CodeRepositoryNameOrUrlSchema, t.Unknown()])),
    AdditionalCodeRepositories: t.Optional(
      t.Intersect([AdditionalCodeRepositoryNamesOrUrlsSchema, t.Unknown()]),
    ),
    AcceleratorTypes: t.Optional(
      t.Intersect([NotebookInstanceAcceleratorTypesSchema, t.Unknown()]),
    ),
    DisassociateAcceleratorTypes: t.Optional(
      t.Intersect([DisassociateNotebookInstanceAcceleratorTypesSchema, t.Unknown()]),
    ),
    DisassociateDefaultCodeRepository: t.Optional(
      t.Intersect([DisassociateDefaultCodeRepositorySchema, t.Unknown()]),
    ),
    DisassociateAdditionalCodeRepositories: t.Optional(
      t.Intersect([DisassociateAdditionalCodeRepositoriesSchema, t.Unknown()]),
    ),
    RootAccess: t.Optional(t.Intersect([RootAccessSchema, t.Unknown()])),
    InstanceMetadataServiceConfiguration: t.Optional(
      t.Intersect([InstanceMetadataServiceConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateNotebookInstanceInput' },
)

export const UpdateNotebookInstanceLifecycleConfigOutputSchema = t.Object({})

export const UpdateNotebookInstanceLifecycleConfigInputSchema = t.Object(
  {
    NotebookInstanceLifecycleConfigName: t.Intersect([
      NotebookInstanceLifecycleConfigNameSchema,
      t.Unknown(),
    ]),
    OnCreate: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
    OnStart: t.Optional(t.Intersect([NotebookInstanceLifecycleConfigListSchema, t.Unknown()])),
  },
  { title: 'UpdateNotebookInstanceLifecycleConfigInput' },
)

export const UpdatePipelineResponseSchema = t.Object({
  PipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
})

export const UpdatePipelineRequestSchema = t.Object(
  {
    PipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    PipelineDisplayName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    PipelineDefinition: t.Optional(t.Intersect([PipelineDefinitionSchema, t.Unknown()])),
    PipelineDefinitionS3Location: t.Optional(
      t.Intersect([PipelineDefinitionS3LocationSchema, t.Unknown()]),
    ),
    PipelineDescription: t.Optional(t.Intersect([PipelineDescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdatePipelineRequest' },
)

export const UpdatePipelineExecutionResponseSchema = t.Object({
  PipelineExecutionArn: t.Optional(t.Intersect([PipelineExecutionArnSchema, t.Unknown()])),
})

export const UpdatePipelineExecutionRequestSchema = t.Object(
  {
    PipelineExecutionArn: t.Intersect([PipelineExecutionArnSchema, t.Unknown()]),
    PipelineExecutionDescription: t.Optional(
      t.Intersect([PipelineExecutionDescriptionSchema, t.Unknown()]),
    ),
    PipelineExecutionDisplayName: t.Optional(
      t.Intersect([PipelineExecutionNameSchema, t.Unknown()]),
    ),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdatePipelineExecutionRequest' },
)

export const UpdateProjectOutputSchema = t.Object({
  ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
})

export const ServiceCatalogProvisioningUpdateDetailsSchema = t.Object(
  {
    ProvisioningArtifactId: t.Optional(t.Intersect([ServiceCatalogEntityIdSchema, t.Unknown()])),
    ProvisioningParameters: t.Optional(t.Intersect([ProvisioningParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Details that you specify to provision a service catalog product. For information about service catalog, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html">What is Amazon Web Services Service Catalog</a>. ',
  },
)

export const UpdateProjectInputSchema = t.Object(
  {
    ProjectName: t.Intersect([ProjectEntityNameSchema, t.Unknown()]),
    ProjectDescription: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    ServiceCatalogProvisioningUpdateDetails: t.Optional(
      t.Intersect([ServiceCatalogProvisioningUpdateDetailsSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectInput' },
)

export const UpdateSpaceResponseSchema = t.Object({
  SpaceArn: t.Optional(t.Intersect([SpaceArnSchema, t.Unknown()])),
})

export const UpdateSpaceRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    SpaceName: t.Intersect([SpaceNameSchema, t.Unknown()]),
    SpaceSettings: t.Optional(t.Intersect([SpaceSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdateSpaceRequest' },
)

export const UpdateTrainingJobResponseSchema = t.Object({
  TrainingJobArn: t.Intersect([TrainingJobArnSchema, t.Unknown()]),
})

export const ProfilerConfigForUpdateSchema = t.Object(
  {
    S3OutputPath: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    ProfilingIntervalInMilliseconds: t.Optional(
      t.Intersect([ProfilingIntervalInMillisecondsSchema, t.Unknown()]),
    ),
    ProfilingParameters: t.Optional(t.Intersect([ProfilingParametersSchema, t.Unknown()])),
    DisableProfiler: t.Optional(t.Intersect([DisableProfilerSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information for updating the Amazon SageMaker Debugger profile parameters, system and framework metrics configurations, and storage paths.',
  },
)

export const ResourceConfigForUpdateSchema = t.Object(
  { KeepAlivePeriodInSeconds: t.Intersect([KeepAlivePeriodInSecondsSchema, t.Unknown()]) },
  {
    description:
      'The <code>ResourceConfig</code> to update <code>KeepAlivePeriodInSeconds</code>. Other fields in the <code>ResourceConfig</code> cannot be updated.',
  },
)

export const UpdateTrainingJobRequestSchema = t.Object(
  {
    TrainingJobName: t.Intersect([TrainingJobNameSchema, t.Unknown()]),
    ProfilerConfig: t.Optional(t.Intersect([ProfilerConfigForUpdateSchema, t.Unknown()])),
    ProfilerRuleConfigurations: t.Optional(
      t.Intersect([ProfilerRuleConfigurationsSchema, t.Unknown()]),
    ),
    ResourceConfig: t.Optional(t.Intersect([ResourceConfigForUpdateSchema, t.Unknown()])),
  },
  { title: 'UpdateTrainingJobRequest' },
)

export const UpdateTrialResponseSchema = t.Object({
  TrialArn: t.Optional(t.Intersect([TrialArnSchema, t.Unknown()])),
})

export const UpdateTrialRequestSchema = t.Object(
  {
    TrialName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
  },
  { title: 'UpdateTrialRequest' },
)

export const UpdateTrialComponentResponseSchema = t.Object({
  TrialComponentArn: t.Optional(t.Intersect([TrialComponentArnSchema, t.Unknown()])),
})

export const TrialComponentKey256Schema = t.String({ pattern: '.*', maxLength: 256 })

export const ListTrialComponentKey256Schema = t.Array(TrialComponentKey256Schema)

export const UpdateTrialComponentRequestSchema = t.Object(
  {
    TrialComponentName: t.Intersect([ExperimentEntityNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([ExperimentEntityNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TrialComponentStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([TrialComponentParametersSchema, t.Unknown()])),
    ParametersToRemove: t.Optional(t.Intersect([ListTrialComponentKey256Schema, t.Unknown()])),
    InputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    InputArtifactsToRemove: t.Optional(t.Intersect([ListTrialComponentKey256Schema, t.Unknown()])),
    OutputArtifacts: t.Optional(t.Intersect([TrialComponentArtifactsSchema, t.Unknown()])),
    OutputArtifactsToRemove: t.Optional(t.Intersect([ListTrialComponentKey256Schema, t.Unknown()])),
  },
  { title: 'UpdateTrialComponentRequest' },
)

export const UpdateUserProfileResponseSchema = t.Object({
  UserProfileArn: t.Optional(t.Intersect([UserProfileArnSchema, t.Unknown()])),
})

export const UpdateUserProfileRequestSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    UserProfileName: t.Intersect([UserProfileNameSchema, t.Unknown()]),
    UserSettings: t.Optional(t.Intersect([UserSettingsSchema, t.Unknown()])),
  },
  { title: 'UpdateUserProfileRequest' },
)

export const UpdateWorkforceResponseSchema = t.Object({
  Workforce: t.Intersect([WorkforceSchema, t.Unknown()]),
})

export const UpdateWorkforceRequestSchema = t.Object(
  {
    WorkforceName: t.Intersect([WorkforceNameSchema, t.Unknown()]),
    SourceIpConfig: t.Optional(t.Intersect([SourceIpConfigSchema, t.Unknown()])),
    OidcConfig: t.Optional(t.Intersect([OidcConfigSchema, t.Unknown()])),
    WorkforceVpcConfig: t.Optional(t.Intersect([WorkforceVpcConfigRequestSchema, t.Unknown()])),
  },
  { title: 'UpdateWorkforceRequest' },
)

export const UpdateWorkteamResponseSchema = t.Object({
  Workteam: t.Intersect([WorkteamSchema, t.Unknown()]),
})

export const UpdateWorkteamRequestSchema = t.Object(
  {
    WorkteamName: t.Intersect([WorkteamNameSchema, t.Unknown()]),
    MemberDefinitions: t.Optional(t.Intersect([MemberDefinitionsSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([String200Schema, t.Unknown()])),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateWorkteamRequest' },
)

export const AutoMLProcessingUnitSchema = t.UnionEnum(['CPU', 'GPU'], { default: undefined })

export const ConfigKeySchema = t.String({ pattern: '.*', minLength: 1, maxLength: 256 })

export const EnvironmentKeySchema = t.String({ pattern: '[a-zA-Z_][a-zA-Z0-9_]*', maxLength: 1024 })

export const HyperParameterKeySchema = t.String({ pattern: '.*', maxLength: 256 })

export const HyperParameterTrainingJobEnvironmentKeySchema = t.String({
  pattern: '[a-zA-Z_][a-zA-Z0-9_]*',
  maxLength: 512,
})

export const ProcessingEnvironmentKeySchema = t.String({
  pattern: '[a-zA-Z_][a-zA-Z0-9_]*',
  maxLength: 256,
})

export const TrainingEnvironmentKeySchema = t.String({
  pattern: '[a-zA-Z_][a-zA-Z0-9_]*',
  maxLength: 512,
})

export const TransformEnvironmentKeySchema = t.String({
  pattern: '[a-zA-Z_][a-zA-Z0-9_]{0,1023}',
  maxLength: 1024,
})

export const TrialComponentKey64Schema = t.String({ pattern: '.*', maxLength: 64 })
