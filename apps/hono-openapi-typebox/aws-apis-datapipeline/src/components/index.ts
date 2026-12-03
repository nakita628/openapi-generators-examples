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

export const ActivatePipelineOutputSchema = Type.Object(
  {},
  { ref: 'ActivatePipelineOutput', description: 'Contains the output of ActivatePipeline.' },
)

export type ActivatePipelineOutput = Static<typeof ActivatePipelineOutputSchema>

export const IdSchema = Type.String({ ref: 'id', minLength: 1, maxLength: 1024 })

export type Id = Static<typeof IdSchema>

export const FieldNameStringSchema = Type.String({
  ref: 'fieldNameString',
  minLength: 1,
  maxLength: 256,
})

export type FieldNameString = Static<typeof FieldNameStringSchema>

export const FieldStringValueSchema = Type.String({
  ref: 'fieldStringValue',
  minLength: 0,
  maxLength: 10240,
})

export type FieldStringValue = Static<typeof FieldStringValueSchema>

export const ParameterValueSchema = Type.Object(
  {
    id: Type.Intersect([
      FieldNameStringSchema,
      Type.Any({ description: 'The ID of the parameter value.' }),
    ]),
    stringValue: Type.Intersect([
      FieldStringValueSchema,
      Type.Any({ description: 'The field value, expressed as a String.' }),
    ]),
  },
  { ref: 'ParameterValue', description: 'A value or list of parameter values. ' },
)

export type ParameterValue = Static<typeof ParameterValueSchema>

export const ParameterValueListSchema = Type.Array(ParameterValueSchema, {
  ref: 'ParameterValueList',
})

export type ParameterValueList = Static<typeof ParameterValueListSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ActivatePipelineInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    parameterValues: Type.Optional(
      Type.Intersect([
        ParameterValueListSchema,
        Type.Any({
          description: 'A list of parameter values to pass to the pipeline at activation.',
        }),
      ]),
    ),
    startTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time to resume the pipeline. By default, the pipeline resumes from the last completed execution.',
        }),
      ]),
    ),
  },
  { ref: 'ActivatePipelineInput', description: 'Contains the parameters for ActivatePipeline.' },
)

export type ActivatePipelineInput = Static<typeof ActivatePipelineInputSchema>

export const PipelineNotFoundExceptionSchema = Type.Any({ ref: 'PipelineNotFoundException' })

export type PipelineNotFoundException = Static<typeof PipelineNotFoundExceptionSchema>

export const PipelineDeletedExceptionSchema = Type.Any({ ref: 'PipelineDeletedException' })

export type PipelineDeletedException = Static<typeof PipelineDeletedExceptionSchema>

export const InternalServiceErrorSchema = Type.Any({ ref: 'InternalServiceError' })

export type InternalServiceError = Static<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const AddTagsOutputSchema = Type.Object(
  {},
  { ref: 'AddTagsOutput', description: 'Contains the output of AddTags.' },
)

export type AddTagsOutput = Static<typeof AddTagsOutputSchema>

export const TagKeySchema = Type.String({ ref: 'tagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'tagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The key name of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
      }),
    ]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional value portion of a tag defined by a user. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'Tags are key/value pairs defined by a user and associated with a pipeline to control access. AWS Data Pipeline allows you to associate ten tags per pipeline. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'tagList', minItems: 0, maxItems: 10 })

export type TagList = Static<typeof TagListSchema>

export const AddTagsInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to add, as key/value pairs.' }),
    ]),
  },
  { ref: 'AddTagsInput', description: 'Contains the parameters for AddTags.' },
)

export type AddTagsInput = Static<typeof AddTagsInputSchema>

export const CreatePipelineOutputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID that AWS Data Pipeline assigns the newly created pipeline. For example, <code>df-06372391ZG65EXAMPLE</code>.',
      }),
    ]),
  },
  { ref: 'CreatePipelineOutput', description: 'Contains the output of CreatePipeline.' },
)

export type CreatePipelineOutput = Static<typeof CreatePipelineOutputSchema>

export const StringSchema = Type.String({ ref: 'string', minLength: 0, maxLength: 1024 })

export type String = Static<typeof StringSchema>

