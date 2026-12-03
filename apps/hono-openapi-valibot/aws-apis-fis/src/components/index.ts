import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ExperimentTemplateIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateId' }),
)

export type ExperimentTemplateId = v.InferOutput<typeof ExperimentTemplateIdSchema>

export const ExperimentTemplateDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExperimentTemplateDescription' }),
)

export type ExperimentTemplateDescription = v.InferOutput<
  typeof ExperimentTemplateDescriptionSchema
>

export const TargetResourceTypeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'TargetResourceTypeId' }),
)

export type TargetResourceTypeId = v.InferOutput<typeof TargetResourceTypeIdSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ResourceArnListSchema = v.pipe(
  v.pipe(v.array(ResourceArnSchema), v.maxLength(5)),
  v.metadata({ ref: 'ResourceArnList' }),
)

export type ResourceArnList = v.InferOutput<typeof ResourceArnListSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ExperimentTemplateTargetFilterPathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'ExperimentTemplateTargetFilterPath' }),
)

export type ExperimentTemplateTargetFilterPath = v.InferOutput<
  typeof ExperimentTemplateTargetFilterPathSchema
>

export const ExperimentTemplateTargetFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'ExperimentTemplateTargetFilterValue' }),
)

export type ExperimentTemplateTargetFilterValue = v.InferOutput<
  typeof ExperimentTemplateTargetFilterValueSchema
>

export const ExperimentTemplateTargetFilterValuesSchema = v.pipe(
  v.array(ExperimentTemplateTargetFilterValueSchema),
  v.metadata({ ref: 'ExperimentTemplateTargetFilterValues' }),
)

export type ExperimentTemplateTargetFilterValues = v.InferOutput<
  typeof ExperimentTemplateTargetFilterValuesSchema
>

export const ExperimentTemplateTargetFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.intersect([
          ExperimentTemplateTargetFilterPathSchema,
          v.pipe(v.any(), v.description('The attribute path for the filter.')),
        ]),
        values: v.intersect([
          ExperimentTemplateTargetFilterValuesSchema,
          v.pipe(v.any(), v.description('The attribute values for the filter.')),
        ]),
      }),
    ),
    v.description('Describes a filter used for the target resources in an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateTargetFilter' }),
)

export type ExperimentTemplateTargetFilter = v.InferOutput<
  typeof ExperimentTemplateTargetFilterSchema
>

export const ExperimentTemplateTargetFilterListSchema = v.pipe(
  v.array(ExperimentTemplateTargetFilterSchema),
  v.metadata({ ref: 'ExperimentTemplateTargetFilterList' }),
)

export type ExperimentTemplateTargetFilterList = v.InferOutput<
  typeof ExperimentTemplateTargetFilterListSchema
>

export const ExperimentTemplateTargetSelectionModeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateTargetSelectionMode' }),
)

export type ExperimentTemplateTargetSelectionMode = v.InferOutput<
  typeof ExperimentTemplateTargetSelectionModeSchema
>

export const ExperimentTemplateTargetParameterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]+$/u),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'ExperimentTemplateTargetParameterValue' }),
)

export type ExperimentTemplateTargetParameterValue = v.InferOutput<
  typeof ExperimentTemplateTargetParameterValueSchema
>

export const ExperimentTemplateTargetParameterMapSchema = v.pipe(
  v.record(v.string(), ExperimentTemplateTargetParameterValueSchema),
  v.metadata({ ref: 'ExperimentTemplateTargetParameterMap' }),
)

export type ExperimentTemplateTargetParameterMap = v.InferOutput<
  typeof ExperimentTemplateTargetParameterMapSchema
>

export const ExperimentTemplateTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          TargetResourceTypeIdSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        resourceArns: v.intersect([
          ResourceArnListSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the targets.')),
        ]),
        resourceTags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the target resources.')),
        ]),
        filters: v.intersect([
          ExperimentTemplateTargetFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to apply to identify target resources using specific attributes.',
            ),
          ),
        ]),
        selectionMode: v.intersect([
          ExperimentTemplateTargetSelectionModeSchema,
          v.pipe(
            v.any(),
            v.description('Scopes the identified resources to a specific count or percentage.'),
          ),
        ]),
        parameters: v.intersect([
          ExperimentTemplateTargetParameterMapSchema,
          v.pipe(v.any(), v.description('The resource type parameters.')),
        ]),
      }),
    ),
    v.description('Describes a target for an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateTarget' }),
)

export type ExperimentTemplateTarget = v.InferOutput<typeof ExperimentTemplateTargetSchema>

export const ExperimentTemplateTargetMapSchema = v.pipe(
  v.record(v.string(), ExperimentTemplateTargetSchema),
  v.metadata({ ref: 'ExperimentTemplateTargetMap' }),
)

export type ExperimentTemplateTargetMap = v.InferOutput<typeof ExperimentTemplateTargetMapSchema>

export const ActionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'ActionId' }),
)

export type ActionId = v.InferOutput<typeof ActionIdSchema>

export const ExperimentTemplateActionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExperimentTemplateActionDescription' }),
)

export type ExperimentTemplateActionDescription = v.InferOutput<
  typeof ExperimentTemplateActionDescriptionSchema
>

export const ExperimentTemplateActionParameterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExperimentTemplateActionParameter' }),
)

export type ExperimentTemplateActionParameter = v.InferOutput<
  typeof ExperimentTemplateActionParameterSchema
>

export const ExperimentTemplateActionParameterMapSchema = v.pipe(
  v.record(v.string(), ExperimentTemplateActionParameterSchema),
  v.metadata({ ref: 'ExperimentTemplateActionParameterMap' }),
)

export type ExperimentTemplateActionParameterMap = v.InferOutput<
  typeof ExperimentTemplateActionParameterMapSchema
>

export const ExperimentTemplateTargetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateTargetName' }),
)

export type ExperimentTemplateTargetName = v.InferOutput<typeof ExperimentTemplateTargetNameSchema>

export const ExperimentTemplateActionTargetMapSchema = v.pipe(
  v.record(v.string(), ExperimentTemplateTargetNameSchema),
  v.metadata({ ref: 'ExperimentTemplateActionTargetMap' }),
)

export type ExperimentTemplateActionTargetMap = v.InferOutput<
  typeof ExperimentTemplateActionTargetMapSchema
>

export const ExperimentTemplateActionStartAfterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateActionStartAfter' }),
)

export type ExperimentTemplateActionStartAfter = v.InferOutput<
  typeof ExperimentTemplateActionStartAfterSchema
>

export const ExperimentTemplateActionStartAfterListSchema = v.pipe(
  v.array(ExperimentTemplateActionStartAfterSchema),
  v.metadata({ ref: 'ExperimentTemplateActionStartAfterList' }),
)

export type ExperimentTemplateActionStartAfterList = v.InferOutput<
  typeof ExperimentTemplateActionStartAfterListSchema
