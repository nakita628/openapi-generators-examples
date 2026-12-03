import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccessRequestCreateRequestSchema } from '../components'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    sValidator(
      'query',
      z.object({
        target: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['approval_status', 'message', 'requester', 'requester.name', 'target']),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests',
    sValidator('json', z.object({ data: AccessRequestCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    sValidator('param', z.object({ access_request_gid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    sValidator('param', z.object({ access_request_gid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
