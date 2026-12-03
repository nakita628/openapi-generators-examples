import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SuspendedRequestSchema, TransferRequestSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/all/progress',
    sValidator(
      'query',
      v.object({
        $top: v.optional(v.string(), '50'),
        $orderby: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/badges',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/invite-email',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/offerings',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    sValidator(
      'param',
      v.object({ userEmail: v.pipe(v.string(), v.email()), offeringId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    sValidator(
      'param',
      v.object({
        userEmail: v.pipe(v.string(), v.email()),
        permissionName: v.picklist(['builder', 'manager']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/progress',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userEmail/suspend',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    sValidator('json', SuspendedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail/transfer',
    sValidator('param', v.object({ userEmail: v.pipe(v.string(), v.email()) })),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
