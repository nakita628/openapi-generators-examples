import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ExperimentTemplateIdSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateId = typeof ExperimentTemplateIdSchema.infer

export const ExperimentTemplateDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExperimentTemplateDescription = typeof ExperimentTemplateDescriptionSchema.infer

export const TargetResourceTypeIdSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TargetResourceTypeId = typeof TargetResourceTypeIdSchema.infer

export const ResourceArnSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceArnListSchema = type(type(ResourceArnSchema).array()).and(
  type('unknown[] <= 5'),
)

export type ResourceArnList = typeof ResourceArnListSchema.infer

export const TagValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ExperimentTemplateTargetFilterPathSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExperimentTemplateTargetFilterPath =
  typeof ExperimentTemplateTargetFilterPathSchema.infer

export const ExperimentTemplateTargetFilterValueSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ExperimentTemplateTargetFilterValue =
  typeof ExperimentTemplateTargetFilterValueSchema.infer

export const ExperimentTemplateTargetFilterValuesSchema = type(
  ExperimentTemplateTargetFilterValueSchema,
).array()

export type ExperimentTemplateTargetFilterValues =
  typeof ExperimentTemplateTargetFilterValuesSchema.infer

export const ExperimentTemplateTargetFilterSchema = type({
  'path?': type(ExperimentTemplateTargetFilterPathSchema).and(
    type('unknown').describe('The attribute path for the filter.'),
  ),
  'values?': type(ExperimentTemplateTargetFilterValuesSchema).and(
    type('unknown').describe('The attribute values for the filter.'),
  ),
}).describe('Describes a filter used for the target resources in an experiment template.')

export type ExperimentTemplateTargetFilter = typeof ExperimentTemplateTargetFilterSchema.infer

export const ExperimentTemplateTargetFilterListSchema = type(
  ExperimentTemplateTargetFilterSchema,
).array()

export type ExperimentTemplateTargetFilterList =
  typeof ExperimentTemplateTargetFilterListSchema.infer

export const ExperimentTemplateTargetSelectionModeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateTargetSelectionMode =
  typeof ExperimentTemplateTargetSelectionModeSchema.infer

export const ExperimentTemplateTargetParameterValueSchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]+$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExperimentTemplateTargetParameterValue =
  typeof ExperimentTemplateTargetParameterValueSchema.infer

export const ExperimentTemplateTargetParameterMapSchema = type({
  '[string]': ExperimentTemplateTargetParameterValueSchema,
})

export type ExperimentTemplateTargetParameterMap =
  typeof ExperimentTemplateTargetParameterMapSchema.infer

export const ExperimentTemplateTargetSchema = type({
  'resourceType?': type(TargetResourceTypeIdSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the targets.'),
  ),
  'resourceTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the target resources.'),
  ),
  'filters?': type(ExperimentTemplateTargetFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to identify target resources using specific attributes.',
    ),
  ),
  'selectionMode?': type(ExperimentTemplateTargetSelectionModeSchema).and(
    type('unknown').describe('Scopes the identified resources to a specific count or percentage.'),
  ),
  'parameters?': type(ExperimentTemplateTargetParameterMapSchema).and(
    type('unknown').describe('The resource type parameters.'),
  ),
}).describe('Describes a target for an experiment template.')

export type ExperimentTemplateTarget = typeof ExperimentTemplateTargetSchema.infer

export const ExperimentTemplateTargetMapSchema = type({
  '[string]': ExperimentTemplateTargetSchema,
})

export type ExperimentTemplateTargetMap = typeof ExperimentTemplateTargetMapSchema.infer

export const ActionIdSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ActionId = typeof ActionIdSchema.infer

export const ExperimentTemplateActionDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExperimentTemplateActionDescription =
  typeof ExperimentTemplateActionDescriptionSchema.infer

export const ExperimentTemplateActionParameterSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExperimentTemplateActionParameter = typeof ExperimentTemplateActionParameterSchema.infer

export const ExperimentTemplateActionParameterMapSchema = type({
  '[string]': ExperimentTemplateActionParameterSchema,
})

export type ExperimentTemplateActionParameterMap =
  typeof ExperimentTemplateActionParameterMapSchema.infer

export const ExperimentTemplateTargetNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateTargetName = typeof ExperimentTemplateTargetNameSchema.infer

export const ExperimentTemplateActionTargetMapSchema = type({
  '[string]': ExperimentTemplateTargetNameSchema,
})

export type ExperimentTemplateActionTargetMap = typeof ExperimentTemplateActionTargetMapSchema.infer

export const ExperimentTemplateActionStartAfterSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateActionStartAfter =
  typeof ExperimentTemplateActionStartAfterSchema.infer

export const ExperimentTemplateActionStartAfterListSchema = type(
  ExperimentTemplateActionStartAfterSchema,
).array()

export type ExperimentTemplateActionStartAfterList =
  typeof ExperimentTemplateActionStartAfterListSchema.infer

export const ExperimentTemplateActionSchema = type({
  'actionId?': type(ActionIdSchema).and(type('unknown').describe('The ID of the action.')),
  'description?': type(ExperimentTemplateActionDescriptionSchema).and(
    type('unknown').describe('A description for the action.'),
  ),
  'parameters?': type(ExperimentTemplateActionParameterMapSchema).and(
    type('unknown').describe('The parameters for the action.'),
  ),
  'targets?': type(ExperimentTemplateActionTargetMapSchema).and(
    type('unknown').describe('The targets for the action.'),
  ),
  'startAfter?': type(ExperimentTemplateActionStartAfterListSchema).and(
    type('unknown').describe(
      'The name of the action that must be completed before the current action starts.',
    ),
  ),
}).describe('Describes an action for an experiment template.')

export type ExperimentTemplateAction = typeof ExperimentTemplateActionSchema.infer

