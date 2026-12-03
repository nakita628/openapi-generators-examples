import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TraceIdSchema,
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTraceGraphResultSchema,
} from '../components'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
  describeRoute({
    operationId: 'GetTraceGraph',
    description: 'Retrieves a service graph for one or more specific trace IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTraceGraphResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'NextToken?': 'string' })),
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
    }),
  ),
  validator(
    'json',
    type({
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Trace IDs of requests for which to generate a service graph.'),
      'NextToken?': type('string').describe('Pagination token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
