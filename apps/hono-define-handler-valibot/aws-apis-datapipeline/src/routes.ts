import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivatePipelineOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of ActivatePipeline.'),
)

export type ActivatePipelineOutput = v.InferOutput<typeof ActivatePipelineOutputSchema>

export const IdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Id = v.InferOutput<typeof IdSchema>

export const FieldNameStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type FieldNameString = v.InferOutput<typeof FieldNameStringSchema>

export const FieldStringValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10240))

export type FieldStringValue = v.InferOutput<typeof FieldStringValueSchema>

export const ParameterValueSchema = v.pipe(
  v.object({
    id: v.intersect([
      FieldNameStringSchema,
      v.pipe(v.any(), v.description('The ID of the parameter value.')),
    ]),
    stringValue: v.intersect([
      FieldStringValueSchema,
      v.pipe(v.any(), v.description('The field value, expressed as a String.')),
    ]),
  }),
  v.description('A value or list of parameter values. '),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ParameterValueListSchema = v.array(ParameterValueSchema)

export type ParameterValueList = v.InferOutput<typeof ParameterValueListSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ActivatePipelineInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    parameterValues: v.optional(
      v.intersect([
        ParameterValueListSchema,
        v.pipe(
          v.any(),
          v.description('A list of parameter values to pass to the pipeline at activation.'),
        ),
      ]),
    ),
    startTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time to resume the pipeline. By default, the pipeline resumes from the last completed execution.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for ActivatePipeline.'),
)

export type ActivatePipelineInput = v.InferOutput<typeof ActivatePipelineInputSchema>

export const PipelineNotFoundExceptionSchema = v.any()

export type PipelineNotFoundException = v.InferOutput<typeof PipelineNotFoundExceptionSchema>

export const PipelineDeletedExceptionSchema = v.any()

export type PipelineDeletedException = v.InferOutput<typeof PipelineDeletedExceptionSchema>

export const InternalServiceErrorSchema = v.any()

export type InternalServiceError = v.InferOutput<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const AddTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of AddTags.'),
)

export type AddTagsOutput = v.InferOutput<typeof AddTagsOutputSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The key name of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        ),
      ),
    ]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional value portion of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Tags are key/value pairs defined by a user and associated with a pipeline to control access. AWS Data Pipeline allows you to associate ten tags per pipeline. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(10))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to add, as key/value pairs.')),
    ]),
  }),
  v.description('Contains the parameters for AddTags.'),
)

export type AddTagsInput = v.InferOutput<typeof AddTagsInputSchema>

export const CreatePipelineOutputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID that AWS Data Pipeline assigns the newly created pipeline. For example, <code>df-06372391ZG65EXAMPLE</code>.',
        ),
      ),
    ]),
  }),
  v.description('Contains the output of CreatePipeline.'),
)

export type CreatePipelineOutput = v.InferOutput<typeof CreatePipelineOutputSchema>

export const StringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type String = v.InferOutput<typeof StringSchema>

export const CreatePipelineInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name for the pipeline. You can use the same name for multiple pipelines associated with your AWS account, because AWS Data Pipeline assigns each pipeline a unique pipeline identifier.',
        ),
      ),
    ]),
    uniqueId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier. This identifier is not the same as the pipeline identifier assigned by AWS Data Pipeline. You are responsible for defining the format and ensuring the uniqueness of this identifier. You use this parameter to ensure idempotency during repeated calls to <code>CreatePipeline</code>. For example, if the first call to <code>CreatePipeline</code> does not succeed, you can pass in the same unique identifier and pipeline name combination on a subsequent call to <code>CreatePipeline</code>. <code>CreatePipeline</code> ensures that if a pipeline already exists with the same name and unique identifier, a new pipeline is not created. Instead, you'll receive the pipeline identifier from the previous attempt. The uniqueness of the name and unique identifier combination is scoped to the AWS account or IAM user credentials.",
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description for the pipeline.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to associate with the pipeline at creation. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for CreatePipeline.'),
)

export type CreatePipelineInput = v.InferOutput<typeof CreatePipelineInputSchema>

export const DeactivatePipelineOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of DeactivatePipeline.'),
)

export type DeactivatePipelineOutput = v.InferOutput<typeof DeactivatePipelineOutputSchema>