export const CreatePipelineInputSchema = Type.Object(
  {
    name: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The name for the pipeline. You can use the same name for multiple pipelines associated with your AWS account, because AWS Data Pipeline assigns each pipeline a unique pipeline identifier.',
      }),
    ]),
    uniqueId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          "A unique identifier. This identifier is not the same as the pipeline identifier assigned by AWS Data Pipeline. You are responsible for defining the format and ensuring the uniqueness of this identifier. You use this parameter to ensure idempotency during repeated calls to <code>CreatePipeline</code>. For example, if the first call to <code>CreatePipeline</code> does not succeed, you can pass in the same unique identifier and pipeline name combination on a subsequent call to <code>CreatePipeline</code>. <code>CreatePipeline</code> ensures that if a pipeline already exists with the same name and unique identifier, a new pipeline is not created. Instead, you'll receive the pipeline identifier from the previous attempt. The uniqueness of the name and unique identifier combination is scoped to the AWS account or IAM user credentials.",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for the pipeline.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to associate with the pipeline at creation. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePipelineInput', description: 'Contains the parameters for CreatePipeline.' },
)

export type CreatePipelineInput = Static<typeof CreatePipelineInputSchema>

export const DeactivatePipelineOutputSchema = Type.Object(
  {},
  { ref: 'DeactivatePipelineOutput', description: 'Contains the output of DeactivatePipeline.' },
)

export type DeactivatePipelineOutput = Static<typeof DeactivatePipelineOutputSchema>

export const CancelActiveSchema = Type.Boolean({ ref: 'cancelActive' })

export type CancelActive = Static<typeof CancelActiveSchema>

export const DeactivatePipelineInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    cancelActive: Type.Optional(
      Type.Intersect([
        CancelActiveSchema,
        Type.Any({
          description:
            'Indicates whether to cancel any running objects. The default is true, which sets the state of any running objects to <code>CANCELED</code>. If this value is false, the pipeline is deactivated after all running objects finish.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeactivatePipelineInput',
    description: 'Contains the parameters for DeactivatePipeline.',
  },
)

export type DeactivatePipelineInput = Static<typeof DeactivatePipelineInputSchema>

export const DeletePipelineInputSchema = Type.Object(
  { pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]) },
  { ref: 'DeletePipelineInput', description: 'Contains the parameters for DeletePipeline.' },
)

export type DeletePipelineInput = Static<typeof DeletePipelineInputSchema>

export const FieldSchema = Type.Object(
  {
    key: Type.Intersect([
      FieldNameStringSchema,
      Type.Any({ description: 'The field identifier.' }),
    ]),
    stringValue: Type.Optional(
      Type.Intersect([
        FieldStringValueSchema,
        Type.Any({ description: 'The field value, expressed as a String.' }),
      ]),
    ),
    refValue: Type.Optional(
      Type.Intersect([
        FieldNameStringSchema,
        Type.Any({
          description: 'The field value, expressed as the identifier of another object.',
        }),
      ]),
    ),
  },
  {
    ref: 'Field',
    description:
      'A key-value pair that describes a property of a pipeline object. The value is specified as either a string value (<code>StringValue</code>) or a reference to another object (<code>RefValue</code>) but not as both.',
  },
)

export type Field = Static<typeof FieldSchema>

export const FieldListSchema = Type.Array(FieldSchema, { ref: 'fieldList' })

export type FieldList = Static<typeof FieldListSchema>

export const PipelineObjectSchema = Type.Object(
  {
    id: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the object.' })]),
    name: Type.Intersect([IdSchema, Type.Any({ description: 'The name of the object.' })]),
    fields: Type.Intersect([
      FieldListSchema,
      Type.Any({ description: 'Key-value pairs that define the properties of the object.' }),
    ]),
  },
  {
    ref: 'PipelineObject',
    description:
      'Contains information about a pipeline object. This can be a logical, physical, or physical attempt pipeline object. The complete set of components of a pipeline defines the pipeline.',
  },
)

export type PipelineObject = Static<typeof PipelineObjectSchema>

export const PipelineObjectListSchema = Type.Array(PipelineObjectSchema, {
  ref: 'PipelineObjectList',
})

export type PipelineObjectList = Static<typeof PipelineObjectListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DescribeObjectsOutputSchema = Type.Object(
  {
    pipelineObjects: Type.Intersect([
      PipelineObjectListSchema,
      Type.Any({ description: 'An array of object definitions.' }),
    ]),
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the next page of results. To view the next page of results, call <code>DescribeObjects</code> again with this marker value. If the value is null, there are no more results.',
        }),
      ]),
    ),
    hasMoreResults: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether there are more results to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeObjectsOutput', description: 'Contains the output of DescribeObjects.' },
)

export type DescribeObjectsOutput = Static<typeof DescribeObjectsOutputSchema>

export const IdListSchema = Type.Array(IdSchema, { ref: 'idList' })

export type IdList = Static<typeof IdListSchema>

