import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BatchGetTracesResultSchema,
  TraceIdSchema,
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
} from '../components'

export const tracesHandler = new Hono().post(
  '/Traces',
  describeRoute({
    operationId: 'BatchGetTraces',
    description:
      'Retrieves a list of traces specified by ID. Each trace is a collection of segment documents that originates from a single request. Use <code>GetTraceSummaries</code> to get a list of trace IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetTracesResultSchema) } },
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
        .describe('Specify the trace IDs of requests for which to retrieve segments.'),
      'NextToken?': type('string').describe('Pagination token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