export const ExperimentTemplateActionMapSchema = type({
  '[string]': ExperimentTemplateActionSchema,
})

export type ExperimentTemplateActionMap = typeof ExperimentTemplateActionMapSchema.infer

export const StopConditionSourceSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type StopConditionSource = typeof StopConditionSourceSchema.infer

export const StopConditionValueSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type StopConditionValue = typeof StopConditionValueSchema.infer

export const ExperimentTemplateStopConditionSchema = type({
  'source?': type(StopConditionSourceSchema).and(
    type('unknown').describe('The source for the stop condition.'),
  ),
  'value?': type(StopConditionValueSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
    ),
  ),
}).describe('Describes a stop condition for an experiment template.')

export type ExperimentTemplateStopCondition = typeof ExperimentTemplateStopConditionSchema.infer

export const ExperimentTemplateStopConditionListSchema = type(
  ExperimentTemplateStopConditionSchema,
).array()

export type ExperimentTemplateStopConditionList =
  typeof ExperimentTemplateStopConditionListSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTime = typeof CreationTimeSchema.infer

export const LastUpdateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdateTime = typeof LastUpdateTimeSchema.infer

export const RoleArnSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const CloudWatchLogGroupArnSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CloudWatchLogGroupArn = typeof CloudWatchLogGroupArnSchema.infer

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = type({
  'logGroupArn?': type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
    ),
  ),
}).describe('Describes the configuration for experiment logging to Amazon CloudWatch Logs.')

export type ExperimentTemplateCloudWatchLogsLogConfiguration =
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const ExperimentTemplateS3LogConfigurationSchema = type({
  'bucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the destination bucket.'),
  ),
  'prefix?': type(S3ObjectKeySchema).and(type('unknown').describe('The bucket prefix.')),
}).describe('Describes the configuration for experiment logging to Amazon S3.')

export type ExperimentTemplateS3LogConfiguration =
  typeof ExperimentTemplateS3LogConfigurationSchema.infer

export const LogSchemaVersionSchema = type('number.integer')

export type LogSchemaVersion = typeof LogSchemaVersionSchema.infer

export const ExperimentTemplateLogConfigurationSchema = type({
  'cloudWatchLogsConfiguration?': type(ExperimentTemplateCloudWatchLogsLogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  's3Configuration?': type(ExperimentTemplateS3LogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
  ),
  'logSchemaVersion?': type(LogSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
}).describe('Describes the configuration for experiment logging.')

export type ExperimentTemplateLogConfiguration =
  typeof ExperimentTemplateLogConfigurationSchema.infer

export const ExperimentTemplateSchema = type({
  'id?': type(ExperimentTemplateIdSchema).and(
    type('unknown').describe('The ID of the experiment template.'),
  ),
  'description?': type(ExperimentTemplateDescriptionSchema).and(
    type('unknown').describe('The description for the experiment template.'),
  ),
  'targets?': type(ExperimentTemplateTargetMapSchema).and(
    type('unknown').describe('The targets for the experiment.'),
  ),
  'actions?': type(ExperimentTemplateActionMapSchema).and(
    type('unknown').describe('The actions for the experiment.'),
  ),
  'stopConditions?': type(ExperimentTemplateStopConditionListSchema).and(
    type('unknown').describe('The stop conditions for the experiment.'),
  ),
  'creationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time the experiment template was created.'),
  ),
  'lastUpdateTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The time the experiment template was last updated.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an IAM role.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the experiment template.'),
  ),
  'logConfiguration?': type(ExperimentTemplateLogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging.'),
  ),
}).describe('Describes an experiment template.')

export type ExperimentTemplate = typeof ExperimentTemplateSchema.infer

export const CreateExperimentTemplateResponseSchema = type({
  'experimentTemplate?': type(ExperimentTemplateSchema).and(
    type('unknown').describe('Information about the experiment template.'),
  ),
})

export type CreateExperimentTemplateResponse = typeof CreateExperimentTemplateResponseSchema.infer

export const CreateExperimentTemplateStopConditionInputSchema = type({
  source: type(StopConditionSourceSchema).and(
    type('unknown').describe(
      'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
    ),
  ),
  'value?': type(StopConditionValueSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a CloudWatch alarm.',
    ),
  ),
}).describe('Specifies a stop condition for an experiment template.')

export type CreateExperimentTemplateStopConditionInput =
  typeof CreateExperimentTemplateStopConditionInputSchema.infer

export const ExperimentTemplateTargetInputFilterSchema = type({
  path: type(ExperimentTemplateTargetFilterPathSchema).and(
    type('unknown').describe('The attribute path for the filter.'),
  ),
  values: type(ExperimentTemplateTargetFilterValuesSchema).and(
    type('unknown').describe('The attribute values for the filter.'),
  ),
}).describe(
  '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
)

export type ExperimentTemplateTargetInputFilter =
  typeof ExperimentTemplateTargetInputFilterSchema.infer

export const ExperimentTemplateTargetFilterInputListSchema = type(
  ExperimentTemplateTargetInputFilterSchema,
).array()

export type ExperimentTemplateTargetFilterInputList =
  typeof ExperimentTemplateTargetFilterInputListSchema.infer

export const CreateExperimentTemplateTargetInputSchema = type({
  resourceType: type(TargetResourceTypeIdSchema).and(
    type('unknown').describe(
      'The resource type. The resource type must be supported for the specified action.',
    ),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the resources.'),
  ),
  'resourceTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the target resources.'),
  ),
  'filters?': type(ExperimentTemplateTargetFilterInputListSchema).and(
    type('unknown').describe(
      'The filters to apply to identify target resources using specific attributes.',
    ),
  ),
  selectionMode: type(ExperimentTemplateTargetSelectionModeSchema).and(
    type('unknown').describe(
      '<p>Scopes the identified resources to a specific count of the resources at random, or a percentage of the resources. All identified resources are included in the target.</p> <ul> <li> <p>ALL - Run the action on all identified targets. This is the default.</p> </li> <li> <p>COUNT(n) - Run the action on the specified number of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of the targets.</p> </li> <li> <p>PERCENT(n) - Run the action on the specified percentage of targets, chosen from the identified targets at random. For example, PERCENT(25) selects 25% of the targets.</p> </li> </ul>',
    ),
  ),
  'parameters?': type(ExperimentTemplateTargetParameterMapSchema).and(
    type('unknown').describe('The resource type parameters.'),
  ),
}).describe(
  '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
)

