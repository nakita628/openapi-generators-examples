import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SuspendedRequestSchema, TransferRequestSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/all/progress',
    sValidator(
      'query',
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userEmail', sValidator('param', z.object({ userEmail: z.email() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userEmail',
    sValidator('param', z.object({ userEmail: z.email() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/badges',
    sValidator('param', z.object({ userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/invite-email',
    sValidator('param', z.object({ userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings',
    sValidator('param', z.object({ userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/offerings',
    sValidator('param', z.object({ userEmail: z.email() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    sValidator('param', z.object({ userEmail: z.email(), offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    sValidator(
      'param',
      z.object({ userEmail: z.email(), permissionName: z.enum(['builder', 'manager']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/progress',
    sValidator('param', z.object({ userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userEmail/suspend',
    sValidator('param', z.object({ userEmail: z.email() })),
    sValidator('json', SuspendedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail/transfer',
    sValidator('param', z.object({ userEmail: z.email() })),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
