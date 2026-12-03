import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListPipelinesOutputSchema,
  ListPipelinesInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709ListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
  describeRoute({
    operationId: 'ListPipelines',
    description: 'Gets a summary of all of the pipelines associated with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListPipelinesOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.ListPipelines'",
    }),
  ),
  validator('json', ListPipelinesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