export const CancelActiveSchema = v.boolean()

export type CancelActive = v.InferOutput<typeof CancelActiveSchema>

export const DeactivatePipelineInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    cancelActive: v.optional(
      v.intersect([
        CancelActiveSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to cancel any running objects. The default is true, which sets the state of any running objects to <code>CANCELED</code>. If this value is false, the pipeline is deactivated after all running objects finish.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for DeactivatePipeline.'),
)

export type DeactivatePipelineInput = v.InferOutput<typeof DeactivatePipelineInputSchema>

export const DeletePipelineInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
  }),
  v.description('Contains the parameters for DeletePipeline.'),
)

export type DeletePipelineInput = v.InferOutput<typeof DeletePipelineInputSchema>

export const FieldSchema = v.pipe(
  v.object({
    key: v.intersect([
      FieldNameStringSchema,
      v.pipe(v.any(), v.description('The field identifier.')),
    ]),
    stringValue: v.optional(
      v.intersect([
        FieldStringValueSchema,
        v.pipe(v.any(), v.description('The field value, expressed as a String.')),
      ]),
    ),
    refValue: v.optional(
      v.intersect([
        FieldNameStringSchema,
        v.pipe(
          v.any(),
          v.description('The field value, expressed as the identifier of another object.'),
        ),
      ]),
    ),
  }),
  v.description(
    'A key-value pair that describes a property of a pipeline object. The value is specified as either a string value (<code>StringValue</code>) or a reference to another object (<code>RefValue</code>) but not as both.',
  ),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldListSchema = v.array(FieldSchema)

export type FieldList = v.InferOutput<typeof FieldListSchema>

export const PipelineObjectSchema = v.pipe(
  v.object({
    id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the object.'))]),
    name: v.intersect([IdSchema, v.pipe(v.any(), v.description('The name of the object.'))]),
    fields: v.intersect([
      FieldListSchema,
      v.pipe(v.any(), v.description('Key-value pairs that define the properties of the object.')),
    ]),
  }),
  v.description(
    'Contains information about a pipeline object. This can be a logical, physical, or physical attempt pipeline object. The complete set of components of a pipeline defines the pipeline.',
  ),
)

export type PipelineObject = v.InferOutput<typeof PipelineObjectSchema>

export const PipelineObjectListSchema = v.array(PipelineObjectSchema)

export type PipelineObjectList = v.InferOutput<typeof PipelineObjectListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DescribeObjectsOutputSchema = v.pipe(
  v.object({
    pipelineObjects: v.intersect([
      PipelineObjectListSchema,
      v.pipe(v.any(), v.description('An array of object definitions.')),
    ]),
    marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the next page of results. To view the next page of results, call <code>DescribeObjects</code> again with this marker value. If the value is null, there are no more results.',
          ),
        ),
      ]),
    ),
    hasMoreResults: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether there are more results to return.')),
      ]),
    ),
  }),
  v.description('Contains the output of DescribeObjects.'),
)

export type DescribeObjectsOutput = v.InferOutput<typeof DescribeObjectsOutputSchema>

export const IdListSchema = v.array(IdSchema)

export type IdList = v.InferOutput<typeof IdListSchema>

export const DescribeObjectsInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the pipeline that contains the object definitions.'),
      ),
    ]),
    objectIds: v.intersect([
      IdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
        ),
      ),
    ]),
    evaluateExpressions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
          ),
        ),
      ]),
    ),
    marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>DescribeObjects</code> with the marker value from the previous call to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for DescribeObjects.'),
)

export type DescribeObjectsInput = v.InferOutput<typeof DescribeObjectsInputSchema>

export const PipelineDescriptionSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pipeline identifier that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
        ),
      ),
    ]),
    name: v.intersect([IdSchema, v.pipe(v.any(), v.description('The name of the pipeline.'))]),
    fields: v.intersect([
      FieldListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of read-only fields that contain metadata about the pipeline: @userId, @accountId, and @pipelineState.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Description of the pipeline.'))]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to associated with a pipeline. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains pipeline metadata.'),
)

export type PipelineDescription = v.InferOutput<typeof PipelineDescriptionSchema>

export const PipelineDescriptionListSchema = v.array(PipelineDescriptionSchema)

