import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      TraceIds: v.pipe(
        v.array(TraceIdSchema),
        v.description('Trace IDs of requests for which to generate a service graph.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