>

export const ExperimentTemplateActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionId: v.intersect([
          ActionIdSchema,
          v.pipe(v.any(), v.description('The ID of the action.')),
        ]),
        description: v.intersect([
          ExperimentTemplateActionDescriptionSchema,
          v.pipe(v.any(), v.description('A description for the action.')),
        ]),
        parameters: v.intersect([
          ExperimentTemplateActionParameterMapSchema,
          v.pipe(v.any(), v.description('The parameters for the action.')),
        ]),
        targets: v.intersect([
          ExperimentTemplateActionTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the action.')),
        ]),
        startAfter: v.intersect([
          ExperimentTemplateActionStartAfterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the action that must be completed before the current action starts.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an action for an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateAction' }),
)

export type ExperimentTemplateAction = v.InferOutput<typeof ExperimentTemplateActionSchema>

export const ExperimentTemplateActionMapSchema = v.pipe(
  v.record(v.string(), ExperimentTemplateActionSchema),
  v.metadata({ ref: 'ExperimentTemplateActionMap' }),
)

export type ExperimentTemplateActionMap = v.InferOutput<typeof ExperimentTemplateActionMapSchema>

export const StopConditionSourceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'StopConditionSource' }),
)

export type StopConditionSource = v.InferOutput<typeof StopConditionSourceSchema>

export const StopConditionValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'StopConditionValue' }),
)

export type StopConditionValue = v.InferOutput<typeof StopConditionValueSchema>

export const ExperimentTemplateStopConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          StopConditionSourceSchema,
          v.pipe(v.any(), v.description('The source for the stop condition.')),
        ]),
        value: v.intersect([
          StopConditionValueSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a stop condition for an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateStopCondition' }),
)

export type ExperimentTemplateStopCondition = v.InferOutput<
  typeof ExperimentTemplateStopConditionSchema
>

export const ExperimentTemplateStopConditionListSchema = v.pipe(
  v.array(ExperimentTemplateStopConditionSchema),
  v.metadata({ ref: 'ExperimentTemplateStopConditionList' }),
)

export type ExperimentTemplateStopConditionList = v.InferOutput<
  typeof ExperimentTemplateStopConditionListSchema
>

export const CreationTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTime' }),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const LastUpdateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdateTime' }),
)

export type LastUpdateTime = v.InferOutput<typeof LastUpdateTimeSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const CloudWatchLogGroupArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'CloudWatchLogGroupArn' }),
)

export type CloudWatchLogGroupArn = v.InferOutput<typeof CloudWatchLogGroupArnSchema>

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logGroupArn: v.intersect([
          CloudWatchLogGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateCloudWatchLogsLogConfiguration' }),
)

export type ExperimentTemplateCloudWatchLogsLogConfiguration = v.InferOutput<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationSchema
>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectKey' }),
)

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const ExperimentTemplateS3LogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketName: v.intersect([
          S3BucketNameSchema,
          v.pipe(v.any(), v.description('The name of the destination bucket.')),
        ]),
        prefix: v.intersect([
          S3ObjectKeySchema,
          v.pipe(v.any(), v.description('The bucket prefix.')),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging to Amazon S3.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateS3LogConfiguration' }),
)

export type ExperimentTemplateS3LogConfiguration = v.InferOutput<
  typeof ExperimentTemplateS3LogConfigurationSchema
>

export const LogSchemaVersionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LogSchemaVersion' }),
)

export type LogSchemaVersion = v.InferOutput<typeof LogSchemaVersionSchema>

export const ExperimentTemplateLogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudWatchLogsConfiguration: v.intersect([
          ExperimentTemplateCloudWatchLogsLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
          ),
        ]),
        s3Configuration: v.intersect([
          ExperimentTemplateS3LogConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
        ]),
        logSchemaVersion: v.intersect([
          LogSchemaVersionSchema,
          v.pipe(v.any(), v.description('The schema version.')),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateLogConfiguration' }),
)

export type ExperimentTemplateLogConfiguration = v.InferOutput<
  typeof ExperimentTemplateLogConfigurationSchema
>

export const ExperimentTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ExperimentTemplateIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment template.')),
        ]),
        description: v.intersect([
          ExperimentTemplateDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the experiment template.')),
        ]),
        targets: v.intersect([
          ExperimentTemplateTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the experiment.')),
        ]),
        actions: v.intersect([
          ExperimentTemplateActionMapSchema,
          v.pipe(v.any(), v.description('The actions for the experiment.')),
        ]),
        stopConditions: v.intersect([
          ExperimentTemplateStopConditionListSchema,
          v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
        ]),
        creationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time the experiment template was created.')),
        ]),
        lastUpdateTime: v.intersect([
          LastUpdateTimeSchema,
          v.pipe(v.any(), v.description('The time the experiment template was last updated.')),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an IAM role.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the experiment template.')),
        ]),
        logConfiguration: v.intersect([
          ExperimentTemplateLogConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging.')),
        ]),
      }),
    ),
    v.description('Describes an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplate' }),
)

export type ExperimentTemplate = v.InferOutput<typeof ExperimentTemplateSchema>

export const CreateExperimentTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      experimentTemplate: v.intersect([
        ExperimentTemplateSchema,
        v.pipe(v.any(), v.description('Information about the experiment template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateExperimentTemplateResponse' }),
)

export type CreateExperimentTemplateResponse = v.InferOutput<
  typeof CreateExperimentTemplateResponseSchema
>

export const CreateExperimentTemplateStopConditionInputSchema = v.pipe(
  v.pipe(
    v.object({
      source: v.intersect([
        StopConditionSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
          ),
        ),
      ]),
      value: v.optional(
        v.intersect([
          StopConditionValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a CloudWatch alarm.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies a stop condition for an experiment template.'),
  ),
  v.metadata({ ref: 'CreateExperimentTemplateStopConditionInput' }),
)

export type CreateExperimentTemplateStopConditionInput = v.InferOutput<
  typeof CreateExperimentTemplateStopConditionInputSchema
>

export const ExperimentTemplateTargetInputFilterSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.intersect([
        ExperimentTemplateTargetFilterPathSchema,
        v.pipe(v.any(), v.description('The attribute path for the filter.')),
      ]),
      values: v.intersect([
        ExperimentTemplateTargetFilterValuesSchema,
        v.pipe(v.any(), v.description('The attribute values for the filter.')),
      ]),
    }),
    v.description(
      '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ExperimentTemplateTargetInputFilter' }),
)

export type ExperimentTemplateTargetInputFilter = v.InferOutput<
  typeof ExperimentTemplateTargetInputFilterSchema
>

export const ExperimentTemplateTargetFilterInputListSchema = v.pipe(
  v.array(ExperimentTemplateTargetInputFilterSchema),
  v.metadata({ ref: 'ExperimentTemplateTargetFilterInputList' }),
)