export const DescribeObjectsInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the pipeline that contains the object definitions.' }),
    ]),
    objectIds: Type.Intersect([
      IdListSchema,
      Type.Any({
        description:
          'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
      }),
    ]),
    evaluateExpressions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
        }),
      ]),
    ),
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>DescribeObjects</code> with the marker value from the previous call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeObjectsInput', description: 'Contains the parameters for DescribeObjects.' },
)

export type DescribeObjectsInput = Static<typeof DescribeObjectsInputSchema>

export const PipelineDescriptionSchema = Type.Object(
  {
    pipelineId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The pipeline identifier that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
      }),
    ]),
    name: Type.Intersect([IdSchema, Type.Any({ description: 'The name of the pipeline.' })]),
    fields: Type.Intersect([
      FieldListSchema,
      Type.Any({
        description:
          'A list of read-only fields that contain metadata about the pipeline: @userId, @accountId, and @pipelineState.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Description of the pipeline.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags to associated with a pipeline. Tags let you control access to pipelines. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'PipelineDescription', description: 'Contains pipeline metadata.' },
)

export type PipelineDescription = Static<typeof PipelineDescriptionSchema>

export const PipelineDescriptionListSchema = Type.Array(PipelineDescriptionSchema, {
  ref: 'PipelineDescriptionList',
})

export type PipelineDescriptionList = Static<typeof PipelineDescriptionListSchema>

export const DescribePipelinesOutputSchema = Type.Object(
  {
    pipelineDescriptionList: Type.Intersect([
      PipelineDescriptionListSchema,
      Type.Any({ description: 'An array of descriptions for the specified pipelines.' }),
    ]),
  },
  { ref: 'DescribePipelinesOutput', description: 'Contains the output of DescribePipelines.' },
)

export type DescribePipelinesOutput = Static<typeof DescribePipelinesOutputSchema>

export const DescribePipelinesInputSchema = Type.Object(
  {
    pipelineIds: Type.Intersect([
      IdListSchema,
      Type.Any({
        description:
          'The IDs of the pipelines to describe. You can pass as many as 25 identifiers in a single call. To obtain pipeline IDs, call <a>ListPipelines</a>.',
      }),
    ]),
  },
  { ref: 'DescribePipelinesInput', description: 'Contains the parameters for DescribePipelines.' },
)

export type DescribePipelinesInput = Static<typeof DescribePipelinesInputSchema>

export const LongStringSchema = Type.String({
  ref: 'longString',
  minLength: 0,
  maxLength: 20971520,
})

export type LongString = Static<typeof LongStringSchema>

export const EvaluateExpressionOutputSchema = Type.Object(
  {
    evaluatedExpression: Type.Intersect([
      LongStringSchema,
      Type.Any({ description: 'The evaluated expression.' }),
    ]),
  },
  { ref: 'EvaluateExpressionOutput', description: 'Contains the output of EvaluateExpression.' },
)

export type EvaluateExpressionOutput = Static<typeof EvaluateExpressionOutputSchema>

export const EvaluateExpressionInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    objectId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the object.' })]),
    expression: Type.Intersect([
      LongStringSchema,
      Type.Any({ description: 'The expression to evaluate.' }),
    ]),
  },
  {
    ref: 'EvaluateExpressionInput',
    description: 'Contains the parameters for EvaluateExpression.',
  },
)

export type EvaluateExpressionInput = Static<typeof EvaluateExpressionInputSchema>

export const TaskNotFoundExceptionSchema = Type.Any({ ref: 'TaskNotFoundException' })

export type TaskNotFoundException = Static<typeof TaskNotFoundExceptionSchema>

export const AttributeNameStringSchema = Type.String({
  ref: 'attributeNameString',
  minLength: 1,
  maxLength: 256,
})

export type AttributeNameString = Static<typeof AttributeNameStringSchema>

export const AttributeValueStringSchema = Type.String({
  ref: 'attributeValueString',
  minLength: 0,
  maxLength: 10240,
})

export type AttributeValueString = Static<typeof AttributeValueStringSchema>

export const ParameterAttributeSchema = Type.Object(
  {
    key: Type.Intersect([
      AttributeNameStringSchema,
      Type.Any({ description: 'The field identifier.' }),
    ]),
    stringValue: Type.Intersect([
      AttributeValueStringSchema,
      Type.Any({ description: 'The field value, expressed as a String.' }),
    ]),
  },
  {
    ref: 'ParameterAttribute',
    description: 'The attributes allowed or specified with a parameter object.',
  },
)

export type ParameterAttribute = Static<typeof ParameterAttributeSchema>

export const ParameterAttributeListSchema = Type.Array(ParameterAttributeSchema, {
  ref: 'ParameterAttributeList',
})

export type ParameterAttributeList = Static<typeof ParameterAttributeListSchema>

export const ParameterObjectSchema = Type.Object(
  {
    id: Type.Intersect([
      FieldNameStringSchema,
      Type.Any({ description: 'The ID of the parameter object. ' }),
    ]),
    attributes: Type.Intersect([
      ParameterAttributeListSchema,
      Type.Any({ description: 'The attributes of the parameter object.' }),
    ]),
  },
  { ref: 'ParameterObject', description: 'Contains information about a parameter object.' },
)

export type ParameterObject = Static<typeof ParameterObjectSchema>

export const ParameterObjectListSchema = Type.Array(ParameterObjectSchema, {
  ref: 'ParameterObjectList',
})

export type ParameterObjectList = Static<typeof ParameterObjectListSchema>

export const GetPipelineDefinitionOutputSchema = Type.Object(
  {
    pipelineObjects: Type.Optional(
      Type.Intersect([
        PipelineObjectListSchema,
        Type.Any({ description: 'The objects defined in the pipeline.' }),
      ]),
    ),
    parameterObjects: Type.Optional(
      Type.Intersect([
        ParameterObjectListSchema,
        Type.Any({ description: 'The parameter objects used in the pipeline definition.' }),
      ]),
    ),
    parameterValues: Type.Optional(
      Type.Intersect([
        ParameterValueListSchema,
        Type.Any({ description: 'The parameter values used in the pipeline definition.' }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineDefinitionOutput',
    description: 'Contains the output of GetPipelineDefinition.',
  },
)

export type GetPipelineDefinitionOutput = Static<typeof GetPipelineDefinitionOutputSchema>

export const GetPipelineDefinitionInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the pipeline definition to retrieve. Set this parameter to <code>latest</code> (default) to use the last definition saved to the pipeline or <code>active</code> to use the last definition that was activated.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetPipelineDefinitionInput',
    description: 'Contains the parameters for GetPipelineDefinition.',
  },
)

export type GetPipelineDefinitionInput = Static<typeof GetPipelineDefinitionInputSchema>

export const PipelineIdNameSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The ID of the pipeline that was assigned by AWS Data Pipeline. This is a string of the form <code>df-297EG78HU43EEXAMPLE</code>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The name of the pipeline.' })]),
    ),
  },
  { ref: 'PipelineIdName', description: 'Contains the name and identifier of a pipeline.' },
)

