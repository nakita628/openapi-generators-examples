import { t } from 'elysia'

export const ActivatePipelineOutputSchema = t.Object(
  {},
  { description: 'Contains the output of ActivatePipeline.' },
)

export const IdSchema = t.String({ minLength: 1, maxLength: 1024 })

export const FieldNameStringSchema = t.String({ minLength: 1, maxLength: 256 })

export const FieldStringValueSchema = t.String({ minLength: 0, maxLength: 10240 })

export const ParameterValueSchema = t.Object(
  {
    id: t.Intersect([FieldNameStringSchema, t.Unknown()]),
    stringValue: t.Intersect([FieldStringValueSchema, t.Unknown()]),
  },
  { description: 'A value or list of parameter values. ' },
)

export const ParameterValueListSchema = t.Array(ParameterValueSchema)

export const TimestampSchema = t.Date()

export const ActivatePipelineInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    parameterValues: t.Optional(t.Intersect([ParameterValueListSchema, t.Unknown()])),
    startTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ActivatePipelineInput', description: 'Contains the parameters for ActivatePipeline.' },
)

export const PipelineNotFoundExceptionSchema = t.Unknown()

export const PipelineDeletedExceptionSchema = t.Unknown()

export const InternalServiceErrorSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const AddTagsOutputSchema = t.Object({}, { description: 'Contains the output of AddTags.' })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Tags are key/value pairs defined by a user and associated with a pipeline to control access. AWS Data Pipeline allows you to associate ten tags per pipeline. For more information, see <a href="http://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/dp-control-access.html">Controlling User Access to Pipelines</a> in the <i>AWS Data Pipeline Developer Guide</i>.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 10 })

export const AddTagsInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsInput', description: 'Contains the parameters for AddTags.' },
)

export const CreatePipelineOutputSchema = t.Object(
  { pipelineId: t.Intersect([IdSchema, t.Unknown()]) },
  { description: 'Contains the output of CreatePipeline.' },
)

export const StringSchema = t.String({ minLength: 0, maxLength: 1024 })

