import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    tbValidator(
      'json',
      Type.Object({
        email: UserEmailSchema,
        is_admin: Type.Optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: Type.Optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({
        email: UserEmailSchema,
        is_admin: Type.Optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: Type.Optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:id/',
    tbValidator('param', Type.Object({ id: IdSchema })),
    tbValidator(
      'json',
      Type.Object({
        email: UserEmailSchema,
        is_admin: Type.Optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: Type.Optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
