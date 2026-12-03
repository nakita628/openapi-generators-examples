import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserProfileSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/changePassword',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', UpdatePasswordInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/checkPermissions',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator('json', StringItemsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/dutyStatus',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/image',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/image', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/profile',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchIn', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/punchInAsManager',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchOut', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId/setupProgress',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
