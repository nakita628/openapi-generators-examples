import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PipelineNotFoundExceptionSchema,
  PipelineDeletedExceptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  EvaluateExpressionOutputSchema,
  EvaluateExpressionInputSchema,
  TaskNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDataPipelineEvaluateExpressionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.EvaluateExpression',
  describeRoute({
    operationId: 'EvaluateExpression',
    description:
      'Task runners call <code>EvaluateExpression</code> to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(EvaluateExpressionOutputSchema) } },
      },
      '480': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '481': {
        description: 'TaskNotFoundException',
        content: { 'application/json': { schema: resolver(TaskNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'PipelineDeletedException',
        content: { 'application/json': { schema: resolver(PipelineDeletedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DataPipeline.EvaluateExpression'",
    }),
  ),
  validator('json', EvaluateExpressionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