export type ExperimentTemplateTargetFilterInputList = v.InferOutput<
  typeof ExperimentTemplateTargetFilterInputListSchema
>

export const CreateExperimentTemplateTargetInputSchema = v.pipe(
  v.pipe(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type. The resource type must be supported for the specified action.',
          ),
        ),
      ]),
      resourceArns: v.optional(
        v.intersect([
          ResourceArnListSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the resources.')),
        ]),
      ),
      resourceTags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the target resources.')),
        ]),
      ),
      filters: v.optional(
        v.intersect([
          ExperimentTemplateTargetFilterInputListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to apply to identify target resources using specific attributes.',
            ),
          ),
        ]),
      ),
      selectionMode: v.intersect([
        ExperimentTemplateTargetSelectionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Scopes the identified resources to a specific count of the resources at random, or a percentage of the resources. All identified resources are included in the target.</p> <ul> <li> <p>ALL - Run the action on all identified targets. This is the default.</p> </li> <li> <p>COUNT(n) - Run the action on the specified number of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of the targets.</p> </li> <li> <p>PERCENT(n) - Run the action on the specified percentage of targets, chosen from the identified targets at random. For example, PERCENT(25) selects 25% of the targets.</p> </li> </ul>',
          ),
        ),
      ]),
      parameters: v.optional(
        v.intersect([
          ExperimentTemplateTargetParameterMapSchema,
          v.pipe(v.any(), v.description('The resource type parameters.')),
        ]),
      ),
    }),
    v.description(
      '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CreateExperimentTemplateTargetInput' }),
)

export type CreateExperimentTemplateTargetInput = v.InferOutput<
  typeof CreateExperimentTemplateTargetInputSchema
>

export const CreateExperimentTemplateActionInputSchema = v.pipe(
  v.pipe(
    v.object({
      actionId: v.intersect([
        ActionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the action. The format of the action ID is: aws:<i>service-name</i>:<i>action-type</i>.',
          ),
        ),
      ]),
      description: v.optional(
        v.intersect([
          ExperimentTemplateActionDescriptionSchema,
          v.pipe(v.any(), v.description('A description for the action.')),
        ]),
      ),
      parameters: v.optional(
        v.intersect([
          ExperimentTemplateActionParameterMapSchema,
          v.pipe(v.any(), v.description('The parameters for the action, if applicable.')),
        ]),
      ),
      targets: v.optional(
        v.intersect([
          ExperimentTemplateActionTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the action.')),
        ]),
      ),
      startAfter: v.optional(
        v.intersect([
          ExperimentTemplateActionStartAfterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CreateExperimentTemplateActionInput' }),
)

export type CreateExperimentTemplateActionInput = v.InferOutput<
  typeof CreateExperimentTemplateActionInputSchema
>

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = v.pipe(
  v.pipe(
    v.object({
      logGroupArn: v.intersect([
        CloudWatchLogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
          ),
        ),
      ]),
    }),
    v.description('Specifies the configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateCloudWatchLogsLogConfigurationInput' }),
)

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput = v.InferOutput<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema
>

export const ExperimentTemplateS3LogConfigurationInputSchema = v.pipe(
  v.pipe(
    v.object({
      bucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the destination bucket.')),
      ]),
      prefix: v.optional(
        v.intersect([S3ObjectKeySchema, v.pipe(v.any(), v.description('The bucket prefix.'))]),
      ),
    }),
    v.description('Specifies the configuration for experiment logging to Amazon S3.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateS3LogConfigurationInput' }),
)

export type ExperimentTemplateS3LogConfigurationInput = v.InferOutput<
  typeof ExperimentTemplateS3LogConfigurationInputSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteExperimentTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      experimentTemplate: v.intersect([
        ExperimentTemplateSchema,
        v.pipe(v.any(), v.description('Information about the experiment template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteExperimentTemplateResponse' }),
)

export type DeleteExperimentTemplateResponse = v.InferOutput<
  typeof DeleteExperimentTemplateResponseSchema
>

export const ActionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ActionDescription' }),
)

export type ActionDescription = v.InferOutput<typeof ActionDescriptionSchema>

export const ActionParameterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ActionParameterDescription' }),
)

export type ActionParameterDescription = v.InferOutput<typeof ActionParameterDescriptionSchema>

export const ActionParameterRequiredSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ActionParameterRequired' }),
)

export type ActionParameterRequired = v.InferOutput<typeof ActionParameterRequiredSchema>

export const ActionParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          ActionParameterDescriptionSchema,
          v.pipe(v.any(), v.description('The parameter description.')),
        ]),
        required: v.intersect([
          ActionParameterRequiredSchema,
          v.pipe(v.any(), v.description('Indicates whether the parameter is required.')),
        ]),
      }),
    ),
    v.description('Describes a parameter for an action.'),
  ),
  v.metadata({ ref: 'ActionParameter' }),
)

export type ActionParameter = v.InferOutput<typeof ActionParameterSchema>

export const ActionParameterMapSchema = v.pipe(
  v.record(v.string(), ActionParameterSchema),
  v.metadata({ ref: 'ActionParameterMap' }),
)

export type ActionParameterMap = v.InferOutput<typeof ActionParameterMapSchema>

export const ActionTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          TargetResourceTypeIdSchema,
          v.pipe(v.any(), v.description('The resource type of the target.')),
        ]),
      }),
    ),
    v.description('Describes a target for an action.'),
  ),
  v.metadata({ ref: 'ActionTarget' }),
)

export type ActionTarget = v.InferOutput<typeof ActionTargetSchema>

export const ActionTargetMapSchema = v.pipe(
  v.record(v.string(), ActionTargetSchema),
  v.metadata({ ref: 'ActionTargetMap' }),
)

export type ActionTargetMap = v.InferOutput<typeof ActionTargetMapSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([ActionIdSchema, v.pipe(v.any(), v.description('The ID of the action.'))]),
        description: v.intersect([
          ActionDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the action.')),
        ]),
        parameters: v.intersect([
          ActionParameterMapSchema,
          v.pipe(v.any(), v.description('The action parameters, if applicable.')),
        ]),
        targets: v.intersect([
          ActionTargetMapSchema,
          v.pipe(v.any(), v.description('The supported targets for the action.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the action.')),
        ]),
      }),
    ),
    v.description(
      'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const GetActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        ActionSchema,
        v.pipe(v.any(), v.description('Information about the action.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetActionResponse' }),
)

export type GetActionResponse = v.InferOutput<typeof GetActionResponseSchema>

export const ExperimentIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentId' }),
)

export type ExperimentId = v.InferOutput<typeof ExperimentIdSchema>

export const ExperimentStatusSchema = v.pipe(
  v.picklist(['pending', 'initiating', 'running', 'completed', 'stopping', 'stopped', 'failed']),
  v.metadata({ ref: 'ExperimentStatus' }),
)