export type PipelineIdName = Static<typeof PipelineIdNameSchema>

export const PipelineListSchema = Type.Array(PipelineIdNameSchema, { ref: 'pipelineList' })

export type PipelineList = Static<typeof PipelineListSchema>

export const ListPipelinesOutputSchema = Type.Object(
  {
    pipelineIdList: Type.Intersect([
      PipelineListSchema,
      Type.Any({
        description:
          'The pipeline identifiers. If you require additional information about the pipelines, you can use these identifiers to call <a>DescribePipelines</a> and <a>GetPipelineDefinition</a>.',
      }),
    ]),
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the next page of results. To view the next page of results, call <code>ListPipelinesOutput</code> again with this marker value. If the value is null, there are no more results.',
        }),
      ]),
    ),
    hasMoreResults: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether there are more results that can be obtained by a subsequent call.',
        }),
      ]),
    ),
  },
  { ref: 'ListPipelinesOutput', description: 'Contains the output of ListPipelines.' },
)

export type ListPipelinesOutput = Static<typeof ListPipelinesOutputSchema>

export const ListPipelinesInputSchema = Type.Object(
  {
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>ListPipelines</code> with the marker value from the previous call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPipelinesInput', description: 'Contains the parameters for ListPipelines.' },
)

export type ListPipelinesInput = Static<typeof ListPipelinesInputSchema>

export const TaskIdSchema = Type.String({ ref: 'taskId', minLength: 1, maxLength: 2048 })

export type TaskId = Static<typeof TaskIdSchema>

export const PipelineObjectMapSchema = Type.Record(Type.String(), PipelineObjectSchema, {
  ref: 'PipelineObjectMap',
})

export type PipelineObjectMap = Static<typeof PipelineObjectMapSchema>

export const TaskObjectSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        TaskIdSchema,
        Type.Any({
          description:
            'An internal identifier for the task. This ID is passed to the <a>SetTaskStatus</a> and <a>ReportTaskProgress</a> actions.',
        }),
      ]),
    ),
    pipelineId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the pipeline that provided the task.' }),
      ]),
    ),
    attemptId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The ID of the pipeline task attempt object. AWS Data Pipeline uses this value to track how many times a task is attempted.',
        }),
      ]),
    ),
    objects: Type.Optional(
      Type.Intersect([
        PipelineObjectMapSchema,
        Type.Any({
          description:
            'Connection information for the location where the task runner will publish the output of the task.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskObject',
    description: 'Contains information about a pipeline task that is assigned to a task runner.',
  },
)

export type TaskObject = Static<typeof TaskObjectSchema>

export const PollForTaskOutputSchema = Type.Object(
  {
    taskObject: Type.Optional(
      Type.Intersect([
        TaskObjectSchema,
        Type.Any({
          description:
            'The information needed to complete the task that is being assigned to the task runner. One of the fields returned in this object is <code>taskId</code>, which contains an identifier for the task being assigned. The calling task runner uses <code>taskId</code> in subsequent calls to <a>ReportTaskProgress</a> and <a>SetTaskStatus</a>.',
        }),
      ]),
    ),
  },
  { ref: 'PollForTaskOutput', description: 'Contains the output of PollForTask.' },
)

export type PollForTaskOutput = Static<typeof PollForTaskOutputSchema>

export const InstanceIdentitySchema = Type.Object(
  {
    document: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A description of an EC2 instance that is generated when the instance is launched and exposed to the instance via the instance metadata service in the form of a JSON representation of an object.',
        }),
      ]),
    ),
    signature: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A signature which can be used to verify the accuracy and authenticity of the information provided in the instance identity document.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceIdentity',
    description:
      '<p><p>Identity information for the EC2 instance that is hosting the task runner. You can get this value by calling a metadata URI from the EC2 instance. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.</p></p>',
  },
)

