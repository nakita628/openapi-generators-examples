import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserProfileSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/changePassword',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', UpdatePasswordInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/checkPermissions',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator('json', StringItemsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/dutyStatus',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/image',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/image', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/profile',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchIn', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/punchInAsManager',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchOut', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId/setupProgress',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