export type ExperimentStatus = v.InferOutput<typeof ExperimentStatusSchema>

export const ExperimentStatusReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExperimentStatusReason' }),
)

export type ExperimentStatusReason = v.InferOutput<typeof ExperimentStatusReasonSchema>

export const ExperimentStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.intersect([
          ExperimentStatusSchema,
          v.pipe(v.any(), v.description('The state of the experiment.')),
        ]),
        reason: v.intersect([
          ExperimentStatusReasonSchema,
          v.pipe(v.any(), v.description('The reason for the state.')),
        ]),
      }),
    ),
    v.description('Describes the state of an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentState' }),
)

export type ExperimentState = v.InferOutput<typeof ExperimentStateSchema>

export const ExperimentTargetFilterPathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'ExperimentTargetFilterPath' }),
)

export type ExperimentTargetFilterPath = v.InferOutput<typeof ExperimentTargetFilterPathSchema>

export const ExperimentTargetFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'ExperimentTargetFilterValue' }),
)

export type ExperimentTargetFilterValue = v.InferOutput<typeof ExperimentTargetFilterValueSchema>

export const ExperimentTargetFilterValuesSchema = v.pipe(
  v.array(ExperimentTargetFilterValueSchema),
  v.metadata({ ref: 'ExperimentTargetFilterValues' }),
)

export type ExperimentTargetFilterValues = v.InferOutput<typeof ExperimentTargetFilterValuesSchema>

export const ExperimentTargetFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.intersect([
          ExperimentTargetFilterPathSchema,
          v.pipe(v.any(), v.description('The attribute path for the filter.')),
        ]),
        values: v.intersect([
          ExperimentTargetFilterValuesSchema,
          v.pipe(v.any(), v.description('The attribute values for the filter.')),
        ]),
      }),
    ),
    v.description('Describes a filter used for the target resources in an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentTargetFilter' }),
)

export type ExperimentTargetFilter = v.InferOutput<typeof ExperimentTargetFilterSchema>

export const ExperimentTargetFilterListSchema = v.pipe(
  v.array(ExperimentTargetFilterSchema),
  v.metadata({ ref: 'ExperimentTargetFilterList' }),
)

export type ExperimentTargetFilterList = v.InferOutput<typeof ExperimentTargetFilterListSchema>

export const ExperimentTargetSelectionModeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTargetSelectionMode' }),
)

export type ExperimentTargetSelectionMode = v.InferOutput<
  typeof ExperimentTargetSelectionModeSchema
>

export const ExperimentTargetParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExperimentTargetParameterValue' }),
)

export type ExperimentTargetParameterValue = v.InferOutput<
  typeof ExperimentTargetParameterValueSchema
>

export const ExperimentTargetParameterMapSchema = v.pipe(
  v.record(v.string(), ExperimentTargetParameterValueSchema),
  v.metadata({ ref: 'ExperimentTargetParameterMap' }),
)

export type ExperimentTargetParameterMap = v.InferOutput<typeof ExperimentTargetParameterMapSchema>

export const ExperimentTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          TargetResourceTypeIdSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        resourceArns: v.intersect([
          ResourceArnListSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the resources.')),
        ]),
        resourceTags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the target resources.')),
        ]),
        filters: v.intersect([
          ExperimentTargetFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to apply to identify target resources using specific attributes.',
            ),
          ),
        ]),
        selectionMode: v.intersect([
          ExperimentTargetSelectionModeSchema,
          v.pipe(
            v.any(),
            v.description('Scopes the identified resources to a specific count or percentage.'),
          ),
        ]),
        parameters: v.intersect([
          ExperimentTargetParameterMapSchema,
          v.pipe(v.any(), v.description('The resource type parameters.')),
        ]),
      }),
    ),
    v.description('Describes a target for an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentTarget' }),
)

export type ExperimentTarget = v.InferOutput<typeof ExperimentTargetSchema>

export const ExperimentTargetMapSchema = v.pipe(
  v.record(v.string(), ExperimentTargetSchema),
  v.metadata({ ref: 'ExperimentTargetMap' }),
)

export type ExperimentTargetMap = v.InferOutput<typeof ExperimentTargetMapSchema>

export const ExperimentActionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExperimentActionDescription' }),
)

export type ExperimentActionDescription = v.InferOutput<typeof ExperimentActionDescriptionSchema>

export const ExperimentActionParameterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExperimentActionParameter' }),
)

export type ExperimentActionParameter = v.InferOutput<typeof ExperimentActionParameterSchema>

export const ExperimentActionParameterMapSchema = v.pipe(
  v.record(v.string(), ExperimentActionParameterSchema),
  v.metadata({ ref: 'ExperimentActionParameterMap' }),
)

export type ExperimentActionParameterMap = v.InferOutput<typeof ExperimentActionParameterMapSchema>

export const ExperimentTargetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTargetName' }),
)

export type ExperimentTargetName = v.InferOutput<typeof ExperimentTargetNameSchema>

export const ExperimentActionTargetMapSchema = v.pipe(
  v.record(v.string(), ExperimentTargetNameSchema),
  v.metadata({ ref: 'ExperimentActionTargetMap' }),
)

export type ExperimentActionTargetMap = v.InferOutput<typeof ExperimentActionTargetMapSchema>

export const ExperimentActionStartAfterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentActionStartAfter' }),
)

export type ExperimentActionStartAfter = v.InferOutput<typeof ExperimentActionStartAfterSchema>

export const ExperimentActionStartAfterListSchema = v.pipe(
  v.array(ExperimentActionStartAfterSchema),
  v.metadata({ ref: 'ExperimentActionStartAfterList' }),
)

export type ExperimentActionStartAfterList = v.InferOutput<
  typeof ExperimentActionStartAfterListSchema
>

export const ExperimentActionStatusSchema = v.pipe(
  v.picklist([
    'pending',
    'initiating',
    'running',
    'completed',
    'cancelled',
    'stopping',
    'stopped',
    'failed',
  ]),
  v.metadata({ ref: 'ExperimentActionStatus' }),
)

export type ExperimentActionStatus = v.InferOutput<typeof ExperimentActionStatusSchema>

export const ExperimentActionStatusReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExperimentActionStatusReason' }),
)

export type ExperimentActionStatusReason = v.InferOutput<typeof ExperimentActionStatusReasonSchema>

export const ExperimentActionStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.intersect([
          ExperimentActionStatusSchema,
          v.pipe(v.any(), v.description('The state of the action.')),
        ]),
        reason: v.intersect([
          ExperimentActionStatusReasonSchema,
          v.pipe(v.any(), v.description('The reason for the state.')),
        ]),
      }),
    ),
    v.description('Describes the state of an action.'),
  ),
  v.metadata({ ref: 'ExperimentActionState' }),
)

export type ExperimentActionState = v.InferOutput<typeof ExperimentActionStateSchema>