export type CreateExperimentTemplateTargetInput =
  typeof CreateExperimentTemplateTargetInputSchema.infer

export const CreateExperimentTemplateActionInputSchema = type({
  actionId: type(ActionIdSchema).and(
    type('unknown').describe(
      'The ID of the action. The format of the action ID is: aws:<i>service-name</i>:<i>action-type</i>.',
    ),
  ),
  'description?': type(ExperimentTemplateActionDescriptionSchema).and(
    type('unknown').describe('A description for the action.'),
  ),
  'parameters?': type(ExperimentTemplateActionParameterMapSchema).and(
    type('unknown').describe('The parameters for the action, if applicable.'),
  ),
  'targets?': type(ExperimentTemplateActionTargetMapSchema).and(
    type('unknown').describe('The targets for the action.'),
  ),
  'startAfter?': type(ExperimentTemplateActionStartAfterListSchema).and(
    type('unknown').describe(
      'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
    ),
  ),
}).describe(
  '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
)

export type CreateExperimentTemplateActionInput =
  typeof CreateExperimentTemplateActionInputSchema.infer

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = type({
  logGroupArn: type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
    ),
  ),
}).describe('Specifies the configuration for experiment logging to Amazon CloudWatch Logs.')

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput =
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema.infer

export const ExperimentTemplateS3LogConfigurationInputSchema = type({
  bucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the destination bucket.'),
  ),
  'prefix?': type(S3ObjectKeySchema).and(type('unknown').describe('The bucket prefix.')),
}).describe('Specifies the configuration for experiment logging to Amazon S3.')

export type ExperimentTemplateS3LogConfigurationInput =
  typeof ExperimentTemplateS3LogConfigurationInputSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteExperimentTemplateResponseSchema = type({
  'experimentTemplate?': type(ExperimentTemplateSchema).and(
    type('unknown').describe('Information about the experiment template.'),
  ),
})

export type DeleteExperimentTemplateResponse = typeof DeleteExperimentTemplateResponseSchema.infer

export const ActionDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ActionDescription = typeof ActionDescriptionSchema.infer

export const ActionParameterDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ActionParameterDescription = typeof ActionParameterDescriptionSchema.infer

export const ActionParameterRequiredSchema = type('boolean')

export type ActionParameterRequired = typeof ActionParameterRequiredSchema.infer

export const ActionParameterSchema = type({
  'description?': type(ActionParameterDescriptionSchema).and(
    type('unknown').describe('The parameter description.'),
  ),
  'required?': type(ActionParameterRequiredSchema).and(
    type('unknown').describe('Indicates whether the parameter is required.'),
  ),
}).describe('Describes a parameter for an action.')

export type ActionParameter = typeof ActionParameterSchema.infer

export const ActionParameterMapSchema = type({ '[string]': ActionParameterSchema })

export type ActionParameterMap = typeof ActionParameterMapSchema.infer

export const ActionTargetSchema = type({
  'resourceType?': type(TargetResourceTypeIdSchema).and(
    type('unknown').describe('The resource type of the target.'),
  ),
}).describe('Describes a target for an action.')

export type ActionTarget = typeof ActionTargetSchema.infer

export const ActionTargetMapSchema = type({ '[string]': ActionTargetSchema })

export type ActionTargetMap = typeof ActionTargetMapSchema.infer

export const ActionSchema = type({
  'id?': type(ActionIdSchema).and(type('unknown').describe('The ID of the action.')),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('The description for the action.'),
  ),
  'parameters?': type(ActionParameterMapSchema).and(
    type('unknown').describe('The action parameters, if applicable.'),
  ),
  'targets?': type(ActionTargetMapSchema).and(
    type('unknown').describe('The supported targets for the action.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the action.')),
}).describe(
  'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
)

export type Action = typeof ActionSchema.infer

export const GetActionResponseSchema = type({
  'action?': type(ActionSchema).and(type('unknown').describe('Information about the action.')),
})

export type GetActionResponse = typeof GetActionResponseSchema.infer

export const ExperimentIdSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentId = typeof ExperimentIdSchema.infer

export const ExperimentStatusSchema = type(
  "'pending' | 'initiating' | 'running' | 'completed' | 'stopping' | 'stopped' | 'failed'",
)

export type ExperimentStatus = typeof ExperimentStatusSchema.infer

export const ExperimentStatusReasonSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExperimentStatusReason = typeof ExperimentStatusReasonSchema.infer

export const ExperimentStateSchema = type({
  'status?': type(ExperimentStatusSchema).and(
    type('unknown').describe('The state of the experiment.'),
  ),
  'reason?': type(ExperimentStatusReasonSchema).and(
    type('unknown').describe('The reason for the state.'),
  ),
}).describe('Describes the state of an experiment.')

export type ExperimentState = typeof ExperimentStateSchema.infer

export const ExperimentTargetFilterPathSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExperimentTargetFilterPath = typeof ExperimentTargetFilterPathSchema.infer

export const ExperimentTargetFilterValueSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ExperimentTargetFilterValue = typeof ExperimentTargetFilterValueSchema.infer

export const ExperimentTargetFilterValuesSchema = type(ExperimentTargetFilterValueSchema).array()

export type ExperimentTargetFilterValues = typeof ExperimentTargetFilterValuesSchema.infer

