import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivatePipelineOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of ActivatePipeline.' })

export type ActivatePipelineOutput = z.infer<typeof ActivatePipelineOutputSchema>

export const IdSchema = z.string().min(1).max(1024)

export type Id = z.infer<typeof IdSchema>

export const FieldNameStringSchema = z.string().min(1).max(256)

export type FieldNameString = z.infer<typeof FieldNameStringSchema>

export const FieldStringValueSchema = z.string().min(0).max(10240)

export type FieldStringValue = z.infer<typeof FieldStringValueSchema>

export const ParameterValueSchema = z
  .object({
    id: z.intersection(
      FieldNameStringSchema,
      z.any().meta({ description: 'The ID of the parameter value.' }),
    ),
    stringValue: z.intersection(
      FieldStringValueSchema,
      z.any().meta({ description: 'The field value, expressed as a String.' }),
    ),
  })
  .meta({ description: 'A value or list of parameter values. ' })

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const ParameterValueListSchema = z.array(ParameterValueSchema)

export type ParameterValueList = z.infer<typeof ParameterValueListSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ActivatePipelineInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    parameterValues: z
      .intersection(
        ParameterValueListSchema,
        z
          .any()
          .meta({
            description: 'A list of parameter values to pass to the pipeline at activation.',
          }),
      )
      .exactOptional(),
    startTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time to resume the pipeline. By default, the pipeline resumes from the last completed execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for ActivatePipeline.' })

export type ActivatePipelineInput = z.infer<typeof ActivatePipelineInputSchema>

export const PipelineNotFoundExceptionSchema = z.any()

export type PipelineNotFoundException = z.infer<typeof PipelineNotFoundExceptionSchema>

export const PipelineDeletedExceptionSchema = z.any()

export type PipelineDeletedException = z.infer<typeof PipelineDeletedExceptionSchema>

export const InternalServiceErrorSchema = z.any()

export type InternalServiceError = z.infer<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const AddTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of AddTags.' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The key name of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        }),
    ),
    value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional value portion of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Tags are key/value pairs defined by a user and associated with a pipeline to control access. AWS Data Pipeline allows you to associate ten tags per pipeline. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(10)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to add, as key/value pairs.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for AddTags.' })

export type AddTagsInput = z.infer<typeof AddTagsInputSchema>

export const CreatePipelineOutputSchema = z
  .object({
    pipelineId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID that AWS Data Pipeline assigns the newly created pipeline. For example, <code>df-06372391ZG65EXAMPLE</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains the output of CreatePipeline.' })

export type CreatePipelineOutput = z.infer<typeof CreatePipelineOutputSchema>

export const StringSchema = z.string().min(0).max(1024)

export type String = z.infer<typeof StringSchema>

export const CreatePipelineInputSchema = z
  .object({
    name: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The name for the pipeline. You can use the same name for multiple pipelines associated with your AWS account, because AWS Data Pipeline assigns each pipeline a unique pipeline identifier.',
        }),
    ),
    uniqueId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            "A unique identifier. This identifier is not the same as the pipeline identifier assigned by AWS Data Pipeline. You are responsible for defining the format and ensuring the uniqueness of this identifier. You use this parameter to ensure idempotency during repeated calls to <code>CreatePipeline</code>. For example, if the first call to <code>CreatePipeline</code> does not succeed, you can pass in the same unique identifier and pipeline name combination on a subsequent call to <code>CreatePipeline</code>. <code>CreatePipeline</code> ensures that if a pipeline already exists with the same name and unique identifier, a new pipeline is not created. Instead, you'll receive the pipeline identifier from the previous attempt. The uniqueness of the name and unique identifier combination is scoped to the AWS account or IAM user credentials.",
        }),
    ),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description for the pipeline.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to associate with the pipeline at creation. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for CreatePipeline.' })

export type CreatePipelineInput = z.infer<typeof CreatePipelineInputSchema>

export const DeactivatePipelineOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of DeactivatePipeline.' })

export type DeactivatePipelineOutput = z.infer<typeof DeactivatePipelineOutputSchema>