export const ExperimentActionStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExperimentActionStartTime' }),
)

export type ExperimentActionStartTime = v.InferOutput<typeof ExperimentActionStartTimeSchema>

export const ExperimentActionEndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExperimentActionEndTime' }),
)

export type ExperimentActionEndTime = v.InferOutput<typeof ExperimentActionEndTimeSchema>

export const ExperimentActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionId: v.intersect([
          ActionIdSchema,
          v.pipe(v.any(), v.description('The ID of the action.')),
        ]),
        description: v.intersect([
          ExperimentActionDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the action.')),
        ]),
        parameters: v.intersect([
          ExperimentActionParameterMapSchema,
          v.pipe(v.any(), v.description('The parameters for the action.')),
        ]),
        targets: v.intersect([
          ExperimentActionTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the action.')),
        ]),
        startAfter: v.intersect([
          ExperimentActionStartAfterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the action that must be completed before this action starts.',
            ),
          ),
        ]),
        state: v.intersect([
          ExperimentActionStateSchema,
          v.pipe(v.any(), v.description('The state of the action.')),
        ]),
        startTime: v.intersect([
          ExperimentActionStartTimeSchema,
          v.pipe(v.any(), v.description('The time that the action started.')),
        ]),
        endTime: v.intersect([
          ExperimentActionEndTimeSchema,
          v.pipe(v.any(), v.description('The time that the action ended.')),
        ]),
      }),
    ),
    v.description('Describes the action for an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentAction' }),
)

export type ExperimentAction = v.InferOutput<typeof ExperimentActionSchema>

export const ExperimentActionMapSchema = v.pipe(
  v.record(v.string(), ExperimentActionSchema),
  v.metadata({ ref: 'ExperimentActionMap' }),
)

export type ExperimentActionMap = v.InferOutput<typeof ExperimentActionMapSchema>

export const ExperimentStopConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          StopConditionSourceSchema,
          v.pipe(v.any(), v.description('The source for the stop condition.')),
        ]),
        value: v.intersect([
          StopConditionValueSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the stop condition for an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentStopCondition' }),
)

export type ExperimentStopCondition = v.InferOutput<typeof ExperimentStopConditionSchema>

export const ExperimentStopConditionListSchema = v.pipe(
  v.array(ExperimentStopConditionSchema),
  v.metadata({ ref: 'ExperimentStopConditionList' }),
)

export type ExperimentStopConditionList = v.InferOutput<typeof ExperimentStopConditionListSchema>

export const ExperimentStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExperimentStartTime' }),
)

export type ExperimentStartTime = v.InferOutput<typeof ExperimentStartTimeSchema>

export const ExperimentEndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ExperimentEndTime' }),
)

export type ExperimentEndTime = v.InferOutput<typeof ExperimentEndTimeSchema>

export const ExperimentCloudWatchLogsLogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logGroupArn: v.intersect([
          CloudWatchLogGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging to Amazon CloudWatch Logs.'),
  ),
  v.metadata({ ref: 'ExperimentCloudWatchLogsLogConfiguration' }),
)

export type ExperimentCloudWatchLogsLogConfiguration = v.InferOutput<
  typeof ExperimentCloudWatchLogsLogConfigurationSchema
>

export const ExperimentS3LogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketName: v.intersect([
          S3BucketNameSchema,
          v.pipe(v.any(), v.description('The name of the destination bucket.')),
        ]),
        prefix: v.intersect([
          S3ObjectKeySchema,
          v.pipe(v.any(), v.description('The bucket prefix.')),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging to Amazon S3.'),
  ),
  v.metadata({ ref: 'ExperimentS3LogConfiguration' }),
)

export type ExperimentS3LogConfiguration = v.InferOutput<typeof ExperimentS3LogConfigurationSchema>

export const ExperimentLogConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudWatchLogsConfiguration: v.intersect([
          ExperimentCloudWatchLogsLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
          ),
        ]),
        s3Configuration: v.intersect([
          ExperimentS3LogConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
        ]),
        logSchemaVersion: v.intersect([
          LogSchemaVersionSchema,
          v.pipe(v.any(), v.description('The schema version.')),
        ]),
      }),
    ),
    v.description('Describes the configuration for experiment logging.'),
  ),
  v.metadata({ ref: 'ExperimentLogConfiguration' }),
)

export type ExperimentLogConfiguration = v.InferOutput<typeof ExperimentLogConfigurationSchema>

export const ExperimentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ExperimentIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment.')),
        ]),
        experimentTemplateId: v.intersect([
          ExperimentTemplateIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment template.')),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
            ),
          ),
        ]),
        state: v.intersect([
          ExperimentStateSchema,
          v.pipe(v.any(), v.description('The state of the experiment.')),
        ]),
        targets: v.intersect([
          ExperimentTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the experiment.')),
        ]),
        actions: v.intersect([
          ExperimentActionMapSchema,
          v.pipe(v.any(), v.description('The actions for the experiment.')),
        ]),
        stopConditions: v.intersect([
          ExperimentStopConditionListSchema,
          v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
        ]),
        creationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment was created.')),
        ]),
        startTime: v.intersect([
          ExperimentStartTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment started.')),
        ]),
        endTime: v.intersect([
          ExperimentEndTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment ended.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the experiment.')),
        ]),
        logConfiguration: v.intersect([
          ExperimentLogConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging.')),
        ]),
      }),
    ),
    v.description('Describes an experiment.'),
  ),
  v.metadata({ ref: 'Experiment' }),
)

export type Experiment = v.InferOutput<typeof ExperimentSchema>

export const GetExperimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      experiment: v.intersect([
        ExperimentSchema,
        v.pipe(v.any(), v.description('Information about the experiment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetExperimentResponse' }),
)

export type GetExperimentResponse = v.InferOutput<typeof GetExperimentResponseSchema>

export const GetExperimentTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      experimentTemplate: v.intersect([
        ExperimentTemplateSchema,
        v.pipe(v.any(), v.description('Information about the experiment template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetExperimentTemplateResponse' }),
)

export type GetExperimentTemplateResponse = v.InferOutput<
  typeof GetExperimentTemplateResponseSchema
>

export const TargetResourceTypeDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'TargetResourceTypeDescription' }),
)

export type TargetResourceTypeDescription = v.InferOutput<
  typeof TargetResourceTypeDescriptionSchema
>

export const TargetResourceTypeParameterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512)),
  v.metadata({ ref: 'TargetResourceTypeParameterDescription' }),
)

export type TargetResourceTypeParameterDescription = v.InferOutput<
  typeof TargetResourceTypeParameterDescriptionSchema
>

export const TargetResourceTypeParameterRequiredSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'TargetResourceTypeParameterRequired' }),
)

export type TargetResourceTypeParameterRequired = v.InferOutput<
  typeof TargetResourceTypeParameterRequiredSchema