export const ExperimentTargetFilterSchema = type({
  'path?': type(ExperimentTargetFilterPathSchema).and(
    type('unknown').describe('The attribute path for the filter.'),
  ),
  'values?': type(ExperimentTargetFilterValuesSchema).and(
    type('unknown').describe('The attribute values for the filter.'),
  ),
}).describe('Describes a filter used for the target resources in an experiment.')

export type ExperimentTargetFilter = typeof ExperimentTargetFilterSchema.infer

export const ExperimentTargetFilterListSchema = type(ExperimentTargetFilterSchema).array()

export type ExperimentTargetFilterList = typeof ExperimentTargetFilterListSchema.infer

export const ExperimentTargetSelectionModeSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTargetSelectionMode = typeof ExperimentTargetSelectionModeSchema.infer

export const ExperimentTargetParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExperimentTargetParameterValue = typeof ExperimentTargetParameterValueSchema.infer

export const ExperimentTargetParameterMapSchema = type({
  '[string]': ExperimentTargetParameterValueSchema,
})

export type ExperimentTargetParameterMap = typeof ExperimentTargetParameterMapSchema.infer

export const ExperimentTargetSchema = type({
  'resourceType?': type(TargetResourceTypeIdSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the resources.'),
  ),
  'resourceTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the target resources.'),
  ),
  'filters?': type(ExperimentTargetFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to identify target resources using specific attributes.',
    ),
  ),
  'selectionMode?': type(ExperimentTargetSelectionModeSchema).and(
    type('unknown').describe('Scopes the identified resources to a specific count or percentage.'),
  ),
  'parameters?': type(ExperimentTargetParameterMapSchema).and(
    type('unknown').describe('The resource type parameters.'),
  ),
}).describe('Describes a target for an experiment.')

export type ExperimentTarget = typeof ExperimentTargetSchema.infer

export const ExperimentTargetMapSchema = type({ '[string]': ExperimentTargetSchema })

export type ExperimentTargetMap = typeof ExperimentTargetMapSchema.infer

export const ExperimentActionDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExperimentActionDescription = typeof ExperimentActionDescriptionSchema.infer

export const ExperimentActionParameterSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExperimentActionParameter = typeof ExperimentActionParameterSchema.infer

export const ExperimentActionParameterMapSchema = type({
  '[string]': ExperimentActionParameterSchema,
})

export type ExperimentActionParameterMap = typeof ExperimentActionParameterMapSchema.infer

export const ExperimentTargetNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTargetName = typeof ExperimentTargetNameSchema.infer

export const ExperimentActionTargetMapSchema = type({ '[string]': ExperimentTargetNameSchema })

export type ExperimentActionTargetMap = typeof ExperimentActionTargetMapSchema.infer

export const ExperimentActionStartAfterSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentActionStartAfter = typeof ExperimentActionStartAfterSchema.infer

export const ExperimentActionStartAfterListSchema = type(ExperimentActionStartAfterSchema).array()

export type ExperimentActionStartAfterList = typeof ExperimentActionStartAfterListSchema.infer

export const ExperimentActionStatusSchema = type(
  "'pending' | 'initiating' | 'running' | 'completed' | 'cancelled' | 'stopping' | 'stopped' | 'failed'",
)

export type ExperimentActionStatus = typeof ExperimentActionStatusSchema.infer

export const ExperimentActionStatusReasonSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExperimentActionStatusReason = typeof ExperimentActionStatusReasonSchema.infer

export const ExperimentActionStateSchema = type({
  'status?': type(ExperimentActionStatusSchema).and(
    type('unknown').describe('The state of the action.'),
  ),
  'reason?': type(ExperimentActionStatusReasonSchema).and(
    type('unknown').describe('The reason for the state.'),
  ),
}).describe('Describes the state of an action.')

export type ExperimentActionState = typeof ExperimentActionStateSchema.infer

export const ExperimentActionStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExperimentActionStartTime = typeof ExperimentActionStartTimeSchema.infer

export const ExperimentActionEndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExperimentActionEndTime = typeof ExperimentActionEndTimeSchema.infer

export const ExperimentActionSchema = type({
  'actionId?': type(ActionIdSchema).and(type('unknown').describe('The ID of the action.')),
  'description?': type(ExperimentActionDescriptionSchema).and(
    type('unknown').describe('The description for the action.'),
  ),
  'parameters?': type(ExperimentActionParameterMapSchema).and(
    type('unknown').describe('The parameters for the action.'),
  ),
  'targets?': type(ExperimentActionTargetMapSchema).and(
    type('unknown').describe('The targets for the action.'),
  ),
  'startAfter?': type(ExperimentActionStartAfterListSchema).and(
    type('unknown').describe(
      'The name of the action that must be completed before this action starts.',
    ),
  ),
  'state?': type(ExperimentActionStateSchema).and(
    type('unknown').describe('The state of the action.'),
  ),
  'startTime?': type(ExperimentActionStartTimeSchema).and(
    type('unknown').describe('The time that the action started.'),
  ),
  'endTime?': type(ExperimentActionEndTimeSchema).and(
    type('unknown').describe('The time that the action ended.'),
  ),
}).describe('Describes the action for an experiment.')

export type ExperimentAction = typeof ExperimentActionSchema.infer

export const ExperimentActionMapSchema = type({ '[string]': ExperimentActionSchema })

export type ExperimentActionMap = typeof ExperimentActionMapSchema.infer

export const ExperimentStopConditionSchema = type({
  'source?': type(StopConditionSourceSchema).and(
    type('unknown').describe('The source for the stop condition.'),
  ),
  'value?': type(StopConditionValueSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
    ),
  ),
}).describe('Describes the stop condition for an experiment.')

export type ExperimentStopCondition = typeof ExperimentStopConditionSchema.infer

export const ExperimentStopConditionListSchema = type(ExperimentStopConditionSchema).array()

