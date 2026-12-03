import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  PipelineExecutionNotFoundExceptionSchema,
  ListActionExecutionsOutputSchema,
  ListActionExecutionsInputSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709ListActionExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
  describeRoute({
    operationId: 'ListActionExecutions',
    description: 'Lists the action executions that have occurred in a pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListActionExecutionsOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '483': {
        description: 'PipelineExecutionNotFoundException',
        content: {
          'application/json': { schema: resolver(PipelineExecutionNotFoundExceptionSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodePipeline_20150709.ListActionExecutions'",
    }),
  ),
  validator('json', ListActionExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