export type PipelineDescriptionList = v.InferOutput<typeof PipelineDescriptionListSchema>

export const DescribePipelinesOutputSchema = v.pipe(
  v.object({
    pipelineDescriptionList: v.intersect([
      PipelineDescriptionListSchema,
      v.pipe(v.any(), v.description('An array of descriptions for the specified pipelines.')),
    ]),
  }),
  v.description('Contains the output of DescribePipelines.'),
)

export type DescribePipelinesOutput = v.InferOutput<typeof DescribePipelinesOutputSchema>

export const DescribePipelinesInputSchema = v.pipe(
  v.object({
    pipelineIds: v.intersect([
      IdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of the pipelines to describe. You can pass as many as 25 identifiers in a single call. To obtain pipeline IDs, call <a>ListPipelines</a>.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for DescribePipelines.'),
)

export type DescribePipelinesInput = v.InferOutput<typeof DescribePipelinesInputSchema>

export const LongStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20971520))

export type LongString = v.InferOutput<typeof LongStringSchema>

export const EvaluateExpressionOutputSchema = v.pipe(
  v.object({
    evaluatedExpression: v.intersect([
      LongStringSchema,
      v.pipe(v.any(), v.description('The evaluated expression.')),
    ]),
  }),
  v.description('Contains the output of EvaluateExpression.'),
)

export type EvaluateExpressionOutput = v.InferOutput<typeof EvaluateExpressionOutputSchema>

export const EvaluateExpressionInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    objectId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the object.'))]),
    expression: v.intersect([
      LongStringSchema,
      v.pipe(v.any(), v.description('The expression to evaluate.')),
    ]),
  }),
  v.description('Contains the parameters for EvaluateExpression.'),
)

export type EvaluateExpressionInput = v.InferOutput<typeof EvaluateExpressionInputSchema>

export const TaskNotFoundExceptionSchema = v.any()

export type TaskNotFoundException = v.InferOutput<typeof TaskNotFoundExceptionSchema>

export const AttributeNameStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AttributeNameString = v.InferOutput<typeof AttributeNameStringSchema>

export const AttributeValueStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(10240),
)

export type AttributeValueString = v.InferOutput<typeof AttributeValueStringSchema>

export const ParameterAttributeSchema = v.pipe(
  v.object({
    key: v.intersect([
      AttributeNameStringSchema,
      v.pipe(v.any(), v.description('The field identifier.')),
    ]),
    stringValue: v.intersect([
      AttributeValueStringSchema,
      v.pipe(v.any(), v.description('The field value, expressed as a String.')),
    ]),
  }),
  v.description('The attributes allowed or specified with a parameter object.'),
)

export type ParameterAttribute = v.InferOutput<typeof ParameterAttributeSchema>

export const ParameterAttributeListSchema = v.array(ParameterAttributeSchema)

export type ParameterAttributeList = v.InferOutput<typeof ParameterAttributeListSchema>

export const ParameterObjectSchema = v.pipe(
  v.object({
    id: v.intersect([
      FieldNameStringSchema,
      v.pipe(v.any(), v.description('The ID of the parameter object. ')),
    ]),
    attributes: v.intersect([
      ParameterAttributeListSchema,
      v.pipe(v.any(), v.description('The attributes of the parameter object.')),
    ]),
  }),
  v.description('Contains information about a parameter object.'),
)

export type ParameterObject = v.InferOutput<typeof ParameterObjectSchema>

export const ParameterObjectListSchema = v.array(ParameterObjectSchema)

export type ParameterObjectList = v.InferOutput<typeof ParameterObjectListSchema>

export const GetPipelineDefinitionOutputSchema = v.pipe(
  v.partial(
    v.object({
      pipelineObjects: v.intersect([
        PipelineObjectListSchema,
        v.pipe(v.any(), v.description('The objects defined in the pipeline.')),
      ]),
      parameterObjects: v.intersect([
        ParameterObjectListSchema,
        v.pipe(v.any(), v.description('The parameter objects used in the pipeline definition.')),
      ]),
      parameterValues: v.intersect([
        ParameterValueListSchema,
        v.pipe(v.any(), v.description('The parameter values used in the pipeline definition.')),
      ]),
    }),
  ),
  v.description('Contains the output of GetPipelineDefinition.'),
)