export const CancelActiveSchema = z.boolean()

export type CancelActive = z.infer<typeof CancelActiveSchema>

export const DeactivatePipelineInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    cancelActive: z
      .intersection(
        CancelActiveSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to cancel any running objects. The default is true, which sets the state of any running objects to <code>CANCELED</code>. If this value is false, the pipeline is deactivated after all running objects finish.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DeactivatePipeline.' })

export type DeactivatePipelineInput = z.infer<typeof DeactivatePipelineInputSchema>

export const DeletePipelineInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
  })
  .meta({ description: 'Contains the parameters for DeletePipeline.' })

export type DeletePipelineInput = z.infer<typeof DeletePipelineInputSchema>

export const FieldSchema = z
  .object({
    key: z.intersection(
      FieldNameStringSchema,
      z.any().meta({ description: 'The field identifier.' }),
    ),
    stringValue: z
      .intersection(
        FieldStringValueSchema,
        z.any().meta({ description: 'The field value, expressed as a String.' }),
      )
      .exactOptional(),
    refValue: z
      .intersection(
        FieldNameStringSchema,
        z
          .any()
          .meta({ description: 'The field value, expressed as the identifier of another object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-value pair that describes a property of a pipeline object. The value is specified as either a string value (<code>StringValue</code>) or a reference to another object (<code>RefValue</code>) but not as both.',
  })

export type Field = z.infer<typeof FieldSchema>

export const FieldListSchema = z.array(FieldSchema)

export type FieldList = z.infer<typeof FieldListSchema>

export const PipelineObjectSchema = z
  .object({
    id: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the object.' })),
    name: z.intersection(IdSchema, z.any().meta({ description: 'The name of the object.' })),
    fields: z.intersection(
      FieldListSchema,
      z.any().meta({ description: 'Key-value pairs that define the properties of the object.' }),
    ),
  })
  .meta({
    description:
      'Contains information about a pipeline object. This can be a logical, physical, or physical attempt pipeline object. The complete set of components of a pipeline defines the pipeline.',
  })

export type PipelineObject = z.infer<typeof PipelineObjectSchema>

export const PipelineObjectListSchema = z.array(PipelineObjectSchema)

export type PipelineObjectList = z.infer<typeof PipelineObjectListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DescribeObjectsOutputSchema = z
  .object({
    pipelineObjects: z.intersection(
      PipelineObjectListSchema,
      z.any().meta({ description: 'An array of object definitions.' }),
    ),
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the next page of results. To view the next page of results, call <code>DescribeObjects</code> again with this marker value. If the value is null, there are no more results.',
          }),
      )
      .exactOptional(),
    hasMoreResults: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether there are more results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of DescribeObjects.' })

export type DescribeObjectsOutput = z.infer<typeof DescribeObjectsOutputSchema>

export const IdListSchema = z.array(IdSchema)

export type IdList = z.infer<typeof IdListSchema>

export const DescribeObjectsInputSchema = z
  .object({
    pipelineId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the pipeline that contains the object definitions.' }),
    ),
    objectIds: z.intersection(
      IdListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
        }),
    ),
    evaluateExpressions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
          }),
      )
      .exactOptional(),
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>DescribeObjects</code> with the marker value from the previous call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for DescribeObjects.' })

export type DescribeObjectsInput = z.infer<typeof DescribeObjectsInputSchema>

export const PipelineDescriptionSchema = z
  .object({
    pipelineId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The pipeline identifier that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
        }),
    ),
    name: z.intersection(IdSchema, z.any().meta({ description: 'The name of the pipeline.' })),
    fields: z.intersection(
      FieldListSchema,
      z
        .any()
        .meta({
          description:
            'A list of read-only fields that contain metadata about the pipeline: @userId, @accountId, and @pipelineState.',
        }),
    ),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'Description of the pipeline.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tags to associated with a pipeline. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains pipeline metadata.' })

export type PipelineDescription = z.infer<typeof PipelineDescriptionSchema>

export const PipelineDescriptionListSchema = z.array(PipelineDescriptionSchema)

export type PipelineDescriptionList = z.infer<typeof PipelineDescriptionListSchema>

