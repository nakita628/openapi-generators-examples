import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActivatePipelineOutputSchema = type({})
  .describe('Contains the output of ActivatePipeline.')
  .configure({ ref: 'ActivatePipelineOutput' })

export type ActivatePipelineOutput = typeof ActivatePipelineOutputSchema.infer

export const IdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'id' })

export type Id = typeof IdSchema.infer

export const FieldNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'fieldNameString' })

export type FieldNameString = typeof FieldNameStringSchema.infer

export const FieldStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'fieldStringValue' })

export type FieldStringValue = typeof FieldStringValueSchema.infer

export const ParameterValueSchema = type({
  id: type(FieldNameStringSchema).and(type('unknown').describe('The ID of the parameter value.')),
  stringValue: type(FieldStringValueSchema).and(
    type('unknown').describe('The field value, expressed as a String.'),
  ),
})
  .describe('A value or list of parameter values. ')
  .configure({ ref: 'ParameterValue' })

export type ParameterValue = typeof ParameterValueSchema.infer

export const ParameterValueListSchema = type(ParameterValueSchema)
  .array()
  .configure({ ref: 'ParameterValueList' })

export type ParameterValueList = typeof ParameterValueListSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const ActivatePipelineInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  'parameterValues?': type(ParameterValueListSchema).and(
    type('unknown').describe('A list of parameter values to pass to the pipeline at activation.'),
  ),
  'startTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time to resume the pipeline. By default, the pipeline resumes from the last completed execution.',
    ),
  ),
})
  .describe('Contains the parameters for ActivatePipeline.')
  .configure({ ref: 'ActivatePipelineInput' })

export type ActivatePipelineInput = typeof ActivatePipelineInputSchema.infer

export const PipelineNotFoundExceptionSchema = type('unknown').configure({
  ref: 'PipelineNotFoundException',
})

export type PipelineNotFoundException = typeof PipelineNotFoundExceptionSchema.infer

export const PipelineDeletedExceptionSchema = type('unknown').configure({
  ref: 'PipelineDeletedException',
})

export type PipelineDeletedException = typeof PipelineDeletedExceptionSchema.infer

export const InternalServiceErrorSchema = type('unknown').configure({ ref: 'InternalServiceError' })

export type InternalServiceError = typeof InternalServiceErrorSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const AddTagsOutputSchema = type({})
  .describe('Contains the output of AddTags.')
  .configure({ ref: 'AddTagsOutput' })

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'tagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'tagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key name of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
    ),
  ),
  value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional value portion of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
    ),
  ),
})
  .describe(
    'Tags are key/value pairs defined by a user and associated with a pipeline to control access. AWS Data Pipeline allows you to associate ten tags per pipeline. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'tagList' })

export type TagList = typeof TagListSchema.infer

export const AddTagsInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  tags: type(TagListSchema).and(type('unknown').describe('The tags to add, as key/value pairs.')),
})
  .describe('Contains the parameters for AddTags.')
  .configure({ ref: 'AddTagsInput' })

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const CreatePipelineOutputSchema = type({
  pipelineId: type(IdSchema).and(
    type('unknown').describe(
      'The ID that AWS Data Pipeline assigns the newly created pipeline. For example, <code>df-06372391ZG65EXAMPLE</code>.',
    ),
  ),
})
  .describe('Contains the output of CreatePipeline.')
  .configure({ ref: 'CreatePipelineOutput' })

export type CreatePipelineOutput = typeof CreatePipelineOutputSchema.infer

export const StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'string' })

export type String = typeof StringSchema.infer

export const CreatePipelineInputSchema = type({
  name: type(IdSchema).and(
    type('unknown').describe(
      'The name for the pipeline. You can use the same name for multiple pipelines associated with your AWS account, because AWS Data Pipeline assigns each pipeline a unique pipeline identifier.',
    ),
  ),
  uniqueId: type(IdSchema).and(
    type('unknown').describe(
      "A unique identifier. This identifier is not the same as the pipeline identifier assigned by AWS Data Pipeline. You are responsible for defining the format and ensuring the uniqueness of this identifier. You use this parameter to ensure idempotency during repeated calls to <code>CreatePipeline</code>. For example, if the first call to <code>CreatePipeline</code> does not succeed, you can pass in the same unique identifier and pipeline name combination on a subsequent call to <code>CreatePipeline</code>. <code>CreatePipeline</code> ensures that if a pipeline already exists with the same name and unique identifier, a new pipeline is not created. Instead, you'll receive the pipeline identifier from the previous attempt. The uniqueness of the name and unique identifier combination is scoped to the AWS account or IAM user credentials.",
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description for the pipeline.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associate with the pipeline at creation. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
    ),
  ),
})
  .describe('Contains the parameters for CreatePipeline.')
  .configure({ ref: 'CreatePipelineInput' })