export type GetPipelineDefinitionOutput = v.InferOutput<typeof GetPipelineDefinitionOutputSchema>

export const GetPipelineDefinitionInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the pipeline definition to retrieve. Set this parameter to <code>latest</code> (default) to use the last definition saved to the pipeline or <code>active</code> to use the last definition that was activated.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for GetPipelineDefinition.'),
)

export type GetPipelineDefinitionInput = v.InferOutput<typeof GetPipelineDefinitionInputSchema>

export const PipelineIdNameSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pipeline that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
          ),
        ),
      ]),
      name: v.intersect([IdSchema, v.pipe(v.any(), v.description('The name of the pipeline.'))]),
    }),
  ),
  v.description('Contains the name and identifier of a pipeline.'),
)

export type PipelineIdName = v.InferOutput<typeof PipelineIdNameSchema>

export const PipelineListSchema = v.array(PipelineIdNameSchema)

export type PipelineList = v.InferOutput<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = v.pipe(
  v.object({
    pipelineIdList: v.intersect([
      PipelineListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pipeline identifiers. If you require additional information about the pipelines, you can use these identifiers to call <a>DescribePipelines</a> and <a>GetPipelineDefinition</a>.',
        ),
      ),
    ]),
    marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the next page of results. To view the next page of results, call <code>ListPipelinesOutput</code> again with this marker value. If the value is null, there are no more results.',
          ),
        ),
      ]),
    ),
    hasMoreResults: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether there are more results that can be obtained by a subsequent call.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the output of ListPipelines.'),
)

export type ListPipelinesOutput = v.InferOutput<typeof ListPipelinesOutputSchema>

export const ListPipelinesInputSchema = v.pipe(
  v.partial(
    v.object({
      marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>ListPipelines</code> with the marker value from the previous call to retrieve the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the parameters for ListPipelines.'),
)

export type ListPipelinesInput = v.InferOutput<typeof ListPipelinesInputSchema>

export const TaskIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type TaskId = v.InferOutput<typeof TaskIdSchema>

export const PipelineObjectMapSchema = v.record(v.string(), PipelineObjectSchema)

export type PipelineObjectMap = v.InferOutput<typeof PipelineObjectMapSchema>

export const TaskObjectSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        TaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An internal identifier for the task. This ID is passed to the <a>SetTaskStatus</a> and <a>ReportTaskProgress</a> actions.',
          ),
        ),
      ]),
      pipelineId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the pipeline that provided the task.')),
      ]),
      attemptId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the pipeline task attempt object. AWS Data Pipeline uses this value to track how many times a task is attempted.',
          ),
        ),
      ]),
      objects: v.intersect([
        PipelineObjectMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Connection information for the location where the task runner will publish the output of the task.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a pipeline task that is assigned to a task runner.'),
)

export type TaskObject = v.InferOutput<typeof TaskObjectSchema>

export const PollForTaskOutputSchema = v.pipe(
  v.partial(
    v.object({
      taskObject: v.intersect([
        TaskObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The information needed to complete the task that is being assigned to the task runner. One of the fields returned in this object is <code>taskId</code>, which contains an identifier for the task being assigned. The calling task runner uses <code>taskId</code> in subsequent calls to <a>ReportTaskProgress</a> and <a>SetTaskStatus</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of PollForTask.'),
)

export type PollForTaskOutput = v.InferOutput<typeof PollForTaskOutputSchema>

export const InstanceIdentitySchema = v.pipe(
  v.partial(
    v.object({
      document: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of an EC2 instance that is generated when the instance is launched and exposed to the instance via the instance metadata service in the form of a JSON representation of an object.',
          ),
        ),
      ]),
      signature: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A signature which can be used to verify the accuracy and authenticity of the information provided in the instance identity document.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p><p>Identity information for the EC2 instance that is hosting the task runner. You can get this value by calling a metadata URI from the EC2 instance. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.</p></p>',
  ),
)

export type InstanceIdentity = v.InferOutput<typeof InstanceIdentitySchema>

export const PollForTaskInputSchema = v.pipe(
  v.object({
    workerGroup: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code> in the call to <code>PollForTask</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
        ),
      ),
    ]),
    hostname: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The public DNS name of the calling task runner.')),
      ]),
    ),
    instanceIdentity: v.optional(
      v.intersect([
        InstanceIdentitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Identity information for the EC2 instance that is hosting the task runner. You can get this value from the instance using <code>http://169.254.169.254/latest/meta-data/instance-id</code>. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for PollForTask.'),
)

export type PollForTaskInput = v.InferOutput<typeof PollForTaskInputSchema>

export const ValidationMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(10000),
)

export type ValidationMessage = v.InferOutput<typeof ValidationMessageSchema>

export const ValidationMessagesSchema = v.array(ValidationMessageSchema)

export type ValidationMessages = v.InferOutput<typeof ValidationMessagesSchema>

export const ValidationErrorSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the object that contains the validation error.'),
        ),
      ]),
      errors: v.intersect([
        ValidationMessagesSchema,
        v.pipe(v.any(), v.description('A description of the validation error.')),
      ]),
    }),
  ),
  v.description(
    'Defines a validation error. Validation errors prevent pipeline activation. The set of validation errors that can be returned are defined by AWS Data Pipeline.',
  ),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = v.array(ValidationErrorSchema)