export const DescribePipelinesOutputSchema = z
  .object({
    pipelineDescriptionList: z.intersection(
      PipelineDescriptionListSchema,
      z.any().meta({ description: 'An array of descriptions for the specified pipelines.' }),
    ),
  })
  .meta({ description: 'Contains the output of DescribePipelines.' })

export type DescribePipelinesOutput = z.infer<typeof DescribePipelinesOutputSchema>

export const DescribePipelinesInputSchema = z
  .object({
    pipelineIds: z.intersection(
      IdListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the pipelines to describe. You can pass as many as 25 identifiers in a single call. To obtain pipeline IDs, call <a>ListPipelines</a>.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for DescribePipelines.' })

export type DescribePipelinesInput = z.infer<typeof DescribePipelinesInputSchema>

export const LongStringSchema = z.string().min(0).max(20971520)

export type LongString = z.infer<typeof LongStringSchema>

export const EvaluateExpressionOutputSchema = z
  .object({
    evaluatedExpression: z.intersection(
      LongStringSchema,
      z.any().meta({ description: 'The evaluated expression.' }),
    ),
  })
  .meta({ description: 'Contains the output of EvaluateExpression.' })

export type EvaluateExpressionOutput = z.infer<typeof EvaluateExpressionOutputSchema>

export const EvaluateExpressionInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    objectId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the object.' })),
    expression: z.intersection(
      LongStringSchema,
      z.any().meta({ description: 'The expression to evaluate.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for EvaluateExpression.' })

export type EvaluateExpressionInput = z.infer<typeof EvaluateExpressionInputSchema>

export const TaskNotFoundExceptionSchema = z.any()

export type TaskNotFoundException = z.infer<typeof TaskNotFoundExceptionSchema>

export const AttributeNameStringSchema = z.string().min(1).max(256)

export type AttributeNameString = z.infer<typeof AttributeNameStringSchema>

export const AttributeValueStringSchema = z.string().min(0).max(10240)

export type AttributeValueString = z.infer<typeof AttributeValueStringSchema>

export const ParameterAttributeSchema = z
  .object({
    key: z.intersection(
      AttributeNameStringSchema,
      z.any().meta({ description: 'The field identifier.' }),
    ),
    stringValue: z.intersection(
      AttributeValueStringSchema,
      z.any().meta({ description: 'The field value, expressed as a String.' }),
    ),
  })
  .meta({ description: 'The attributes allowed or specified with a parameter object.' })

export type ParameterAttribute = z.infer<typeof ParameterAttributeSchema>

export const ParameterAttributeListSchema = z.array(ParameterAttributeSchema)

export type ParameterAttributeList = z.infer<typeof ParameterAttributeListSchema>

export const ParameterObjectSchema = z
  .object({
    id: z.intersection(
      FieldNameStringSchema,
      z.any().meta({ description: 'The ID of the parameter object. ' }),
    ),
    attributes: z.intersection(
      ParameterAttributeListSchema,
      z.any().meta({ description: 'The attributes of the parameter object.' }),
    ),
  })
  .meta({ description: 'Contains information about a parameter object.' })

export type ParameterObject = z.infer<typeof ParameterObjectSchema>

export const ParameterObjectListSchema = z.array(ParameterObjectSchema)

export type ParameterObjectList = z.infer<typeof ParameterObjectListSchema>

export const GetPipelineDefinitionOutputSchema = z
  .object({
    pipelineObjects: z
      .intersection(
        PipelineObjectListSchema,
        z.any().meta({ description: 'The objects defined in the pipeline.' }),
      )
      .exactOptional(),
    parameterObjects: z
      .intersection(
        ParameterObjectListSchema,
        z.any().meta({ description: 'The parameter objects used in the pipeline definition.' }),
      )
      .exactOptional(),
    parameterValues: z
      .intersection(
        ParameterValueListSchema,
        z.any().meta({ description: 'The parameter values used in the pipeline definition.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of GetPipelineDefinition.' })

export type GetPipelineDefinitionOutput = z.infer<typeof GetPipelineDefinitionOutputSchema>

export const GetPipelineDefinitionInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the pipeline definition to retrieve. Set this parameter to <code>latest</code> (default) to use the last definition saved to the pipeline or <code>active</code> to use the last definition that was activated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for GetPipelineDefinition.' })

export type GetPipelineDefinitionInput = z.infer<typeof GetPipelineDefinitionInputSchema>

export const PipelineIdNameSchema = z
  .object({
    id: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pipeline that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(IdSchema, z.any().meta({ description: 'The name of the pipeline.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the name and identifier of a pipeline.' })

export type PipelineIdName = z.infer<typeof PipelineIdNameSchema>

export const PipelineListSchema = z.array(PipelineIdNameSchema)

export type PipelineList = z.infer<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = z
  .object({
    pipelineIdList: z.intersection(
      PipelineListSchema,
      z
        .any()
        .meta({
          description:
            'The pipeline identifiers. If you require additional information about the pipelines, you can use these identifiers to call <a>DescribePipelines</a> and <a>GetPipelineDefinition</a>.',
        }),
    ),
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the next page of results. To view the next page of results, call <code>ListPipelinesOutput</code> again with this marker value. If the value is null, there are no more results.',
          }),
      )
      .exactOptional(),
    hasMoreResults: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether there are more results that can be obtained by a subsequent call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of ListPipelines.' })

export type ListPipelinesOutput = z.infer<typeof ListPipelinesOutputSchema>

export const ListPipelinesInputSchema = z
  .object({
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>ListPipelines</code> with the marker value from the previous call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for ListPipelines.' })

export type ListPipelinesInput = z.infer<typeof ListPipelinesInputSchema>

export const TaskIdSchema = z.string().min(1).max(2048)

export type TaskId = z.infer<typeof TaskIdSchema>

export const PipelineObjectMapSchema = z.record(z.string(), PipelineObjectSchema)

export type PipelineObjectMap = z.infer<typeof PipelineObjectMapSchema>

export const TaskObjectSchema = z
  .object({
    taskId: z
      .intersection(
        TaskIdSchema,
        z
          .any()
          .meta({
            description:
              'An internal identifier for the task. This ID is passed to the <a>SetTaskStatus</a> and <a>ReportTaskProgress</a> actions.',
          }),
      )
      .exactOptional(),
    pipelineId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the pipeline that provided the task.' }),
      )
      .exactOptional(),
    attemptId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the pipeline task attempt object. AWS Data Pipeline uses this value to track how many times a task is attempted.',
          }),
      )
      .exactOptional(),
    objects: z
      .intersection(
        PipelineObjectMapSchema,
        z
          .any()
          .meta({
            description:
              'Connection information for the location where the task runner will publish the output of the task.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about a pipeline task that is assigned to a task runner.',
  })

export type TaskObject = z.infer<typeof TaskObjectSchema>

export const PollForTaskOutputSchema = z
  .object({
    taskObject: z
      .intersection(
        TaskObjectSchema,
        z
          .any()
          .meta({
            description:
              'The information needed to complete the task that is being assigned to the task runner. One of the fields returned in this object is <code>taskId</code>, which contains an identifier for the task being assigned. The calling task runner uses <code>taskId</code> in subsequent calls to <a>ReportTaskProgress</a> and <a>SetTaskStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of PollForTask.' })

export type PollForTaskOutput = z.infer<typeof PollForTaskOutputSchema>

export const InstanceIdentitySchema = z
  .object({
    document: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A description of an EC2 instance that is generated when the instance is launched and exposed to the instance via the instance metadata service in the form of a JSON representation of an object.',
          }),
      )
      .exactOptional(),
    signature: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A signature which can be used to verify the accuracy and authenticity of the information provided in the instance identity document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p><p>Identity information for the EC2 instance that is hosting the task runner. You can get this value by calling a metadata URI from the EC2 instance. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.</p></p>',
  })

export type InstanceIdentity = z.infer<typeof InstanceIdentitySchema>

export const PollForTaskInputSchema = z
  .object({
    workerGroup: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code> in the call to <code>PollForTask</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
        }),
    ),
    hostname: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The public DNS name of the calling task runner.' }),
      )
      .exactOptional(),
    instanceIdentity: z
      .intersection(
        InstanceIdentitySchema,
        z
          .any()
          .meta({
            description:
              'Identity information for the EC2 instance that is hosting the task runner. You can get this value from the instance using <code>http://169.254.169.254/latest/meta-data/instance-id</code>. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for PollForTask.' })

export type PollForTaskInput = z.infer<typeof PollForTaskInputSchema>

export const ValidationMessageSchema = z.string().min(0).max(10000)

export type ValidationMessage = z.infer<typeof ValidationMessageSchema>

export const ValidationMessagesSchema = z.array(ValidationMessageSchema)

export type ValidationMessages = z.infer<typeof ValidationMessagesSchema>

export const ValidationErrorSchema = z
  .object({
    id: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the object that contains the validation error.',
          }),
      )
      .exactOptional(),
    errors: z
      .intersection(
        ValidationMessagesSchema,
        z.any().meta({ description: 'A description of the validation error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a validation error. Validation errors prevent pipeline activation. The set of validation errors that can be returned are defined by AWS Data Pipeline.',
  })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = z.array(ValidationErrorSchema)

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const ValidationWarningSchema = z
  .object({
    id: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the object that contains the validation warning.',
          }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        ValidationMessagesSchema,
        z.any().meta({ description: 'A description of the validation warning.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a validation warning. Validation warnings do not prevent pipeline activation. The set of validation warnings that can be returned are defined by AWS Data Pipeline.',
  })

export type ValidationWarning = z.infer<typeof ValidationWarningSchema>

export const ValidationWarningsSchema = z.array(ValidationWarningSchema)

export type ValidationWarnings = z.infer<typeof ValidationWarningsSchema>

export const PutPipelineDefinitionOutputSchema = z
  .object({
    validationErrors: z
      .intersection(
        ValidationErrorsSchema,
        z
          .any()
          .meta({
            description:
              'The validation errors that are associated with the objects defined in <code>pipelineObjects</code>.',
          }),
      )
      .exactOptional(),
    validationWarnings: z
      .intersection(
        ValidationWarningsSchema,
        z
          .any()
          .meta({
            description:
              'The validation warnings that are associated with the objects defined in <code>pipelineObjects</code>.',
          }),
      )
      .exactOptional(),
    errored: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether there were validation errors, and the pipeline definition is stored but cannot be activated until you correct the pipeline and call <code>PutPipelineDefinition</code> to commit the corrected pipeline.',
        }),
    ),
  })
  .meta({ description: 'Contains the output of PutPipelineDefinition.' })

export type PutPipelineDefinitionOutput = z.infer<typeof PutPipelineDefinitionOutputSchema>

export const PutPipelineDefinitionInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    pipelineObjects: z.intersection(
      PipelineObjectListSchema,
      z
        .any()
        .meta({
          description:
            'The objects that define the pipeline. These objects overwrite the existing pipeline definition.',
        }),
    ),
    parameterObjects: z
      .intersection(
        ParameterObjectListSchema,
        z.any().meta({ description: 'The parameter objects used with the pipeline.' }),
      )
      .exactOptional(),
    parameterValues: z
      .intersection(
        ParameterValueListSchema,
        z.any().meta({ description: 'The parameter values used with the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for PutPipelineDefinition.' })

export type PutPipelineDefinitionInput = z.infer<typeof PutPipelineDefinitionInputSchema>

export const QueryObjectsOutputSchema = z
  .object({
    ids: z
      .intersection(
        IdListSchema,
        z.any().meta({ description: 'The identifiers that match the query selectors.' }),
      )
      .exactOptional(),
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the next page of results. To view the next page of results, call <code>QueryObjects</code> again with this marker value. If the value is null, there are no more results.',
          }),
      )
      .exactOptional(),
    hasMoreResults: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether there are more results that can be obtained by a subsequent call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of QueryObjects.' })

export type QueryObjectsOutput = z.infer<typeof QueryObjectsOutputSchema>

export const OperatorTypeSchema = z.enum(['EQ', 'REF_EQ', 'LE', 'GE', 'BETWEEN'])

export type OperatorType = z.infer<typeof OperatorTypeSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const OperatorSchema = z
  .object({
    type: z
      .intersection(
        OperatorTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The logical operation to be performed: equal (<code>EQ</code>), equal reference (<code>REF_EQ</code>), less than or equal (<code>LE</code>), greater than or equal (<code>GE</code>), or between (<code>BETWEEN</code>). Equal reference (<code>REF_EQ</code>) can be used only with reference fields. The other comparison types can be used only with String fields. The comparison types you can use apply only to certain object fields, as detailed below. </p> <p> The comparison operators EQ and REF_EQ act on the following fields: </p> <ul> <li>name</li> <li>@sphere</li> <li>parent</li> <li>@componentParent</li> <li>@instanceParent</li> <li>@status</li> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p> The comparison operators <code>GE</code>, <code>LE</code>, and <code>BETWEEN</code> act on the following fields: </p> <ul> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p>Note that fields beginning with the at sign (@) are read-only and set by the web service. When you name fields, you should choose names containing only alpha-numeric values, as symbols may be reserved by AWS Data Pipeline. User-defined fields that you add to a pipeline should prefix their name with the string "my".</p>',
          }),
      )
      .exactOptional(),
    values: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: 'The value that the actual field value will be compared with.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a logical operation for comparing the value of a field with a specified value.',
  })

export type Operator = z.infer<typeof OperatorSchema>

export const SelectorSchema = z
  .object({
    fieldName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the field that the operator will be applied to. The field name is the "key" portion of the field definition in the pipeline definition syntax that is used by the AWS Data Pipeline API. If the field is not set on the object, the condition fails.',
          }),
      )
      .exactOptional(),
    operator: OperatorSchema.exactOptional(),
  })
  .meta({
    description:
      'A comparision that is used to determine whether a query should return this object.',
  })

export type Selector = z.infer<typeof SelectorSchema>

export const SelectorListSchema = z
  .array(SelectorSchema)
  .meta({ description: 'The list of Selectors that define queries on individual fields.' })

export type SelectorList = z.infer<typeof SelectorListSchema>

export const QuerySchema = z
  .object({
    selectors: z
      .intersection(
        SelectorListSchema,
        z
          .any()
          .meta({
            description:
              'List of selectors that define the query. An object must satisfy all of the selectors to match the query.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the query to run against an object.' })

export type Query = z.infer<typeof QuerySchema>

export const IntSchema = z.int()

export type Int = z.infer<typeof IntSchema>

export const QueryObjectsInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    query: z
      .intersection(
        QuerySchema,
        z
          .any()
          .meta({
            description:
              'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
          }),
      )
      .exactOptional(),
    sphere: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
        }),
    ),
    marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>QueryObjects</code> with the marker value from the previous call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    limit: z
      .intersection(
        IntSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of object names that <code>QueryObjects</code> will return in a single call. The default value is 100. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for QueryObjects.' })

export type QueryObjectsInput = z.infer<typeof QueryObjectsInputSchema>

export const RemoveTagsOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of RemoveTags.' })

export type RemoveTagsOutput = z.infer<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    tagKeys: z.intersection(
      StringListSchema,
      z.any().meta({ description: 'The keys of the tags to remove.' }),
    ),
  })
  .meta({ description: 'Contains the parameters for RemoveTags.' })

export type RemoveTagsInput = z.infer<typeof RemoveTagsInputSchema>

export const ReportTaskProgressOutputSchema = z
  .object({
    canceled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If true, the calling task runner should cancel processing of the task. The task runner does not need to call <a>SetTaskStatus</a> for canceled tasks.',
        }),
    ),
  })
  .meta({ description: 'Contains the output of ReportTaskProgress.' })

