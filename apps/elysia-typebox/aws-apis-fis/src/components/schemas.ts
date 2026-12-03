import { t } from 'elysia'

export const ExperimentTemplateIdSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTemplateDescriptionSchema = t.String({
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export const TargetResourceTypeIdSchema = t.String({ pattern: '[\\S]+', maxLength: 128 })

export const ResourceArnSchema = t.String({ pattern: '[\\S]+', minLength: 20, maxLength: 2048 })

export const ResourceArnListSchema = t.Array(ResourceArnSchema, { maxItems: 5 })

export const TagValueSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, { maxProperties: 50 })

export const ExperimentTemplateTargetFilterPathSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 256,
})

export const ExperimentTemplateTargetFilterValueSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 128,
})

export const ExperimentTemplateTargetFilterValuesSchema = t.Array(
  ExperimentTemplateTargetFilterValueSchema,
)

export const ExperimentTemplateTargetFilterSchema = t.Object(
  {
    path: t.Optional(t.Intersect([ExperimentTemplateTargetFilterPathSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ExperimentTemplateTargetFilterValuesSchema, t.Unknown()])),
  },
  { description: 'Describes a filter used for the target resources in an experiment template.' },
)

export const ExperimentTemplateTargetFilterListSchema = t.Array(
  ExperimentTemplateTargetFilterSchema,
)

export const ExperimentTemplateTargetSelectionModeSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 64,
})

export const ExperimentTemplateTargetParameterValueSchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$',
  minLength: 1,
  maxLength: 1024,
})

export const ExperimentTemplateTargetParameterMapSchema = t.Record(
  t.String(),
  ExperimentTemplateTargetParameterValueSchema,
)

export const ExperimentTemplateTargetSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([TargetResourceTypeIdSchema, t.Unknown()])),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExperimentTemplateTargetFilterListSchema, t.Unknown()])),
    selectionMode: t.Optional(
      t.Intersect([ExperimentTemplateTargetSelectionModeSchema, t.Unknown()]),
    ),
    parameters: t.Optional(t.Intersect([ExperimentTemplateTargetParameterMapSchema, t.Unknown()])),
  },
  { description: 'Describes a target for an experiment template.' },
)

export const ExperimentTemplateTargetMapSchema = t.Record(
  t.String(),
  ExperimentTemplateTargetSchema,
)

export const ActionIdSchema = t.String({ pattern: '[\\S]+', maxLength: 128 })

export const ExperimentTemplateActionDescriptionSchema = t.String({
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export const ExperimentTemplateActionParameterSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 1024,
})

export const ExperimentTemplateActionParameterMapSchema = t.Record(
  t.String(),
  ExperimentTemplateActionParameterSchema,
)

export const ExperimentTemplateTargetNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTemplateActionTargetMapSchema = t.Record(
  t.String(),
  ExperimentTemplateTargetNameSchema,
)

export const ExperimentTemplateActionStartAfterSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 64,
})

export const ExperimentTemplateActionStartAfterListSchema = t.Array(
  ExperimentTemplateActionStartAfterSchema,
)

export const ExperimentTemplateActionSchema = t.Object(
  {
    actionId: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ExperimentTemplateActionDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ExperimentTemplateActionParameterMapSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentTemplateActionTargetMapSchema, t.Unknown()])),
    startAfter: t.Optional(
      t.Intersect([ExperimentTemplateActionStartAfterListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an action for an experiment template.' },
)

export const ExperimentTemplateActionMapSchema = t.Record(
  t.String(),
  ExperimentTemplateActionSchema,
)

export const StopConditionSourceSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const StopConditionValueSchema = t.String({
  pattern: '[\\s\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export const ExperimentTemplateStopConditionSchema = t.Object(
  {
    source: t.Optional(t.Intersect([StopConditionSourceSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StopConditionValueSchema, t.Unknown()])),
  },
  { description: 'Describes a stop condition for an experiment template.' },
)

export const ExperimentTemplateStopConditionListSchema = t.Array(
  ExperimentTemplateStopConditionSchema,
)

export const CreationTimeSchema = t.Date()

export const LastUpdateTimeSchema = t.Date()

export const RoleArnSchema = t.String({ pattern: '[\\S]+', minLength: 20, maxLength: 2048 })

export const CloudWatchLogGroupArnSchema = t.String({
  pattern: '[\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = t.Object(
  { logGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])) },
  { description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.' },
)

export const S3BucketNameSchema = t.String({ pattern: '[\\S]+', minLength: 3, maxLength: 63 })

export const S3ObjectKeySchema = t.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 1024 })