export type ExperimentStopConditionList = typeof ExperimentStopConditionListSchema.infer

export const ExperimentStartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExperimentStartTime = typeof ExperimentStartTimeSchema.infer

export const ExperimentEndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExperimentEndTime = typeof ExperimentEndTimeSchema.infer

export const ExperimentCloudWatchLogsLogConfigurationSchema = type({
  'logGroupArn?': type(CloudWatchLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
    ),
  ),
}).describe('Describes the configuration for experiment logging to Amazon CloudWatch Logs.')

export type ExperimentCloudWatchLogsLogConfiguration =
  typeof ExperimentCloudWatchLogsLogConfigurationSchema.infer

export const ExperimentS3LogConfigurationSchema = type({
  'bucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the destination bucket.'),
  ),
  'prefix?': type(S3ObjectKeySchema).and(type('unknown').describe('The bucket prefix.')),
}).describe('Describes the configuration for experiment logging to Amazon S3.')

export type ExperimentS3LogConfiguration = typeof ExperimentS3LogConfigurationSchema.infer

export const ExperimentLogConfigurationSchema = type({
  'cloudWatchLogsConfiguration?': type(ExperimentCloudWatchLogsLogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  's3Configuration?': type(ExperimentS3LogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
  ),
  'logSchemaVersion?': type(LogSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
}).describe('Describes the configuration for experiment logging.')

export type ExperimentLogConfiguration = typeof ExperimentLogConfigurationSchema.infer

export const ExperimentSchema = type({
  'id?': type(ExperimentIdSchema).and(type('unknown').describe('The ID of the experiment.')),
  'experimentTemplateId?': type(ExperimentTemplateIdSchema).and(
    type('unknown').describe('The ID of the experiment template.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
    ),
  ),
  'state?': type(ExperimentStateSchema).and(
    type('unknown').describe('The state of the experiment.'),
  ),
  'targets?': type(ExperimentTargetMapSchema).and(
    type('unknown').describe('The targets for the experiment.'),
  ),
  'actions?': type(ExperimentActionMapSchema).and(
    type('unknown').describe('The actions for the experiment.'),
  ),
  'stopConditions?': type(ExperimentStopConditionListSchema).and(
    type('unknown').describe('The stop conditions for the experiment.'),
  ),
  'creationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time that the experiment was created.'),
  ),
  'startTime?': type(ExperimentStartTimeSchema).and(
    type('unknown').describe('The time that the experiment started.'),
  ),
  'endTime?': type(ExperimentEndTimeSchema).and(
    type('unknown').describe('The time that the experiment ended.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the experiment.')),
  'logConfiguration?': type(ExperimentLogConfigurationSchema).and(
    type('unknown').describe('The configuration for experiment logging.'),
  ),
}).describe('Describes an experiment.')

export type Experiment = typeof ExperimentSchema.infer

export const GetExperimentResponseSchema = type({
  'experiment?': type(ExperimentSchema).and(
    type('unknown').describe('Information about the experiment.'),
  ),
})

export type GetExperimentResponse = typeof GetExperimentResponseSchema.infer

export const GetExperimentTemplateResponseSchema = type({
  'experimentTemplate?': type(ExperimentTemplateSchema).and(
    type('unknown').describe('Information about the experiment template.'),
  ),
})

export type GetExperimentTemplateResponse = typeof GetExperimentTemplateResponseSchema.infer

export const TargetResourceTypeDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TargetResourceTypeDescription = typeof TargetResourceTypeDescriptionSchema.infer

export const TargetResourceTypeParameterDescriptionSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TargetResourceTypeParameterDescription =
  typeof TargetResourceTypeParameterDescriptionSchema.infer

export const TargetResourceTypeParameterRequiredSchema = type('boolean')

export type TargetResourceTypeParameterRequired =
  typeof TargetResourceTypeParameterRequiredSchema.infer

export const TargetResourceTypeParameterSchema = type({
  'description?': type(TargetResourceTypeParameterDescriptionSchema).and(
    type('unknown').describe('A description of the parameter.'),
  ),
  'required?': type(TargetResourceTypeParameterRequiredSchema).and(
    type('unknown').describe('Indicates whether the parameter is required.'),
  ),
}).describe(
  'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
)

export type TargetResourceTypeParameter = typeof TargetResourceTypeParameterSchema.infer

export const TargetResourceTypeParameterMapSchema = type({
  '[string]': TargetResourceTypeParameterSchema,
})

export type TargetResourceTypeParameterMap = typeof TargetResourceTypeParameterMapSchema.infer

export const TargetResourceTypeSchema = type({
  'resourceType?': type(TargetResourceTypeIdSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'description?': type(TargetResourceTypeDescriptionSchema).and(
    type('unknown').describe('A description of the resource type.'),
  ),
  'parameters?': type(TargetResourceTypeParameterMapSchema).and(
    type('unknown').describe('The parameters for the resource type.'),
  ),
}).describe('Describes a resource type.')

export type TargetResourceType = typeof TargetResourceTypeSchema.infer

export const GetTargetResourceTypeResponseSchema = type({
  'targetResourceType?': type(TargetResourceTypeSchema).and(
    type('unknown').describe('Information about the resource type.'),
  ),
})

export type GetTargetResourceTypeResponse = typeof GetTargetResourceTypeResponseSchema.infer

export const ActionSummarySchema = type({
  'id?': type(ActionIdSchema).and(type('unknown').describe('The ID of the action.')),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('The description for the action.'),
  ),
  'targets?': type(ActionTargetMapSchema).and(
    type('unknown').describe('The targets for the action.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the action.')),
}).describe('Provides a summary of an action.')

export type ActionSummary = typeof ActionSummarySchema.infer

export const ActionSummaryListSchema = type(ActionSummarySchema).array()