export type ValidationErrors = v.InferOutput<typeof ValidationErrorsSchema>

export const ValidationWarningSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the object that contains the validation warning.'),
        ),
      ]),
      warnings: v.intersect([
        ValidationMessagesSchema,
        v.pipe(v.any(), v.description('A description of the validation warning.')),
      ]),
    }),
  ),
  v.description(
    'Defines a validation warning. Validation warnings do not prevent pipeline activation. The set of validation warnings that can be returned are defined by AWS Data Pipeline.',
  ),
)

export type ValidationWarning = v.InferOutput<typeof ValidationWarningSchema>

export const ValidationWarningsSchema = v.array(ValidationWarningSchema)

export type ValidationWarnings = v.InferOutput<typeof ValidationWarningsSchema>

export const PutPipelineDefinitionOutputSchema = v.pipe(
  v.object({
    validationErrors: v.optional(
      v.intersect([
        ValidationErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The validation errors that are associated with the objects defined in <code>pipelineObjects</code>.',
          ),
        ),
      ]),
    ),
    validationWarnings: v.optional(
      v.intersect([
        ValidationWarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The validation warnings that are associated with the objects defined in <code>pipelineObjects</code>.',
          ),
        ),
      ]),
    ),
    errored: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether there were validation errors, and the pipeline definition is stored but cannot be activated until you correct the pipeline and call <code>PutPipelineDefinition</code> to commit the corrected pipeline.',
        ),
      ),
    ]),
  }),
  v.description('Contains the output of PutPipelineDefinition.'),
)

export type PutPipelineDefinitionOutput = v.InferOutput<typeof PutPipelineDefinitionOutputSchema>

export const PutPipelineDefinitionInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    pipelineObjects: v.intersect([
      PipelineObjectListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The objects that define the pipeline. These objects overwrite the existing pipeline definition.',
        ),
      ),
    ]),
    parameterObjects: v.optional(
      v.intersect([
        ParameterObjectListSchema,
        v.pipe(v.any(), v.description('The parameter objects used with the pipeline.')),
      ]),
    ),
    parameterValues: v.optional(
      v.intersect([
        ParameterValueListSchema,
        v.pipe(v.any(), v.description('The parameter values used with the pipeline.')),
      ]),
    ),
  }),
  v.description('Contains the parameters for PutPipelineDefinition.'),
)

export type PutPipelineDefinitionInput = v.InferOutput<typeof PutPipelineDefinitionInputSchema>

export const QueryObjectsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.intersect([
        IdListSchema,
        v.pipe(v.any(), v.description('The identifiers that match the query selectors.')),
      ]),
      marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the next page of results. To view the next page of results, call <code>QueryObjects</code> again with this marker value. If the value is null, there are no more results.',
          ),
        ),
      ]),
      hasMoreResults: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether there are more results that can be obtained by a subsequent call.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output of QueryObjects.'),
)

export type QueryObjectsOutput = v.InferOutput<typeof QueryObjectsOutputSchema>

export const OperatorTypeSchema = v.picklist(['EQ', 'REF_EQ', 'LE', 'GE', 'BETWEEN'])