export const ExperimentTemplateS3LogConfigurationSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: 'Describes the configuration for experiment logging to Amazon S3.' },
)

export const LogSchemaVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const ExperimentTemplateLogConfigurationSchema = t.Object(
  {
    cloudWatchLogsConfiguration: t.Optional(
      t.Intersect([ExperimentTemplateCloudWatchLogsLogConfigurationSchema, t.Unknown()]),
    ),
    s3Configuration: t.Optional(
      t.Intersect([ExperimentTemplateS3LogConfigurationSchema, t.Unknown()]),
    ),
    logSchemaVersion: t.Optional(t.Intersect([LogSchemaVersionSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration for experiment logging.' },
)

export const ExperimentTemplateSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ExperimentTemplateIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ExperimentTemplateDescriptionSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentTemplateTargetMapSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([ExperimentTemplateActionMapSchema, t.Unknown()])),
    stopConditions: t.Optional(
      t.Intersect([ExperimentTemplateStopConditionListSchema, t.Unknown()]),
    ),
    creationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    logConfiguration: t.Optional(
      t.Intersect([ExperimentTemplateLogConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an experiment template.' },
)

export const CreateExperimentTemplateResponseSchema = t.Object({
  experimentTemplate: t.Optional(t.Intersect([ExperimentTemplateSchema, t.Unknown()])),
})

export const CreateExperimentTemplateStopConditionInputSchema = t.Object(
  {
    source: t.Intersect([StopConditionSourceSchema, t.Unknown()]),
    value: t.Optional(t.Intersect([StopConditionValueSchema, t.Unknown()])),
  },
  { description: 'Specifies a stop condition for an experiment template.' },
)

export const ExperimentTemplateTargetInputFilterSchema = t.Object(
  {
    path: t.Intersect([ExperimentTemplateTargetFilterPathSchema, t.Unknown()]),
    values: t.Intersect([ExperimentTemplateTargetFilterValuesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export const ExperimentTemplateTargetFilterInputListSchema = t.Array(
  ExperimentTemplateTargetInputFilterSchema,
)

export const CreateExperimentTemplateTargetInputSchema = t.Object(
  {
    resourceType: t.Intersect([TargetResourceTypeIdSchema, t.Unknown()]),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExperimentTemplateTargetFilterInputListSchema, t.Unknown()])),
    selectionMode: t.Intersect([ExperimentTemplateTargetSelectionModeSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ExperimentTemplateTargetParameterMapSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export const CreateExperimentTemplateActionInputSchema = t.Object(
  {
    actionId: t.Intersect([ActionIdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ExperimentTemplateActionDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ExperimentTemplateActionParameterMapSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentTemplateActionTargetMapSchema, t.Unknown()])),
    startAfter: t.Optional(
      t.Intersect([ExperimentTemplateActionStartAfterListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = t.Object(
  { logGroupArn: t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()]) },
  { description: 'Specifies the configuration for experiment logging to Amazon CloudWatch Logs.' },
)

export const ExperimentTemplateS3LogConfigurationInputSchema = t.Object(
  {
    bucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    prefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration for experiment logging to Amazon S3.' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DeleteExperimentTemplateResponseSchema = t.Object({
  experimentTemplate: t.Optional(t.Intersect([ExperimentTemplateSchema, t.Unknown()])),
})

export const ActionDescriptionSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 512 })

export const ActionParameterDescriptionSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 512 })

export const ActionParameterRequiredSchema = t.Boolean()

export const ActionParameterSchema = t.Object(
  {
    description: t.Optional(t.Intersect([ActionParameterDescriptionSchema, t.Unknown()])),
    required: t.Optional(t.Intersect([ActionParameterRequiredSchema, t.Unknown()])),
  },
  { description: 'Describes a parameter for an action.' },
)

export const ActionParameterMapSchema = t.Record(t.String(), ActionParameterSchema)

export const ActionTargetSchema = t.Object(
  { resourceType: t.Optional(t.Intersect([TargetResourceTypeIdSchema, t.Unknown()])) },
  { description: 'Describes a target for an action.' },
)

export const ActionTargetMapSchema = t.Record(t.String(), ActionTargetSchema)

export const ActionSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ActionParameterMapSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ActionTargetMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
  },
)

export const GetActionResponseSchema = t.Object({
  action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
})

export const ExperimentIdSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentStatusSchema = t.UnionEnum(
  ['pending', 'initiating', 'running', 'completed', 'stopping', 'stopped', 'failed'],
  { default: undefined },
)

export const ExperimentStatusReasonSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 512 })

export const ExperimentStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ExperimentStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([ExperimentStatusReasonSchema, t.Unknown()])),
  },
  { description: 'Describes the state of an experiment.' },
)

export const ExperimentTargetFilterPathSchema = t.String({ pattern: '[\\S]+', maxLength: 256 })

export const ExperimentTargetFilterValueSchema = t.String({ pattern: '[\\S]+', maxLength: 128 })

export const ExperimentTargetFilterValuesSchema = t.Array(ExperimentTargetFilterValueSchema)

export const ExperimentTargetFilterSchema = t.Object(
  {
    path: t.Optional(t.Intersect([ExperimentTargetFilterPathSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ExperimentTargetFilterValuesSchema, t.Unknown()])),
  },
  { description: 'Describes a filter used for the target resources in an experiment.' },
)

export const ExperimentTargetFilterListSchema = t.Array(ExperimentTargetFilterSchema)

export const ExperimentTargetSelectionModeSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTargetParameterValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ExperimentTargetParameterMapSchema = t.Record(
  t.String(),
  ExperimentTargetParameterValueSchema,
)

export const ExperimentTargetSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([TargetResourceTypeIdSchema, t.Unknown()])),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExperimentTargetFilterListSchema, t.Unknown()])),
    selectionMode: t.Optional(t.Intersect([ExperimentTargetSelectionModeSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ExperimentTargetParameterMapSchema, t.Unknown()])),
  },
  { description: 'Describes a target for an experiment.' },
)