export type CreatePipelineInput = typeof CreatePipelineInputSchema.infer

export const DeactivatePipelineOutputSchema = type({})
  .describe('Contains the output of DeactivatePipeline.')
  .configure({ ref: 'DeactivatePipelineOutput' })

export type DeactivatePipelineOutput = typeof DeactivatePipelineOutputSchema.infer

export const CancelActiveSchema = type('boolean').configure({ ref: 'cancelActive' })

export type CancelActive = typeof CancelActiveSchema.infer

export const DeactivatePipelineInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  'cancelActive?': type(CancelActiveSchema).and(
    type('unknown').describe(
      'Indicates whether to cancel any running objects. The default is true, which sets the state of any running objects to <code>CANCELED</code>. If this value is false, the pipeline is deactivated after all running objects finish.',
    ),
  ),
})
  .describe('Contains the parameters for DeactivatePipeline.')
  .configure({ ref: 'DeactivatePipelineInput' })

export type DeactivatePipelineInput = typeof DeactivatePipelineInputSchema.infer

export const DeletePipelineInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
})
  .describe('Contains the parameters for DeletePipeline.')
  .configure({ ref: 'DeletePipelineInput' })

export type DeletePipelineInput = typeof DeletePipelineInputSchema.infer

export const FieldSchema = type({
  key: type(FieldNameStringSchema).and(type('unknown').describe('The field identifier.')),
  'stringValue?': type(FieldStringValueSchema).and(
    type('unknown').describe('The field value, expressed as a String.'),
  ),
  'refValue?': type(FieldNameStringSchema).and(
    type('unknown').describe('The field value, expressed as the identifier of another object.'),
  ),
})
  .describe(
    'A key-value pair that describes a property of a pipeline object. The value is specified as either a string value (<code>StringValue</code>) or a reference to another object (<code>RefValue</code>) but not as both.',
  )
  .configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const FieldListSchema = type(FieldSchema).array().configure({ ref: 'fieldList' })

export type FieldList = typeof FieldListSchema.infer

export const PipelineObjectSchema = type({
  id: type(IdSchema).and(type('unknown').describe('The ID of the object.')),
  name: type(IdSchema).and(type('unknown').describe('The name of the object.')),
  fields: type(FieldListSchema).and(
    type('unknown').describe('Key-value pairs that define the properties of the object.'),
  ),
})
  .describe(
    'Contains information about a pipeline object. This can be a logical, physical, or physical attempt pipeline object. The complete set of components of a pipeline defines the pipeline.',
  )
  .configure({ ref: 'PipelineObject' })

export type PipelineObject = typeof PipelineObjectSchema.infer

export const PipelineObjectListSchema = type(PipelineObjectSchema)
  .array()
  .configure({ ref: 'PipelineObjectList' })

export type PipelineObjectList = typeof PipelineObjectListSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'boolean' })

export type Boolean = typeof BooleanSchema.infer

export const DescribeObjectsOutputSchema = type({
  pipelineObjects: type(PipelineObjectListSchema).and(
    type('unknown').describe('An array of object definitions.'),
  ),
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the next page of results. To view the next page of results, call <code>DescribeObjects</code> again with this marker value. If the value is null, there are no more results.',
    ),
  ),
  'hasMoreResults?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether there are more results to return.'),
  ),
})
  .describe('Contains the output of DescribeObjects.')
  .configure({ ref: 'DescribeObjectsOutput' })

export type DescribeObjectsOutput = typeof DescribeObjectsOutputSchema.infer

export const IdListSchema = type(IdSchema).array().configure({ ref: 'idList' })

export type IdList = typeof IdListSchema.infer

