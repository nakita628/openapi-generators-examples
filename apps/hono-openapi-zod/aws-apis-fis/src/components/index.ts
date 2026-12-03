import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ExperimentTemplateIdSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateId' })

export type ExperimentTemplateId = z.infer<typeof ExperimentTemplateIdSchema>

export const ExperimentTemplateDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ExperimentTemplateDescription' })

export type ExperimentTemplateDescription = z.infer<typeof ExperimentTemplateDescriptionSchema>

export const TargetResourceTypeIdSchema = z
  .string()
  .regex(/[\S]+/)
  .max(128)
  .meta({ ref: 'TargetResourceTypeId' })

export type TargetResourceTypeId = z.infer<typeof TargetResourceTypeIdSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/[\S]+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceArnListSchema = z
  .array(ResourceArnSchema)
  .max(5)
  .meta({ ref: 'ResourceArnList' })

export type ResourceArnList = z.infer<typeof ResourceArnListSchema>

export const TagValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const ExperimentTemplateTargetFilterPathSchema = z
  .string()
  .regex(/[\S]+/)
  .max(256)
  .meta({ ref: 'ExperimentTemplateTargetFilterPath' })

export type ExperimentTemplateTargetFilterPath = z.infer<
  typeof ExperimentTemplateTargetFilterPathSchema
>

export const ExperimentTemplateTargetFilterValueSchema = z
  .string()
  .regex(/[\S]+/)
  .max(128)
  .meta({ ref: 'ExperimentTemplateTargetFilterValue' })

export type ExperimentTemplateTargetFilterValue = z.infer<
  typeof ExperimentTemplateTargetFilterValueSchema
>

export const ExperimentTemplateTargetFilterValuesSchema = z
  .array(ExperimentTemplateTargetFilterValueSchema)
  .meta({ ref: 'ExperimentTemplateTargetFilterValues' })

export type ExperimentTemplateTargetFilterValues = z.infer<
  typeof ExperimentTemplateTargetFilterValuesSchema
>