export const ExperimentTargetMapSchema = t.Record(t.String(), ExperimentTargetSchema)

export const ExperimentActionDescriptionSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 512 })

export const ExperimentActionParameterSchema = t.String({ pattern: '[\\S]+', maxLength: 1024 })

export const ExperimentActionParameterMapSchema = t.Record(
  t.String(),
  ExperimentActionParameterSchema,
)

export const ExperimentTargetNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentActionTargetMapSchema = t.Record(t.String(), ExperimentTargetNameSchema)

export const ExperimentActionStartAfterSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentActionStartAfterListSchema = t.Array(ExperimentActionStartAfterSchema)

export const ExperimentActionStatusSchema = t.UnionEnum(
  ['pending', 'initiating', 'running', 'completed', 'cancelled', 'stopping', 'stopped', 'failed'],
  { default: undefined },
)

export const ExperimentActionStatusReasonSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 512 })

export const ExperimentActionStateSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ExperimentActionStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([ExperimentActionStatusReasonSchema, t.Unknown()])),
  },
  { description: 'Describes the state of an action.' },
)

export const ExperimentActionStartTimeSchema = t.Date()

export const ExperimentActionEndTimeSchema = t.Date()

export const ExperimentActionSchema = t.Object(
  {
    actionId: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ExperimentActionDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ExperimentActionParameterMapSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentActionTargetMapSchema, t.Unknown()])),
    startAfter: t.Optional(t.Intersect([ExperimentActionStartAfterListSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ExperimentActionStateSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([ExperimentActionStartTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([ExperimentActionEndTimeSchema, t.Unknown()])),
  },
  { description: 'Describes the action for an experiment.' },
)

export const ExperimentActionMapSchema = t.Record(t.String(), ExperimentActionSchema)

export const ExperimentStopConditionSchema = t.Object(
  {
    source: t.Optional(t.Intersect([StopConditionSourceSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StopConditionValueSchema, t.Unknown()])),
  },
  { description: 'Describes the stop condition for an experiment.' },
)

export const ExperimentStopConditionListSchema = t.Array(ExperimentStopConditionSchema)

export const ExperimentStartTimeSchema = t.Date()

export const ExperimentEndTimeSchema = t.Date()

export const ExperimentCloudWatchLogsLogConfigurationSchema = t.Object(
  { logGroupArn: t.Optional(t.Intersect([CloudWatchLogGroupArnSchema, t.Unknown()])) },
  { description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.' },
)

export const ExperimentS3LogConfigurationSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  },
  { description: 'Describes the configuration for experiment logging to Amazon S3.' },
)

export const ExperimentLogConfigurationSchema = t.Object(
  {
    cloudWatchLogsConfiguration: t.Optional(
      t.Intersect([ExperimentCloudWatchLogsLogConfigurationSchema, t.Unknown()]),
    ),
    s3Configuration: t.Optional(t.Intersect([ExperimentS3LogConfigurationSchema, t.Unknown()])),
    logSchemaVersion: t.Optional(t.Intersect([LogSchemaVersionSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration for experiment logging.' },
)

export const ExperimentSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ExperimentIdSchema, t.Unknown()])),
    experimentTemplateId: t.Optional(t.Intersect([ExperimentTemplateIdSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ExperimentStateSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentTargetMapSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([ExperimentActionMapSchema, t.Unknown()])),
    stopConditions: t.Optional(t.Intersect([ExperimentStopConditionListSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([ExperimentStartTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([ExperimentEndTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    logConfiguration: t.Optional(t.Intersect([ExperimentLogConfigurationSchema, t.Unknown()])),
  },
  { description: 'Describes an experiment.' },
)

export const GetExperimentResponseSchema = t.Object({
  experiment: t.Optional(t.Intersect([ExperimentSchema, t.Unknown()])),
})

export const GetExperimentTemplateResponseSchema = t.Object({
  experimentTemplate: t.Optional(t.Intersect([ExperimentTemplateSchema, t.Unknown()])),
})

export const TargetResourceTypeDescriptionSchema = t.String({
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export const TargetResourceTypeParameterDescriptionSchema = t.String({
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export const TargetResourceTypeParameterRequiredSchema = t.Boolean()

export const TargetResourceTypeParameterSchema = t.Object(
  {
    description: t.Optional(
      t.Intersect([TargetResourceTypeParameterDescriptionSchema, t.Unknown()]),
    ),
    required: t.Optional(t.Intersect([TargetResourceTypeParameterRequiredSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
  },
)

export const TargetResourceTypeParameterMapSchema = t.Record(
  t.String(),
  TargetResourceTypeParameterSchema,
)

export const TargetResourceTypeSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([TargetResourceTypeIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([TargetResourceTypeDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([TargetResourceTypeParameterMapSchema, t.Unknown()])),
  },
  { description: 'Describes a resource type.' },
)

export const GetTargetResourceTypeResponseSchema = t.Object({
  targetResourceType: t.Optional(t.Intersect([TargetResourceTypeSchema, t.Unknown()])),
})

export const ActionSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ActionTargetMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of an action.' },
)

export const ActionSummaryListSchema = t.Array(ActionSummarySchema)

export const NextTokenSchema = t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })

export const ListActionsResponseSchema = t.Object({
  actions: t.Optional(t.Intersect([ActionSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExperimentTemplateSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ExperimentTemplateIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ExperimentTemplateDescriptionSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([LastUpdateTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of an experiment template.' },
)

export const ExperimentTemplateSummaryListSchema = t.Array(ExperimentTemplateSummarySchema)

export const ListExperimentTemplatesResponseSchema = t.Object({
  experimentTemplates: t.Optional(t.Intersect([ExperimentTemplateSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExperimentSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ExperimentIdSchema, t.Unknown()])),
    experimentTemplateId: t.Optional(t.Intersect([ExperimentTemplateIdSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ExperimentStateSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of an experiment.' },
)

export const ExperimentSummaryListSchema = t.Array(ExperimentSummarySchema)

export const ListExperimentsResponseSchema = t.Object({
  experiments: t.Optional(t.Intersect([ExperimentSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TargetResourceTypeSummarySchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([TargetResourceTypeIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([TargetResourceTypeDescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes a resource type.' },
)

export const TargetResourceTypeSummaryListSchema = t.Array(TargetResourceTypeSummarySchema)

export const ListTargetResourceTypesResponseSchema = t.Object({
  targetResourceTypes: t.Optional(t.Intersect([TargetResourceTypeSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StartExperimentResponseSchema = t.Object({
  experiment: t.Optional(t.Intersect([ExperimentSchema, t.Unknown()])),
})

export const StopExperimentResponseSchema = t.Object({
  experiment: t.Optional(t.Intersect([ExperimentSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ pattern: '[\\s\\S]+', maxLength: 128 })

export const UpdateExperimentTemplateResponseSchema = t.Object({
  experimentTemplate: t.Optional(t.Intersect([ExperimentTemplateSchema, t.Unknown()])),
})

export const UpdateExperimentTemplateStopConditionInputSchema = t.Object(
  {
    source: t.Intersect([StopConditionSourceSchema, t.Unknown()]),
    value: t.Optional(t.Intersect([StopConditionValueSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
  },
)

export const UpdateExperimentTemplateTargetInputSchema = t.Object(
  {
    resourceType: t.Intersect([TargetResourceTypeIdSchema, t.Unknown()]),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    resourceTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExperimentTemplateTargetFilterInputListSchema, t.Unknown()])),
    selectionMode: t.Intersect([ExperimentTemplateTargetSelectionModeSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ExperimentTemplateTargetParameterMapSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
  },
)

export const UpdateExperimentTemplateActionInputItemSchema = t.Object(
  {
    actionId: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ExperimentTemplateActionDescriptionSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([ExperimentTemplateActionParameterMapSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([ExperimentTemplateActionTargetMapSchema, t.Unknown()])),
    startAfter: t.Optional(
      t.Intersect([ExperimentTemplateActionStartAfterListSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies an action for an experiment template.' },
)

export const ActionParameterNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ActionTargetNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ClientTokenSchema = t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })

export const CreateExperimentTemplateActionInputMapSchema = t.Record(
  t.String(),
  CreateExperimentTemplateActionInputSchema,
)

export const CreateExperimentTemplateLogConfigurationInputSchema = t.Object(
  {
    cloudWatchLogsConfiguration: t.Optional(
      t.Intersect([ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema, t.Unknown()]),
    ),
    s3Configuration: t.Optional(
      t.Intersect([ExperimentTemplateS3LogConfigurationInputSchema, t.Unknown()]),
    ),
    logSchemaVersion: t.Intersect([LogSchemaVersionSchema, t.Unknown()]),
  },
  { description: 'Specifies the configuration for experiment logging.' },
)

export const CreateExperimentTemplateStopConditionInputListSchema = t.Array(
  CreateExperimentTemplateStopConditionInputSchema,
)

export const CreateExperimentTemplateTargetInputMapSchema = t.Record(
  t.String(),
  CreateExperimentTemplateTargetInputSchema,
)

export const CreateExperimentTemplateRequestSchema = t.Object(
  {
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    description: t.Intersect([ExperimentTemplateDescriptionSchema, t.Unknown()]),
    stopConditions: t.Intersect([
      CreateExperimentTemplateStopConditionInputListSchema,
      t.Unknown(),
    ]),
    targets: t.Optional(t.Intersect([CreateExperimentTemplateTargetInputMapSchema, t.Unknown()])),
    actions: t.Intersect([CreateExperimentTemplateActionInputMapSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    logConfiguration: t.Optional(
      t.Intersect([CreateExperimentTemplateLogConfigurationInputSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateExperimentTemplateRequest' },
)

export const DeleteExperimentTemplateRequestSchema = t.Object(
  {},
  { title: 'DeleteExperimentTemplateRequest' },
)

export const ExperimentActionNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentActionParameterNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentActionTargetNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTargetParameterNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTemplateActionNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const ExperimentTemplateActionParameterNameSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 64,
})

export const ExperimentTemplateActionTargetNameSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 64,
})

export const ExperimentTemplateTargetParameterNameSchema = t.String({
  pattern: '[\\S]+',
  maxLength: 64,
})

export const GetActionRequestSchema = t.Object({}, { title: 'GetActionRequest' })

export const GetExperimentRequestSchema = t.Object({}, { title: 'GetExperimentRequest' })

export const GetExperimentTemplateRequestSchema = t.Object(
  {},
  { title: 'GetExperimentTemplateRequest' },
)

export const GetTargetResourceTypeRequestSchema = t.Object(
  {},
  { title: 'GetTargetResourceTypeRequest' },
)

export const ListActionsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListActionsRequestSchema = t.Object({}, { title: 'ListActionsRequest' })

export const ListExperimentTemplatesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListExperimentTemplatesRequestSchema = t.Object(
  {},
  { title: 'ListExperimentTemplatesRequest' },
)

export const ListExperimentsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListExperimentsRequestSchema = t.Object({}, { title: 'ListExperimentsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTargetResourceTypesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListTargetResourceTypesRequestSchema = t.Object(
  {},
  { title: 'ListTargetResourceTypesRequest' },
)

export const StartExperimentRequestSchema = t.Object(
  {
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    experimentTemplateId: t.Intersect([ExperimentTemplateIdSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'StartExperimentRequest' },
)

export const StopExperimentRequestSchema = t.Object({}, { title: 'StopExperimentRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TargetResourceTypeParameterNameSchema = t.String({ pattern: '[\\S]+', maxLength: 64 })

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateExperimentTemplateActionInputMapSchema = t.Record(
  t.String(),
  UpdateExperimentTemplateActionInputItemSchema,
)

export const UpdateExperimentTemplateLogConfigurationInputSchema = t.Object(
  {
    cloudWatchLogsConfiguration: t.Optional(
      t.Intersect([ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema, t.Unknown()]),
    ),
    s3Configuration: t.Optional(
      t.Intersect([ExperimentTemplateS3LogConfigurationInputSchema, t.Unknown()]),
    ),
    logSchemaVersion: t.Optional(t.Intersect([LogSchemaVersionSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration for experiment logging.' },
)

export const UpdateExperimentTemplateStopConditionInputListSchema = t.Array(
  UpdateExperimentTemplateStopConditionInputSchema,
)

export const UpdateExperimentTemplateTargetInputMapSchema = t.Record(
  t.String(),
  UpdateExperimentTemplateTargetInputSchema,
)

export const UpdateExperimentTemplateRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([ExperimentTemplateDescriptionSchema, t.Unknown()])),
    stopConditions: t.Optional(
      t.Intersect([UpdateExperimentTemplateStopConditionInputListSchema, t.Unknown()]),
    ),
    targets: t.Optional(t.Intersect([UpdateExperimentTemplateTargetInputMapSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([UpdateExperimentTemplateActionInputMapSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    logConfiguration: t.Optional(
      t.Intersect([UpdateExperimentTemplateLogConfigurationInputSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateExperimentTemplateRequest' },
)
