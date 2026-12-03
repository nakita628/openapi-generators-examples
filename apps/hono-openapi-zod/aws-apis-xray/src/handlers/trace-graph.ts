import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        .meta({ description: 'Trace IDs of requests for which to generate a service graph.' }),
      NextToken: z.string().meta({ description: 'Pagination token.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