export const CreatePipelineInputSchema = t.Object(
  {
    name: t.Intersect([IdSchema, t.Unknown()]),
    uniqueId: t.Intersect([IdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePipelineInput', description: 'Contains the parameters for CreatePipeline.' },
)

export const DeactivatePipelineOutputSchema = t.Object(
  {},
  { description: 'Contains the output of DeactivatePipeline.' },
)

export const CancelActiveSchema = t.Boolean()

export const DeactivatePipelineInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    cancelActive: t.Optional(t.Intersect([CancelActiveSchema, t.Unknown()])),
  },
  {
    title: 'DeactivatePipelineInput',
    description: 'Contains the parameters for DeactivatePipeline.',
  },
)

export const DeletePipelineInputSchema = t.Object(
  { pipelineId: t.Intersect([IdSchema, t.Unknown()]) },
  { title: 'DeletePipelineInput', description: 'Contains the parameters for DeletePipeline.' },
)

export const FieldSchema = t.Object(
  {
    key: t.Intersect([FieldNameStringSchema, t.Unknown()]),
    stringValue: t.Optional(t.Intersect([FieldStringValueSchema, t.Unknown()])),
    refValue: t.Optional(t.Intersect([FieldNameStringSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair that describes a property of a pipeline object. The value is specified as either a string value (<code>StringValue</code>) or a reference to another object (<code>RefValue</code>) but not as both.',
  },
)

export const FieldListSchema = t.Array(FieldSchema)

export const PipelineObjectSchema = t.Object(
  {
    id: t.Intersect([IdSchema, t.Unknown()]),
    name: t.Intersect([IdSchema, t.Unknown()]),
    fields: t.Intersect([FieldListSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about a pipeline object. This can be a logical, physical, or physical attempt pipeline object. The complete set of components of a pipeline defines the pipeline.',
  },
)

export const PipelineObjectListSchema = t.Array(PipelineObjectSchema)

export const BooleanSchema = t.Boolean()

export const DescribeObjectsOutputSchema = t.Object(
  {
    pipelineObjects: t.Intersect([PipelineObjectListSchema, t.Unknown()]),
    marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hasMoreResults: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains the output of DescribeObjects.' },
)

export const IdListSchema = t.Array(IdSchema)

export const DescribeObjectsInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    objectIds: t.Intersect([IdListSchema, t.Unknown()]),
    evaluateExpressions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeObjectsInput', description: 'Contains the parameters for DescribeObjects.' },
)

export const PipelineDescriptionSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    name: t.Intersect([IdSchema, t.Unknown()]),
    fields: t.Intersect([FieldListSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Contains pipeline metadata.' },
)

export const PipelineDescriptionListSchema = t.Array(PipelineDescriptionSchema)

export const DescribePipelinesOutputSchema = t.Object(
  { pipelineDescriptionList: t.Intersect([PipelineDescriptionListSchema, t.Unknown()]) },
  { description: 'Contains the output of DescribePipelines.' },
)

export const DescribePipelinesInputSchema = t.Object(
  { pipelineIds: t.Intersect([IdListSchema, t.Unknown()]) },
  {
    title: 'DescribePipelinesInput',
    description: 'Contains the parameters for DescribePipelines.',
  },
)

export const LongStringSchema = t.String({ minLength: 0, maxLength: 20971520 })

export const EvaluateExpressionOutputSchema = t.Object(
  { evaluatedExpression: t.Intersect([LongStringSchema, t.Unknown()]) },
  { description: 'Contains the output of EvaluateExpression.' },
)

export const EvaluateExpressionInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    objectId: t.Intersect([IdSchema, t.Unknown()]),
    expression: t.Intersect([LongStringSchema, t.Unknown()]),
  },
  {
    title: 'EvaluateExpressionInput',
    description: 'Contains the parameters for EvaluateExpression.',
  },
)

export const TaskNotFoundExceptionSchema = t.Unknown()

export const AttributeNameStringSchema = t.String({ minLength: 1, maxLength: 256 })

export const AttributeValueStringSchema = t.String({ minLength: 0, maxLength: 10240 })

export const ParameterAttributeSchema = t.Object(
  {
    key: t.Intersect([AttributeNameStringSchema, t.Unknown()]),
    stringValue: t.Intersect([AttributeValueStringSchema, t.Unknown()]),
  },
  { description: 'The attributes allowed or specified with a parameter object.' },
)

export const ParameterAttributeListSchema = t.Array(ParameterAttributeSchema)

export const ParameterObjectSchema = t.Object(
  {
    id: t.Intersect([FieldNameStringSchema, t.Unknown()]),
    attributes: t.Intersect([ParameterAttributeListSchema, t.Unknown()]),
  },
  { description: 'Contains information about a parameter object.' },
)

export const ParameterObjectListSchema = t.Array(ParameterObjectSchema)

export const GetPipelineDefinitionOutputSchema = t.Object(
  {
    pipelineObjects: t.Optional(t.Intersect([PipelineObjectListSchema, t.Unknown()])),
    parameterObjects: t.Optional(t.Intersect([ParameterObjectListSchema, t.Unknown()])),
    parameterValues: t.Optional(t.Intersect([ParameterValueListSchema, t.Unknown()])),
  },
  { description: 'Contains the output of GetPipelineDefinition.' },
)

export const GetPipelineDefinitionInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    title: 'GetPipelineDefinitionInput',
    description: 'Contains the parameters for GetPipelineDefinition.',
  },
)

export const PipelineIdNameSchema = t.Object(
  {
    id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'Contains the name and identifier of a pipeline.' },
)

export const PipelineListSchema = t.Array(PipelineIdNameSchema)

export const ListPipelinesOutputSchema = t.Object(
  {
    pipelineIdList: t.Intersect([PipelineListSchema, t.Unknown()]),
    marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hasMoreResults: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains the output of ListPipelines.' },
)

export const ListPipelinesInputSchema = t.Object(
  { marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'ListPipelinesInput', description: 'Contains the parameters for ListPipelines.' },
)

export const TaskIdSchema = t.String({ minLength: 1, maxLength: 2048 })

export const PipelineObjectMapSchema = t.Record(t.String(), PipelineObjectSchema)

export const TaskObjectSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([TaskIdSchema, t.Unknown()])),
    pipelineId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    attemptId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    objects: t.Optional(t.Intersect([PipelineObjectMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a pipeline task that is assigned to a task runner.' },
)

export const PollForTaskOutputSchema = t.Object(
  { taskObject: t.Optional(t.Intersect([TaskObjectSchema, t.Unknown()])) },
  { description: 'Contains the output of PollForTask.' },
)

export const InstanceIdentitySchema = t.Object(
  {
    document: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    signature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p><p>Identity information for the EC2 instance that is hosting the task runner. You can get this value by calling a metadata URI from the EC2 instance. For more information, see <a href="http://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AESDG-chapter-instancedata.html">Instance Metadata</a> in the <i>Amazon Elastic Compute Cloud User Guide.</i> Passing in this value proves that your task runner is running on an EC2 instance, and ensures the proper AWS Data Pipeline service charges are applied to your pipeline.</p></p>',
  },
)

export const PollForTaskInputSchema = t.Object(
  {
    workerGroup: t.Intersect([StringSchema, t.Unknown()]),
    hostname: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    instanceIdentity: t.Optional(t.Intersect([InstanceIdentitySchema, t.Unknown()])),
  },
  { title: 'PollForTaskInput', description: 'Contains the parameters for PollForTask.' },
)

export const ValidationMessageSchema = t.String({ minLength: 0, maxLength: 10000 })

export const ValidationMessagesSchema = t.Array(ValidationMessageSchema)

export const ValidationErrorSchema = t.Object(
  {
    id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    errors: t.Optional(t.Intersect([ValidationMessagesSchema, t.Unknown()])),
  },
  {
    description:
      'Defines a validation error. Validation errors prevent pipeline activation. The set of validation errors that can be returned are defined by AWS Data Pipeline.',
  },
)

export const ValidationErrorsSchema = t.Array(ValidationErrorSchema)

export const ValidationWarningSchema = t.Object(
  {
    id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([ValidationMessagesSchema, t.Unknown()])),
  },
  {
    description:
      'Defines a validation warning. Validation warnings do not prevent pipeline activation. The set of validation warnings that can be returned are defined by AWS Data Pipeline.',
  },
)

export const ValidationWarningsSchema = t.Array(ValidationWarningSchema)

export const PutPipelineDefinitionOutputSchema = t.Object(
  {
    validationErrors: t.Optional(t.Intersect([ValidationErrorsSchema, t.Unknown()])),
    validationWarnings: t.Optional(t.Intersect([ValidationWarningsSchema, t.Unknown()])),
    errored: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'Contains the output of PutPipelineDefinition.' },
)

export const PutPipelineDefinitionInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    pipelineObjects: t.Intersect([PipelineObjectListSchema, t.Unknown()]),
    parameterObjects: t.Optional(t.Intersect([ParameterObjectListSchema, t.Unknown()])),
    parameterValues: t.Optional(t.Intersect([ParameterValueListSchema, t.Unknown()])),
  },
  {
    title: 'PutPipelineDefinitionInput',
    description: 'Contains the parameters for PutPipelineDefinition.',
  },
)

export const QueryObjectsOutputSchema = t.Object(
  {
    ids: t.Optional(t.Intersect([IdListSchema, t.Unknown()])),
    marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hasMoreResults: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Contains the output of QueryObjects.' },
)

export const OperatorTypeSchema = t.UnionEnum(['EQ', 'REF_EQ', 'LE', 'GE', 'BETWEEN'], {
  default: undefined,
})

export const StringListSchema = t.Array(StringSchema)

export const OperatorSchema = t.Object(
  {
    type: t.Optional(t.Intersect([OperatorTypeSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains a logical operation for comparing the value of a field with a specified value.',
  },
)

export const SelectorSchema = t.Object(
  {
    fieldName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    operator: t.Optional(OperatorSchema),
  },
  {
    description:
      'A comparision that is used to determine whether a query should return this object.',
  },
)

export const SelectorListSchema = t.Array(SelectorSchema, {
  description: 'The list of Selectors that define queries on individual fields.',
})

export const QuerySchema = t.Object(
  { selectors: t.Optional(t.Intersect([SelectorListSchema, t.Unknown()])) },
  { description: 'Defines the query to run against an object.' },
)

export const IntSchema = t.Integer({ maximum: 9007199254740991 })

export const QueryObjectsInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    query: t.Optional(t.Intersect([QuerySchema, t.Unknown()])),
    sphere: t.Intersect([StringSchema, t.Unknown()]),
    marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    limit: t.Optional(t.Intersect([IntSchema, t.Unknown()])),
  },
  { title: 'QueryObjectsInput', description: 'Contains the parameters for QueryObjects.' },
)

export const RemoveTagsOutputSchema = t.Object(
  {},
  { description: 'Contains the output of RemoveTags.' },
)

export const RemoveTagsInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    tagKeys: t.Intersect([StringListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsInput', description: 'Contains the parameters for RemoveTags.' },
)

export const ReportTaskProgressOutputSchema = t.Object(
  { canceled: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Contains the output of ReportTaskProgress.' },
)

export const ReportTaskProgressInputSchema = t.Object(
  {
    taskId: t.Intersect([TaskIdSchema, t.Unknown()]),
    fields: t.Optional(t.Intersect([FieldListSchema, t.Unknown()])),
  },
  {
    title: 'ReportTaskProgressInput',
    description: 'Contains the parameters for ReportTaskProgress.',
  },
)

export const ReportTaskRunnerHeartbeatOutputSchema = t.Object(
  { terminate: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Contains the output of ReportTaskRunnerHeartbeat.' },
)

export const ReportTaskRunnerHeartbeatInputSchema = t.Object(
  {
    taskrunnerId: t.Intersect([IdSchema, t.Unknown()]),
    workerGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  {
    title: 'ReportTaskRunnerHeartbeatInput',
    description: 'Contains the parameters for ReportTaskRunnerHeartbeat.',
  },
)

export const SetStatusInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    objectIds: t.Intersect([IdListSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'SetStatusInput', description: 'Contains the parameters for SetStatus.' },
)

export const SetTaskStatusOutputSchema = t.Object(
  {},
  { description: 'Contains the output of SetTaskStatus.' },
)

export const TaskStatusSchema = t.UnionEnum(['FINISHED', 'FAILED', 'FALSE'], { default: undefined })

export const ErrorMessageSchema = t.String()

export const SetTaskStatusInputSchema = t.Object(
  {
    taskId: t.Intersect([TaskIdSchema, t.Unknown()]),
    taskStatus: t.Intersect([TaskStatusSchema, t.Unknown()]),
    errorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    errorStackTrace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SetTaskStatusInput', description: 'Contains the parameters for SetTaskStatus.' },
)

export const ValidatePipelineDefinitionOutputSchema = t.Object(
  {
    validationErrors: t.Optional(t.Intersect([ValidationErrorsSchema, t.Unknown()])),
    validationWarnings: t.Optional(t.Intersect([ValidationWarningsSchema, t.Unknown()])),
    errored: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'Contains the output of ValidatePipelineDefinition.' },
)

export const ValidatePipelineDefinitionInputSchema = t.Object(
  {
    pipelineId: t.Intersect([IdSchema, t.Unknown()]),
    pipelineObjects: t.Intersect([PipelineObjectListSchema, t.Unknown()]),
    parameterObjects: t.Optional(t.Intersect([ParameterObjectListSchema, t.Unknown()])),
    parameterValues: t.Optional(t.Intersect([ParameterValueListSchema, t.Unknown()])),
  },
  {
    title: 'ValidatePipelineDefinitionInput',
    description: 'Contains the parameters for ValidatePipelineDefinition.',
  },
)