export type InstanceIdentity = Static<typeof InstanceIdentitySchema>

export const PollForTaskInputSchema = Type.Object(
  {
    workerGroup: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code> in the call to <code>PollForTask</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
      }),
    ]),
    hostname: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The public DNS name of the calling task runner.' }),
      ]),
    ),
    instanceIdentity: Type.Optional(
      Type.Intersect([
        InstanceIdentitySchema,
        Type.Any({
          description:
            'Identity information for the EC2 instance that is hosting the task runner. You can get this value from the instance using <code>http://169.254.169.254/latest/meta-data/instance-id</code>. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.',
        }),
      ]),
    ),
  },
  { ref: 'PollForTaskInput', description: 'Contains the parameters for PollForTask.' },
)

export type PollForTaskInput = Static<typeof PollForTaskInputSchema>

export const ValidationMessageSchema = Type.String({
  ref: 'validationMessage',
  minLength: 0,
  maxLength: 10000,
})

export type ValidationMessage = Static<typeof ValidationMessageSchema>

export const ValidationMessagesSchema = Type.Array(ValidationMessageSchema, {
  ref: 'validationMessages',
})

export type ValidationMessages = Static<typeof ValidationMessagesSchema>

export const ValidationErrorSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the object that contains the validation error.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        ValidationMessagesSchema,
        Type.Any({ description: 'A description of the validation error.' }),
      ]),
    ),
  },
  {
    ref: 'ValidationError',
    description:
      'Defines a validation error. Validation errors prevent pipeline activation. The set of validation errors that can be returned are defined by AWS Data Pipeline.',
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = Type.Array(ValidationErrorSchema, { ref: 'ValidationErrors' })

export type ValidationErrors = Static<typeof ValidationErrorsSchema>

export const ValidationWarningSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the object that contains the validation warning.',
        }),
      ]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        ValidationMessagesSchema,
        Type.Any({ description: 'A description of the validation warning.' }),
      ]),
    ),
  },
  {
    ref: 'ValidationWarning',
    description:
      'Defines a validation warning. Validation warnings do not prevent pipeline activation. The set of validation warnings that can be returned are defined by AWS Data Pipeline.',
  },
)

export type ValidationWarning = Static<typeof ValidationWarningSchema>

export const ValidationWarningsSchema = Type.Array(ValidationWarningSchema, {
  ref: 'ValidationWarnings',
})

export type ValidationWarnings = Static<typeof ValidationWarningsSchema>

