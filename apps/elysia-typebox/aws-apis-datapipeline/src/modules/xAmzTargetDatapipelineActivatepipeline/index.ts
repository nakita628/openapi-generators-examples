import { Elysia } from 'elysia'
import {
  ActivatePipelineInputSchema,
  ActivatePipelineOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ParameterValueSchema,
  ParameterValueListSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  FieldNameStringSchema,
  FieldStringValueSchema,
  IdSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineActivatepipelineModel } from './model'

export const xAmzTargetDatapipelineActivatepipeline = new Elysia()
  .model({
    ActivatePipelineInput: ActivatePipelineInputSchema,
    ActivatePipelineOutput: ActivatePipelineOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ParameterValue: ParameterValueSchema,
    ParameterValueList: ParameterValueListSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    FieldNameString: FieldNameStringSchema,
    FieldStringValue: FieldStringValueSchema,
    Id: IdSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.ActivatePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineActivatepipelineModel.ActivatePipelineHeaders,
    body: 'ActivatePipelineInput',
    response: {
      200: 'ActivatePipelineOutput',
      480: 'PipelineNotFoundException',
      481: 'PipelineDeletedException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails.</p> <p>If you need to pause the pipeline to investigate an issue with a component, such as a data source or script, call <a>DeactivatePipeline</a>.</p> <p>To activate a finished pipeline, modify the end date for the pipeline and then activate it.</p>',
      operationId: 'ActivatePipeline',
    },
  })
