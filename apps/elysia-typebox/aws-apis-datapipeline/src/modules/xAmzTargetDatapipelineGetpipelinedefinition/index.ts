import { Elysia } from 'elysia'
import {
  FieldSchema,
  GetPipelineDefinitionInputSchema,
  GetPipelineDefinitionOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ParameterAttributeSchema,
  ParameterAttributeListSchema,
  ParameterObjectSchema,
  ParameterObjectListSchema,
  ParameterValueSchema,
  ParameterValueListSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  PipelineObjectSchema,
  PipelineObjectListSchema,
  AttributeNameStringSchema,
  AttributeValueStringSchema,
  FieldListSchema,
  FieldNameStringSchema,
  FieldStringValueSchema,
  IdSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineGetpipelinedefinitionModel } from './model'

export const xAmzTargetDatapipelineGetpipelinedefinition = new Elysia()
  .model({
    Field: FieldSchema,
    GetPipelineDefinitionInput: GetPipelineDefinitionInputSchema,
    GetPipelineDefinitionOutput: GetPipelineDefinitionOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ParameterAttribute: ParameterAttributeSchema,
    ParameterAttributeList: ParameterAttributeListSchema,
    ParameterObject: ParameterObjectSchema,
    ParameterObjectList: ParameterObjectListSchema,
    ParameterValue: ParameterValueSchema,
    ParameterValueList: ParameterValueListSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    PipelineObject: PipelineObjectSchema,
    PipelineObjectList: PipelineObjectListSchema,
    AttributeNameString: AttributeNameStringSchema,
    AttributeValueString: AttributeValueStringSchema,
    FieldList: FieldListSchema,
    FieldNameString: FieldNameStringSchema,
    FieldStringValue: FieldStringValueSchema,
    Id: IdSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.GetPipelineDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineGetpipelinedefinitionModel.GetPipelineDefinitionHeaders,
    body: 'GetPipelineDefinitionInput',
    response: {
      200: 'GetPipelineDefinitionOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
      482: 'PipelineNotFoundException',
      483: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Gets the definition of the specified pipeline. You can call <code>GetPipelineDefinition</code> to retrieve the pipeline definition that you provided using <a>PutPipelineDefinition</a>.',
      operationId: 'GetPipelineDefinition',
    },
  })
