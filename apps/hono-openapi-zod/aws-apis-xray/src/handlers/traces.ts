import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ NextToken: z.string().exactOptional() })),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      TraceIds: z
        .array(TraceIdSchema)
        .meta({ description: 'Specify the trace IDs of requests for which to retrieve segments.' }),
      NextToken: z.string().meta({ description: 'Pagination token.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
