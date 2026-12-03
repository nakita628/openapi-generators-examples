import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  postUserBody: t.Object(
    {
      admin: t.Optional(
        t.Boolean({
          example: true,
          description:
            'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
        }),
      ),
      email: t.Optional(
        t.String({
          example: 'user@example.com',
          description: 'The email address of the user record you want to create',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'Jane Doe',
          description: 'The name of the user record you want to create',
        }),
      ),
      read_only: t.Optional(
        t.Boolean({
          example: false,
          description: 'Not used in this version of the API. For future use.',
        }),
      ),
    },
    { title: 'Sample' },
  ),
  getUserByUserIdParams: t.Object({ userId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  deleteUserByUserIdParams: t.Object({
    userId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