export const DescribeObjectsInputSchema = type({
  pipelineId: type(IdSchema).and(
    type('unknown').describe('The ID of the pipeline that contains the object definitions.'),
  ),
  objectIds: type(IdListSchema).and(
    type('unknown').describe(
      'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
    ),
  ),
  'evaluateExpressions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
    ),
  ),
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>DescribeObjects</code> with the marker value from the previous call to retrieve the next set of results.',
    ),
  ),
})
  .describe('Contains the parameters for DescribeObjects.')
  .configure({ ref: 'DescribeObjectsInput' })

export type DescribeObjectsInput = typeof DescribeObjectsInputSchema.infer

export const PipelineDescriptionSchema = type({
  pipelineId: type(IdSchema).and(
    type('unknown').describe(
      'The pipeline identifier that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
    ),
  ),
  name: type(IdSchema).and(type('unknown').describe('The name of the pipeline.')),
  fields: type(FieldListSchema).and(
    type('unknown').describe(
      'A list of read-only fields that contain metadata about the pipeline: @userId, @accountId, and @pipelineState.',
    ),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('Description of the pipeline.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associated with a pipeline. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
    ),
  ),
})
  .describe('Contains pipeline metadata.')
  .configure({ ref: 'PipelineDescription' })

export type PipelineDescription = typeof PipelineDescriptionSchema.infer

export const PipelineDescriptionListSchema = type(PipelineDescriptionSchema)
  .array()
  .configure({ ref: 'PipelineDescriptionList' })

export type PipelineDescriptionList = typeof PipelineDescriptionListSchema.infer

export const DescribePipelinesOutputSchema = type({
  pipelineDescriptionList: type(PipelineDescriptionListSchema).and(
    type('unknown').describe('An array of descriptions for the specified pipelines.'),
  ),
})
  .describe('Contains the output of DescribePipelines.')
  .configure({ ref: 'DescribePipelinesOutput' })

export type DescribePipelinesOutput = typeof DescribePipelinesOutputSchema.infer

export const DescribePipelinesInputSchema = type({
  pipelineIds: type(IdListSchema).and(
    type('unknown').describe(
      'The IDs of the pipelines to describe. You can pass as many as 25 identifiers in a single call. To obtain pipeline IDs, call <a>ListPipelines</a>.',
    ),
  ),
})
  .describe('Contains the parameters for DescribePipelines.')
  .configure({ ref: 'DescribePipelinesInput' })

export type DescribePipelinesInput = typeof DescribePipelinesInputSchema.infer

export const LongStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 20971520 || ctx.mustBe('at most 20971520 characters'))
  .configure({ ref: 'longString' })

export type LongString = typeof LongStringSchema.infer

export const EvaluateExpressionOutputSchema = type({
  evaluatedExpression: type(LongStringSchema).and(
    type('unknown').describe('The evaluated expression.'),
  ),
})
  .describe('Contains the output of EvaluateExpression.')
  .configure({ ref: 'EvaluateExpressionOutput' })

export type EvaluateExpressionOutput = typeof EvaluateExpressionOutputSchema.infer

export const EvaluateExpressionInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  objectId: type(IdSchema).and(type('unknown').describe('The ID of the object.')),
  expression: type(LongStringSchema).and(type('unknown').describe('The expression to evaluate.')),
})
  .describe('Contains the parameters for EvaluateExpression.')
  .configure({ ref: 'EvaluateExpressionInput' })

export type EvaluateExpressionInput = typeof EvaluateExpressionInputSchema.infer

export const TaskNotFoundExceptionSchema = type('unknown').configure({
  ref: 'TaskNotFoundException',
})

export type TaskNotFoundException = typeof TaskNotFoundExceptionSchema.infer

export const AttributeNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'attributeNameString' })

export type AttributeNameString = typeof AttributeNameStringSchema.infer

export const AttributeValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'attributeValueString' })

export type AttributeValueString = typeof AttributeValueStringSchema.infer

export const ParameterAttributeSchema = type({
  key: type(AttributeNameStringSchema).and(type('unknown').describe('The field identifier.')),
  stringValue: type(AttributeValueStringSchema).and(
    type('unknown').describe('The field value, expressed as a String.'),
  ),
})
  .describe('The attributes allowed or specified with a parameter object.')
  .configure({ ref: 'ParameterAttribute' })

export type ParameterAttribute = typeof ParameterAttributeSchema.infer

export const ParameterAttributeListSchema = type(ParameterAttributeSchema)
  .array()
  .configure({ ref: 'ParameterAttributeList' })