export type OperatorType = v.InferOutput<typeof OperatorTypeSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const OperatorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        OperatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The logical operation to be performed: equal (<code>EQ</code>), equal reference (<code>REF_EQ</code>), less than or equal (<code>LE</code>), greater than or equal (<code>GE</code>), or between (<code>BETWEEN</code>). Equal reference (<code>REF_EQ</code>) can be used only with reference fields. The other comparison types can be used only with String fields. The comparison types you can use apply only to certain object fields, as detailed below. </p> <p> The comparison operators EQ and REF_EQ act on the following fields: </p> <ul> <li>name</li> <li>@sphere</li> <li>parent</li> <li>@componentParent</li> <li>@instanceParent</li> <li>@status</li> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p> The comparison operators <code>GE</code>, <code>LE</code>, and <code>BETWEEN</code> act on the following fields: </p> <ul> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p>Note that fields beginning with the at sign (@) are read-only and set by the web service. When you name fields, you should choose names containing only alpha-numeric values, as symbols may be reserved by AWS Data Pipeline. User-defined fields that you add to a pipeline should prefix their name with the string "my".</p>',
          ),
        ),
      ]),
      values: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The value that the actual field value will be compared with.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains a logical operation for comparing the value of a field with a specified value.',
  ),
)

export type Operator = v.InferOutput<typeof OperatorSchema>

export const SelectorSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the field that the operator will be applied to. The field name is the "key" portion of the field definition in the pipeline definition syntax that is used by the AWS Data Pipeline API. If the field is not set on the object, the condition fails.',
          ),
        ),
      ]),
      operator: OperatorSchema,
    }),
  ),
  v.description(
    'A comparision that is used to determine whether a query should return this object.',
  ),
)

export type Selector = v.InferOutput<typeof SelectorSchema>

export const SelectorListSchema = v.pipe(
  v.array(SelectorSchema),
  v.description('The list of Selectors that define queries on individual fields.'),
)

export type SelectorList = v.InferOutput<typeof SelectorListSchema>

export const QuerySchema = v.pipe(
  v.partial(
    v.object({
      selectors: v.intersect([
        SelectorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of selectors that define the query. An object must satisfy all of the selectors to match the query.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Defines the query to run against an object.'),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const IntSchema = v.pipe(v.number(), v.integer())

export type Int = v.InferOutput<typeof IntSchema>

export const QueryObjectsInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    query: v.optional(
      v.intersect([
        QuerySchema,
        v.pipe(
          v.any(),
          v.description(
            'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
          ),
        ),
      ]),
    ),
    sphere: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
        ),
      ),
    ]),
    marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>QueryObjects</code> with the marker value from the previous call to retrieve the next set of results.',
          ),
        ),
      ]),
    ),
    limit: v.optional(
      v.intersect([
        IntSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of object names that <code>QueryObjects</code> will return in a single call. The default value is 100. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for QueryObjects.'),
)

export type QueryObjectsInput = v.InferOutput<typeof QueryObjectsInputSchema>

export const RemoveTagsOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of RemoveTags.'),
)

export type RemoveTagsOutput = v.InferOutput<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    tagKeys: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('The keys of the tags to remove.')),
    ]),
  }),
  v.description('Contains the parameters for RemoveTags.'),
)

export type RemoveTagsInput = v.InferOutput<typeof RemoveTagsInputSchema>

export const ReportTaskProgressOutputSchema = v.pipe(
  v.object({
    canceled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, the calling task runner should cancel processing of the task. The task runner does not need to call <a>SetTaskStatus</a> for canceled tasks.',
        ),
      ),
    ]),
  }),
  v.description('Contains the output of ReportTaskProgress.'),
)

export type ReportTaskProgressOutput = v.InferOutput<typeof ReportTaskProgressOutputSchema>