export type ReportTaskProgressOutput = z.infer<typeof ReportTaskProgressOutputSchema>

export const ReportTaskProgressInputSchema = z
  .object({
    taskId: z.intersection(
      TaskIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
        }),
    ),
    fields: z
      .intersection(
        FieldListSchema,
        z
          .any()
          .meta({
            description:
              'Key-value pairs that define the properties of the ReportTaskProgressInput object.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for ReportTaskProgress.' })

export type ReportTaskProgressInput = z.infer<typeof ReportTaskProgressInputSchema>

export const ReportTaskRunnerHeartbeatOutputSchema = z
  .object({
    terminate: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Indicates whether the calling task runner should terminate.' }),
    ),
  })
  .meta({ description: 'Contains the output of ReportTaskRunnerHeartbeat.' })

export type ReportTaskRunnerHeartbeatOutput = z.infer<typeof ReportTaskRunnerHeartbeatOutputSchema>

export const ReportTaskRunnerHeartbeatInputSchema = z
  .object({
    taskrunnerId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the task runner. This value should be unique across your AWS account. In the case of AWS Data Pipeline Task Runner launched on a resource managed by AWS Data Pipeline, the web service provides a unique identifier when it launches the application. If you have written a custom task runner, you should assign a unique identifier for the task runner.',
        }),
    ),
    workerGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
          }),
      )
      .exactOptional(),
    hostname: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The public DNS name of the task runner.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for ReportTaskRunnerHeartbeat.' })

