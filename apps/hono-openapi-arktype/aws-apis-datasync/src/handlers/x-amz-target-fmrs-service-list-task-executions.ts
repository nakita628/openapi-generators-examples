import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  ListTaskExecutionsResponseSchema,
  ListTaskExecutionsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceListTaskExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTaskExecutions',
  describeRoute({
    operationId: 'ListTaskExecutions',
    description: 'Returns a list of executed tasks.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTaskExecutionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'FmrsService.ListTaskExecutions'",
    }),
  ),
  validator('json', ListTaskExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