export const ExperimentTemplateTargetFilterSchema = z
  .object({
    path: z
      .intersection(
        ExperimentTemplateTargetFilterPathSchema,
        z.any().meta({ description: 'The attribute path for the filter.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ExperimentTemplateTargetFilterValuesSchema,
        z.any().meta({ description: 'The attribute values for the filter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes a filter used for the target resources in an experiment template.',
  })
  .meta({ ref: 'ExperimentTemplateTargetFilter' })

export type ExperimentTemplateTargetFilter = z.infer<typeof ExperimentTemplateTargetFilterSchema>

export const ExperimentTemplateTargetFilterListSchema = z
  .array(ExperimentTemplateTargetFilterSchema)
  .meta({ ref: 'ExperimentTemplateTargetFilterList' })

export type ExperimentTemplateTargetFilterList = z.infer<
  typeof ExperimentTemplateTargetFilterListSchema
>

export const ExperimentTemplateTargetSelectionModeSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateTargetSelectionMode' })

export type ExperimentTemplateTargetSelectionMode = z.infer<
  typeof ExperimentTemplateTargetSelectionModeSchema
>

export const ExperimentTemplateTargetParameterValueSchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]+$/u)
  .min(1)
  .max(1024)
  .meta({ ref: 'ExperimentTemplateTargetParameterValue' })

export type ExperimentTemplateTargetParameterValue = z.infer<
  typeof ExperimentTemplateTargetParameterValueSchema
>

export const ExperimentTemplateTargetParameterMapSchema = z
  .record(z.string(), ExperimentTemplateTargetParameterValueSchema)
  .meta({ ref: 'ExperimentTemplateTargetParameterMap' })

export type ExperimentTemplateTargetParameterMap = z.infer<
  typeof ExperimentTemplateTargetParameterMapSchema
>

export const ExperimentTemplateTargetSchema = z
  .object({
    resourceType: z
      .intersection(TargetResourceTypeIdSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    resourceArns: z
      .intersection(
        ResourceArnListSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the targets.' }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the target resources.' }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        ExperimentTemplateTargetFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The filters to apply to identify target resources using specific attributes.',
          }),
      )
      .exactOptional(),
    selectionMode: z
      .intersection(
        ExperimentTemplateTargetSelectionModeSchema,
        z
          .any()
          .meta({
            description: 'Scopes the identified resources to a specific count or percentage.',
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentTemplateTargetParameterMapSchema,
        z.any().meta({ description: 'The resource type parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a target for an experiment template.' })
  .meta({ ref: 'ExperimentTemplateTarget' })

export type ExperimentTemplateTarget = z.infer<typeof ExperimentTemplateTargetSchema>

export const ExperimentTemplateTargetMapSchema = z
  .record(z.string(), ExperimentTemplateTargetSchema)
  .meta({ ref: 'ExperimentTemplateTargetMap' })

export type ExperimentTemplateTargetMap = z.infer<typeof ExperimentTemplateTargetMapSchema>

export const ActionIdSchema = z.string().regex(/[\S]+/).max(128).meta({ ref: 'ActionId' })

export type ActionId = z.infer<typeof ActionIdSchema>

export const ExperimentTemplateActionDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ExperimentTemplateActionDescription' })

export type ExperimentTemplateActionDescription = z.infer<
  typeof ExperimentTemplateActionDescriptionSchema
>

export const ExperimentTemplateActionParameterSchema = z
  .string()
  .regex(/[\S]+/)
  .max(1024)
  .meta({ ref: 'ExperimentTemplateActionParameter' })

export type ExperimentTemplateActionParameter = z.infer<
  typeof ExperimentTemplateActionParameterSchema
>

export const ExperimentTemplateActionParameterMapSchema = z
  .record(z.string(), ExperimentTemplateActionParameterSchema)
  .meta({ ref: 'ExperimentTemplateActionParameterMap' })

export type ExperimentTemplateActionParameterMap = z.infer<
  typeof ExperimentTemplateActionParameterMapSchema
>

export const ExperimentTemplateTargetNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateTargetName' })

export type ExperimentTemplateTargetName = z.infer<typeof ExperimentTemplateTargetNameSchema>

export const ExperimentTemplateActionTargetMapSchema = z
  .record(z.string(), ExperimentTemplateTargetNameSchema)
  .meta({ ref: 'ExperimentTemplateActionTargetMap' })

export type ExperimentTemplateActionTargetMap = z.infer<
  typeof ExperimentTemplateActionTargetMapSchema
>

export const ExperimentTemplateActionStartAfterSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateActionStartAfter' })

export type ExperimentTemplateActionStartAfter = z.infer<
  typeof ExperimentTemplateActionStartAfterSchema
>

export const ExperimentTemplateActionStartAfterListSchema = z
  .array(ExperimentTemplateActionStartAfterSchema)
  .meta({ ref: 'ExperimentTemplateActionStartAfterList' })

export type ExperimentTemplateActionStartAfterList = z.infer<
  typeof ExperimentTemplateActionStartAfterListSchema
>

export const ExperimentTemplateActionSchema = z
  .object({
    actionId: z
      .intersection(ActionIdSchema, z.any().meta({ description: 'The ID of the action.' }))
      .exactOptional(),
    description: z
      .intersection(
        ExperimentTemplateActionDescriptionSchema,
        z.any().meta({ description: 'A description for the action.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentTemplateActionParameterMapSchema,
        z.any().meta({ description: 'The parameters for the action.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentTemplateActionTargetMapSchema,
        z.any().meta({ description: 'The targets for the action.' }),
      )
      .exactOptional(),
    startAfter: z
      .intersection(
        ExperimentTemplateActionStartAfterListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the action that must be completed before the current action starts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action for an experiment template.' })
  .meta({ ref: 'ExperimentTemplateAction' })

export type ExperimentTemplateAction = z.infer<typeof ExperimentTemplateActionSchema>

export const ExperimentTemplateActionMapSchema = z
  .record(z.string(), ExperimentTemplateActionSchema)
  .meta({ ref: 'ExperimentTemplateActionMap' })

export type ExperimentTemplateActionMap = z.infer<typeof ExperimentTemplateActionMapSchema>

export const StopConditionSourceSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'StopConditionSource' })

export type StopConditionSource = z.infer<typeof StopConditionSourceSchema>

export const StopConditionValueSchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'StopConditionValue' })

export type StopConditionValue = z.infer<typeof StopConditionValueSchema>

export const ExperimentTemplateStopConditionSchema = z
  .object({
    source: z
      .intersection(
        StopConditionSourceSchema,
        z.any().meta({ description: 'The source for the stop condition.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StopConditionValueSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a stop condition for an experiment template.' })
  .meta({ ref: 'ExperimentTemplateStopCondition' })

export type ExperimentTemplateStopCondition = z.infer<typeof ExperimentTemplateStopConditionSchema>

export const ExperimentTemplateStopConditionListSchema = z
  .array(ExperimentTemplateStopConditionSchema)
  .meta({ ref: 'ExperimentTemplateStopConditionList' })

export type ExperimentTemplateStopConditionList = z.infer<
  typeof ExperimentTemplateStopConditionListSchema
>

export const CreationTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationTime' })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const LastUpdateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LastUpdateTime' })

export type LastUpdateTime = z.infer<typeof LastUpdateTimeSchema>

export const RoleArnSchema = z.string().regex(/[\S]+/).min(20).max(2048).meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const CloudWatchLogGroupArnSchema = z
  .string()
  .regex(/[\S]+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'CloudWatchLogGroupArn' })

export type CloudWatchLogGroupArn = z.infer<typeof CloudWatchLogGroupArnSchema>

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = z
  .object({
    logGroupArn: z
      .intersection(
        CloudWatchLogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.',
  })
  .meta({ ref: 'ExperimentTemplateCloudWatchLogsLogConfiguration' })

export type ExperimentTemplateCloudWatchLogsLogConfiguration = z.infer<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationSchema
>

export const S3BucketNameSchema = z
  .string()
  .regex(/[\S]+/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'S3ObjectKey' })

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const ExperimentTemplateS3LogConfigurationSchema = z
  .object({
    bucketName: z
      .intersection(
        S3BucketNameSchema,
        z.any().meta({ description: 'The name of the destination bucket.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: 'The bucket prefix.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for experiment logging to Amazon S3.' })
  .meta({ ref: 'ExperimentTemplateS3LogConfiguration' })

export type ExperimentTemplateS3LogConfiguration = z.infer<
  typeof ExperimentTemplateS3LogConfigurationSchema
>

export const LogSchemaVersionSchema = z.int().meta({ ref: 'LogSchemaVersion' })

export type LogSchemaVersion = z.infer<typeof LogSchemaVersionSchema>

export const ExperimentTemplateLogConfigurationSchema = z
  .object({
    cloudWatchLogsConfiguration: z
      .intersection(
        ExperimentTemplateCloudWatchLogsLogConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    s3Configuration: z
      .intersection(
        ExperimentTemplateS3LogConfigurationSchema,
        z.any().meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
      )
      .exactOptional(),
    logSchemaVersion: z
      .intersection(LogSchemaVersionSchema, z.any().meta({ description: 'The schema version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for experiment logging.' })
  .meta({ ref: 'ExperimentTemplateLogConfiguration' })

export type ExperimentTemplateLogConfiguration = z.infer<
  typeof ExperimentTemplateLogConfigurationSchema
>

export const ExperimentTemplateSchema = z
  .object({
    id: z
      .intersection(
        ExperimentTemplateIdSchema,
        z.any().meta({ description: 'The ID of the experiment template.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ExperimentTemplateDescriptionSchema,
        z.any().meta({ description: 'The description for the experiment template.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentTemplateTargetMapSchema,
        z.any().meta({ description: 'The targets for the experiment.' }),
      )
      .exactOptional(),
    actions: z
      .intersection(
        ExperimentTemplateActionMapSchema,
        z.any().meta({ description: 'The actions for the experiment.' }),
      )
      .exactOptional(),
    stopConditions: z
      .intersection(
        ExperimentTemplateStopConditionListSchema,
        z.any().meta({ description: 'The stop conditions for the experiment.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time the experiment template was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        LastUpdateTimeSchema,
        z.any().meta({ description: 'The time the experiment template was last updated.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of an IAM role.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the experiment template.' }),
      )
      .exactOptional(),
    logConfiguration: z
      .intersection(
        ExperimentTemplateLogConfigurationSchema,
        z.any().meta({ description: 'The configuration for experiment logging.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an experiment template.' })
  .meta({ ref: 'ExperimentTemplate' })

export type ExperimentTemplate = z.infer<typeof ExperimentTemplateSchema>

export const CreateExperimentTemplateResponseSchema = z
  .object({
    experimentTemplate: z
      .intersection(
        ExperimentTemplateSchema,
        z.any().meta({ description: 'Information about the experiment template.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateExperimentTemplateResponse' })

export type CreateExperimentTemplateResponse = z.infer<
  typeof CreateExperimentTemplateResponseSchema
>

export const CreateExperimentTemplateStopConditionInputSchema = z
  .object({
    source: z.intersection(
      StopConditionSourceSchema,
      z
        .any()
        .meta({
          description:
            'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
        }),
    ),
    value: z
      .intersection(
        StopConditionValueSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a CloudWatch alarm.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a stop condition for an experiment template.' })
  .meta({ ref: 'CreateExperimentTemplateStopConditionInput' })

export type CreateExperimentTemplateStopConditionInput = z.infer<
  typeof CreateExperimentTemplateStopConditionInputSchema
>

export const ExperimentTemplateTargetInputFilterSchema = z
  .object({
    path: z.intersection(
      ExperimentTemplateTargetFilterPathSchema,
      z.any().meta({ description: 'The attribute path for the filter.' }),
    ),
    values: z.intersection(
      ExperimentTemplateTargetFilterValuesSchema,
      z.any().meta({ description: 'The attribute values for the filter.' }),
    ),
  })
  .meta({
    description:
      '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  })
  .meta({ ref: 'ExperimentTemplateTargetInputFilter' })

export type ExperimentTemplateTargetInputFilter = z.infer<
  typeof ExperimentTemplateTargetInputFilterSchema
>

export const ExperimentTemplateTargetFilterInputListSchema = z
  .array(ExperimentTemplateTargetInputFilterSchema)
  .meta({ ref: 'ExperimentTemplateTargetFilterInputList' })

export type ExperimentTemplateTargetFilterInputList = z.infer<
  typeof ExperimentTemplateTargetFilterInputListSchema
>

export const CreateExperimentTemplateTargetInputSchema = z
  .object({
    resourceType: z.intersection(
      TargetResourceTypeIdSchema,
      z
        .any()
        .meta({
          description:
            'The resource type. The resource type must be supported for the specified action.',
        }),
    ),
    resourceArns: z
      .intersection(
        ResourceArnListSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the target resources.' }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        ExperimentTemplateTargetFilterInputListSchema,
        z
          .any()
          .meta({
            description:
              'The filters to apply to identify target resources using specific attributes.',
          }),
      )
      .exactOptional(),
    selectionMode: z.intersection(
      ExperimentTemplateTargetSelectionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Scopes the identified resources to a specific count of the resources at random, or a percentage of the resources. All identified resources are included in the target.</p> <ul> <li> <p>ALL - Run the action on all identified targets. This is the default.</p> </li> <li> <p>COUNT(n) - Run the action on the specified number of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of the targets.</p> </li> <li> <p>PERCENT(n) - Run the action on the specified percentage of targets, chosen from the identified targets at random. For example, PERCENT(25) selects 25% of the targets.</p> </li> </ul>',
        }),
    ),
    parameters: z
      .intersection(
        ExperimentTemplateTargetParameterMapSchema,
        z.any().meta({ description: 'The resource type parameters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  })
  .meta({ ref: 'CreateExperimentTemplateTargetInput' })

export type CreateExperimentTemplateTargetInput = z.infer<
  typeof CreateExperimentTemplateTargetInputSchema
>

export const CreateExperimentTemplateActionInputSchema = z
  .object({
    actionId: z.intersection(
      ActionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the action. The format of the action ID is: aws:<i>service-name</i>:<i>action-type</i>.',
        }),
    ),
    description: z
      .intersection(
        ExperimentTemplateActionDescriptionSchema,
        z.any().meta({ description: 'A description for the action.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentTemplateActionParameterMapSchema,
        z.any().meta({ description: 'The parameters for the action, if applicable.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentTemplateActionTargetMapSchema,
        z.any().meta({ description: 'The targets for the action.' }),
      )
      .exactOptional(),
    startAfter: z
      .intersection(
        ExperimentTemplateActionStartAfterListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  })
  .meta({ ref: 'CreateExperimentTemplateActionInput' })

export type CreateExperimentTemplateActionInput = z.infer<
  typeof CreateExperimentTemplateActionInputSchema
>

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = z
  .object({
    logGroupArn: z.intersection(
      CloudWatchLogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
        }),
    ),
  })
  .meta({
    description: 'Specifies the configuration for experiment logging to Amazon CloudWatch Logs.',
  })
  .meta({ ref: 'ExperimentTemplateCloudWatchLogsLogConfigurationInput' })

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput = z.infer<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema
>

export const ExperimentTemplateS3LogConfigurationInputSchema = z
  .object({
    bucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the destination bucket.' }),
    ),
    prefix: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: 'The bucket prefix.' }))
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for experiment logging to Amazon S3.' })
  .meta({ ref: 'ExperimentTemplateS3LogConfigurationInput' })

export type ExperimentTemplateS3LogConfigurationInput = z.infer<
  typeof ExperimentTemplateS3LogConfigurationInputSchema
>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteExperimentTemplateResponseSchema = z
  .object({
    experimentTemplate: z
      .intersection(
        ExperimentTemplateSchema,
        z.any().meta({ description: 'Information about the experiment template.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteExperimentTemplateResponse' })

export type DeleteExperimentTemplateResponse = z.infer<
  typeof DeleteExperimentTemplateResponseSchema
>

export const ActionDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ActionDescription' })

export type ActionDescription = z.infer<typeof ActionDescriptionSchema>

export const ActionParameterDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ActionParameterDescription' })

export type ActionParameterDescription = z.infer<typeof ActionParameterDescriptionSchema>

export const ActionParameterRequiredSchema = z.boolean().meta({ ref: 'ActionParameterRequired' })

export type ActionParameterRequired = z.infer<typeof ActionParameterRequiredSchema>

export const ActionParameterSchema = z
  .object({
    description: z
      .intersection(
        ActionParameterDescriptionSchema,
        z.any().meta({ description: 'The parameter description.' }),
      )
      .exactOptional(),
    required: z
      .intersection(
        ActionParameterRequiredSchema,
        z.any().meta({ description: 'Indicates whether the parameter is required.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a parameter for an action.' })
  .meta({ ref: 'ActionParameter' })

export type ActionParameter = z.infer<typeof ActionParameterSchema>

export const ActionParameterMapSchema = z
  .record(z.string(), ActionParameterSchema)
  .meta({ ref: 'ActionParameterMap' })

export type ActionParameterMap = z.infer<typeof ActionParameterMapSchema>

export const ActionTargetSchema = z
  .object({
    resourceType: z
      .intersection(
        TargetResourceTypeIdSchema,
        z.any().meta({ description: 'The resource type of the target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a target for an action.' })
  .meta({ ref: 'ActionTarget' })

export type ActionTarget = z.infer<typeof ActionTargetSchema>

export const ActionTargetMapSchema = z
  .record(z.string(), ActionTargetSchema)
  .meta({ ref: 'ActionTargetMap' })

export type ActionTargetMap = z.infer<typeof ActionTargetMapSchema>

export const ActionSchema = z
  .object({
    id: z
      .intersection(ActionIdSchema, z.any().meta({ description: 'The ID of the action.' }))
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'The description for the action.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ActionParameterMapSchema,
        z.any().meta({ description: 'The action parameters, if applicable.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ActionTargetMapSchema,
        z.any().meta({ description: 'The supported targets for the action.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the action.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const GetActionResponseSchema = z
  .object({
    action: z
      .intersection(ActionSchema, z.any().meta({ description: 'Information about the action.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetActionResponse' })

export type GetActionResponse = z.infer<typeof GetActionResponseSchema>

export const ExperimentIdSchema = z.string().regex(/[\S]+/).max(64).meta({ ref: 'ExperimentId' })

export type ExperimentId = z.infer<typeof ExperimentIdSchema>

export const ExperimentStatusSchema = z
  .enum(['pending', 'initiating', 'running', 'completed', 'stopping', 'stopped', 'failed'])
  .meta({ ref: 'ExperimentStatus' })

export type ExperimentStatus = z.infer<typeof ExperimentStatusSchema>

export const ExperimentStatusReasonSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ExperimentStatusReason' })

export type ExperimentStatusReason = z.infer<typeof ExperimentStatusReasonSchema>

export const ExperimentStateSchema = z
  .object({
    status: z
      .intersection(
        ExperimentStatusSchema,
        z.any().meta({ description: 'The state of the experiment.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        ExperimentStatusReasonSchema,
        z.any().meta({ description: 'The reason for the state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of an experiment.' })
  .meta({ ref: 'ExperimentState' })

export type ExperimentState = z.infer<typeof ExperimentStateSchema>

export const ExperimentTargetFilterPathSchema = z
  .string()
  .regex(/[\S]+/)
  .max(256)
  .meta({ ref: 'ExperimentTargetFilterPath' })

export type ExperimentTargetFilterPath = z.infer<typeof ExperimentTargetFilterPathSchema>

export const ExperimentTargetFilterValueSchema = z
  .string()
  .regex(/[\S]+/)
  .max(128)
  .meta({ ref: 'ExperimentTargetFilterValue' })

export type ExperimentTargetFilterValue = z.infer<typeof ExperimentTargetFilterValueSchema>

export const ExperimentTargetFilterValuesSchema = z
  .array(ExperimentTargetFilterValueSchema)
  .meta({ ref: 'ExperimentTargetFilterValues' })

export type ExperimentTargetFilterValues = z.infer<typeof ExperimentTargetFilterValuesSchema>

export const ExperimentTargetFilterSchema = z
  .object({
    path: z
      .intersection(
        ExperimentTargetFilterPathSchema,
        z.any().meta({ description: 'The attribute path for the filter.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ExperimentTargetFilterValuesSchema,
        z.any().meta({ description: 'The attribute values for the filter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a filter used for the target resources in an experiment.' })
  .meta({ ref: 'ExperimentTargetFilter' })

export type ExperimentTargetFilter = z.infer<typeof ExperimentTargetFilterSchema>

export const ExperimentTargetFilterListSchema = z
  .array(ExperimentTargetFilterSchema)
  .meta({ ref: 'ExperimentTargetFilterList' })

export type ExperimentTargetFilterList = z.infer<typeof ExperimentTargetFilterListSchema>

export const ExperimentTargetSelectionModeSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTargetSelectionMode' })

export type ExperimentTargetSelectionMode = z.infer<typeof ExperimentTargetSelectionModeSchema>

export const ExperimentTargetParameterValueSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'ExperimentTargetParameterValue' })

export type ExperimentTargetParameterValue = z.infer<typeof ExperimentTargetParameterValueSchema>

export const ExperimentTargetParameterMapSchema = z
  .record(z.string(), ExperimentTargetParameterValueSchema)
  .meta({ ref: 'ExperimentTargetParameterMap' })

export type ExperimentTargetParameterMap = z.infer<typeof ExperimentTargetParameterMapSchema>

export const ExperimentTargetSchema = z
  .object({
    resourceType: z
      .intersection(TargetResourceTypeIdSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    resourceArns: z
      .intersection(
        ResourceArnListSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the target resources.' }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        ExperimentTargetFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The filters to apply to identify target resources using specific attributes.',
          }),
      )
      .exactOptional(),
    selectionMode: z
      .intersection(
        ExperimentTargetSelectionModeSchema,
        z
          .any()
          .meta({
            description: 'Scopes the identified resources to a specific count or percentage.',
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentTargetParameterMapSchema,
        z.any().meta({ description: 'The resource type parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a target for an experiment.' })
  .meta({ ref: 'ExperimentTarget' })

export type ExperimentTarget = z.infer<typeof ExperimentTargetSchema>

export const ExperimentTargetMapSchema = z
  .record(z.string(), ExperimentTargetSchema)
  .meta({ ref: 'ExperimentTargetMap' })

export type ExperimentTargetMap = z.infer<typeof ExperimentTargetMapSchema>

export const ExperimentActionDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ExperimentActionDescription' })

export type ExperimentActionDescription = z.infer<typeof ExperimentActionDescriptionSchema>

export const ExperimentActionParameterSchema = z
  .string()
  .regex(/[\S]+/)
  .max(1024)
  .meta({ ref: 'ExperimentActionParameter' })

export type ExperimentActionParameter = z.infer<typeof ExperimentActionParameterSchema>

export const ExperimentActionParameterMapSchema = z
  .record(z.string(), ExperimentActionParameterSchema)
  .meta({ ref: 'ExperimentActionParameterMap' })

export type ExperimentActionParameterMap = z.infer<typeof ExperimentActionParameterMapSchema>

export const ExperimentTargetNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTargetName' })

export type ExperimentTargetName = z.infer<typeof ExperimentTargetNameSchema>

export const ExperimentActionTargetMapSchema = z
  .record(z.string(), ExperimentTargetNameSchema)
  .meta({ ref: 'ExperimentActionTargetMap' })

export type ExperimentActionTargetMap = z.infer<typeof ExperimentActionTargetMapSchema>

export const ExperimentActionStartAfterSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentActionStartAfter' })

export type ExperimentActionStartAfter = z.infer<typeof ExperimentActionStartAfterSchema>

export const ExperimentActionStartAfterListSchema = z
  .array(ExperimentActionStartAfterSchema)
  .meta({ ref: 'ExperimentActionStartAfterList' })

export type ExperimentActionStartAfterList = z.infer<typeof ExperimentActionStartAfterListSchema>

export const ExperimentActionStatusSchema = z
  .enum([
    'pending',
    'initiating',
    'running',
    'completed',
    'cancelled',
    'stopping',
    'stopped',
    'failed',
  ])
  .meta({ ref: 'ExperimentActionStatus' })

export type ExperimentActionStatus = z.infer<typeof ExperimentActionStatusSchema>

export const ExperimentActionStatusReasonSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'ExperimentActionStatusReason' })

export type ExperimentActionStatusReason = z.infer<typeof ExperimentActionStatusReasonSchema>

export const ExperimentActionStateSchema = z
  .object({
    status: z
      .intersection(
        ExperimentActionStatusSchema,
        z.any().meta({ description: 'The state of the action.' }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        ExperimentActionStatusReasonSchema,
        z.any().meta({ description: 'The reason for the state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of an action.' })
  .meta({ ref: 'ExperimentActionState' })

export type ExperimentActionState = z.infer<typeof ExperimentActionStateSchema>

export const ExperimentActionStartTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExperimentActionStartTime' })

export type ExperimentActionStartTime = z.infer<typeof ExperimentActionStartTimeSchema>

export const ExperimentActionEndTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExperimentActionEndTime' })

export type ExperimentActionEndTime = z.infer<typeof ExperimentActionEndTimeSchema>

export const ExperimentActionSchema = z
  .object({
    actionId: z
      .intersection(ActionIdSchema, z.any().meta({ description: 'The ID of the action.' }))
      .exactOptional(),
    description: z
      .intersection(
        ExperimentActionDescriptionSchema,
        z.any().meta({ description: 'The description for the action.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentActionParameterMapSchema,
        z.any().meta({ description: 'The parameters for the action.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentActionTargetMapSchema,
        z.any().meta({ description: 'The targets for the action.' }),
      )
      .exactOptional(),
    startAfter: z
      .intersection(
        ExperimentActionStartAfterListSchema,
        z
          .any()
          .meta({
            description: 'The name of the action that must be completed before this action starts.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ExperimentActionStateSchema,
        z.any().meta({ description: 'The state of the action.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        ExperimentActionStartTimeSchema,
        z.any().meta({ description: 'The time that the action started.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        ExperimentActionEndTimeSchema,
        z.any().meta({ description: 'The time that the action ended.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the action for an experiment.' })
  .meta({ ref: 'ExperimentAction' })

export type ExperimentAction = z.infer<typeof ExperimentActionSchema>

export const ExperimentActionMapSchema = z
  .record(z.string(), ExperimentActionSchema)
  .meta({ ref: 'ExperimentActionMap' })

export type ExperimentActionMap = z.infer<typeof ExperimentActionMapSchema>

export const ExperimentStopConditionSchema = z
  .object({
    source: z
      .intersection(
        StopConditionSourceSchema,
        z.any().meta({ description: 'The source for the stop condition.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StopConditionValueSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the stop condition for an experiment.' })
  .meta({ ref: 'ExperimentStopCondition' })

export type ExperimentStopCondition = z.infer<typeof ExperimentStopConditionSchema>

export const ExperimentStopConditionListSchema = z
  .array(ExperimentStopConditionSchema)
  .meta({ ref: 'ExperimentStopConditionList' })

export type ExperimentStopConditionList = z.infer<typeof ExperimentStopConditionListSchema>

export const ExperimentStartTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExperimentStartTime' })

export type ExperimentStartTime = z.infer<typeof ExperimentStartTimeSchema>

export const ExperimentEndTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ExperimentEndTime' })

export type ExperimentEndTime = z.infer<typeof ExperimentEndTimeSchema>

export const ExperimentCloudWatchLogsLogConfigurationSchema = z
  .object({
    logGroupArn: z
      .intersection(
        CloudWatchLogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the configuration for experiment logging to Amazon CloudWatch Logs.',
  })
  .meta({ ref: 'ExperimentCloudWatchLogsLogConfiguration' })

export type ExperimentCloudWatchLogsLogConfiguration = z.infer<
  typeof ExperimentCloudWatchLogsLogConfigurationSchema
>

export const ExperimentS3LogConfigurationSchema = z
  .object({
    bucketName: z
      .intersection(
        S3BucketNameSchema,
        z.any().meta({ description: 'The name of the destination bucket.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: 'The bucket prefix.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for experiment logging to Amazon S3.' })
  .meta({ ref: 'ExperimentS3LogConfiguration' })

export type ExperimentS3LogConfiguration = z.infer<typeof ExperimentS3LogConfigurationSchema>

export const ExperimentLogConfigurationSchema = z
  .object({
    cloudWatchLogsConfiguration: z
      .intersection(
        ExperimentCloudWatchLogsLogConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    s3Configuration: z
      .intersection(
        ExperimentS3LogConfigurationSchema,
        z.any().meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
      )
      .exactOptional(),
    logSchemaVersion: z
      .intersection(LogSchemaVersionSchema, z.any().meta({ description: 'The schema version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for experiment logging.' })
  .meta({ ref: 'ExperimentLogConfiguration' })

export type ExperimentLogConfiguration = z.infer<typeof ExperimentLogConfigurationSchema>

export const ExperimentSchema = z
  .object({
    id: z
      .intersection(ExperimentIdSchema, z.any().meta({ description: 'The ID of the experiment.' }))
      .exactOptional(),
    experimentTemplateId: z
      .intersection(
        ExperimentTemplateIdSchema,
        z.any().meta({ description: 'The ID of the experiment template.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ExperimentStateSchema,
        z.any().meta({ description: 'The state of the experiment.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentTargetMapSchema,
        z.any().meta({ description: 'The targets for the experiment.' }),
      )
      .exactOptional(),
    actions: z
      .intersection(
        ExperimentActionMapSchema,
        z.any().meta({ description: 'The actions for the experiment.' }),
      )
      .exactOptional(),
    stopConditions: z
      .intersection(
        ExperimentStopConditionListSchema,
        z.any().meta({ description: 'The stop conditions for the experiment.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time that the experiment was created.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        ExperimentStartTimeSchema,
        z.any().meta({ description: 'The time that the experiment started.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        ExperimentEndTimeSchema,
        z.any().meta({ description: 'The time that the experiment ended.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the experiment.' }))
      .exactOptional(),
    logConfiguration: z
      .intersection(
        ExperimentLogConfigurationSchema,
        z.any().meta({ description: 'The configuration for experiment logging.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an experiment.' })
  .meta({ ref: 'Experiment' })

export type Experiment = z.infer<typeof ExperimentSchema>

export const GetExperimentResponseSchema = z
  .object({
    experiment: z
      .intersection(
        ExperimentSchema,
        z.any().meta({ description: 'Information about the experiment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetExperimentResponse' })

export type GetExperimentResponse = z.infer<typeof GetExperimentResponseSchema>

export const GetExperimentTemplateResponseSchema = z
  .object({
    experimentTemplate: z
      .intersection(
        ExperimentTemplateSchema,
        z.any().meta({ description: 'Information about the experiment template.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetExperimentTemplateResponse' })

export type GetExperimentTemplateResponse = z.infer<typeof GetExperimentTemplateResponseSchema>

export const TargetResourceTypeDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'TargetResourceTypeDescription' })

export type TargetResourceTypeDescription = z.infer<typeof TargetResourceTypeDescriptionSchema>

export const TargetResourceTypeParameterDescriptionSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(512)
  .meta({ ref: 'TargetResourceTypeParameterDescription' })

export type TargetResourceTypeParameterDescription = z.infer<
  typeof TargetResourceTypeParameterDescriptionSchema
>

export const TargetResourceTypeParameterRequiredSchema = z
  .boolean()
  .meta({ ref: 'TargetResourceTypeParameterRequired' })

export type TargetResourceTypeParameterRequired = z.infer<
  typeof TargetResourceTypeParameterRequiredSchema
>

export const TargetResourceTypeParameterSchema = z
  .object({
    description: z
      .intersection(
        TargetResourceTypeParameterDescriptionSchema,
        z.any().meta({ description: 'A description of the parameter.' }),
      )
      .exactOptional(),
    required: z
      .intersection(
        TargetResourceTypeParameterRequiredSchema,
        z.any().meta({ description: 'Indicates whether the parameter is required.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
  })
  .meta({ ref: 'TargetResourceTypeParameter' })

export type TargetResourceTypeParameter = z.infer<typeof TargetResourceTypeParameterSchema>

export const TargetResourceTypeParameterMapSchema = z
  .record(z.string(), TargetResourceTypeParameterSchema)
  .meta({ ref: 'TargetResourceTypeParameterMap' })

export type TargetResourceTypeParameterMap = z.infer<typeof TargetResourceTypeParameterMapSchema>

export const TargetResourceTypeSchema = z
  .object({
    resourceType: z
      .intersection(TargetResourceTypeIdSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    description: z
      .intersection(
        TargetResourceTypeDescriptionSchema,
        z.any().meta({ description: 'A description of the resource type.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        TargetResourceTypeParameterMapSchema,
        z.any().meta({ description: 'The parameters for the resource type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource type.' })
  .meta({ ref: 'TargetResourceType' })

export type TargetResourceType = z.infer<typeof TargetResourceTypeSchema>

export const GetTargetResourceTypeResponseSchema = z
  .object({
    targetResourceType: z
      .intersection(
        TargetResourceTypeSchema,
        z.any().meta({ description: 'Information about the resource type.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTargetResourceTypeResponse' })

export type GetTargetResourceTypeResponse = z.infer<typeof GetTargetResourceTypeResponseSchema>

export const ActionSummarySchema = z
  .object({
    id: z
      .intersection(ActionIdSchema, z.any().meta({ description: 'The ID of the action.' }))
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'The description for the action.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ActionTargetMapSchema,
        z.any().meta({ description: 'The targets for the action.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the action.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of an action.' })
  .meta({ ref: 'ActionSummary' })

export type ActionSummary = z.infer<typeof ActionSummarySchema>

export const ActionSummaryListSchema = z
  .array(ActionSummarySchema)
  .meta({ ref: 'ActionSummaryList' })

export type ActionSummaryList = z.infer<typeof ActionSummaryListSchema>

export const NextTokenSchema = z.string().regex(/[\S]+/).min(1).max(1024).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListActionsResponseSchema = z
  .object({
    actions: z
      .intersection(ActionSummaryListSchema, z.any().meta({ description: 'The actions.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListActionsResponse' })

export type ListActionsResponse = z.infer<typeof ListActionsResponseSchema>

export const ExperimentTemplateSummarySchema = z
  .object({
    id: z
      .intersection(
        ExperimentTemplateIdSchema,
        z.any().meta({ description: 'The ID of the experiment template.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ExperimentTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the experiment template.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time that the experiment template was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        LastUpdateTimeSchema,
        z.any().meta({ description: 'The time that the experiment template was last updated.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the experiment template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of an experiment template.' })
  .meta({ ref: 'ExperimentTemplateSummary' })

export type ExperimentTemplateSummary = z.infer<typeof ExperimentTemplateSummarySchema>

export const ExperimentTemplateSummaryListSchema = z
  .array(ExperimentTemplateSummarySchema)
  .meta({ ref: 'ExperimentTemplateSummaryList' })

export type ExperimentTemplateSummaryList = z.infer<typeof ExperimentTemplateSummaryListSchema>

export const ListExperimentTemplatesResponseSchema = z
  .object({
    experimentTemplates: z
      .intersection(
        ExperimentTemplateSummaryListSchema,
        z.any().meta({ description: 'The experiment templates.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListExperimentTemplatesResponse' })

export type ListExperimentTemplatesResponse = z.infer<typeof ListExperimentTemplatesResponseSchema>

export const ExperimentSummarySchema = z
  .object({
    id: z
      .intersection(ExperimentIdSchema, z.any().meta({ description: 'The ID of the experiment.' }))
      .exactOptional(),
    experimentTemplateId: z
      .intersection(
        ExperimentTemplateIdSchema,
        z.any().meta({ description: 'The ID of the experiment template.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ExperimentStateSchema,
        z.any().meta({ description: 'The state of the experiment.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time that the experiment was created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the experiment.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of an experiment.' })
  .meta({ ref: 'ExperimentSummary' })

export type ExperimentSummary = z.infer<typeof ExperimentSummarySchema>

export const ExperimentSummaryListSchema = z
  .array(ExperimentSummarySchema)
  .meta({ ref: 'ExperimentSummaryList' })

export type ExperimentSummaryList = z.infer<typeof ExperimentSummaryListSchema>

export const ListExperimentsResponseSchema = z
  .object({
    experiments: z
      .intersection(ExperimentSummaryListSchema, z.any().meta({ description: 'The experiments.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListExperimentsResponse' })

export type ListExperimentsResponse = z.infer<typeof ListExperimentsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TargetResourceTypeSummarySchema = z
  .object({
    resourceType: z
      .intersection(TargetResourceTypeIdSchema, z.any().meta({ description: 'The resource type.' }))
      .exactOptional(),
    description: z
      .intersection(
        TargetResourceTypeDescriptionSchema,
        z.any().meta({ description: 'A description of the resource type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource type.' })
  .meta({ ref: 'TargetResourceTypeSummary' })

export type TargetResourceTypeSummary = z.infer<typeof TargetResourceTypeSummarySchema>

export const TargetResourceTypeSummaryListSchema = z
  .array(TargetResourceTypeSummarySchema)
  .meta({ ref: 'TargetResourceTypeSummaryList' })

export type TargetResourceTypeSummaryList = z.infer<typeof TargetResourceTypeSummaryListSchema>

export const ListTargetResourceTypesResponseSchema = z
  .object({
    targetResourceTypes: z
      .intersection(
        TargetResourceTypeSummaryListSchema,
        z.any().meta({ description: 'The target resource types.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTargetResourceTypesResponse' })

export type ListTargetResourceTypesResponse = z.infer<typeof ListTargetResourceTypesResponseSchema>

export const StartExperimentResponseSchema = z
  .object({
    experiment: z
      .intersection(
        ExperimentSchema,
        z.any().meta({ description: 'Information about the experiment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartExperimentResponse' })

export type StartExperimentResponse = z.infer<typeof StartExperimentResponseSchema>

export const StopExperimentResponseSchema = z
  .object({
    experiment: z
      .intersection(
        ExperimentSchema,
        z.any().meta({ description: 'Information about the experiment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopExperimentResponse' })

export type StopExperimentResponse = z.infer<typeof StopExperimentResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateExperimentTemplateResponseSchema = z
  .object({
    experimentTemplate: z
      .intersection(
        ExperimentTemplateSchema,
        z.any().meta({ description: 'Information about the experiment template.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateExperimentTemplateResponse' })

export type UpdateExperimentTemplateResponse = z.infer<
  typeof UpdateExperimentTemplateResponseSchema
>

export const UpdateExperimentTemplateStopConditionInputSchema = z
  .object({
    source: z.intersection(
      StopConditionSourceSchema,
      z
        .any()
        .meta({
          description:
            'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
        }),
    ),
    value: z
      .intersection(
        StopConditionValueSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the CloudWatch alarm.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
  })
  .meta({ ref: 'UpdateExperimentTemplateStopConditionInput' })

export type UpdateExperimentTemplateStopConditionInput = z.infer<
  typeof UpdateExperimentTemplateStopConditionInputSchema
>

export const UpdateExperimentTemplateTargetInputSchema = z
  .object({
    resourceType: z.intersection(
      TargetResourceTypeIdSchema,
      z
        .any()
        .meta({
          description:
            'The resource type. The resource type must be supported for the specified action.',
        }),
    ),
    resourceArns: z
      .intersection(
        ResourceArnListSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the targets.' }),
      )
      .exactOptional(),
    resourceTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags for the target resources.' }),
      )
      .exactOptional(),
    filters: z
      .intersection(
        ExperimentTemplateTargetFilterInputListSchema,
        z
          .any()
          .meta({
            description:
              'The filters to apply to identify target resources using specific attributes.',
          }),
      )
      .exactOptional(),
    selectionMode: z.intersection(
      ExperimentTemplateTargetSelectionModeSchema,
      z
        .any()
        .meta({
          description: 'Scopes the identified resources to a specific count or percentage.',
        }),
    ),
    parameters: z
      .intersection(
        ExperimentTemplateTargetParameterMapSchema,
        z.any().meta({ description: 'The resource type parameters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
  })
  .meta({ ref: 'UpdateExperimentTemplateTargetInput' })

export type UpdateExperimentTemplateTargetInput = z.infer<
  typeof UpdateExperimentTemplateTargetInputSchema
>

export const UpdateExperimentTemplateActionInputItemSchema = z
  .object({
    actionId: z
      .intersection(ActionIdSchema, z.any().meta({ description: 'The ID of the action.' }))
      .exactOptional(),
    description: z
      .intersection(
        ExperimentTemplateActionDescriptionSchema,
        z.any().meta({ description: 'A description for the action.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        ExperimentTemplateActionParameterMapSchema,
        z.any().meta({ description: 'The parameters for the action, if applicable.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        ExperimentTemplateActionTargetMapSchema,
        z.any().meta({ description: 'The targets for the action.' }),
      )
      .exactOptional(),
    startAfter: z
      .intersection(
        ExperimentTemplateActionStartAfterListSchema,
        z
          .any()
          .meta({
            description:
              'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies an action for an experiment template.' })
  .meta({ ref: 'UpdateExperimentTemplateActionInputItem' })

export type UpdateExperimentTemplateActionInputItem = z.infer<
  typeof UpdateExperimentTemplateActionInputItemSchema
>

export const ActionParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ActionParameterName' })

export type ActionParameterName = z.infer<typeof ActionParameterNameSchema>

export const ActionTargetNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ActionTargetName' })

export type ActionTargetName = z.infer<typeof ActionTargetNameSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/[\S]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const CreateExperimentTemplateActionInputMapSchema = z
  .record(z.string(), CreateExperimentTemplateActionInputSchema)
  .meta({ ref: 'CreateExperimentTemplateActionInputMap' })

export type CreateExperimentTemplateActionInputMap = z.infer<
  typeof CreateExperimentTemplateActionInputMapSchema
>

export const CreateExperimentTemplateLogConfigurationInputSchema = z
  .object({
    cloudWatchLogsConfiguration: z
      .intersection(
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        z
          .any()
          .meta({
            description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    s3Configuration: z
      .intersection(
        ExperimentTemplateS3LogConfigurationInputSchema,
        z.any().meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
      )
      .exactOptional(),
    logSchemaVersion: z.intersection(
      LogSchemaVersionSchema,
      z.any().meta({ description: 'The schema version.' }),
    ),
  })
  .meta({ description: 'Specifies the configuration for experiment logging.' })
  .meta({ ref: 'CreateExperimentTemplateLogConfigurationInput' })

export type CreateExperimentTemplateLogConfigurationInput = z.infer<
  typeof CreateExperimentTemplateLogConfigurationInputSchema
>

export const CreateExperimentTemplateStopConditionInputListSchema = z
  .array(CreateExperimentTemplateStopConditionInputSchema)
  .meta({ ref: 'CreateExperimentTemplateStopConditionInputList' })

export type CreateExperimentTemplateStopConditionInputList = z.infer<
  typeof CreateExperimentTemplateStopConditionInputListSchema
>

export const CreateExperimentTemplateTargetInputMapSchema = z
  .record(z.string(), CreateExperimentTemplateTargetInputSchema)
  .meta({ ref: 'CreateExperimentTemplateTargetInputMap' })

export type CreateExperimentTemplateTargetInputMap = z.infer<
  typeof CreateExperimentTemplateTargetInputMapSchema
>

export const CreateExperimentTemplateRequestSchema = z
  .object({
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    description: z.intersection(
      ExperimentTemplateDescriptionSchema,
      z.any().meta({ description: 'A description for the experiment template.' }),
    ),
    stopConditions: z.intersection(
      CreateExperimentTemplateStopConditionInputListSchema,
      z.any().meta({ description: 'The stop conditions.' }),
    ),
    targets: z
      .intersection(
        CreateExperimentTemplateTargetInputMapSchema,
        z.any().meta({ description: 'The targets for the experiment.' }),
      )
      .exactOptional(),
    actions: z.intersection(
      CreateExperimentTemplateActionInputMapSchema,
      z.any().meta({ description: 'The actions for the experiment.' }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to apply to the experiment template.' }),
      )
      .exactOptional(),
    logConfiguration: z
      .intersection(
        CreateExperimentTemplateLogConfigurationInputSchema,
        z.any().meta({ description: 'The configuration for experiment logging.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateExperimentTemplateRequest' })

export type CreateExperimentTemplateRequest = z.infer<typeof CreateExperimentTemplateRequestSchema>

export const DeleteExperimentTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteExperimentTemplateRequest' })

export type DeleteExperimentTemplateRequest = z.infer<typeof DeleteExperimentTemplateRequestSchema>

export const ExperimentActionNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentActionName' })

export type ExperimentActionName = z.infer<typeof ExperimentActionNameSchema>

export const ExperimentActionParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentActionParameterName' })

export type ExperimentActionParameterName = z.infer<typeof ExperimentActionParameterNameSchema>

export const ExperimentActionTargetNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentActionTargetName' })

export type ExperimentActionTargetName = z.infer<typeof ExperimentActionTargetNameSchema>

export const ExperimentTargetParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTargetParameterName' })

export type ExperimentTargetParameterName = z.infer<typeof ExperimentTargetParameterNameSchema>

export const ExperimentTemplateActionNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateActionName' })

export type ExperimentTemplateActionName = z.infer<typeof ExperimentTemplateActionNameSchema>

export const ExperimentTemplateActionParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateActionParameterName' })

export type ExperimentTemplateActionParameterName = z.infer<
  typeof ExperimentTemplateActionParameterNameSchema
>

export const ExperimentTemplateActionTargetNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateActionTargetName' })

export type ExperimentTemplateActionTargetName = z.infer<
  typeof ExperimentTemplateActionTargetNameSchema
>

export const ExperimentTemplateTargetParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'ExperimentTemplateTargetParameterName' })

export type ExperimentTemplateTargetParameterName = z.infer<
  typeof ExperimentTemplateTargetParameterNameSchema
>

export const GetActionRequestSchema = z.object({}).meta({ ref: 'GetActionRequest' })

export type GetActionRequest = z.infer<typeof GetActionRequestSchema>

export const GetExperimentRequestSchema = z.object({}).meta({ ref: 'GetExperimentRequest' })

export type GetExperimentRequest = z.infer<typeof GetExperimentRequestSchema>

export const GetExperimentTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'GetExperimentTemplateRequest' })

export type GetExperimentTemplateRequest = z.infer<typeof GetExperimentTemplateRequestSchema>

export const GetTargetResourceTypeRequestSchema = z
  .object({})
  .meta({ ref: 'GetTargetResourceTypeRequest' })

export type GetTargetResourceTypeRequest = z.infer<typeof GetTargetResourceTypeRequestSchema>

export const ListActionsMaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ListActionsMaxResults' })

export type ListActionsMaxResults = z.infer<typeof ListActionsMaxResultsSchema>

export const ListActionsRequestSchema = z.object({}).meta({ ref: 'ListActionsRequest' })

export type ListActionsRequest = z.infer<typeof ListActionsRequestSchema>

export const ListExperimentTemplatesMaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ListExperimentTemplatesMaxResults' })

export type ListExperimentTemplatesMaxResults = z.infer<
  typeof ListExperimentTemplatesMaxResultsSchema
>

export const ListExperimentTemplatesRequestSchema = z
  .object({})
  .meta({ ref: 'ListExperimentTemplatesRequest' })

export type ListExperimentTemplatesRequest = z.infer<typeof ListExperimentTemplatesRequestSchema>

export const ListExperimentsMaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ListExperimentsMaxResults' })

export type ListExperimentsMaxResults = z.infer<typeof ListExperimentsMaxResultsSchema>

export const ListExperimentsRequestSchema = z.object({}).meta({ ref: 'ListExperimentsRequest' })

export type ListExperimentsRequest = z.infer<typeof ListExperimentsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTargetResourceTypesMaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ListTargetResourceTypesMaxResults' })

export type ListTargetResourceTypesMaxResults = z.infer<
  typeof ListTargetResourceTypesMaxResultsSchema
>

export const ListTargetResourceTypesRequestSchema = z
  .object({})
  .meta({ ref: 'ListTargetResourceTypesRequest' })

export type ListTargetResourceTypesRequest = z.infer<typeof ListTargetResourceTypesRequestSchema>

export const StartExperimentRequestSchema = z
  .object({
    clientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    experimentTemplateId: z.intersection(
      ExperimentTemplateIdSchema,
      z.any().meta({ description: 'The ID of the experiment template.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to apply to the experiment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartExperimentRequest' })

export type StartExperimentRequest = z.infer<typeof StartExperimentRequestSchema>

export const StopExperimentRequestSchema = z.object({}).meta({ ref: 'StopExperimentRequest' })

export type StopExperimentRequest = z.infer<typeof StopExperimentRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' })),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TargetResourceTypeParameterNameSchema = z
  .string()
  .regex(/[\S]+/)
  .max(64)
  .meta({ ref: 'TargetResourceTypeParameterName' })

export type TargetResourceTypeParameterName = z.infer<typeof TargetResourceTypeParameterNameSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateExperimentTemplateActionInputMapSchema = z
  .record(z.string(), UpdateExperimentTemplateActionInputItemSchema)
  .meta({ ref: 'UpdateExperimentTemplateActionInputMap' })

export type UpdateExperimentTemplateActionInputMap = z.infer<
  typeof UpdateExperimentTemplateActionInputMapSchema
>

export const UpdateExperimentTemplateLogConfigurationInputSchema = z
  .object({
    cloudWatchLogsConfiguration: z
      .intersection(
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        z
          .any()
          .meta({
            description: 'The configuration for experiment logging to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    s3Configuration: z
      .intersection(
        ExperimentTemplateS3LogConfigurationInputSchema,
        z.any().meta({ description: 'The configuration for experiment logging to Amazon S3.' }),
      )
      .exactOptional(),
    logSchemaVersion: z
      .intersection(LogSchemaVersionSchema, z.any().meta({ description: 'The schema version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration for experiment logging.' })
  .meta({ ref: 'UpdateExperimentTemplateLogConfigurationInput' })

export type UpdateExperimentTemplateLogConfigurationInput = z.infer<
  typeof UpdateExperimentTemplateLogConfigurationInputSchema
>

export const UpdateExperimentTemplateStopConditionInputListSchema = z
  .array(UpdateExperimentTemplateStopConditionInputSchema)
  .meta({ ref: 'UpdateExperimentTemplateStopConditionInputList' })

export type UpdateExperimentTemplateStopConditionInputList = z.infer<
  typeof UpdateExperimentTemplateStopConditionInputListSchema
>

export const UpdateExperimentTemplateTargetInputMapSchema = z
  .record(z.string(), UpdateExperimentTemplateTargetInputSchema)
  .meta({ ref: 'UpdateExperimentTemplateTargetInputMap' })

export type UpdateExperimentTemplateTargetInputMap = z.infer<
  typeof UpdateExperimentTemplateTargetInputMapSchema
>

export const UpdateExperimentTemplateRequestSchema = z
  .object({
    description: z
      .intersection(
        ExperimentTemplateDescriptionSchema,
        z.any().meta({ description: 'A description for the template.' }),
      )
      .exactOptional(),
    stopConditions: z
      .intersection(
        UpdateExperimentTemplateStopConditionInputListSchema,
        z.any().meta({ description: 'The stop conditions for the experiment.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        UpdateExperimentTemplateTargetInputMapSchema,
        z.any().meta({ description: 'The targets for the experiment.' }),
      )
      .exactOptional(),
    actions: z
      .intersection(
        UpdateExperimentTemplateActionInputMapSchema,
        z.any().meta({ description: 'The actions for the experiment.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          }),
      )
      .exactOptional(),
    logConfiguration: z
      .intersection(
        UpdateExperimentTemplateLogConfigurationInputSchema,
        z.any().meta({ description: 'The configuration for experiment logging.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateExperimentTemplateRequest' })

export type UpdateExperimentTemplateRequest = z.infer<typeof UpdateExperimentTemplateRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