export type ParameterAttributeList = typeof ParameterAttributeListSchema.infer

export const ParameterObjectSchema = type({
  id: type(FieldNameStringSchema).and(type('unknown').describe('The ID of the parameter object. ')),
  attributes: type(ParameterAttributeListSchema).and(
    type('unknown').describe('The attributes of the parameter object.'),
  ),
})
  .describe('Contains information about a parameter object.')
  .configure({ ref: 'ParameterObject' })

export type ParameterObject = typeof ParameterObjectSchema.infer

export const ParameterObjectListSchema = type(ParameterObjectSchema)
  .array()
  .configure({ ref: 'ParameterObjectList' })

export type ParameterObjectList = typeof ParameterObjectListSchema.infer

export const GetPipelineDefinitionOutputSchema = type({
  'pipelineObjects?': type(PipelineObjectListSchema).and(
    type('unknown').describe('The objects defined in the pipeline.'),
  ),
  'parameterObjects?': type(ParameterObjectListSchema).and(
    type('unknown').describe('The parameter objects used in the pipeline definition.'),
  ),
  'parameterValues?': type(ParameterValueListSchema).and(
    type('unknown').describe('The parameter values used in the pipeline definition.'),
  ),
})
  .describe('Contains the output of GetPipelineDefinition.')
  .configure({ ref: 'GetPipelineDefinitionOutput' })

export type GetPipelineDefinitionOutput = typeof GetPipelineDefinitionOutputSchema.infer

export const GetPipelineDefinitionInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  'version?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the pipeline definition to retrieve. Set this parameter to <code>latest</code> (default) to use the last definition saved to the pipeline or <code>active</code> to use the last definition that was activated.',
    ),
  ),
})
  .describe('Contains the parameters for GetPipelineDefinition.')
  .configure({ ref: 'GetPipelineDefinitionInput' })

export type GetPipelineDefinitionInput = typeof GetPipelineDefinitionInputSchema.infer

export const PipelineIdNameSchema = type({
  'id?': type(IdSchema).and(
    type('unknown').describe(
      'The ID of the pipeline that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
    ),
  ),
  'name?': type(IdSchema).and(type('unknown').describe('The name of the pipeline.')),
})
  .describe('Contains the name and identifier of a pipeline.')
  .configure({ ref: 'PipelineIdName' })

export type PipelineIdName = typeof PipelineIdNameSchema.infer

export const PipelineListSchema = type(PipelineIdNameSchema)
  .array()
  .configure({ ref: 'pipelineList' })

export type PipelineList = typeof PipelineListSchema.infer

export const ListPipelinesOutputSchema = type({
  pipelineIdList: type(PipelineListSchema).and(
    type('unknown').describe(
      'The pipeline identifiers. If you require additional information about the pipelines, you can use these identifiers to call <a>DescribePipelines</a> and <a>GetPipelineDefinition</a>.',
    ),
  ),
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the next page of results. To view the next page of results, call <code>ListPipelinesOutput</code> again with this marker value. If the value is null, there are no more results.',
    ),
  ),
  'hasMoreResults?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether there are more results that can be obtained by a subsequent call.',
    ),
  ),
})
  .describe('Contains the output of ListPipelines.')
  .configure({ ref: 'ListPipelinesOutput' })

export type ListPipelinesOutput = typeof ListPipelinesOutputSchema.infer

export const ListPipelinesInputSchema = type({
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>ListPipelines</code> with the marker value from the previous call to retrieve the next set of results.',
    ),
  ),
})
  .describe('Contains the parameters for ListPipelines.')
  .configure({ ref: 'ListPipelinesInput' })

export type ListPipelinesInput = typeof ListPipelinesInputSchema.infer

export const TaskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'taskId' })

export type TaskId = typeof TaskIdSchema.infer

export const PipelineObjectMapSchema = type({ '[string]': PipelineObjectSchema }).configure({
  ref: 'PipelineObjectMap',
})

export type PipelineObjectMap = typeof PipelineObjectMapSchema.infer