export type ActionSummaryList = typeof ActionSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListActionsResponseSchema = type({
  'actions?': type(ActionSummaryListSchema).and(type('unknown').describe('The actions.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListActionsResponse = typeof ListActionsResponseSchema.infer

export const ExperimentTemplateSummarySchema = type({
  'id?': type(ExperimentTemplateIdSchema).and(
    type('unknown').describe('The ID of the experiment template.'),
  ),
  'description?': type(ExperimentTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the experiment template.'),
  ),
  'creationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time that the experiment template was created.'),
  ),
  'lastUpdateTime?': type(LastUpdateTimeSchema).and(
    type('unknown').describe('The time that the experiment template was last updated.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the experiment template.'),
  ),
}).describe('Provides a summary of an experiment template.')

export type ExperimentTemplateSummary = typeof ExperimentTemplateSummarySchema.infer

export const ExperimentTemplateSummaryListSchema = type(ExperimentTemplateSummarySchema).array()

export type ExperimentTemplateSummaryList = typeof ExperimentTemplateSummaryListSchema.infer

export const ListExperimentTemplatesResponseSchema = type({
  'experimentTemplates?': type(ExperimentTemplateSummaryListSchema).and(
    type('unknown').describe('The experiment templates.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListExperimentTemplatesResponse = typeof ListExperimentTemplatesResponseSchema.infer

export const ExperimentSummarySchema = type({
  'id?': type(ExperimentIdSchema).and(type('unknown').describe('The ID of the experiment.')),
  'experimentTemplateId?': type(ExperimentTemplateIdSchema).and(
    type('unknown').describe('The ID of the experiment template.'),
  ),
  'state?': type(ExperimentStateSchema).and(
    type('unknown').describe('The state of the experiment.'),
  ),
  'creationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time that the experiment was created.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the experiment.')),
}).describe('Provides a summary of an experiment.')

export type ExperimentSummary = typeof ExperimentSummarySchema.infer

export const ExperimentSummaryListSchema = type(ExperimentSummarySchema).array()

export type ExperimentSummaryList = typeof ExperimentSummaryListSchema.infer

export const ListExperimentsResponseSchema = type({
  'experiments?': type(ExperimentSummaryListSchema).and(
    type('unknown').describe('The experiments.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListExperimentsResponse = typeof ListExperimentsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TargetResourceTypeSummarySchema = type({
  'resourceType?': type(TargetResourceTypeIdSchema).and(
    type('unknown').describe('The resource type.'),
  ),
  'description?': type(TargetResourceTypeDescriptionSchema).and(
    type('unknown').describe('A description of the resource type.'),
  ),
}).describe('Describes a resource type.')

export type TargetResourceTypeSummary = typeof TargetResourceTypeSummarySchema.infer

export const TargetResourceTypeSummaryListSchema = type(TargetResourceTypeSummarySchema).array()

export type TargetResourceTypeSummaryList = typeof TargetResourceTypeSummaryListSchema.infer

export const ListTargetResourceTypesResponseSchema = type({
  'targetResourceTypes?': type(TargetResourceTypeSummaryListSchema).and(
    type('unknown').describe('The target resource types.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListTargetResourceTypesResponse = typeof ListTargetResourceTypesResponseSchema.infer

export const StartExperimentResponseSchema = type({
  'experiment?': type(ExperimentSchema).and(
    type('unknown').describe('Information about the experiment.'),
  ),
})

export type StartExperimentResponse = typeof StartExperimentResponseSchema.infer

export const StopExperimentResponseSchema = type({
  'experiment?': type(ExperimentSchema).and(
    type('unknown').describe('Information about the experiment.'),
  ),
})

export type StopExperimentResponse = typeof StopExperimentResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateExperimentTemplateResponseSchema = type({
  'experimentTemplate?': type(ExperimentTemplateSchema).and(
    type('unknown').describe('Information about the experiment template.'),
  ),
})

export type UpdateExperimentTemplateResponse = typeof UpdateExperimentTemplateResponseSchema.infer

export const UpdateExperimentTemplateStopConditionInputSchema = type({
  source: type(StopConditionSourceSchema).and(
    type('unknown').describe(
      'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
    ),
  ),
  'value?': type(StopConditionValueSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the CloudWatch alarm.'),
  ),
}).describe(
  'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
)

export type UpdateExperimentTemplateStopConditionInput =
  typeof UpdateExperimentTemplateStopConditionInputSchema.infer

export const UpdateExperimentTemplateTargetInputSchema = type({
  resourceType: type(TargetResourceTypeIdSchema).and(
    type('unknown').describe(
      'The resource type. The resource type must be supported for the specified action.',
    ),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) of the targets.'),
  ),
  'resourceTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags for the target resources.'),
  ),
  'filters?': type(ExperimentTemplateTargetFilterInputListSchema).and(
    type('unknown').describe(
      'The filters to apply to identify target resources using specific attributes.',
    ),
  ),
  selectionMode: type(ExperimentTemplateTargetSelectionModeSchema).and(
    type('unknown').describe('Scopes the identified resources to a specific count or percentage.'),
  ),
  'parameters?': type(ExperimentTemplateTargetParameterMapSchema).and(
    type('unknown').describe('The resource type parameters.'),
  ),
}).describe(
  'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
)

export type UpdateExperimentTemplateTargetInput =
  typeof UpdateExperimentTemplateTargetInputSchema.infer

export const UpdateExperimentTemplateActionInputItemSchema = type({
  'actionId?': type(ActionIdSchema).and(type('unknown').describe('The ID of the action.')),
  'description?': type(ExperimentTemplateActionDescriptionSchema).and(
    type('unknown').describe('A description for the action.'),
  ),
  'parameters?': type(ExperimentTemplateActionParameterMapSchema).and(
    type('unknown').describe('The parameters for the action, if applicable.'),
  ),
  'targets?': type(ExperimentTemplateActionTargetMapSchema).and(
    type('unknown').describe('The targets for the action.'),
  ),
  'startAfter?': type(ExperimentTemplateActionStartAfterListSchema).and(
    type('unknown').describe(
      'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
    ),
  ),
}).describe('Specifies an action for an experiment template.')

export type UpdateExperimentTemplateActionInputItem =
  typeof UpdateExperimentTemplateActionInputItemSchema.infer

export const ActionParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ActionParameterName = typeof ActionParameterNameSchema.infer

export const ActionTargetNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ActionTargetName = typeof ActionTargetNameSchema.infer

export const ClientTokenSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const CreateExperimentTemplateActionInputMapSchema = type({
  '[string]': CreateExperimentTemplateActionInputSchema,
})

export type CreateExperimentTemplateActionInputMap =
  typeof CreateExperimentTemplateActionInputMapSchema.infer

export const CreateExperimentTemplateLogConfigurationInputSchema = type({
  'cloudWatchLogsConfiguration?': type(
    ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ).and(
    type('unknown').describe('The configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
  ),
  logSchemaVersion: type(LogSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
}).describe('Specifies the configuration for experiment logging.')

export type CreateExperimentTemplateLogConfigurationInput =
  typeof CreateExperimentTemplateLogConfigurationInputSchema.infer

export const CreateExperimentTemplateStopConditionInputListSchema = type(
  CreateExperimentTemplateStopConditionInputSchema,
).array()

export type CreateExperimentTemplateStopConditionInputList =
  typeof CreateExperimentTemplateStopConditionInputListSchema.infer

export const CreateExperimentTemplateTargetInputMapSchema = type({
  '[string]': CreateExperimentTemplateTargetInputSchema,
})

export type CreateExperimentTemplateTargetInputMap =
  typeof CreateExperimentTemplateTargetInputMapSchema.infer

export const CreateExperimentTemplateRequestSchema = type({
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  description: type(ExperimentTemplateDescriptionSchema).and(
    type('unknown').describe('A description for the experiment template.'),
  ),
  stopConditions: type(CreateExperimentTemplateStopConditionInputListSchema).and(
    type('unknown').describe('The stop conditions.'),
  ),
  'targets?': type(CreateExperimentTemplateTargetInputMapSchema).and(
    type('unknown').describe('The targets for the experiment.'),
  ),
  actions: type(CreateExperimentTemplateActionInputMapSchema).and(
    type('unknown').describe('The actions for the experiment.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to apply to the experiment template.'),
  ),
  'logConfiguration?': type(CreateExperimentTemplateLogConfigurationInputSchema).and(
    type('unknown').describe('The configuration for experiment logging.'),
  ),
})

export type CreateExperimentTemplateRequest = typeof CreateExperimentTemplateRequestSchema.infer

export const DeleteExperimentTemplateRequestSchema = type({})

export type DeleteExperimentTemplateRequest = typeof DeleteExperimentTemplateRequestSchema.infer

export const ExperimentActionNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentActionName = typeof ExperimentActionNameSchema.infer

export const ExperimentActionParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentActionParameterName = typeof ExperimentActionParameterNameSchema.infer

export const ExperimentActionTargetNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentActionTargetName = typeof ExperimentActionTargetNameSchema.infer

export const ExperimentTargetParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTargetParameterName = typeof ExperimentTargetParameterNameSchema.infer

export const ExperimentTemplateActionNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateActionName = typeof ExperimentTemplateActionNameSchema.infer

export const ExperimentTemplateActionParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateActionParameterName =
  typeof ExperimentTemplateActionParameterNameSchema.infer

export const ExperimentTemplateActionTargetNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateActionTargetName =
  typeof ExperimentTemplateActionTargetNameSchema.infer

export const ExperimentTemplateTargetParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ExperimentTemplateTargetParameterName =
  typeof ExperimentTemplateTargetParameterNameSchema.infer

export const GetActionRequestSchema = type({})

export type GetActionRequest = typeof GetActionRequestSchema.infer

export const GetExperimentRequestSchema = type({})

export type GetExperimentRequest = typeof GetExperimentRequestSchema.infer

export const GetExperimentTemplateRequestSchema = type({})

export type GetExperimentTemplateRequest = typeof GetExperimentTemplateRequestSchema.infer

export const GetTargetResourceTypeRequestSchema = type({})

export type GetTargetResourceTypeRequest = typeof GetTargetResourceTypeRequestSchema.infer

export const ListActionsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListActionsMaxResults = typeof ListActionsMaxResultsSchema.infer

export const ListActionsRequestSchema = type({})

export type ListActionsRequest = typeof ListActionsRequestSchema.infer

export const ListExperimentTemplatesMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListExperimentTemplatesMaxResults = typeof ListExperimentTemplatesMaxResultsSchema.infer

export const ListExperimentTemplatesRequestSchema = type({})

export type ListExperimentTemplatesRequest = typeof ListExperimentTemplatesRequestSchema.infer

export const ListExperimentsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListExperimentsMaxResults = typeof ListExperimentsMaxResultsSchema.infer

export const ListExperimentsRequestSchema = type({})

export type ListExperimentsRequest = typeof ListExperimentsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTargetResourceTypesMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListTargetResourceTypesMaxResults = typeof ListTargetResourceTypesMaxResultsSchema.infer

export const ListTargetResourceTypesRequestSchema = type({})

export type ListTargetResourceTypesRequest = typeof ListTargetResourceTypesRequestSchema.infer

export const StartExperimentRequestSchema = type({
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  experimentTemplateId: type(ExperimentTemplateIdSchema).and(
    type('unknown').describe('The ID of the experiment template.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags to apply to the experiment.')),
})

export type StartExperimentRequest = typeof StartExperimentRequestSchema.infer

export const StopExperimentRequestSchema = type({})

export type StopExperimentRequest = typeof StopExperimentRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TargetResourceTypeParameterNameSchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type TargetResourceTypeParameterName = typeof TargetResourceTypeParameterNameSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateExperimentTemplateActionInputMapSchema = type({
  '[string]': UpdateExperimentTemplateActionInputItemSchema,
})

export type UpdateExperimentTemplateActionInputMap =
  typeof UpdateExperimentTemplateActionInputMapSchema.infer

export const UpdateExperimentTemplateLogConfigurationInputSchema = type({
  'cloudWatchLogsConfiguration?': type(
    ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  ).and(
    type('unknown').describe('The configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
    type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
  ),
  'logSchemaVersion?': type(LogSchemaVersionSchema).and(
    type('unknown').describe('The schema version.'),
  ),
}).describe('Specifies the configuration for experiment logging.')

export type UpdateExperimentTemplateLogConfigurationInput =
  typeof UpdateExperimentTemplateLogConfigurationInputSchema.infer

export const UpdateExperimentTemplateStopConditionInputListSchema = type(
  UpdateExperimentTemplateStopConditionInputSchema,
).array()

export type UpdateExperimentTemplateStopConditionInputList =
  typeof UpdateExperimentTemplateStopConditionInputListSchema.infer

export const UpdateExperimentTemplateTargetInputMapSchema = type({
  '[string]': UpdateExperimentTemplateTargetInputSchema,
})

export type UpdateExperimentTemplateTargetInputMap =
  typeof UpdateExperimentTemplateTargetInputMapSchema.infer

export const UpdateExperimentTemplateRequestSchema = type({
  'description?': type(ExperimentTemplateDescriptionSchema).and(
    type('unknown').describe('A description for the template.'),
  ),
  'stopConditions?': type(UpdateExperimentTemplateStopConditionInputListSchema).and(
    type('unknown').describe('The stop conditions for the experiment.'),
  ),
  'targets?': type(UpdateExperimentTemplateTargetInputMapSchema).and(
    type('unknown').describe('The targets for the experiment.'),
  ),
  'actions?': type(UpdateExperimentTemplateActionInputMapSchema).and(
    type('unknown').describe('The actions for the experiment.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
    ),
  ),
  'logConfiguration?': type(UpdateExperimentTemplateLogConfigurationInputSchema).and(
    type('unknown').describe('The configuration for experiment logging.'),
  ),
})

export type UpdateExperimentTemplateRequest = typeof UpdateExperimentTemplateRequestSchema.infer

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

export const getExperimentTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExperimentTemplatesResponseSchema['~standard'] },
})

export const postExperimentTemplatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      clientToken: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      description: type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('A description for the experiment template.'),
      stopConditions: type(CreateExperimentTemplateStopConditionInputSchema)
        .array()
        .describe('The stop conditions.'),
      'targets?': type({ '[string]': CreateExperimentTemplateTargetInputSchema }).describe(
        'The targets for the experiment.',
      ),
      actions: type({ '[string]': CreateExperimentTemplateActionInputSchema }).describe(
        'The actions for the experiment.',
      ),
      roleArn: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to apply to the experiment template.',
      ),
      'logConfiguration?': type({
        'cloudWatchLogsConfiguration?': type(
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        ).and(
          type('unknown').describe(
            'The configuration for experiment logging to Amazon CloudWatch Logs.',
          ),
        ),
        's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
          type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
        ),
        'logSchemaVersion?': type(LogSchemaVersionSchema).and(
          type('unknown').describe('The schema version.'),
        ),
      }).describe('Specifies the configuration for experiment logging.'),
    })['~standard'],
  },
  response: { '~standard': CreateExperimentTemplateResponseSchema['~standard'] },
})

