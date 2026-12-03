import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccessRequestCreateRequestSchema } from '../components'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    sValidator(
      'query',
      v.object({
        target: v.string(),
        user: v.optional(v.string()),
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['approval_status', 'message', 'requester', 'requester.name', 'target']),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests',
    sValidator('json', v.partial(v.object({ data: AccessRequestCreateRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    sValidator('param', v.object({ access_request_gid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    sValidator('param', v.object({ access_request_gid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
