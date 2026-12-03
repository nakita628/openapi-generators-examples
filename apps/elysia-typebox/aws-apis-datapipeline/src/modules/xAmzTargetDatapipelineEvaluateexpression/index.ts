import { Elysia } from 'elysia'
import {
  EvaluateExpressionInputSchema,
  EvaluateExpressionOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  TaskNotFoundExceptionSchema,
  IdSchema,
  LongStringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineEvaluateexpressionModel } from './model'

export const xAmzTargetDatapipelineEvaluateexpression = new Elysia()
  .model({
    EvaluateExpressionInput: EvaluateExpressionInputSchema,
    EvaluateExpressionOutput: EvaluateExpressionOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    TaskNotFoundException: TaskNotFoundExceptionSchema,
    Id: IdSchema,
    LongString: LongStringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.EvaluateExpression', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineEvaluateexpressionModel.EvaluateExpressionHeaders,
    body: 'EvaluateExpressionInput',
    response: {
      200: 'EvaluateExpressionOutput',
      480: 'InternalServiceError',
      481: 'TaskNotFoundException',
      482: 'InvalidRequestException',
      483: 'PipelineNotFoundException',
      484: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description:
        'Task runners call <code>EvaluateExpression</code> to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3.',
      operationId: 'EvaluateExpression',
    },
  })