export const getExperimentTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExperimentTemplateResponseSchema['~standard'] },
})

export const deleteExperimentTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteExperimentTemplateResponseSchema['~standard'] },
})

export const patchExperimentTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[\s\S]+/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('A description for the template.'),
      'stopConditions?': type(UpdateExperimentTemplateStopConditionInputSchema)
        .array()
        .describe('The stop conditions for the experiment.'),
      'targets?': type({ '[string]': UpdateExperimentTemplateTargetInputSchema }).describe(
        'The targets for the experiment.',
      ),
      'actions?': type({ '[string]': UpdateExperimentTemplateActionInputItemSchema }).describe(
        'The actions for the experiment.',
      ),
      'roleArn?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      'logConfiguration?': type({
        'cloudWatchLogsConfiguration?': type(
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        ).and(
          type('unknown').describe(
            'The configuration for experiment logging to Amazon CloudWatch Logs.',
          ),
        ),
        's3Configuration?': type(ExperimentTemplateS3LogConfigurationInputSchema).and(
          type('unknown').describe('The configuration for experiment logging to Amazon S3.'),
        ),
        'logSchemaVersion?': type(LogSchemaVersionSchema).and(
          type('unknown').describe('The schema version.'),
        ),
      }).describe('Specifies the configuration for experiment logging.'),
    })['~standard'],
  },
  response: { '~standard': UpdateExperimentTemplateResponseSchema['~standard'] },
})

export const getActionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetActionResponseSchema['~standard'] },
})

export const getActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActionsResponseSchema['~standard'] },
})

export const getExperimentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetExperimentResponseSchema['~standard'] },
})

export const deleteExperimentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopExperimentResponseSchema['~standard'] },
})

export const getExperimentsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExperimentsResponseSchema['~standard'] },
})

export const postExperimentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      clientToken: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      experimentTemplateId: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The ID of the experiment template.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to apply to the experiment.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartExperimentResponseSchema['~standard'] },
})

export const getTargetResourceTypesResourceTypeHandler = defineHandler({
  param: {
    '~standard': type({
      resourceType: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTargetResourceTypeResponseSchema['~standard'] },
})

export const getTargetResourceTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetResourceTypesResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe('The tags for the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'tagKeys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
