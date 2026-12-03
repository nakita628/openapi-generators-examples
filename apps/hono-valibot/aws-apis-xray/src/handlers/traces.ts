import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TraceIdSchema } from '../components'

export const tracesHandler = new Hono().post(
  '/Traces',
  sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
  sValidator(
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
  sValidator(
    'json',
    v.object({
      TraceIds: v.pipe(
        v.array(TraceIdSchema),
        v.description('Specify the trace IDs of requests for which to retrieve segments.'),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