export const TaskObjectSchema = type({
  'taskId?': type(TaskIdSchema).and(
    type('unknown').describe(
      'An internal identifier for the task. This ID is passed to the <a>SetTaskStatus</a> and <a>ReportTaskProgress</a> actions.',
    ),
  ),
  'pipelineId?': type(IdSchema).and(
    type('unknown').describe('The ID of the pipeline that provided the task.'),
  ),
  'attemptId?': type(IdSchema).and(
    type('unknown').describe(
      'The ID of the pipeline task attempt object. AWS Data Pipeline uses this value to track how many times a task is attempted.',
    ),
  ),
  'objects?': type(PipelineObjectMapSchema).and(
    type('unknown').describe(
      'Connection information for the location where the task runner will publish the output of the task.',
    ),
  ),
})
  .describe('Contains information about a pipeline task that is assigned to a task runner.')
  .configure({ ref: 'TaskObject' })

export type TaskObject = typeof TaskObjectSchema.infer

export const PollForTaskOutputSchema = type({
  'taskObject?': type(TaskObjectSchema).and(
    type('unknown').describe(
      'The information needed to complete the task that is being assigned to the task runner. One of the fields returned in this object is <code>taskId</code>, which contains an identifier for the task being assigned. The calling task runner uses <code>taskId</code> in subsequent calls to <a>ReportTaskProgress</a> and <a>SetTaskStatus</a>.',
    ),
  ),
})
  .describe('Contains the output of PollForTask.')
  .configure({ ref: 'PollForTaskOutput' })

export type PollForTaskOutput = typeof PollForTaskOutputSchema.infer

export const InstanceIdentitySchema = type({
  'document?': type(StringSchema).and(
    type('unknown').describe(
      'A description of an EC2 instance that is generated when the instance is launched and exposed to the instance via the instance metadata service in the form of a JSON representation of an object.',
    ),
  ),
  'signature?': type(StringSchema).and(
    type('unknown').describe(
      'A signature which can be used to verify the accuracy and authenticity of the information provided in the instance identity document.',
    ),
  ),
})
  .describe(
    '<p><p>Identity information for the EC2 instance that is hosting the task runner. You can get this value by calling a metadata URI from the EC2 instance. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.</p></p>',
  )
  .configure({ ref: 'InstanceIdentity' })

export type InstanceIdentity = typeof InstanceIdentitySchema.infer

export const PollForTaskInputSchema = type({
  workerGroup: type(StringSchema).and(
    type('unknown').describe(
      'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code> in the call to <code>PollForTask</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
    ),
  ),
  'hostname?': type(IdSchema).and(
    type('unknown').describe('The public DNS name of the calling task runner.'),
  ),
  'instanceIdentity?': type(InstanceIdentitySchema).and(
    type('unknown').describe(
      'Identity information for the EC2 instance that is hosting the task runner. You can get this value from the instance using <code>http://169.254.169.254/latest/meta-data/instance-id</code>. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.',
    ),
  ),
})
  .describe('Contains the parameters for PollForTask.')
  .configure({ ref: 'PollForTaskInput' })

export type PollForTaskInput = typeof PollForTaskInputSchema.infer

export const ValidationMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'validationMessage' })

export type ValidationMessage = typeof ValidationMessageSchema.infer

export const ValidationMessagesSchema = type(ValidationMessageSchema)
  .array()
  .configure({ ref: 'validationMessages' })

export type ValidationMessages = typeof ValidationMessagesSchema.infer

export const ValidationErrorSchema = type({
  'id?': type(IdSchema).and(
    type('unknown').describe('The identifier of the object that contains the validation error.'),
  ),
  'errors?': type(ValidationMessagesSchema).and(
    type('unknown').describe('A description of the validation error.'),
  ),
})
  .describe(
    'Defines a validation error. Validation errors prevent pipeline activation. The set of validation errors that can be returned are defined by AWS Data Pipeline.',
  )
  .configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type(ValidationErrorSchema)
  .array()
  .configure({ ref: 'ValidationErrors' })

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ValidationWarningSchema = type({
  'id?': type(IdSchema).and(
    type('unknown').describe('The identifier of the object that contains the validation warning.'),
  ),
  'warnings?': type(ValidationMessagesSchema).and(
    type('unknown').describe('A description of the validation warning.'),
  ),
})
  .describe(
    'Defines a validation warning. Validation warnings do not prevent pipeline activation. The set of validation warnings that can be returned are defined by AWS Data Pipeline.',
  )
  .configure({ ref: 'ValidationWarning' })

export type ValidationWarning = typeof ValidationWarningSchema.infer

