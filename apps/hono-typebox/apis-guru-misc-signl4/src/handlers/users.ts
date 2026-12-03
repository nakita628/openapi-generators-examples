import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserProfileSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/changePassword',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', UpdatePasswordInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/checkPermissions',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator('json', StringItemsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/dutyStatus',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/image',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/image',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/profile',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchIn',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchInAsManager',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchOut',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/setupProgress',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