export const ReportTaskProgressInputSchema = v.pipe(
  v.object({
    taskId: v.intersect([
      TaskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
        ),
      ),
    ]),
    fields: v.optional(
      v.intersect([
        FieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs that define the properties of the ReportTaskProgressInput object.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for ReportTaskProgress.'),
)

export type ReportTaskProgressInput = v.InferOutput<typeof ReportTaskProgressInputSchema>

export const ReportTaskRunnerHeartbeatOutputSchema = v.pipe(
  v.object({
    terminate: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether the calling task runner should terminate.')),
    ]),
  }),
  v.description('Contains the output of ReportTaskRunnerHeartbeat.'),
)

export type ReportTaskRunnerHeartbeatOutput = v.InferOutput<
  typeof ReportTaskRunnerHeartbeatOutputSchema
>

export const ReportTaskRunnerHeartbeatInputSchema = v.pipe(
  v.object({
    taskrunnerId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the task runner. This value should be unique across your AWS account. In the case of AWS Data Pipeline Task Runner launched on a resource managed by AWS Data Pipeline, the web service provides a unique identifier when it launches the application. If you have written a custom task runner, you should assign a unique identifier for the task runner.',
        ),
      ),
    ]),
    workerGroup: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
          ),
        ),
      ]),
    ),
    hostname: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The public DNS name of the task runner.')),
      ]),
    ),
  }),
  v.description('Contains the parameters for ReportTaskRunnerHeartbeat.'),
)

export type ReportTaskRunnerHeartbeatInput = v.InferOutput<
  typeof ReportTaskRunnerHeartbeatInputSchema
>

export const SetStatusInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The ID of the pipeline that contains the objects.')),
    ]),
    objectIds: v.intersect([
      IdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of the objects. The corresponding objects can be either physical or components, but not a mix of both types.',
        ),
      ),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status to be set on all the objects specified in <code>objectIds</code>. For components, use <code>PAUSE</code> or <code>RESUME</code>. For instances, use <code>TRY_CANCEL</code>, <code>RERUN</code>, or <code>MARK_FINISHED</code>.',
        ),
      ),
    ]),
  }),
  v.description('Contains the parameters for SetStatus.'),
)

export type SetStatusInput = v.InferOutput<typeof SetStatusInputSchema>

export const SetTaskStatusOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the output of SetTaskStatus.'),
)

export type SetTaskStatusOutput = v.InferOutput<typeof SetTaskStatusOutputSchema>

export const TaskStatusSchema = v.picklist(['FINISHED', 'FAILED', 'FALSE'])

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const SetTaskStatusInputSchema = v.pipe(
  v.object({
    taskId: v.intersect([
      TaskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
        ),
      ),
    ]),
    taskStatus: v.intersect([
      TaskStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>FINISHED</code>, the task successfully completed. If <code>FAILED</code>, the task ended unsuccessfully. Preconditions use false.',
        ),
      ),
    ]),
    errorId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an error occurred during the task, this value specifies the error code. This value is set on the physical attempt object. It is used to display error information to the user. It should not start with string "Service_" which is reserved by the system.',
          ),
        ),
      ]),
    ),
    errorMessage: v.optional(
      v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an error occurred during the task, this value specifies a text description of the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
          ),
        ),
      ]),
    ),
    errorStackTrace: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an error occurred during the task, this value specifies the stack trace associated with the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains the parameters for SetTaskStatus.'),
)

export type SetTaskStatusInput = v.InferOutput<typeof SetTaskStatusInputSchema>

export const ValidatePipelineDefinitionOutputSchema = v.pipe(
  v.object({
    validationErrors: v.optional(
      v.intersect([
        ValidationErrorsSchema,
        v.pipe(v.any(), v.description('Any validation errors that were found.')),
      ]),
    ),
    validationWarnings: v.optional(
      v.intersect([
        ValidationWarningsSchema,
        v.pipe(v.any(), v.description('Any validation warnings that were found.')),
      ]),
    ),
    errored: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether there were validation errors.')),
    ]),
  }),
  v.description('Contains the output of ValidatePipelineDefinition.'),
)

export type ValidatePipelineDefinitionOutput = v.InferOutput<
  typeof ValidatePipelineDefinitionOutputSchema
>

export const ValidatePipelineDefinitionInputSchema = v.pipe(
  v.object({
    pipelineId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the pipeline.'))]),
    pipelineObjects: v.intersect([
      PipelineObjectListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The objects that define the pipeline changes to validate against the pipeline.',
        ),
      ),
    ]),
    parameterObjects: v.optional(
      v.intersect([
        ParameterObjectListSchema,
        v.pipe(v.any(), v.description('The parameter objects used with the pipeline.')),
      ]),
    ),
    parameterValues: v.optional(
      v.intersect([
        ParameterValueListSchema,
        v.pipe(v.any(), v.description('The parameter values used with the pipeline.')),
      ]),
    ),
  }),
  v.description('Contains the parameters for ValidatePipelineDefinition.'),
)

