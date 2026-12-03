import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccessRequestCreateRequestSchema } from '../components'

export const accessRequestsHandler = new Hono()
  .get(
    '/access_requests',
    sValidator(
      'query',
      type({
        target: 'string',
        'user?': 'string',
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'approval_status' | 'message' | 'requester' | 'requester.name' | 'target'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests',
    sValidator('json', type({ 'data?': AccessRequestCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/approve',
    sValidator('param', type({ access_request_gid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_requests/:access_request_gid/reject',
    sValidator('param', type({ access_request_gid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
