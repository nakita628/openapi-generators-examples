import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  connectUserBody: t.Object(
    {
      email: t.String({ minLength: 1 }),
      firstName: t.String({ minLength: 1 }),
      lastName: t.String({ minLength: 1 }),
      username: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  connectUserResponse200: t.Object(
    { hash: t.String({ minLength: 1 }), username: t.String({ minLength: 1 }) },
    { description: '' },
  ),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