export const PutPipelineDefinitionOutputSchema = Type.Object(
  {
    validationErrors: Type.Optional(
      Type.Intersect([
        ValidationErrorsSchema,
        Type.Any({
          description:
            'The validation errors that are associated with the objects defined in <code>pipelineObjects</code>.',
        }),
      ]),
    ),
    validationWarnings: Type.Optional(
      Type.Intersect([
        ValidationWarningsSchema,
        Type.Any({
          description:
            'The validation warnings that are associated with the objects defined in <code>pipelineObjects</code>.',
        }),
      ]),
    ),
    errored: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether there were validation errors, and the pipeline definition is stored but cannot be activated until you correct the pipeline and call <code>PutPipelineDefinition</code> to commit the corrected pipeline.',
      }),
    ]),
  },
  {
    ref: 'PutPipelineDefinitionOutput',
    description: 'Contains the output of PutPipelineDefinition.',
  },
)

export type PutPipelineDefinitionOutput = Static<typeof PutPipelineDefinitionOutputSchema>

export const PutPipelineDefinitionInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    pipelineObjects: Type.Intersect([
      PipelineObjectListSchema,
      Type.Any({
        description:
          'The objects that define the pipeline. These objects overwrite the existing pipeline definition.',
      }),
    ]),
    parameterObjects: Type.Optional(
      Type.Intersect([
        ParameterObjectListSchema,
        Type.Any({ description: 'The parameter objects used with the pipeline.' }),
      ]),
    ),
    parameterValues: Type.Optional(
      Type.Intersect([
        ParameterValueListSchema,
        Type.Any({ description: 'The parameter values used with the pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'PutPipelineDefinitionInput',
    description: 'Contains the parameters for PutPipelineDefinition.',
  },
)

export type PutPipelineDefinitionInput = Static<typeof PutPipelineDefinitionInputSchema>

export const QueryObjectsOutputSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        IdListSchema,
        Type.Any({ description: 'The identifiers that match the query selectors.' }),
      ]),
    ),
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the next page of results. To view the next page of results, call <code>QueryObjects</code> again with this marker value. If the value is null, there are no more results.',
        }),
      ]),
    ),
    hasMoreResults: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether there are more results that can be obtained by a subsequent call.',
        }),
      ]),
    ),
  },
  { ref: 'QueryObjectsOutput', description: 'Contains the output of QueryObjects.' },
)

export type QueryObjectsOutput = Static<typeof QueryObjectsOutputSchema>

export const OperatorTypeSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('REF_EQ'),
    Type.Literal('LE'),
    Type.Literal('GE'),
    Type.Literal('BETWEEN'),
  ],
  { ref: 'OperatorType' },
)

export type OperatorType = Static<typeof OperatorTypeSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'stringList' })

export type StringList = Static<typeof StringListSchema>

export const OperatorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        OperatorTypeSchema,
        Type.Any({
          description:
            '<p> The logical operation to be performed: equal (<code>EQ</code>), equal reference (<code>REF_EQ</code>), less than or equal (<code>LE</code>), greater than or equal (<code>GE</code>), or between (<code>BETWEEN</code>). Equal reference (<code>REF_EQ</code>) can be used only with reference fields. The other comparison types can be used only with String fields. The comparison types you can use apply only to certain object fields, as detailed below. </p> <p> The comparison operators EQ and REF_EQ act on the following fields: </p> <ul> <li>name</li> <li>@sphere</li> <li>parent</li> <li>@componentParent</li> <li>@instanceParent</li> <li>@status</li> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p> The comparison operators <code>GE</code>, <code>LE</code>, and <code>BETWEEN</code> act on the following fields: </p> <ul> <li>@scheduledStartTime</li> <li>@scheduledEndTime</li> <li>@actualStartTime</li> <li>@actualEndTime</li> </ul> <p>Note that fields beginning with the at sign (@) are read-only and set by the web service. When you name fields, you should choose names containing only alpha-numeric values, as symbols may be reserved by AWS Data Pipeline. User-defined fields that you add to a pipeline should prefix their name with the string "my".</p>',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The value that the actual field value will be compared with.' }),
      ]),
    ),
  },
  {
    ref: 'Operator',
    description:
      'Contains a logical operation for comparing the value of a field with a specified value.',
  },
)

export type Operator = Static<typeof OperatorSchema>

export const SelectorSchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the field that the operator will be applied to. The field name is the "key" portion of the field definition in the pipeline definition syntax that is used by the AWS Data Pipeline API. If the field is not set on the object, the condition fails.',
        }),
      ]),
    ),
    operator: Type.Optional(OperatorSchema),
  },
  {
    ref: 'Selector',
    description:
      'A comparision that is used to determine whether a query should return this object.',
  },
)

export type Selector = Static<typeof SelectorSchema>