export const ValidationWarningsSchema = type(ValidationWarningSchema)
  .array()
  .configure({ ref: 'ValidationWarnings' })

export type ValidationWarnings = typeof ValidationWarningsSchema.infer

export const PutPipelineDefinitionOutputSchema = type({
  'validationErrors?': type(ValidationErrorsSchema).and(
    type('unknown').describe(
      'The validation errors that are associated with the objects defined in <code>pipelineObjects</code>.',
    ),
  ),
  'validationWarnings?': type(ValidationWarningsSchema).and(
    type('unknown').describe(
      'The validation warnings that are associated with the objects defined in <code>pipelineObjects</code>.',
    ),
  ),
  errored: type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether there were validation errors, and the pipeline definition is stored but cannot be activated until you correct the pipeline and call <code>PutPipelineDefinition</code> to commit the corrected pipeline.',
    ),
  ),
})
  .describe('Contains the output of PutPipelineDefinition.')
  .configure({ ref: 'PutPipelineDefinitionOutput' })

export type PutPipelineDefinitionOutput = typeof PutPipelineDefinitionOutputSchema.infer

export const PutPipelineDefinitionInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  pipelineObjects: type(PipelineObjectListSchema).and(
    type('unknown').describe(
      'The objects that define the pipeline. These objects overwrite the existing pipeline definition.',
    ),
  ),
  'parameterObjects?': type(ParameterObjectListSchema).and(
    type('unknown').describe('The parameter objects used with the pipeline.'),
  ),
  'parameterValues?': type(ParameterValueListSchema).and(
    type('unknown').describe('The parameter values used with the pipeline.'),
  ),
})
  .describe('Contains the parameters for PutPipelineDefinition.')
  .configure({ ref: 'PutPipelineDefinitionInput' })

export type PutPipelineDefinitionInput = typeof PutPipelineDefinitionInputSchema.infer

export const QueryObjectsOutputSchema = type({
  'ids?': type(IdListSchema).and(
    type('unknown').describe('The identifiers that match the query selectors.'),
  ),
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the next page of results. To view the next page of results, call <code>QueryObjects</code> again with this marker value. If the value is null, there are no more results.',
    ),
  ),
  'hasMoreResults?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether there are more results that can be obtained by a subsequent call.',
    ),
  ),
})
  .describe('Contains the output of QueryObjects.')
  .configure({ ref: 'QueryObjectsOutput' })

export type QueryObjectsOutput = typeof QueryObjectsOutputSchema.infer

export const OperatorTypeSchema = type("'EQ' | 'REF_EQ' | 'LE' | 'GE' | 'BETWEEN'").configure({
  ref: 'OperatorType',
})

export type OperatorType = typeof OperatorTypeSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'stringList' })

export type StringList = typeof StringListSchema.infer

export const OperatorSchema = type({
  'type?': type(OperatorTypeSchema).and(
    type('unknown').describe(
      '<p> The logical operation to be performed: equal (<code>EQ</code>), equal reference (<code>REF_EQ</code>), less than or equal (<code>LE</code>), greater than or equal (<code>GE</code>), or between (<code>BETWEEN</code>). Equal reference (<code>REF_EQ</code>) can be used only with reference fields. The other comparison types can be used only with String fields. The comparison types you can use apply only to certain object fields, as detailed below. </p> <p> The comparison operators EQ and REF_EQ act on the following fields: </p> <ul> <li>name</li> <li>@sphere</li> <li>parent</li> <li>@componentParent</li> <li>@instanceParent</li> <li>@status</li> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p> The comparison operators <code>GE</code>, <code>LE</code>, and <code>BETWEEN</code> act on the following fields: </p> <ul> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p>Note that fields beginning with the at sign (@) are read-only and set by the web service. When you name fields, you should choose names containing only alpha-numeric values, as symbols may be reserved by AWS Data Pipeline. User-defined fields that you add to a pipeline should prefix their name with the string "my".</p>',
    ),
  ),
  'values?': type(StringListSchema).and(
    type('unknown').describe('The value that the actual field value will be compared with.'),
  ),
})
  .describe(
    'Contains a logical operation for comparing the value of a field with a specified value.',
  )
  .configure({ ref: 'Operator' })

export type Operator = typeof OperatorSchema.infer