>

export const TargetResourceTypeParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          TargetResourceTypeParameterDescriptionSchema,
          v.pipe(v.any(), v.description('A description of the parameter.')),
        ]),
        required: v.intersect([
          TargetResourceTypeParameterRequiredSchema,
          v.pipe(v.any(), v.description('Indicates whether the parameter is required.')),
        ]),
      }),
    ),
    v.description(
      'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
    ),
  ),
  v.metadata({ ref: 'TargetResourceTypeParameter' }),
)

export type TargetResourceTypeParameter = v.InferOutput<typeof TargetResourceTypeParameterSchema>

export const TargetResourceTypeParameterMapSchema = v.pipe(
  v.record(v.string(), TargetResourceTypeParameterSchema),
  v.metadata({ ref: 'TargetResourceTypeParameterMap' }),
)

export type TargetResourceTypeParameterMap = v.InferOutput<
  typeof TargetResourceTypeParameterMapSchema
>

export const TargetResourceTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          TargetResourceTypeIdSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        description: v.intersect([
          TargetResourceTypeDescriptionSchema,
          v.pipe(v.any(), v.description('A description of the resource type.')),
        ]),
        parameters: v.intersect([
          TargetResourceTypeParameterMapSchema,
          v.pipe(v.any(), v.description('The parameters for the resource type.')),
        ]),
      }),
    ),
    v.description('Describes a resource type.'),
  ),
  v.metadata({ ref: 'TargetResourceType' }),
)

export type TargetResourceType = v.InferOutput<typeof TargetResourceTypeSchema>

export const GetTargetResourceTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      targetResourceType: v.intersect([
        TargetResourceTypeSchema,
        v.pipe(v.any(), v.description('Information about the resource type.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTargetResourceTypeResponse' }),
)

export type GetTargetResourceTypeResponse = v.InferOutput<
  typeof GetTargetResourceTypeResponseSchema
>

export const ActionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([ActionIdSchema, v.pipe(v.any(), v.description('The ID of the action.'))]),
        description: v.intersect([
          ActionDescriptionSchema,
          v.pipe(v.any(), v.description('The description for the action.')),
        ]),
        targets: v.intersect([
          ActionTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the action.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the action.')),
        ]),
      }),
    ),
    v.description('Provides a summary of an action.'),
  ),
  v.metadata({ ref: 'ActionSummary' }),
)

export type ActionSummary = v.InferOutput<typeof ActionSummarySchema>

export const ActionSummaryListSchema = v.pipe(
  v.array(ActionSummarySchema),
  v.metadata({ ref: 'ActionSummaryList' }),
)

export type ActionSummaryList = v.InferOutput<typeof ActionSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.intersect([
        ActionSummaryListSchema,
        v.pipe(v.any(), v.description('The actions.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListActionsResponse' }),
)

export type ListActionsResponse = v.InferOutput<typeof ListActionsResponseSchema>

export const ExperimentTemplateSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ExperimentTemplateIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment template.')),
        ]),
        description: v.intersect([
          ExperimentTemplateDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the experiment template.')),
        ]),
        creationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment template was created.')),
        ]),
        lastUpdateTime: v.intersect([
          LastUpdateTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment template was last updated.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the experiment template.')),
        ]),
      }),
    ),
    v.description('Provides a summary of an experiment template.'),
  ),
  v.metadata({ ref: 'ExperimentTemplateSummary' }),
)

export type ExperimentTemplateSummary = v.InferOutput<typeof ExperimentTemplateSummarySchema>

export const ExperimentTemplateSummaryListSchema = v.pipe(
  v.array(ExperimentTemplateSummarySchema),
  v.metadata({ ref: 'ExperimentTemplateSummaryList' }),
)

export type ExperimentTemplateSummaryList = v.InferOutput<
  typeof ExperimentTemplateSummaryListSchema
>

export const ListExperimentTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      experimentTemplates: v.intersect([
        ExperimentTemplateSummaryListSchema,
        v.pipe(v.any(), v.description('The experiment templates.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExperimentTemplatesResponse' }),
)

export type ListExperimentTemplatesResponse = v.InferOutput<
  typeof ListExperimentTemplatesResponseSchema
>

export const ExperimentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          ExperimentIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment.')),
        ]),
        experimentTemplateId: v.intersect([
          ExperimentTemplateIdSchema,
          v.pipe(v.any(), v.description('The ID of the experiment template.')),
        ]),
        state: v.intersect([
          ExperimentStateSchema,
          v.pipe(v.any(), v.description('The state of the experiment.')),
        ]),
        creationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time that the experiment was created.')),
        ]),
        tags: v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the experiment.')),
        ]),
      }),
    ),
    v.description('Provides a summary of an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentSummary' }),
)

export type ExperimentSummary = v.InferOutput<typeof ExperimentSummarySchema>

export const ExperimentSummaryListSchema = v.pipe(
  v.array(ExperimentSummarySchema),
  v.metadata({ ref: 'ExperimentSummaryList' }),
)

export type ExperimentSummaryList = v.InferOutput<typeof ExperimentSummaryListSchema>

export const ListExperimentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      experiments: v.intersect([
        ExperimentSummaryListSchema,
        v.pipe(v.any(), v.description('The experiments.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExperimentsResponse' }),
)

export type ListExperimentsResponse = v.InferOutput<typeof ListExperimentsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TargetResourceTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceType: v.intersect([
          TargetResourceTypeIdSchema,
          v.pipe(v.any(), v.description('The resource type.')),
        ]),
        description: v.intersect([
          TargetResourceTypeDescriptionSchema,
          v.pipe(v.any(), v.description('A description of the resource type.')),
        ]),
      }),
    ),
    v.description('Describes a resource type.'),
  ),
  v.metadata({ ref: 'TargetResourceTypeSummary' }),
)

export type TargetResourceTypeSummary = v.InferOutput<typeof TargetResourceTypeSummarySchema>

export const TargetResourceTypeSummaryListSchema = v.pipe(
  v.array(TargetResourceTypeSummarySchema),
  v.metadata({ ref: 'TargetResourceTypeSummaryList' }),
)

export type TargetResourceTypeSummaryList = v.InferOutput<
  typeof TargetResourceTypeSummaryListSchema
>