export const SelectorListSchema = Type.Array(SelectorSchema, {
  ref: 'SelectorList',
  description: 'The list of Selectors that define queries on individual fields.',
})

export type SelectorList = Static<typeof SelectorListSchema>

export const QuerySchema = Type.Object(
  {
    selectors: Type.Optional(
      Type.Intersect([
        SelectorListSchema,
        Type.Any({
          description:
            'List of selectors that define the query. An object must satisfy all of the selectors to match the query.',
        }),
      ]),
    ),
  },
  { ref: 'Query', description: 'Defines the query to run against an object.' },
)

export type Query = Static<typeof QuerySchema>

export const IntSchema = Type.Integer({ ref: 'int' })

export type Int = Static<typeof IntSchema>

export const QueryObjectsInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    query: Type.Optional(
      Type.Intersect([
        QuerySchema,
        Type.Any({
          description:
            'The query that defines the objects to be returned. The <code>Query</code> object can contain a maximum of ten selectors. The conditions in the query are limited to top-level String fields in the object. These filters can be applied to components, instances, and attempts.',
        }),
      ]),
    ),
    sphere: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Indicates whether the query applies to components or instances. The possible values are: <code>COMPONENT</code>, <code>INSTANCE</code>, and <code>ATTEMPT</code>.',
      }),
    ]),
    marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The starting point for the results to be returned. For the first call, this value should be empty. As long as there are more results, continue to call <code>QueryObjects</code> with the marker value from the previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    limit: Type.Optional(
      Type.Intersect([
        IntSchema,
        Type.Any({
          description:
            'The maximum number of object names that <code>QueryObjects</code> will return in a single call. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'QueryObjectsInput', description: 'Contains the parameters for QueryObjects.' },
)

export type QueryObjectsInput = Static<typeof QueryObjectsInputSchema>

export const RemoveTagsOutputSchema = Type.Object(
  {},
  { ref: 'RemoveTagsOutput', description: 'Contains the output of RemoveTags.' },
)

export type RemoveTagsOutput = Static<typeof RemoveTagsOutputSchema>

export const RemoveTagsInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    tagKeys: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The keys of the tags to remove.' }),
    ]),
  },
  { ref: 'RemoveTagsInput', description: 'Contains the parameters for RemoveTags.' },
)

export type RemoveTagsInput = Static<typeof RemoveTagsInputSchema>

export const ReportTaskProgressOutputSchema = Type.Object(
  {
    canceled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If true, the calling task runner should cancel processing of the task. The task runner does not need to call <a>SetTaskStatus</a> for canceled tasks.',
      }),
    ]),
  },
  { ref: 'ReportTaskProgressOutput', description: 'Contains the output of ReportTaskProgress.' },
)

export type ReportTaskProgressOutput = Static<typeof ReportTaskProgressOutputSchema>

export const ReportTaskProgressInputSchema = Type.Object(
  {
    taskId: Type.Intersect([
      TaskIdSchema,
      Type.Any({
        description:
          'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
      }),
    ]),
    fields: Type.Optional(
      Type.Intersect([
        FieldListSchema,
        Type.Any({
          description:
            'Key-value pairs that define the properties of the ReportTaskProgressInput object.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReportTaskProgressInput',
    description: 'Contains the parameters for ReportTaskProgress.',
  },
)

export type ReportTaskProgressInput = Static<typeof ReportTaskProgressInputSchema>

export const ReportTaskRunnerHeartbeatOutputSchema = Type.Object(
  {
    terminate: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Indicates whether the calling task runner should terminate.' }),
    ]),
  },
  {
    ref: 'ReportTaskRunnerHeartbeatOutput',
    description: 'Contains the output of ReportTaskRunnerHeartbeat.',
  },
)

export type ReportTaskRunnerHeartbeatOutput = Static<typeof ReportTaskRunnerHeartbeatOutputSchema>

export const ReportTaskRunnerHeartbeatInputSchema = Type.Object(
  {
    taskrunnerId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the task runner. This value should be unique across your AWS account. In the case of AWS Data Pipeline Task Runner launched on a resource managed by AWS Data Pipeline, the web service provides a unique identifier when it launches the application. If you have written a custom task runner, you should assign a unique identifier for the task runner.',
      }),
    ]),
    workerGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of task the task runner is configured to accept and process. The worker group is set as a field on objects in the pipeline when they are created. You can only specify a single value for <code>workerGroup</code>. There are no wildcard values permitted in <code>workerGroup</code>; the string must be an exact, case-sensitive, match.',
        }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The public DNS name of the task runner.' }),
      ]),
    ),
  },
  {
    ref: 'ReportTaskRunnerHeartbeatInput',
    description: 'Contains the parameters for ReportTaskRunnerHeartbeat.',
  },
)