export const SelectorSchema = type({
  'fieldName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the field that the operator will be applied to. The field name is the "key" portion of the field definition in the pipeline definition syntax that is used by the AWS Data Pipeline API. If the field is not set on the object, the condition fails.',
    ),
  ),
  'operator?': OperatorSchema,
})
  .describe('A comparision that is used to determine whether a query should return this object.')
  .configure({ ref: 'Selector' })

export type Selector = typeof SelectorSchema.infer

export const SelectorListSchema = type(SelectorSchema)
  .array()
  .describe('The list of Selectors that define queries on individual fields.')
  .configure({ ref: 'SelectorList' })

export type SelectorList = typeof SelectorListSchema.infer

export const QuerySchema = type({
  'selectors?': type(SelectorListSchema).and(
    type('unknown').describe(
      'List of selectors that define the query. An object must satisfy all of the selectors to match the query.',
    ),
  ),
})
  .describe('Defines the query to run against an object.')
  .configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const IntSchema = type('number.integer').configure({ ref: 'int' })

export type Int = typeof IntSchema.infer

export const QueryObjectsInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  'query?': type(QuerySchema).and(
    type('unknown').describe(
      'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
    ),
  ),
  sphere: type(StringSchema).and(
    type('unknown').describe(
      'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
    ),
  ),
  'marker?': type(StringSchema).and(
    type('unknown').describe(
      'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>QueryObjects</code> with the marker value from the previous call to retrieve the next set of results.',
    ),
  ),
  'limit?': type(IntSchema).and(
    type('unknown').describe(
      'The maximum number of object names that <code>QueryObjects</code> will return in a single call. The default value is 100. ',
    ),
  ),
})
  .describe('Contains the parameters for QueryObjects.')
  .configure({ ref: 'QueryObjectsInput' })

export type QueryObjectsInput = typeof QueryObjectsInputSchema.infer

export const RemoveTagsOutputSchema = type({})
  .describe('Contains the output of RemoveTags.')
  .configure({ ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = typeof RemoveTagsOutputSchema.infer

export const RemoveTagsInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  tagKeys: type(StringListSchema).and(type('unknown').describe('The keys of the tags to remove.')),
})
  .describe('Contains the parameters for RemoveTags.')
  .configure({ ref: 'RemoveTagsInput' })

export type RemoveTagsInput = typeof RemoveTagsInputSchema.infer

export const ReportTaskProgressOutputSchema = type({
  canceled: type(BooleanSchema).and(
    type('unknown').describe(
      'If true, the calling task runner should cancel processing of the task. The task runner does not need to call <a>SetTaskStatus</a> for canceled tasks.',
    ),
  ),
})
  .describe('Contains the output of ReportTaskProgress.')
  .configure({ ref: 'ReportTaskProgressOutput' })

export type ReportTaskProgressOutput = typeof ReportTaskProgressOutputSchema.infer

export const ReportTaskProgressInputSchema = type({
  taskId: type(TaskIdSchema).and(
    type('unknown').describe(
      'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
    ),
  ),
  'fields?': type(FieldListSchema).and(
    type('unknown').describe(
      'Key-value pairs that define the properties of the ReportTaskProgressInput object.',
    ),
  ),
})
  .describe('Contains the parameters for ReportTaskProgress.')
  .configure({ ref: 'ReportTaskProgressInput' })

export type ReportTaskProgressInput = typeof ReportTaskProgressInputSchema.infer

export const ReportTaskRunnerHeartbeatOutputSchema = type({
  terminate: type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the calling task runner should terminate.'),
  ),
})
  .describe('Contains the output of ReportTaskRunnerHeartbeat.')
  .configure({ ref: 'ReportTaskRunnerHeartbeatOutput' })

export type ReportTaskRunnerHeartbeatOutput = typeof ReportTaskRunnerHeartbeatOutputSchema.infer

export const ReportTaskRunnerHeartbeatInputSchema = type({
  taskrunnerId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the task runner. This value should be unique across your AWS account. In the case of AWS Data Pipeline Task Runner launched on a resource managed by AWS Data Pipeline, the web service provides a unique identifier when it launches the application. If you have written a custom task runner, you should assign a unique identifier for the task runner.',
    ),
  ),
  'workerGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
    ),
  ),
  'hostname?': type(IdSchema).and(
    type('unknown').describe('The public DNS name of the task runner.'),
  ),
})
  .describe('Contains the parameters for ReportTaskRunnerHeartbeat.')
  .configure({ ref: 'ReportTaskRunnerHeartbeatInput' })