export type ReportTaskRunnerHeartbeatInput = z.infer<typeof ReportTaskRunnerHeartbeatInputSchema>

export const SetStatusInputSchema = z
  .object({
    pipelineId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the pipeline that contains the objects.' }),
    ),
    objectIds: z.intersection(
      IdListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the objects. The corresponding objects can be either physical or components, but not a mix of both types.',
        }),
    ),
    status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The status to be set on all the objects specified in <code>objectIds</code>. For components, use <code>PAUSE</code> or <code>RESUME</code>. For instances, use <code>TRY_CANCEL</code>, <code>RERUN</code>, or <code>MARK_FINISHED</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains the parameters for SetStatus.' })

export type SetStatusInput = z.infer<typeof SetStatusInputSchema>

export const SetTaskStatusOutputSchema = z
  .object({})
  .meta({ description: 'Contains the output of SetTaskStatus.' })

export type SetTaskStatusOutput = z.infer<typeof SetTaskStatusOutputSchema>

export const TaskStatusSchema = z.enum(['FINISHED', 'FAILED', 'FALSE'])

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const SetTaskStatusInputSchema = z
  .object({
    taskId: z.intersection(
      TaskIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
        }),
    ),
    taskStatus: z.intersection(
      TaskStatusSchema,
      z
        .any()
        .meta({
          description:
            'If <code>FINISHED</code>, the task successfully completed. If <code>FAILED</code>, the task ended unsuccessfully. Preconditions use false.',
        }),
    ),
    errorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If an error occurred during the task, this value specifies the error code. This value is set on the physical attempt object. It is used to display error information to the user. It should not start with string "Service_" which is reserved by the system.',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'If an error occurred during the task, this value specifies a text description of the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
          }),
      )
      .exactOptional(),
    errorStackTrace: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If an error occurred during the task, this value specifies the stack trace associated with the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for SetTaskStatus.' })