export const ListTargetResourceTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      targetResourceTypes: v.intersect([
        TargetResourceTypeSummaryListSchema,
        v.pipe(v.any(), v.description('The target resource types.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTargetResourceTypesResponse' }),
)

export type ListTargetResourceTypesResponse = v.InferOutput<
  typeof ListTargetResourceTypesResponseSchema
>

export const StartExperimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      experiment: v.intersect([
        ExperimentSchema,
        v.pipe(v.any(), v.description('Information about the experiment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartExperimentResponse' }),
)

export type StartExperimentResponse = v.InferOutput<typeof StartExperimentResponseSchema>

export const StopExperimentResponseSchema = v.pipe(
  v.partial(
    v.object({
      experiment: v.intersect([
        ExperimentSchema,
        v.pipe(v.any(), v.description('Information about the experiment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopExperimentResponse' }),
)

export type StopExperimentResponse = v.InferOutput<typeof StopExperimentResponseSchema>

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

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateExperimentTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      experimentTemplate: v.intersect([
        ExperimentTemplateSchema,
        v.pipe(v.any(), v.description('Information about the experiment template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateResponse' }),
)

export type UpdateExperimentTemplateResponse = v.InferOutput<
  typeof UpdateExperimentTemplateResponseSchema
>

export const UpdateExperimentTemplateStopConditionInputSchema = v.pipe(
  v.pipe(
    v.object({
      source: v.intersect([
        StopConditionSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
          ),
        ),
      ]),
      value: v.optional(
        v.intersect([
          StopConditionValueSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
    ),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateStopConditionInput' }),
)

export type UpdateExperimentTemplateStopConditionInput = v.InferOutput<
  typeof UpdateExperimentTemplateStopConditionInputSchema
>

export const UpdateExperimentTemplateTargetInputSchema = v.pipe(
  v.pipe(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type. The resource type must be supported for the specified action.',
          ),
        ),
      ]),
      resourceArns: v.optional(
        v.intersect([
          ResourceArnListSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the targets.')),
        ]),
      ),
      resourceTags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description('The tags for the target resources.')),
        ]),
      ),
      filters: v.optional(
        v.intersect([
          ExperimentTemplateTargetFilterInputListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to apply to identify target resources using specific attributes.',
            ),
          ),
        ]),
      ),
      selectionMode: v.intersect([
        ExperimentTemplateTargetSelectionModeSchema,
        v.pipe(
          v.any(),
          v.description('Scopes the identified resources to a specific count or percentage.'),
        ),
      ]),
      parameters: v.optional(
        v.intersect([
          ExperimentTemplateTargetParameterMapSchema,
          v.pipe(v.any(), v.description('The resource type parameters.')),
        ]),
      ),
    }),
    v.description(
      'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
    ),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateTargetInput' }),
)

export type UpdateExperimentTemplateTargetInput = v.InferOutput<
  typeof UpdateExperimentTemplateTargetInputSchema
>

export const UpdateExperimentTemplateActionInputItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionId: v.intersect([
          ActionIdSchema,
          v.pipe(v.any(), v.description('The ID of the action.')),
        ]),
        description: v.intersect([
          ExperimentTemplateActionDescriptionSchema,
          v.pipe(v.any(), v.description('A description for the action.')),
        ]),
        parameters: v.intersect([
          ExperimentTemplateActionParameterMapSchema,
          v.pipe(v.any(), v.description('The parameters for the action, if applicable.')),
        ]),
        targets: v.intersect([
          ExperimentTemplateActionTargetMapSchema,
          v.pipe(v.any(), v.description('The targets for the action.')),
        ]),
        startAfter: v.intersect([
          ExperimentTemplateActionStartAfterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies an action for an experiment template.'),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateActionInputItem' }),
)

export type UpdateExperimentTemplateActionInputItem = v.InferOutput<
  typeof UpdateExperimentTemplateActionInputItemSchema
>

export const ActionParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ActionParameterName' }),
)

export type ActionParameterName = v.InferOutput<typeof ActionParameterNameSchema>

export const ActionTargetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ActionTargetName' }),
)

export type ActionTargetName = v.InferOutput<typeof ActionTargetNameSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateExperimentTemplateActionInputMapSchema = v.pipe(
  v.record(v.string(), CreateExperimentTemplateActionInputSchema),
  v.metadata({ ref: 'CreateExperimentTemplateActionInputMap' }),
)

export type CreateExperimentTemplateActionInputMap = v.InferOutput<
  typeof CreateExperimentTemplateActionInputMapSchema
>

export const CreateExperimentTemplateLogConfigurationInputSchema = v.pipe(
  v.pipe(
    v.object({
      cloudWatchLogsConfiguration: v.optional(
        v.intersect([
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
          ),
        ]),
      ),
      s3Configuration: v.optional(
        v.intersect([
          ExperimentTemplateS3LogConfigurationInputSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
        ]),
      ),
      logSchemaVersion: v.intersect([
        LogSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
    }),
    v.description('Specifies the configuration for experiment logging.'),
  ),
  v.metadata({ ref: 'CreateExperimentTemplateLogConfigurationInput' }),
)

export type CreateExperimentTemplateLogConfigurationInput = v.InferOutput<
  typeof CreateExperimentTemplateLogConfigurationInputSchema
>

export const CreateExperimentTemplateStopConditionInputListSchema = v.pipe(
  v.array(CreateExperimentTemplateStopConditionInputSchema),
  v.metadata({ ref: 'CreateExperimentTemplateStopConditionInputList' }),
)

export type CreateExperimentTemplateStopConditionInputList = v.InferOutput<
  typeof CreateExperimentTemplateStopConditionInputListSchema
>

export const CreateExperimentTemplateTargetInputMapSchema = v.pipe(
  v.record(v.string(), CreateExperimentTemplateTargetInputSchema),
  v.metadata({ ref: 'CreateExperimentTemplateTargetInputMap' }),
)

export type CreateExperimentTemplateTargetInputMap = v.InferOutput<
  typeof CreateExperimentTemplateTargetInputMapSchema
>

export const CreateExperimentTemplateRequestSchema = v.pipe(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    description: v.intersect([
      ExperimentTemplateDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the experiment template.')),
    ]),
    stopConditions: v.intersect([
      CreateExperimentTemplateStopConditionInputListSchema,
      v.pipe(v.any(), v.description('The stop conditions.')),
    ]),
    targets: v.optional(
      v.intersect([
        CreateExperimentTemplateTargetInputMapSchema,
        v.pipe(v.any(), v.description('The targets for the experiment.')),
      ]),
    ),
    actions: v.intersect([
      CreateExperimentTemplateActionInputMapSchema,
      v.pipe(v.any(), v.description('The actions for the experiment.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to apply to the experiment template.')),
      ]),
    ),
    logConfiguration: v.optional(
      v.intersect([
        CreateExperimentTemplateLogConfigurationInputSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExperimentTemplateRequest' }),
)

export type CreateExperimentTemplateRequest = v.InferOutput<
  typeof CreateExperimentTemplateRequestSchema
>

export const DeleteExperimentTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteExperimentTemplateRequest' }),
)

export type DeleteExperimentTemplateRequest = v.InferOutput<
  typeof DeleteExperimentTemplateRequestSchema
>

export const ExperimentActionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentActionName' }),
)

export type ExperimentActionName = v.InferOutput<typeof ExperimentActionNameSchema>

export const ExperimentActionParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentActionParameterName' }),
)