export type ReportTaskRunnerHeartbeatInput = Static<typeof ReportTaskRunnerHeartbeatInputSchema>

export const SetStatusInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the pipeline that contains the objects.' }),
    ]),
    objectIds: Type.Intersect([
      IdListSchema,
      Type.Any({
        description:
          'The IDs of the objects. The corresponding objects can be either physical or components, but not a mix of both types.',
      }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The status to be set on all the objects specified in <code>objectIds</code>. For components, use <code>PAUSE</code> or <code>RESUME</code>. For instances, use <code>TRY_CANCEL</code>, <code>RERUN</code>, or <code>MARK_FINISHED</code>.',
      }),
    ]),
  },
  { ref: 'SetStatusInput', description: 'Contains the parameters for SetStatus.' },
)

export type SetStatusInput = Static<typeof SetStatusInputSchema>

export const SetTaskStatusOutputSchema = Type.Object(
  {},
  { ref: 'SetTaskStatusOutput', description: 'Contains the output of SetTaskStatus.' },
)

export type SetTaskStatusOutput = Static<typeof SetTaskStatusOutputSchema>

export const TaskStatusSchema = Type.Union(
  [Type.Literal('FINISHED'), Type.Literal('FAILED'), Type.Literal('FALSE')],
  { ref: 'TaskStatus' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const ErrorMessageSchema = Type.String({ ref: 'errorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const SetTaskStatusInputSchema = Type.Object(
  {
    taskId: Type.Intersect([
      TaskIdSchema,
      Type.Any({
        description:
          'The ID of the task assigned to the task runner. This value is provided in the response for <a>PollForTask</a>.',
      }),
    ]),
    taskStatus: Type.Intersect([
      TaskStatusSchema,
      Type.Any({
        description:
          'If <code>FINISHED</code>, the task successfully completed. If <code>FAILED</code>, the task ended unsuccessfully. Preconditions use false.',
      }),
    ]),
    errorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If an error occurred during the task, this value specifies the error code. This value is set on the physical attempt object. It is used to display error information to the user. It should not start with string "Service_" which is reserved by the system.',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'If an error occurred during the task, this value specifies a text description of the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
        }),
      ]),
    ),
    errorStackTrace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If an error occurred during the task, this value specifies the stack trace associated with the error. This value is set on the physical attempt object. It is used to display error information to the user. The web service does not parse this value.',
        }),
      ]),
    ),
  },
  { ref: 'SetTaskStatusInput', description: 'Contains the parameters for SetTaskStatus.' },
)

export type SetTaskStatusInput = Static<typeof SetTaskStatusInputSchema>

export const ValidatePipelineDefinitionOutputSchema = Type.Object(
  {
    validationErrors: Type.Optional(
      Type.Intersect([
        ValidationErrorsSchema,
        Type.Any({ description: 'Any validation errors that were found.' }),
      ]),
    ),
    validationWarnings: Type.Optional(
      Type.Intersect([
        ValidationWarningsSchema,
        Type.Any({ description: 'Any validation warnings that were found.' }),
      ]),
    ),
    errored: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Indicates whether there were validation errors.' }),
    ]),
  },
  {
    ref: 'ValidatePipelineDefinitionOutput',
    description: 'Contains the output of ValidatePipelineDefinition.',
  },
)

export type ValidatePipelineDefinitionOutput = Static<typeof ValidatePipelineDefinitionOutputSchema>

export const ValidatePipelineDefinitionInputSchema = Type.Object(
  {
    pipelineId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the pipeline.' })]),
    pipelineObjects: Type.Intersect([
      PipelineObjectListSchema,
      Type.Any({
        description:
          'The objects that define the pipeline changes to validate against the pipeline.',
      }),
    ]),
    parameterObjects: Type.Optional(
      Type.Intersect([
        ParameterObjectListSchema,
        Type.Any({ description: 'The parameter objects used with the pipeline.' }),
      ]),
    ),
    parameterValues: Type.Optional(
      Type.Intersect([
        ParameterValueListSchema,
        Type.Any({ description: 'The parameter values used with the pipeline.' }),
      ]),
    ),
  },
  {
    ref: 'ValidatePipelineDefinitionInput',
    description: 'Contains the parameters for ValidatePipelineDefinition.',
  },
)

export type ValidatePipelineDefinitionInput = Static<typeof ValidatePipelineDefinitionInputSchema>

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