export type SetTaskStatusInput = z.infer<typeof SetTaskStatusInputSchema>

export const ValidatePipelineDefinitionOutputSchema = z
  .object({
    validationErrors: z
      .intersection(
        ValidationErrorsSchema,
        z.any().meta({ description: 'Any validation errors that were found.' }),
      )
      .exactOptional(),
    validationWarnings: z
      .intersection(
        ValidationWarningsSchema,
        z.any().meta({ description: 'Any validation warnings that were found.' }),
      )
      .exactOptional(),
    errored: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Indicates whether there were validation errors.' }),
    ),
  })
  .meta({ description: 'Contains the output of ValidatePipelineDefinition.' })

export type ValidatePipelineDefinitionOutput = z.infer<
  typeof ValidatePipelineDefinitionOutputSchema
>

export const ValidatePipelineDefinitionInputSchema = z
  .object({
    pipelineId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the pipeline.' })),
    pipelineObjects: z.intersection(
      PipelineObjectListSchema,
      z
        .any()
        .meta({
          description:
            'The objects that define the pipeline changes to validate against the pipeline.',
        }),
    ),
    parameterObjects: z
      .intersection(
        ParameterObjectListSchema,
        z.any().meta({ description: 'The parameter objects used with the pipeline.' }),
      )
      .exactOptional(),
    parameterValues: z
      .intersection(
        ParameterValueListSchema,
        z.any().meta({ description: 'The parameter values used with the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the parameters for ValidatePipelineDefinition.' })

export type ValidatePipelineDefinitionInput = z.infer<typeof ValidatePipelineDefinitionInputSchema>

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

export const postXAmzTargetDataPipelineActivatePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.ActivatePipeline'),
  }),
  json: ActivatePipelineInputSchema,
  response: ActivatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineAddTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetDataPipelineCreatePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.CreatePipeline'),
  }),
  json: CreatePipelineInputSchema,
  response: CreatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineDeactivatePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.DeactivatePipeline'),
  }),
  json: DeactivatePipelineInputSchema,
  response: DeactivatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineDeletePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.DeletePipeline'),
  }),
  json: DeletePipelineInputSchema,
})