export type ExperimentActionParameterName = v.InferOutput<
  typeof ExperimentActionParameterNameSchema
>

export const ExperimentActionTargetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentActionTargetName' }),
)

export type ExperimentActionTargetName = v.InferOutput<typeof ExperimentActionTargetNameSchema>

export const ExperimentTargetParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTargetParameterName' }),
)

export type ExperimentTargetParameterName = v.InferOutput<
  typeof ExperimentTargetParameterNameSchema
>

export const ExperimentTemplateActionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateActionName' }),
)

export type ExperimentTemplateActionName = v.InferOutput<typeof ExperimentTemplateActionNameSchema>

export const ExperimentTemplateActionParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateActionParameterName' }),
)

export type ExperimentTemplateActionParameterName = v.InferOutput<
  typeof ExperimentTemplateActionParameterNameSchema
>

export const ExperimentTemplateActionTargetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateActionTargetName' }),
)

export type ExperimentTemplateActionTargetName = v.InferOutput<
  typeof ExperimentTemplateActionTargetNameSchema
>

export const ExperimentTemplateTargetParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ExperimentTemplateTargetParameterName' }),
)

export type ExperimentTemplateTargetParameterName = v.InferOutput<
  typeof ExperimentTemplateTargetParameterNameSchema
>

export const GetActionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetActionRequest' }),
)

export type GetActionRequest = v.InferOutput<typeof GetActionRequestSchema>

export const GetExperimentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetExperimentRequest' }),
)

export type GetExperimentRequest = v.InferOutput<typeof GetExperimentRequestSchema>

export const GetExperimentTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetExperimentTemplateRequest' }),
)

export type GetExperimentTemplateRequest = v.InferOutput<typeof GetExperimentTemplateRequestSchema>

export const GetTargetResourceTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTargetResourceTypeRequest' }),
)

export type GetTargetResourceTypeRequest = v.InferOutput<typeof GetTargetResourceTypeRequestSchema>

export const ListActionsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListActionsMaxResults' }),
)

export type ListActionsMaxResults = v.InferOutput<typeof ListActionsMaxResultsSchema>

export const ListActionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListActionsRequest' }),
)

export type ListActionsRequest = v.InferOutput<typeof ListActionsRequestSchema>

export const ListExperimentTemplatesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListExperimentTemplatesMaxResults' }),
)

export type ListExperimentTemplatesMaxResults = v.InferOutput<
  typeof ListExperimentTemplatesMaxResultsSchema
>

export const ListExperimentTemplatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListExperimentTemplatesRequest' }),
)

export type ListExperimentTemplatesRequest = v.InferOutput<
  typeof ListExperimentTemplatesRequestSchema
>

export const ListExperimentsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListExperimentsMaxResults' }),
)

export type ListExperimentsMaxResults = v.InferOutput<typeof ListExperimentsMaxResultsSchema>

export const ListExperimentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListExperimentsRequest' }),
)

export type ListExperimentsRequest = v.InferOutput<typeof ListExperimentsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListTargetResourceTypesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListTargetResourceTypesMaxResults' }),
)

export type ListTargetResourceTypesMaxResults = v.InferOutput<
  typeof ListTargetResourceTypesMaxResultsSchema
>

export const ListTargetResourceTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTargetResourceTypesRequest' }),
)

export type ListTargetResourceTypesRequest = v.InferOutput<
  typeof ListTargetResourceTypesRequestSchema
>

export const StartExperimentRequestSchema = v.pipe(
  v.object({
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    experimentTemplateId: v.intersect([
      ExperimentTemplateIdSchema,
      v.pipe(v.any(), v.description('The ID of the experiment template.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to apply to the experiment.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartExperimentRequest' }),
)

export type StartExperimentRequest = v.InferOutput<typeof StartExperimentRequestSchema>

export const StopExperimentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopExperimentRequest' }),
)

export type StopExperimentRequest = v.InferOutput<typeof StopExperimentRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TargetResourceTypeParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'TargetResourceTypeParameterName' }),
)

export type TargetResourceTypeParameterName = v.InferOutput<
  typeof TargetResourceTypeParameterNameSchema
>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateExperimentTemplateActionInputMapSchema = v.pipe(
  v.record(v.string(), UpdateExperimentTemplateActionInputItemSchema),
  v.metadata({ ref: 'UpdateExperimentTemplateActionInputMap' }),
)

export type UpdateExperimentTemplateActionInputMap = v.InferOutput<
  typeof UpdateExperimentTemplateActionInputMapSchema
>

export const UpdateExperimentTemplateLogConfigurationInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudWatchLogsConfiguration: v.intersect([
          ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
          ),
        ]),
        s3Configuration: v.intersect([
          ExperimentTemplateS3LogConfigurationInputSchema,
          v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
        ]),
        logSchemaVersion: v.intersect([
          LogSchemaVersionSchema,
          v.pipe(v.any(), v.description('The schema version.')),
        ]),
      }),
    ),
    v.description('Specifies the configuration for experiment logging.'),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateLogConfigurationInput' }),
)

export type UpdateExperimentTemplateLogConfigurationInput = v.InferOutput<
  typeof UpdateExperimentTemplateLogConfigurationInputSchema
>

export const UpdateExperimentTemplateStopConditionInputListSchema = v.pipe(
  v.array(UpdateExperimentTemplateStopConditionInputSchema),
  v.metadata({ ref: 'UpdateExperimentTemplateStopConditionInputList' }),
)

export type UpdateExperimentTemplateStopConditionInputList = v.InferOutput<
  typeof UpdateExperimentTemplateStopConditionInputListSchema
>

export const UpdateExperimentTemplateTargetInputMapSchema = v.pipe(
  v.record(v.string(), UpdateExperimentTemplateTargetInputSchema),
  v.metadata({ ref: 'UpdateExperimentTemplateTargetInputMap' }),
)

export type UpdateExperimentTemplateTargetInputMap = v.InferOutput<
  typeof UpdateExperimentTemplateTargetInputMapSchema
>

export const UpdateExperimentTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        ExperimentTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the template.')),
      ]),
      stopConditions: v.intersect([
        UpdateExperimentTemplateStopConditionInputListSchema,
        v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
      ]),
      targets: v.intersect([
        UpdateExperimentTemplateTargetInputMapSchema,
        v.pipe(v.any(), v.description('The targets for the experiment.')),
      ]),
      actions: v.intersect([
        UpdateExperimentTemplateActionInputMapSchema,
        v.pipe(v.any(), v.description('The actions for the experiment.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        ),
      ]),
      logConfiguration: v.intersect([
        UpdateExperimentTemplateLogConfigurationInputSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateExperimentTemplateRequest' }),
)

export type UpdateExperimentTemplateRequest = v.InferOutput<
  typeof UpdateExperimentTemplateRequestSchema
>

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
