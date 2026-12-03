import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TraceIdSchema } from '../components'

export const tracesHandler = new Hono().post(
  '/Traces',
  sValidator('query', z.object({ NextToken: z.string().exactOptional() })),
  sValidator(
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
  sValidator(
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