export type ValidatePipelineDefinitionInput = v.InferOutput<
  typeof ValidatePipelineDefinitionInputSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetDataPipelineActivatePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.ActivatePipeline'),
  }),
  json: ActivatePipelineInputSchema,
  response: ActivatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineAddTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.AddTags'),
  }),
  json: AddTagsInputSchema,
  response: AddTagsOutputSchema,
})

export const postXAmzTargetDataPipelineCreatePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.CreatePipeline'),
  }),
  json: CreatePipelineInputSchema,
  response: CreatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineDeactivatePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.DeactivatePipeline'),
  }),
  json: DeactivatePipelineInputSchema,
  response: DeactivatePipelineOutputSchema,
})

export const postXAmzTargetDataPipelineDeletePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.DeletePipeline'),
  }),
  json: DeletePipelineInputSchema,
})

export const postXAmzTargetDataPipelineDescribeObjectsHandler = defineHandler({
  query: v.partial(v.object({ marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.DescribeObjects'),
  }),
  json: DescribeObjectsInputSchema,
  response: DescribeObjectsOutputSchema,
})

export const postXAmzTargetDataPipelineDescribePipelinesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.DescribePipelines'),
  }),
  json: DescribePipelinesInputSchema,
  response: DescribePipelinesOutputSchema,
})

export const postXAmzTargetDataPipelineEvaluateExpressionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.EvaluateExpression'),
  }),
  json: EvaluateExpressionInputSchema,
  response: EvaluateExpressionOutputSchema,
})

export const postXAmzTargetDataPipelineGetPipelineDefinitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.GetPipelineDefinition'),
  }),
  json: GetPipelineDefinitionInputSchema,
  response: GetPipelineDefinitionOutputSchema,
})

export const postXAmzTargetDataPipelineListPipelinesHandler = defineHandler({
  query: v.partial(v.object({ marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.ListPipelines'),
  }),
  json: ListPipelinesInputSchema,
  response: ListPipelinesOutputSchema,
})

export const postXAmzTargetDataPipelinePollForTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.PollForTask'),
  }),
  json: PollForTaskInputSchema,
  response: PollForTaskOutputSchema,
})

export const postXAmzTargetDataPipelinePutPipelineDefinitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.PutPipelineDefinition'),
  }),
  json: PutPipelineDefinitionInputSchema,
  response: PutPipelineDefinitionOutputSchema,
})

export const postXAmzTargetDataPipelineQueryObjectsHandler = defineHandler({
  query: v.partial(v.object({ limit: v.string(), marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.QueryObjects'),
  }),
  json: QueryObjectsInputSchema,
  response: QueryObjectsOutputSchema,
})

export const postXAmzTargetDataPipelineRemoveTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.RemoveTags'),
  }),
  json: RemoveTagsInputSchema,
  response: RemoveTagsOutputSchema,
})

export const postXAmzTargetDataPipelineReportTaskProgressHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.ReportTaskProgress'),
  }),
  json: ReportTaskProgressInputSchema,
  response: ReportTaskProgressOutputSchema,
})

export const postXAmzTargetDataPipelineReportTaskRunnerHeartbeatHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.ReportTaskRunnerHeartbeat'),
  }),
  json: ReportTaskRunnerHeartbeatInputSchema,
  response: ReportTaskRunnerHeartbeatOutputSchema,
})

export const postXAmzTargetDataPipelineSetStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.SetStatus'),
  }),
  json: SetStatusInputSchema,
})

export const postXAmzTargetDataPipelineSetTaskStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.SetTaskStatus'),
  }),
  json: SetTaskStatusInputSchema,
  response: SetTaskStatusOutputSchema,
})

export const postXAmzTargetDataPipelineValidatePipelineDefinitionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('DataPipeline.ValidatePipelineDefinition'),
  }),
  json: ValidatePipelineDefinitionInputSchema,
  response: ValidatePipelineDefinitionOutputSchema,
})