export type ReportTaskRunnerHeartbeatInput = typeof ReportTaskRunnerHeartbeatInputSchema.infer

export const SetStatusInputSchema = type({
  pipelineId: type(IdSchema).and(
    type('unknown').describe('The ID of the pipeline that contains the objects.'),
  ),
  objectIds: type(IdListSchema).and(
    type('unknown').describe(
      'The IDs of the objects. The corresponding objects can be either physical or components, but not a mix of both types.',
    ),
  ),
  status: type(StringSchema).and(
    type('unknown').describe(
      'The status to be set on all the objects specified in <code>objectIds</code>. For components, use <code>PAUSE</code> or <code>RESUME</code>. For instances, use <code>TRY_CANCEL</code>, <code>RERUN</code>, or <code>MARK_FINISHED</code>.',
    ),
  ),
})
  .describe('Contains the parameters for SetStatus.')
  .configure({ ref: 'SetStatusInput' })

export type SetStatusInput = typeof SetStatusInputSchema.infer

export const SetTaskStatusOutputSchema = type({})
  .describe('Contains the output of SetTaskStatus.')
  .configure({ ref: 'SetTaskStatusOutput' })

export type SetTaskStatusOutput = typeof SetTaskStatusOutputSchema.infer

export const TaskStatusSchema = type("'FINISHED' | 'FAILED' | 'FALSE'").configure({
  ref: 'TaskStatus',
})

export type TaskStatus = typeof TaskStatusSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'errorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const SetTaskStatusInputSchema = type({
  taskId: type(TaskIdSchema).and(
    type('unknown').describe(
      'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
    ),
  ),
  taskStatus: type(TaskStatusSchema).and(
    type('unknown').describe(
      'If <code>FINISHED</code>, the task successfully completed. If <code>FAILED</code>, the task ended unsuccessfully. Preconditions use false.',
    ),
  ),
  'errorId?': type(StringSchema).and(
    type('unknown').describe(
      'If an error occurred during the task, this value specifies the error code. This value is set on the physical attempt object. It is used to display error information to the user. It should not start with string "Service_" which is reserved by the system.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'If an error occurred during the task, this value specifies a text description of the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
    ),
  ),
  'errorStackTrace?': type(StringSchema).and(
    type('unknown').describe(
      'If an error occurred during the task, this value specifies the stack trace associated with the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
    ),
  ),
})
  .describe('Contains the parameters for SetTaskStatus.')
  .configure({ ref: 'SetTaskStatusInput' })

export type SetTaskStatusInput = typeof SetTaskStatusInputSchema.infer

export const ValidatePipelineDefinitionOutputSchema = type({
  'validationErrors?': type(ValidationErrorsSchema).and(
    type('unknown').describe('Any validation errors that were found.'),
  ),
  'validationWarnings?': type(ValidationWarningsSchema).and(
    type('unknown').describe('Any validation warnings that were found.'),
  ),
  errored: type(BooleanSchema).and(
    type('unknown').describe('Indicates whether there were validation errors.'),
  ),
})
  .describe('Contains the output of ValidatePipelineDefinition.')
  .configure({ ref: 'ValidatePipelineDefinitionOutput' })

export type ValidatePipelineDefinitionOutput = typeof ValidatePipelineDefinitionOutputSchema.infer

export const ValidatePipelineDefinitionInputSchema = type({
  pipelineId: type(IdSchema).and(type('unknown').describe('The ID of the pipeline.')),
  pipelineObjects: type(PipelineObjectListSchema).and(
    type('unknown').describe(
      'The objects that define the pipeline changes to validate against the pipeline.',
    ),
  ),
  'parameterObjects?': type(ParameterObjectListSchema).and(
    type('unknown').describe('The parameter objects used with the pipeline.'),
  ),
  'parameterValues?': type(ParameterValueListSchema).and(
    type('unknown').describe('The parameter values used with the pipeline.'),
  ),
})
  .describe('Contains the parameters for ValidatePipelineDefinition.')
  .configure({ ref: 'ValidatePipelineDefinitionInput' })

export type ValidatePipelineDefinitionInput = typeof ValidatePipelineDefinitionInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
