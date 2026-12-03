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

export const ExperimentTemplateIdSchema = Type.String({
  ref: 'ExperimentTemplateId',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateId = Static<typeof ExperimentTemplateIdSchema>

export const ExperimentTemplateDescriptionSchema = Type.String({
  ref: 'ExperimentTemplateDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ExperimentTemplateDescription = Static<typeof ExperimentTemplateDescriptionSchema>

export const TargetResourceTypeIdSchema = Type.String({
  ref: 'TargetResourceTypeId',
  pattern: '[\\S]+',
  maxLength: 128,
})

export type TargetResourceTypeId = Static<typeof TargetResourceTypeIdSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '[\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceArnListSchema = Type.Array(ResourceArnSchema, {
  ref: 'ResourceArnList',
  maxItems: 5,
})

export type ResourceArnList = Static<typeof ResourceArnListSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', pattern: '[\\s\\S]*', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ExperimentTemplateTargetFilterPathSchema = Type.String({
  ref: 'ExperimentTemplateTargetFilterPath',
  pattern: '[\\S]+',
  maxLength: 256,
})

export type ExperimentTemplateTargetFilterPath = Static<
  typeof ExperimentTemplateTargetFilterPathSchema
>

export const ExperimentTemplateTargetFilterValueSchema = Type.String({
  ref: 'ExperimentTemplateTargetFilterValue',
  pattern: '[\\S]+',
  maxLength: 128,
})

export type ExperimentTemplateTargetFilterValue = Static<
  typeof ExperimentTemplateTargetFilterValueSchema
>

export const ExperimentTemplateTargetFilterValuesSchema = Type.Array(
  ExperimentTemplateTargetFilterValueSchema,
  { ref: 'ExperimentTemplateTargetFilterValues' },
)

export type ExperimentTemplateTargetFilterValues = Static<
  typeof ExperimentTemplateTargetFilterValuesSchema
>

export const ExperimentTemplateTargetFilterSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetFilterPathSchema,
        Type.Any({ description: 'The attribute path for the filter.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetFilterValuesSchema,
        Type.Any({ description: 'The attribute values for the filter.' }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateTargetFilter',
    description: 'Describes a filter used for the target resources in an experiment template.',
  },
)

export type ExperimentTemplateTargetFilter = Static<typeof ExperimentTemplateTargetFilterSchema>

export const ExperimentTemplateTargetFilterListSchema = Type.Array(
  ExperimentTemplateTargetFilterSchema,
  { ref: 'ExperimentTemplateTargetFilterList' },
)

export type ExperimentTemplateTargetFilterList = Static<
  typeof ExperimentTemplateTargetFilterListSchema
>

export const ExperimentTemplateTargetSelectionModeSchema = Type.String({
  ref: 'ExperimentTemplateTargetSelectionMode',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateTargetSelectionMode = Static<
  typeof ExperimentTemplateTargetSelectionModeSchema
>

export const ExperimentTemplateTargetParameterValueSchema = Type.String({
  ref: 'ExperimentTemplateTargetParameterValue',
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$',
  minLength: 1,
  maxLength: 1024,
})

export type ExperimentTemplateTargetParameterValue = Static<
  typeof ExperimentTemplateTargetParameterValueSchema
>

export const ExperimentTemplateTargetParameterMapSchema = Type.Record(
  Type.String(),
  ExperimentTemplateTargetParameterValueSchema,
  { ref: 'ExperimentTemplateTargetParameterMap' },
)

export type ExperimentTemplateTargetParameterMap = Static<
  typeof ExperimentTemplateTargetParameterMapSchema
>

export const ExperimentTemplateTargetSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([TargetResourceTypeIdSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARNs) of the targets.' }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the target resources.' }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetFilterListSchema,
        Type.Any({
          description:
            'The filters to apply to identify target resources using specific attributes.',
        }),
      ]),
    ),
    selectionMode: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetSelectionModeSchema,
        Type.Any({
          description: 'Scopes the identified resources to a specific count or percentage.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetParameterMapSchema,
        Type.Any({ description: 'The resource type parameters.' }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateTarget',
    description: 'Describes a target for an experiment template.',
  },
)

export type ExperimentTemplateTarget = Static<typeof ExperimentTemplateTargetSchema>

export const ExperimentTemplateTargetMapSchema = Type.Record(
  Type.String(),
  ExperimentTemplateTargetSchema,
  { ref: 'ExperimentTemplateTargetMap' },
)

export type ExperimentTemplateTargetMap = Static<typeof ExperimentTemplateTargetMapSchema>

export const ActionIdSchema = Type.String({ ref: 'ActionId', pattern: '[\\S]+', maxLength: 128 })

export type ActionId = Static<typeof ActionIdSchema>

export const ExperimentTemplateActionDescriptionSchema = Type.String({
  ref: 'ExperimentTemplateActionDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ExperimentTemplateActionDescription = Static<
  typeof ExperimentTemplateActionDescriptionSchema
>

export const ExperimentTemplateActionParameterSchema = Type.String({
  ref: 'ExperimentTemplateActionParameter',
  pattern: '[\\S]+',
  maxLength: 1024,
})

export type ExperimentTemplateActionParameter = Static<
  typeof ExperimentTemplateActionParameterSchema
>

export const ExperimentTemplateActionParameterMapSchema = Type.Record(
  Type.String(),
  ExperimentTemplateActionParameterSchema,
  { ref: 'ExperimentTemplateActionParameterMap' },
)

export type ExperimentTemplateActionParameterMap = Static<
  typeof ExperimentTemplateActionParameterMapSchema
>

export const ExperimentTemplateTargetNameSchema = Type.String({
  ref: 'ExperimentTemplateTargetName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateTargetName = Static<typeof ExperimentTemplateTargetNameSchema>

export const ExperimentTemplateActionTargetMapSchema = Type.Record(
  Type.String(),
  ExperimentTemplateTargetNameSchema,
  { ref: 'ExperimentTemplateActionTargetMap' },
)

export type ExperimentTemplateActionTargetMap = Static<
  typeof ExperimentTemplateActionTargetMapSchema
>

export const ExperimentTemplateActionStartAfterSchema = Type.String({
  ref: 'ExperimentTemplateActionStartAfter',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateActionStartAfter = Static<
  typeof ExperimentTemplateActionStartAfterSchema
>

export const ExperimentTemplateActionStartAfterListSchema = Type.Array(
  ExperimentTemplateActionStartAfterSchema,
  { ref: 'ExperimentTemplateActionStartAfterList' },
)

export type ExperimentTemplateActionStartAfterList = Static<
  typeof ExperimentTemplateActionStartAfterListSchema
>

export const ExperimentTemplateActionSchema = Type.Object(
  {
    actionId: Type.Optional(
      Type.Intersect([ActionIdSchema, Type.Any({ description: 'The ID of the action.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionDescriptionSchema,
        Type.Any({ description: 'A description for the action.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionParameterMapSchema,
        Type.Any({ description: 'The parameters for the action.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionTargetMapSchema,
        Type.Any({ description: 'The targets for the action.' }),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionStartAfterListSchema,
        Type.Any({
          description:
            'The name of the action that must be completed before the current action starts.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateAction',
    description: 'Describes an action for an experiment template.',
  },
)

export type ExperimentTemplateAction = Static<typeof ExperimentTemplateActionSchema>

export const ExperimentTemplateActionMapSchema = Type.Record(
  Type.String(),
  ExperimentTemplateActionSchema,
  { ref: 'ExperimentTemplateActionMap' },
)

export type ExperimentTemplateActionMap = Static<typeof ExperimentTemplateActionMapSchema>

export const StopConditionSourceSchema = Type.String({
  ref: 'StopConditionSource',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type StopConditionSource = Static<typeof StopConditionSourceSchema>

export const StopConditionValueSchema = Type.String({
  ref: 'StopConditionValue',
  pattern: '[\\s\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export type StopConditionValue = Static<typeof StopConditionValueSchema>

export const ExperimentTemplateStopConditionSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        StopConditionSourceSchema,
        Type.Any({ description: 'The source for the stop condition.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StopConditionValueSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateStopCondition',
    description: 'Describes a stop condition for an experiment template.',
  },
)

export type ExperimentTemplateStopCondition = Static<typeof ExperimentTemplateStopConditionSchema>

export const ExperimentTemplateStopConditionListSchema = Type.Array(
  ExperimentTemplateStopConditionSchema,
  { ref: 'ExperimentTemplateStopConditionList' },
)

export type ExperimentTemplateStopConditionList = Static<
  typeof ExperimentTemplateStopConditionListSchema
>

export const CreationTimeSchema = Type.String({ ref: 'CreationTime', format: 'date-time' })

export type CreationTime = Static<typeof CreationTimeSchema>

export const LastUpdateTimeSchema = Type.String({ ref: 'LastUpdateTime', format: 'date-time' })

export type LastUpdateTime = Static<typeof LastUpdateTimeSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '[\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const CloudWatchLogGroupArnSchema = Type.String({
  ref: 'CloudWatchLogGroupArn',
  pattern: '[\\S]+',
  minLength: 20,
  maxLength: 2048,
})

export type CloudWatchLogGroupArn = Static<typeof CloudWatchLogGroupArnSchema>

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = Type.Object(
  {
    logGroupArn: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateCloudWatchLogsLogConfiguration',
    description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.',
  },
)

export type ExperimentTemplateCloudWatchLogsLogConfiguration = Static<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationSchema
>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[\\S]+',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({
  ref: 'S3ObjectKey',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const ExperimentTemplateS3LogConfigurationSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({ description: 'The name of the destination bucket.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'The bucket prefix.' })]),
    ),
  },
  {
    ref: 'ExperimentTemplateS3LogConfiguration',
    description: 'Describes the configuration for experiment logging to Amazon S3.',
  },
)

export type ExperimentTemplateS3LogConfiguration = Static<
  typeof ExperimentTemplateS3LogConfigurationSchema
>

export const LogSchemaVersionSchema = Type.Integer({ ref: 'LogSchemaVersion' })

export type LogSchemaVersion = Static<typeof LogSchemaVersionSchema>

export const ExperimentTemplateLogConfigurationSchema = Type.Object(
  {
    cloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationSchema,
        Type.Any({
          description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    s3Configuration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateS3LogConfigurationSchema,
        Type.Any({ description: 'The configuration for experiment logging to Amazon S3.' }),
      ]),
    ),
    logSchemaVersion: Type.Optional(
      Type.Intersect([LogSchemaVersionSchema, Type.Any({ description: 'The schema version.' })]),
    ),
  },
  {
    ref: 'ExperimentTemplateLogConfiguration',
    description: 'Describes the configuration for experiment logging.',
  },
)

export type ExperimentTemplateLogConfiguration = Static<
  typeof ExperimentTemplateLogConfigurationSchema
>

export const ExperimentTemplateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ExperimentTemplateIdSchema,
        Type.Any({ description: 'The ID of the experiment template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateDescriptionSchema,
        Type.Any({ description: 'The description for the experiment template.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetMapSchema,
        Type.Any({ description: 'The targets for the experiment.' }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionMapSchema,
        Type.Any({ description: 'The actions for the experiment.' }),
      ]),
    ),
    stopConditions: Type.Optional(
      Type.Intersect([
        ExperimentTemplateStopConditionListSchema,
        Type.Any({ description: 'The stop conditions for the experiment.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time the experiment template was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The time the experiment template was last updated.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of an IAM role.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the experiment template.' }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateLogConfigurationSchema,
        Type.Any({ description: 'The configuration for experiment logging.' }),
      ]),
    ),
  },
  { ref: 'ExperimentTemplate', description: 'Describes an experiment template.' },
)

export type ExperimentTemplate = Static<typeof ExperimentTemplateSchema>

export const CreateExperimentTemplateResponseSchema = Type.Object(
  {
    experimentTemplate: Type.Optional(
      Type.Intersect([
        ExperimentTemplateSchema,
        Type.Any({ description: 'Information about the experiment template.' }),
      ]),
    ),
  },
  { ref: 'CreateExperimentTemplateResponse' },
)

export type CreateExperimentTemplateResponse = Static<typeof CreateExperimentTemplateResponseSchema>

export const CreateExperimentTemplateStopConditionInputSchema = Type.Object(
  {
    source: Type.Intersect([
      StopConditionSourceSchema,
      Type.Any({
        description:
          'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
      }),
    ]),
    value: Type.Optional(
      Type.Intersect([
        StopConditionValueSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a CloudWatch alarm.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateExperimentTemplateStopConditionInput',
    description: 'Specifies a stop condition for an experiment template.',
  },
)

export type CreateExperimentTemplateStopConditionInput = Static<
  typeof CreateExperimentTemplateStopConditionInputSchema
>

export const ExperimentTemplateTargetInputFilterSchema = Type.Object(
  {
    path: Type.Intersect([
      ExperimentTemplateTargetFilterPathSchema,
      Type.Any({ description: 'The attribute path for the filter.' }),
    ]),
    values: Type.Intersect([
      ExperimentTemplateTargetFilterValuesSchema,
      Type.Any({ description: 'The attribute values for the filter.' }),
    ]),
  },
  {
    ref: 'ExperimentTemplateTargetInputFilter',
    description:
      '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export type ExperimentTemplateTargetInputFilter = Static<
  typeof ExperimentTemplateTargetInputFilterSchema
>

export const ExperimentTemplateTargetFilterInputListSchema = Type.Array(
  ExperimentTemplateTargetInputFilterSchema,
  { ref: 'ExperimentTemplateTargetFilterInputList' },
)

export type ExperimentTemplateTargetFilterInputList = Static<
  typeof ExperimentTemplateTargetFilterInputListSchema
>

export const CreateExperimentTemplateTargetInputSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      TargetResourceTypeIdSchema,
      Type.Any({
        description:
          'The resource type. The resource type must be supported for the specified action.',
      }),
    ]),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the target resources.' }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetFilterInputListSchema,
        Type.Any({
          description:
            'The filters to apply to identify target resources using specific attributes.',
        }),
      ]),
    ),
    selectionMode: Type.Intersect([
      ExperimentTemplateTargetSelectionModeSchema,
      Type.Any({
        description:
          '<p>Scopes the identified resources to a specific count of the resources at random, or a percentage of the resources. All identified resources are included in the target.</p> <ul> <li> <p>ALL - Run the action on all identified targets. This is the default.</p> </li> <li> <p>COUNT(n) - Run the action on the specified number of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of the targets.</p> </li> <li> <p>PERCENT(n) - Run the action on the specified percentage of targets, chosen from the identified targets at random. For example, PERCENT(25) selects 25% of the targets.</p> </li> </ul>',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetParameterMapSchema,
        Type.Any({ description: 'The resource type parameters.' }),
      ]),
    ),
  },
  {
    ref: 'CreateExperimentTemplateTargetInput',
    description:
      '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export type CreateExperimentTemplateTargetInput = Static<
  typeof CreateExperimentTemplateTargetInputSchema
>

export const CreateExperimentTemplateActionInputSchema = Type.Object(
  {
    actionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description:
          'The ID of the action. The format of the action ID is: aws:<i>service-name</i>:<i>action-type</i>.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionDescriptionSchema,
        Type.Any({ description: 'A description for the action.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionParameterMapSchema,
        Type.Any({ description: 'The parameters for the action, if applicable.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionTargetMapSchema,
        Type.Any({ description: 'The targets for the action.' }),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionStartAfterListSchema,
        Type.Any({
          description:
            'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateExperimentTemplateActionInput',
    description:
      '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  },
)

export type CreateExperimentTemplateActionInput = Static<
  typeof CreateExperimentTemplateActionInputSchema
>

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = Type.Object(
  {
    logGroupArn: Type.Intersect([
      CloudWatchLogGroupArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
      }),
    ]),
  },
  {
    ref: 'ExperimentTemplateCloudWatchLogsLogConfigurationInput',
    description: 'Specifies the configuration for experiment logging to Amazon CloudWatch Logs.',
  },
)

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput = Static<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema
>

export const ExperimentTemplateS3LogConfigurationInputSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the destination bucket.' }),
    ]),
    prefix: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'The bucket prefix.' })]),
    ),
  },
  {
    ref: 'ExperimentTemplateS3LogConfigurationInput',
    description: 'Specifies the configuration for experiment logging to Amazon S3.',
  },
)

export type ExperimentTemplateS3LogConfigurationInput = Static<
  typeof ExperimentTemplateS3LogConfigurationInputSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteExperimentTemplateResponseSchema = Type.Object(
  {
    experimentTemplate: Type.Optional(
      Type.Intersect([
        ExperimentTemplateSchema,
        Type.Any({ description: 'Information about the experiment template.' }),
      ]),
    ),
  },
  { ref: 'DeleteExperimentTemplateResponse' },
)

export type DeleteExperimentTemplateResponse = Static<typeof DeleteExperimentTemplateResponseSchema>

export const ActionDescriptionSchema = Type.String({
  ref: 'ActionDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ActionDescription = Static<typeof ActionDescriptionSchema>

export const ActionParameterDescriptionSchema = Type.String({
  ref: 'ActionParameterDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ActionParameterDescription = Static<typeof ActionParameterDescriptionSchema>

export const ActionParameterRequiredSchema = Type.Boolean({ ref: 'ActionParameterRequired' })

export type ActionParameterRequired = Static<typeof ActionParameterRequiredSchema>

export const ActionParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        ActionParameterDescriptionSchema,
        Type.Any({ description: 'The parameter description.' }),
      ]),
    ),
    required: Type.Optional(
      Type.Intersect([
        ActionParameterRequiredSchema,
        Type.Any({ description: 'Indicates whether the parameter is required.' }),
      ]),
    ),
  },
  { ref: 'ActionParameter', description: 'Describes a parameter for an action.' },
)

export type ActionParameter = Static<typeof ActionParameterSchema>

export const ActionParameterMapSchema = Type.Record(Type.String(), ActionParameterSchema, {
  ref: 'ActionParameterMap',
})

export type ActionParameterMap = Static<typeof ActionParameterMapSchema>

export const ActionTargetSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        TargetResourceTypeIdSchema,
        Type.Any({ description: 'The resource type of the target.' }),
      ]),
    ),
  },
  { ref: 'ActionTarget', description: 'Describes a target for an action.' },
)

export type ActionTarget = Static<typeof ActionTargetSchema>

export const ActionTargetMapSchema = Type.Record(Type.String(), ActionTargetSchema, {
  ref: 'ActionTargetMap',
})

export type ActionTargetMap = Static<typeof ActionTargetMapSchema>

export const ActionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([ActionIdSchema, Type.Any({ description: 'The ID of the action.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'The description for the action.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ActionParameterMapSchema,
        Type.Any({ description: 'The action parameters, if applicable.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ActionTargetMapSchema,
        Type.Any({ description: 'The supported targets for the action.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the action.' })]),
    ),
  },
  {
    ref: 'Action',
    description:
      'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
  },
)

export type Action = Static<typeof ActionSchema>

export const GetActionResponseSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([ActionSchema, Type.Any({ description: 'Information about the action.' })]),
    ),
  },
  { ref: 'GetActionResponse' },
)

export type GetActionResponse = Static<typeof GetActionResponseSchema>

export const ExperimentIdSchema = Type.String({
  ref: 'ExperimentId',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentId = Static<typeof ExperimentIdSchema>

export const ExperimentStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('initiating'),
    Type.Literal('running'),
    Type.Literal('completed'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('failed'),
  ],
  { ref: 'ExperimentStatus' },
)

export type ExperimentStatus = Static<typeof ExperimentStatusSchema>

export const ExperimentStatusReasonSchema = Type.String({
  ref: 'ExperimentStatusReason',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ExperimentStatusReason = Static<typeof ExperimentStatusReasonSchema>

export const ExperimentStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ExperimentStatusSchema,
        Type.Any({ description: 'The state of the experiment.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        ExperimentStatusReasonSchema,
        Type.Any({ description: 'The reason for the state.' }),
      ]),
    ),
  },
  { ref: 'ExperimentState', description: 'Describes the state of an experiment.' },
)

export type ExperimentState = Static<typeof ExperimentStateSchema>

export const ExperimentTargetFilterPathSchema = Type.String({
  ref: 'ExperimentTargetFilterPath',
  pattern: '[\\S]+',
  maxLength: 256,
})

export type ExperimentTargetFilterPath = Static<typeof ExperimentTargetFilterPathSchema>

export const ExperimentTargetFilterValueSchema = Type.String({
  ref: 'ExperimentTargetFilterValue',
  pattern: '[\\S]+',
  maxLength: 128,
})

export type ExperimentTargetFilterValue = Static<typeof ExperimentTargetFilterValueSchema>

export const ExperimentTargetFilterValuesSchema = Type.Array(ExperimentTargetFilterValueSchema, {
  ref: 'ExperimentTargetFilterValues',
})

export type ExperimentTargetFilterValues = Static<typeof ExperimentTargetFilterValuesSchema>

export const ExperimentTargetFilterSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        ExperimentTargetFilterPathSchema,
        Type.Any({ description: 'The attribute path for the filter.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ExperimentTargetFilterValuesSchema,
        Type.Any({ description: 'The attribute values for the filter.' }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTargetFilter',
    description: 'Describes a filter used for the target resources in an experiment.',
  },
)

export type ExperimentTargetFilter = Static<typeof ExperimentTargetFilterSchema>

export const ExperimentTargetFilterListSchema = Type.Array(ExperimentTargetFilterSchema, {
  ref: 'ExperimentTargetFilterList',
})

export type ExperimentTargetFilterList = Static<typeof ExperimentTargetFilterListSchema>

export const ExperimentTargetSelectionModeSchema = Type.String({
  ref: 'ExperimentTargetSelectionMode',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTargetSelectionMode = Static<typeof ExperimentTargetSelectionModeSchema>

export const ExperimentTargetParameterValueSchema = Type.String({
  ref: 'ExperimentTargetParameterValue',
  minLength: 1,
  maxLength: 1024,
})

export type ExperimentTargetParameterValue = Static<typeof ExperimentTargetParameterValueSchema>

export const ExperimentTargetParameterMapSchema = Type.Record(
  Type.String(),
  ExperimentTargetParameterValueSchema,
  { ref: 'ExperimentTargetParameterMap' },
)

export type ExperimentTargetParameterMap = Static<typeof ExperimentTargetParameterMapSchema>

export const ExperimentTargetSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([TargetResourceTypeIdSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the target resources.' }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExperimentTargetFilterListSchema,
        Type.Any({
          description:
            'The filters to apply to identify target resources using specific attributes.',
        }),
      ]),
    ),
    selectionMode: Type.Optional(
      Type.Intersect([
        ExperimentTargetSelectionModeSchema,
        Type.Any({
          description: 'Scopes the identified resources to a specific count or percentage.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTargetParameterMapSchema,
        Type.Any({ description: 'The resource type parameters.' }),
      ]),
    ),
  },
  { ref: 'ExperimentTarget', description: 'Describes a target for an experiment.' },
)

export type ExperimentTarget = Static<typeof ExperimentTargetSchema>

export const ExperimentTargetMapSchema = Type.Record(Type.String(), ExperimentTargetSchema, {
  ref: 'ExperimentTargetMap',
})

export type ExperimentTargetMap = Static<typeof ExperimentTargetMapSchema>

export const ExperimentActionDescriptionSchema = Type.String({
  ref: 'ExperimentActionDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ExperimentActionDescription = Static<typeof ExperimentActionDescriptionSchema>

export const ExperimentActionParameterSchema = Type.String({
  ref: 'ExperimentActionParameter',
  pattern: '[\\S]+',
  maxLength: 1024,
})

export type ExperimentActionParameter = Static<typeof ExperimentActionParameterSchema>

export const ExperimentActionParameterMapSchema = Type.Record(
  Type.String(),
  ExperimentActionParameterSchema,
  { ref: 'ExperimentActionParameterMap' },
)

export type ExperimentActionParameterMap = Static<typeof ExperimentActionParameterMapSchema>

export const ExperimentTargetNameSchema = Type.String({
  ref: 'ExperimentTargetName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTargetName = Static<typeof ExperimentTargetNameSchema>

export const ExperimentActionTargetMapSchema = Type.Record(
  Type.String(),
  ExperimentTargetNameSchema,
  { ref: 'ExperimentActionTargetMap' },
)

export type ExperimentActionTargetMap = Static<typeof ExperimentActionTargetMapSchema>

export const ExperimentActionStartAfterSchema = Type.String({
  ref: 'ExperimentActionStartAfter',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentActionStartAfter = Static<typeof ExperimentActionStartAfterSchema>

export const ExperimentActionStartAfterListSchema = Type.Array(ExperimentActionStartAfterSchema, {
  ref: 'ExperimentActionStartAfterList',
})

export type ExperimentActionStartAfterList = Static<typeof ExperimentActionStartAfterListSchema>

export const ExperimentActionStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('initiating'),
    Type.Literal('running'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('failed'),
  ],
  { ref: 'ExperimentActionStatus' },
)

export type ExperimentActionStatus = Static<typeof ExperimentActionStatusSchema>

export const ExperimentActionStatusReasonSchema = Type.String({
  ref: 'ExperimentActionStatusReason',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type ExperimentActionStatusReason = Static<typeof ExperimentActionStatusReasonSchema>

export const ExperimentActionStateSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        ExperimentActionStatusSchema,
        Type.Any({ description: 'The state of the action.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        ExperimentActionStatusReasonSchema,
        Type.Any({ description: 'The reason for the state.' }),
      ]),
    ),
  },
  { ref: 'ExperimentActionState', description: 'Describes the state of an action.' },
)

export type ExperimentActionState = Static<typeof ExperimentActionStateSchema>

export const ExperimentActionStartTimeSchema = Type.String({
  ref: 'ExperimentActionStartTime',
  format: 'date-time',
})

export type ExperimentActionStartTime = Static<typeof ExperimentActionStartTimeSchema>

export const ExperimentActionEndTimeSchema = Type.String({
  ref: 'ExperimentActionEndTime',
  format: 'date-time',
})

export type ExperimentActionEndTime = Static<typeof ExperimentActionEndTimeSchema>

export const ExperimentActionSchema = Type.Object(
  {
    actionId: Type.Optional(
      Type.Intersect([ActionIdSchema, Type.Any({ description: 'The ID of the action.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ExperimentActionDescriptionSchema,
        Type.Any({ description: 'The description for the action.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentActionParameterMapSchema,
        Type.Any({ description: 'The parameters for the action.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentActionTargetMapSchema,
        Type.Any({ description: 'The targets for the action.' }),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Intersect([
        ExperimentActionStartAfterListSchema,
        Type.Any({
          description: 'The name of the action that must be completed before this action starts.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ExperimentActionStateSchema,
        Type.Any({ description: 'The state of the action.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        ExperimentActionStartTimeSchema,
        Type.Any({ description: 'The time that the action started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        ExperimentActionEndTimeSchema,
        Type.Any({ description: 'The time that the action ended.' }),
      ]),
    ),
  },
  { ref: 'ExperimentAction', description: 'Describes the action for an experiment.' },
)

export type ExperimentAction = Static<typeof ExperimentActionSchema>

export const ExperimentActionMapSchema = Type.Record(Type.String(), ExperimentActionSchema, {
  ref: 'ExperimentActionMap',
})

export type ExperimentActionMap = Static<typeof ExperimentActionMapSchema>

export const ExperimentStopConditionSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        StopConditionSourceSchema,
        Type.Any({ description: 'The source for the stop condition.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StopConditionValueSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperimentStopCondition',
    description: 'Describes the stop condition for an experiment.',
  },
)

export type ExperimentStopCondition = Static<typeof ExperimentStopConditionSchema>

export const ExperimentStopConditionListSchema = Type.Array(ExperimentStopConditionSchema, {
  ref: 'ExperimentStopConditionList',
})

export type ExperimentStopConditionList = Static<typeof ExperimentStopConditionListSchema>

export const ExperimentStartTimeSchema = Type.String({
  ref: 'ExperimentStartTime',
  format: 'date-time',
})

export type ExperimentStartTime = Static<typeof ExperimentStartTimeSchema>

export const ExperimentEndTimeSchema = Type.String({
  ref: 'ExperimentEndTime',
  format: 'date-time',
})

export type ExperimentEndTime = Static<typeof ExperimentEndTimeSchema>

export const ExperimentCloudWatchLogsLogConfigurationSchema = Type.Object(
  {
    logGroupArn: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExperimentCloudWatchLogsLogConfiguration',
    description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.',
  },
)

export type ExperimentCloudWatchLogsLogConfiguration = Static<
  typeof ExperimentCloudWatchLogsLogConfigurationSchema
>

export const ExperimentS3LogConfigurationSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({ description: 'The name of the destination bucket.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'The bucket prefix.' })]),
    ),
  },
  {
    ref: 'ExperimentS3LogConfiguration',
    description: 'Describes the configuration for experiment logging to Amazon S3.',
  },
)

export type ExperimentS3LogConfiguration = Static<typeof ExperimentS3LogConfigurationSchema>

export const ExperimentLogConfigurationSchema = Type.Object(
  {
    cloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentCloudWatchLogsLogConfigurationSchema,
        Type.Any({
          description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    s3Configuration: Type.Optional(
      Type.Intersect([
        ExperimentS3LogConfigurationSchema,
        Type.Any({ description: 'The configuration for experiment logging to Amazon S3.' }),
      ]),
    ),
    logSchemaVersion: Type.Optional(
      Type.Intersect([LogSchemaVersionSchema, Type.Any({ description: 'The schema version.' })]),
    ),
  },
  {
    ref: 'ExperimentLogConfiguration',
    description: 'Describes the configuration for experiment logging.',
  },
)

export type ExperimentLogConfiguration = Static<typeof ExperimentLogConfigurationSchema>

export const ExperimentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([ExperimentIdSchema, Type.Any({ description: 'The ID of the experiment.' })]),
    ),
    experimentTemplateId: Type.Optional(
      Type.Intersect([
        ExperimentTemplateIdSchema,
        Type.Any({ description: 'The ID of the experiment template.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ExperimentStateSchema,
        Type.Any({ description: 'The state of the experiment.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentTargetMapSchema,
        Type.Any({ description: 'The targets for the experiment.' }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        ExperimentActionMapSchema,
        Type.Any({ description: 'The actions for the experiment.' }),
      ]),
    ),
    stopConditions: Type.Optional(
      Type.Intersect([
        ExperimentStopConditionListSchema,
        Type.Any({ description: 'The stop conditions for the experiment.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time that the experiment was created.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        ExperimentStartTimeSchema,
        Type.Any({ description: 'The time that the experiment started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        ExperimentEndTimeSchema,
        Type.Any({ description: 'The time that the experiment ended.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the experiment.' })]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentLogConfigurationSchema,
        Type.Any({ description: 'The configuration for experiment logging.' }),
      ]),
    ),
  },
  { ref: 'Experiment', description: 'Describes an experiment.' },
)

export type Experiment = Static<typeof ExperimentSchema>

export const GetExperimentResponseSchema = Type.Object(
  {
    experiment: Type.Optional(
      Type.Intersect([
        ExperimentSchema,
        Type.Any({ description: 'Information about the experiment.' }),
      ]),
    ),
  },
  { ref: 'GetExperimentResponse' },
)

export type GetExperimentResponse = Static<typeof GetExperimentResponseSchema>

export const GetExperimentTemplateResponseSchema = Type.Object(
  {
    experimentTemplate: Type.Optional(
      Type.Intersect([
        ExperimentTemplateSchema,
        Type.Any({ description: 'Information about the experiment template.' }),
      ]),
    ),
  },
  { ref: 'GetExperimentTemplateResponse' },
)

export type GetExperimentTemplateResponse = Static<typeof GetExperimentTemplateResponseSchema>

export const TargetResourceTypeDescriptionSchema = Type.String({
  ref: 'TargetResourceTypeDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type TargetResourceTypeDescription = Static<typeof TargetResourceTypeDescriptionSchema>

export const TargetResourceTypeParameterDescriptionSchema = Type.String({
  ref: 'TargetResourceTypeParameterDescription',
  pattern: '[\\s\\S]+',
  maxLength: 512,
})

export type TargetResourceTypeParameterDescription = Static<
  typeof TargetResourceTypeParameterDescriptionSchema
>

export const TargetResourceTypeParameterRequiredSchema = Type.Boolean({
  ref: 'TargetResourceTypeParameterRequired',
})

export type TargetResourceTypeParameterRequired = Static<
  typeof TargetResourceTypeParameterRequiredSchema
>

export const TargetResourceTypeParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        TargetResourceTypeParameterDescriptionSchema,
        Type.Any({ description: 'A description of the parameter.' }),
      ]),
    ),
    required: Type.Optional(
      Type.Intersect([
        TargetResourceTypeParameterRequiredSchema,
        Type.Any({ description: 'Indicates whether the parameter is required.' }),
      ]),
    ),
  },
  {
    ref: 'TargetResourceTypeParameter',
    description:
      'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
  },
)

export type TargetResourceTypeParameter = Static<typeof TargetResourceTypeParameterSchema>

export const TargetResourceTypeParameterMapSchema = Type.Record(
  Type.String(),
  TargetResourceTypeParameterSchema,
  { ref: 'TargetResourceTypeParameterMap' },
)

export type TargetResourceTypeParameterMap = Static<typeof TargetResourceTypeParameterMapSchema>

export const TargetResourceTypeSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([TargetResourceTypeIdSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        TargetResourceTypeDescriptionSchema,
        Type.Any({ description: 'A description of the resource type.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        TargetResourceTypeParameterMapSchema,
        Type.Any({ description: 'The parameters for the resource type.' }),
      ]),
    ),
  },
  { ref: 'TargetResourceType', description: 'Describes a resource type.' },
)

export type TargetResourceType = Static<typeof TargetResourceTypeSchema>

export const GetTargetResourceTypeResponseSchema = Type.Object(
  {
    targetResourceType: Type.Optional(
      Type.Intersect([
        TargetResourceTypeSchema,
        Type.Any({ description: 'Information about the resource type.' }),
      ]),
    ),
  },
  { ref: 'GetTargetResourceTypeResponse' },
)

export type GetTargetResourceTypeResponse = Static<typeof GetTargetResourceTypeResponseSchema>

export const ActionSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([ActionIdSchema, Type.Any({ description: 'The ID of the action.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'The description for the action.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ActionTargetMapSchema,
        Type.Any({ description: 'The targets for the action.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the action.' })]),
    ),
  },
  { ref: 'ActionSummary', description: 'Provides a summary of an action.' },
)

export type ActionSummary = Static<typeof ActionSummarySchema>

export const ActionSummaryListSchema = Type.Array(ActionSummarySchema, { ref: 'ActionSummaryList' })

export type ActionSummaryList = Static<typeof ActionSummaryListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\S]+',
  minLength: 1,
  maxLength: 1024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListActionsResponseSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Intersect([ActionSummaryListSchema, Type.Any({ description: 'The actions.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListActionsResponse' },
)

export type ListActionsResponse = Static<typeof ListActionsResponseSchema>

export const ExperimentTemplateSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ExperimentTemplateIdSchema,
        Type.Any({ description: 'The ID of the experiment template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the experiment template.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time that the experiment template was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        LastUpdateTimeSchema,
        Type.Any({ description: 'The time that the experiment template was last updated.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the experiment template.' }),
      ]),
    ),
  },
  {
    ref: 'ExperimentTemplateSummary',
    description: 'Provides a summary of an experiment template.',
  },
)

export type ExperimentTemplateSummary = Static<typeof ExperimentTemplateSummarySchema>

export const ExperimentTemplateSummaryListSchema = Type.Array(ExperimentTemplateSummarySchema, {
  ref: 'ExperimentTemplateSummaryList',
})

export type ExperimentTemplateSummaryList = Static<typeof ExperimentTemplateSummaryListSchema>

export const ListExperimentTemplatesResponseSchema = Type.Object(
  {
    experimentTemplates: Type.Optional(
      Type.Intersect([
        ExperimentTemplateSummaryListSchema,
        Type.Any({ description: 'The experiment templates.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListExperimentTemplatesResponse' },
)

export type ListExperimentTemplatesResponse = Static<typeof ListExperimentTemplatesResponseSchema>

export const ExperimentSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([ExperimentIdSchema, Type.Any({ description: 'The ID of the experiment.' })]),
    ),
    experimentTemplateId: Type.Optional(
      Type.Intersect([
        ExperimentTemplateIdSchema,
        Type.Any({ description: 'The ID of the experiment template.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ExperimentStateSchema,
        Type.Any({ description: 'The state of the experiment.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time that the experiment was created.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the experiment.' })]),
    ),
  },
  { ref: 'ExperimentSummary', description: 'Provides a summary of an experiment.' },
)

export type ExperimentSummary = Static<typeof ExperimentSummarySchema>

export const ExperimentSummaryListSchema = Type.Array(ExperimentSummarySchema, {
  ref: 'ExperimentSummaryList',
})

export type ExperimentSummaryList = Static<typeof ExperimentSummaryListSchema>

export const ListExperimentsResponseSchema = Type.Object(
  {
    experiments: Type.Optional(
      Type.Intersect([ExperimentSummaryListSchema, Type.Any({ description: 'The experiments.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListExperimentsResponse' },
)

export type ListExperimentsResponse = Static<typeof ListExperimentsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TargetResourceTypeSummarySchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([TargetResourceTypeIdSchema, Type.Any({ description: 'The resource type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        TargetResourceTypeDescriptionSchema,
        Type.Any({ description: 'A description of the resource type.' }),
      ]),
    ),
  },
  { ref: 'TargetResourceTypeSummary', description: 'Describes a resource type.' },
)

export type TargetResourceTypeSummary = Static<typeof TargetResourceTypeSummarySchema>

export const TargetResourceTypeSummaryListSchema = Type.Array(TargetResourceTypeSummarySchema, {
  ref: 'TargetResourceTypeSummaryList',
})

export type TargetResourceTypeSummaryList = Static<typeof TargetResourceTypeSummaryListSchema>

export const ListTargetResourceTypesResponseSchema = Type.Object(
  {
    targetResourceTypes: Type.Optional(
      Type.Intersect([
        TargetResourceTypeSummaryListSchema,
        Type.Any({ description: 'The target resource types.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetResourceTypesResponse' },
)

export type ListTargetResourceTypesResponse = Static<typeof ListTargetResourceTypesResponseSchema>

export const StartExperimentResponseSchema = Type.Object(
  {
    experiment: Type.Optional(
      Type.Intersect([
        ExperimentSchema,
        Type.Any({ description: 'Information about the experiment.' }),
      ]),
    ),
  },
  { ref: 'StartExperimentResponse' },
)

export type StartExperimentResponse = Static<typeof StartExperimentResponseSchema>

export const StopExperimentResponseSchema = Type.Object(
  {
    experiment: Type.Optional(
      Type.Intersect([
        ExperimentSchema,
        Type.Any({ description: 'Information about the experiment.' }),
      ]),
    ),
  },
  { ref: 'StopExperimentResponse' },
)

export type StopExperimentResponse = Static<typeof StopExperimentResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', pattern: '[\\s\\S]+', maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateExperimentTemplateResponseSchema = Type.Object(
  {
    experimentTemplate: Type.Optional(
      Type.Intersect([
        ExperimentTemplateSchema,
        Type.Any({ description: 'Information about the experiment template.' }),
      ]),
    ),
  },
  { ref: 'UpdateExperimentTemplateResponse' },
)

export type UpdateExperimentTemplateResponse = Static<typeof UpdateExperimentTemplateResponseSchema>

export const UpdateExperimentTemplateStopConditionInputSchema = Type.Object(
  {
    source: Type.Intersect([
      StopConditionSourceSchema,
      Type.Any({
        description:
          'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
      }),
    ]),
    value: Type.Optional(
      Type.Intersect([
        StopConditionValueSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateExperimentTemplateStopConditionInput',
    description:
      'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
  },
)

export type UpdateExperimentTemplateStopConditionInput = Static<
  typeof UpdateExperimentTemplateStopConditionInputSchema
>

export const UpdateExperimentTemplateTargetInputSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      TargetResourceTypeIdSchema,
      Type.Any({
        description:
          'The resource type. The resource type must be supported for the specified action.',
      }),
    ]),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARNs) of the targets.' }),
      ]),
    ),
    resourceTags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags for the target resources.' }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetFilterInputListSchema,
        Type.Any({
          description:
            'The filters to apply to identify target resources using specific attributes.',
        }),
      ]),
    ),
    selectionMode: Type.Intersect([
      ExperimentTemplateTargetSelectionModeSchema,
      Type.Any({
        description: 'Scopes the identified resources to a specific count or percentage.',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateTargetParameterMapSchema,
        Type.Any({ description: 'The resource type parameters.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateExperimentTemplateTargetInput',
    description:
      'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
  },
)

export type UpdateExperimentTemplateTargetInput = Static<
  typeof UpdateExperimentTemplateTargetInputSchema
>

export const UpdateExperimentTemplateActionInputItemSchema = Type.Object(
  {
    actionId: Type.Optional(
      Type.Intersect([ActionIdSchema, Type.Any({ description: 'The ID of the action.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionDescriptionSchema,
        Type.Any({ description: 'A description for the action.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionParameterMapSchema,
        Type.Any({ description: 'The parameters for the action, if applicable.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionTargetMapSchema,
        Type.Any({ description: 'The targets for the action.' }),
      ]),
    ),
    startAfter: Type.Optional(
      Type.Intersect([
        ExperimentTemplateActionStartAfterListSchema,
        Type.Any({
          description:
            'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateExperimentTemplateActionInputItem',
    description: 'Specifies an action for an experiment template.',
  },
)

export type UpdateExperimentTemplateActionInputItem = Static<
  typeof UpdateExperimentTemplateActionInputItemSchema
>

export const ActionParameterNameSchema = Type.String({
  ref: 'ActionParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ActionParameterName = Static<typeof ActionParameterNameSchema>

export const ActionTargetNameSchema = Type.String({
  ref: 'ActionTargetName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ActionTargetName = Static<typeof ActionTargetNameSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '[\\S]+',
  minLength: 1,
  maxLength: 1024,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const CreateExperimentTemplateActionInputMapSchema = Type.Record(
  Type.String(),
  CreateExperimentTemplateActionInputSchema,
  { ref: 'CreateExperimentTemplateActionInputMap' },
)

export type CreateExperimentTemplateActionInputMap = Static<
  typeof CreateExperimentTemplateActionInputMapSchema
>

export const CreateExperimentTemplateLogConfigurationInputSchema = Type.Object(
  {
    cloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        Type.Any({
          description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    s3Configuration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateS3LogConfigurationInputSchema,
        Type.Any({ description: 'The configuration for experiment logging to Amazon S3.' }),
      ]),
    ),
    logSchemaVersion: Type.Intersect([
      LogSchemaVersionSchema,
      Type.Any({ description: 'The schema version.' }),
    ]),
  },
  {
    ref: 'CreateExperimentTemplateLogConfigurationInput',
    description: 'Specifies the configuration for experiment logging.',
  },
)

export type CreateExperimentTemplateLogConfigurationInput = Static<
  typeof CreateExperimentTemplateLogConfigurationInputSchema
>

export const CreateExperimentTemplateStopConditionInputListSchema = Type.Array(
  CreateExperimentTemplateStopConditionInputSchema,
  { ref: 'CreateExperimentTemplateStopConditionInputList' },
)

export type CreateExperimentTemplateStopConditionInputList = Static<
  typeof CreateExperimentTemplateStopConditionInputListSchema
>

export const CreateExperimentTemplateTargetInputMapSchema = Type.Record(
  Type.String(),
  CreateExperimentTemplateTargetInputSchema,
  { ref: 'CreateExperimentTemplateTargetInputMap' },
)

export type CreateExperimentTemplateTargetInputMap = Static<
  typeof CreateExperimentTemplateTargetInputMapSchema
>

export const CreateExperimentTemplateRequestSchema = Type.Object(
  {
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    description: Type.Intersect([
      ExperimentTemplateDescriptionSchema,
      Type.Any({ description: 'A description for the experiment template.' }),
    ]),
    stopConditions: Type.Intersect([
      CreateExperimentTemplateStopConditionInputListSchema,
      Type.Any({ description: 'The stop conditions.' }),
    ]),
    targets: Type.Optional(
      Type.Intersect([
        CreateExperimentTemplateTargetInputMapSchema,
        Type.Any({ description: 'The targets for the experiment.' }),
      ]),
    ),
    actions: Type.Intersect([
      CreateExperimentTemplateActionInputMapSchema,
      Type.Any({ description: 'The actions for the experiment.' }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to apply to the experiment template.' }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        CreateExperimentTemplateLogConfigurationInputSchema,
        Type.Any({ description: 'The configuration for experiment logging.' }),
      ]),
    ),
  },
  { ref: 'CreateExperimentTemplateRequest' },
)

export type CreateExperimentTemplateRequest = Static<typeof CreateExperimentTemplateRequestSchema>

export const DeleteExperimentTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DeleteExperimentTemplateRequest' },
)

export type DeleteExperimentTemplateRequest = Static<typeof DeleteExperimentTemplateRequestSchema>

export const ExperimentActionNameSchema = Type.String({
  ref: 'ExperimentActionName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentActionName = Static<typeof ExperimentActionNameSchema>

export const ExperimentActionParameterNameSchema = Type.String({
  ref: 'ExperimentActionParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentActionParameterName = Static<typeof ExperimentActionParameterNameSchema>

export const ExperimentActionTargetNameSchema = Type.String({
  ref: 'ExperimentActionTargetName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentActionTargetName = Static<typeof ExperimentActionTargetNameSchema>

export const ExperimentTargetParameterNameSchema = Type.String({
  ref: 'ExperimentTargetParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTargetParameterName = Static<typeof ExperimentTargetParameterNameSchema>

export const ExperimentTemplateActionNameSchema = Type.String({
  ref: 'ExperimentTemplateActionName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateActionName = Static<typeof ExperimentTemplateActionNameSchema>

export const ExperimentTemplateActionParameterNameSchema = Type.String({
  ref: 'ExperimentTemplateActionParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateActionParameterName = Static<
  typeof ExperimentTemplateActionParameterNameSchema
>

export const ExperimentTemplateActionTargetNameSchema = Type.String({
  ref: 'ExperimentTemplateActionTargetName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateActionTargetName = Static<
  typeof ExperimentTemplateActionTargetNameSchema
>

export const ExperimentTemplateTargetParameterNameSchema = Type.String({
  ref: 'ExperimentTemplateTargetParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type ExperimentTemplateTargetParameterName = Static<
  typeof ExperimentTemplateTargetParameterNameSchema
>

export const GetActionRequestSchema = Type.Object({}, { ref: 'GetActionRequest' })

export type GetActionRequest = Static<typeof GetActionRequestSchema>

export const GetExperimentRequestSchema = Type.Object({}, { ref: 'GetExperimentRequest' })

export type GetExperimentRequest = Static<typeof GetExperimentRequestSchema>

export const GetExperimentTemplateRequestSchema = Type.Object(
  {},
  { ref: 'GetExperimentTemplateRequest' },
)

export type GetExperimentTemplateRequest = Static<typeof GetExperimentTemplateRequestSchema>

export const GetTargetResourceTypeRequestSchema = Type.Object(
  {},
  { ref: 'GetTargetResourceTypeRequest' },
)

export type GetTargetResourceTypeRequest = Static<typeof GetTargetResourceTypeRequestSchema>

export const ListActionsMaxResultsSchema = Type.Integer({
  ref: 'ListActionsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListActionsMaxResults = Static<typeof ListActionsMaxResultsSchema>

export const ListActionsRequestSchema = Type.Object({}, { ref: 'ListActionsRequest' })

export type ListActionsRequest = Static<typeof ListActionsRequestSchema>

export const ListExperimentTemplatesMaxResultsSchema = Type.Integer({
  ref: 'ListExperimentTemplatesMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListExperimentTemplatesMaxResults = Static<
  typeof ListExperimentTemplatesMaxResultsSchema
>

export const ListExperimentTemplatesRequestSchema = Type.Object(
  {},
  { ref: 'ListExperimentTemplatesRequest' },
)

export type ListExperimentTemplatesRequest = Static<typeof ListExperimentTemplatesRequestSchema>

export const ListExperimentsMaxResultsSchema = Type.Integer({
  ref: 'ListExperimentsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListExperimentsMaxResults = Static<typeof ListExperimentsMaxResultsSchema>

export const ListExperimentsRequestSchema = Type.Object({}, { ref: 'ListExperimentsRequest' })

export type ListExperimentsRequest = Static<typeof ListExperimentsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTargetResourceTypesMaxResultsSchema = Type.Integer({
  ref: 'ListTargetResourceTypesMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListTargetResourceTypesMaxResults = Static<
  typeof ListTargetResourceTypesMaxResultsSchema
>

export const ListTargetResourceTypesRequestSchema = Type.Object(
  {},
  { ref: 'ListTargetResourceTypesRequest' },
)

export type ListTargetResourceTypesRequest = Static<typeof ListTargetResourceTypesRequestSchema>

export const StartExperimentRequestSchema = Type.Object(
  {
    clientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    experimentTemplateId: Type.Intersect([
      ExperimentTemplateIdSchema,
      Type.Any({ description: 'The ID of the experiment template.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags to apply to the experiment.' }),
      ]),
    ),
  },
  { ref: 'StartExperimentRequest' },
)

export type StartExperimentRequest = Static<typeof StartExperimentRequestSchema>

export const StopExperimentRequestSchema = Type.Object({}, { ref: 'StopExperimentRequest' })

export type StopExperimentRequest = Static<typeof StopExperimentRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  { tags: Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]) },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TargetResourceTypeParameterNameSchema = Type.String({
  ref: 'TargetResourceTypeParameterName',
  pattern: '[\\S]+',
  maxLength: 64,
})

export type TargetResourceTypeParameterName = Static<typeof TargetResourceTypeParameterNameSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateExperimentTemplateActionInputMapSchema = Type.Record(
  Type.String(),
  UpdateExperimentTemplateActionInputItemSchema,
  { ref: 'UpdateExperimentTemplateActionInputMap' },
)

export type UpdateExperimentTemplateActionInputMap = Static<
  typeof UpdateExperimentTemplateActionInputMapSchema
>

export const UpdateExperimentTemplateLogConfigurationInputSchema = Type.Object(
  {
    cloudWatchLogsConfiguration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        Type.Any({
          description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    s3Configuration: Type.Optional(
      Type.Intersect([
        ExperimentTemplateS3LogConfigurationInputSchema,
        Type.Any({ description: 'The configuration for experiment logging to Amazon S3.' }),
      ]),
    ),
    logSchemaVersion: Type.Optional(
      Type.Intersect([LogSchemaVersionSchema, Type.Any({ description: 'The schema version.' })]),
    ),
  },
  {
    ref: 'UpdateExperimentTemplateLogConfigurationInput',
    description: 'Specifies the configuration for experiment logging.',
  },
)

export type UpdateExperimentTemplateLogConfigurationInput = Static<
  typeof UpdateExperimentTemplateLogConfigurationInputSchema
>

export const UpdateExperimentTemplateStopConditionInputListSchema = Type.Array(
  UpdateExperimentTemplateStopConditionInputSchema,
  { ref: 'UpdateExperimentTemplateStopConditionInputList' },
)

export type UpdateExperimentTemplateStopConditionInputList = Static<
  typeof UpdateExperimentTemplateStopConditionInputListSchema
>

export const UpdateExperimentTemplateTargetInputMapSchema = Type.Record(
  Type.String(),
  UpdateExperimentTemplateTargetInputSchema,
  { ref: 'UpdateExperimentTemplateTargetInputMap' },
)

export type UpdateExperimentTemplateTargetInputMap = Static<
  typeof UpdateExperimentTemplateTargetInputMapSchema
>

export const UpdateExperimentTemplateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        ExperimentTemplateDescriptionSchema,
        Type.Any({ description: 'A description for the template.' }),
      ]),
    ),
    stopConditions: Type.Optional(
      Type.Intersect([
        UpdateExperimentTemplateStopConditionInputListSchema,
        Type.Any({ description: 'The stop conditions for the experiment.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        UpdateExperimentTemplateTargetInputMapSchema,
        Type.Any({ description: 'The targets for the experiment.' }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        UpdateExperimentTemplateActionInputMapSchema,
        Type.Any({ description: 'The actions for the experiment.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        UpdateExperimentTemplateLogConfigurationInputSchema,
        Type.Any({ description: 'The configuration for experiment logging.' }),
      ]),
    ),
  },
  { ref: 'UpdateExperimentTemplateRequest' },
)

export type UpdateExperimentTemplateRequest = Static<typeof UpdateExperimentTemplateRequestSchema>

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