export const postXAmzTargetDataPipelineDescribeObjectsHandler = defineHandler({
  query: z.object({ marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.DescribeObjects'),
  }),
  json: DescribeObjectsInputSchema,
  response: DescribeObjectsOutputSchema,
})

export const postXAmzTargetDataPipelineDescribePipelinesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.DescribePipelines'),
  }),
  json: DescribePipelinesInputSchema,
  response: DescribePipelinesOutputSchema,
})

export const postXAmzTargetDataPipelineEvaluateExpressionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.EvaluateExpression'),
  }),
  json: EvaluateExpressionInputSchema,
  response: EvaluateExpressionOutputSchema,
})

export const postXAmzTargetDataPipelineGetPipelineDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.GetPipelineDefinition'),
  }),
  json: GetPipelineDefinitionInputSchema,
  response: GetPipelineDefinitionOutputSchema,
})

export const postXAmzTargetDataPipelineListPipelinesHandler = defineHandler({
  query: z.object({ marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.ListPipelines'),
  }),
  json: ListPipelinesInputSchema,
  response: ListPipelinesOutputSchema,
})

export const postXAmzTargetDataPipelinePollForTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.PollForTask'),
  }),
  json: PollForTaskInputSchema,
  response: PollForTaskOutputSchema,
})

export const postXAmzTargetDataPipelinePutPipelineDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.PutPipelineDefinition'),
  }),
  json: PutPipelineDefinitionInputSchema,
  response: PutPipelineDefinitionOutputSchema,
})

