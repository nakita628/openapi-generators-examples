import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  getUserParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getUserResponse200: t.Object(
    {
      avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
      id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
      login: t.String({
        title: 'Login',
        description: 'The login information for the user on the VCS.',
      }),
      name: t.String({ description: 'The name of the user.' }),
    },
    { title: 'User' },
  ),
  getUserResponsedefault: t.Object({ message: t.Optional(t.String()) }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