export const postXAmzTargetDataPipelineQueryObjectsHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.QueryObjects'),
  }),
  json: QueryObjectsInputSchema,
  response: QueryObjectsOutputSchema,
})

export const postXAmzTargetDataPipelineRemoveTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.RemoveTags'),
  }),
  json: RemoveTagsInputSchema,
  response: RemoveTagsOutputSchema,
})

export const postXAmzTargetDataPipelineReportTaskProgressHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.ReportTaskProgress'),
  }),
  json: ReportTaskProgressInputSchema,
  response: ReportTaskProgressOutputSchema,
})

export const postXAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.ReportTaskRunnerHeartbeat'),
  }),
  json: ReportTaskRunnerHeartbeatInputSchema,
  response: ReportTaskRunnerHeartbeatOutputSchema,
})

export const postXAmzTargetDataPipelineSetStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.SetStatus'),
  }),
  json: SetStatusInputSchema,
})

export const postXAmzTargetDataPipelineSetTaskStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.SetTaskStatus'),
  }),
  json: SetTaskStatusInputSchema,
  response: SetTaskStatusOutputSchema,
})

export const postXAmzTargetDataPipelineValidatePipelineDefinitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DataPipeline.ValidatePipelineDefinition'),
  }),
  json: ValidatePipelineDefinitionInputSchema,
  response: ValidatePipelineDefinitionOutputSchema,
})
