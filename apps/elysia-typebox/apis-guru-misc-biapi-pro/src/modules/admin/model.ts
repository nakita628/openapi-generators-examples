import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  postAdminJwtBody: t.Form({
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
      }),
    ),
    scope: t.Optional(t.String({ description: 'scope requested for the token (default: config)' })),
  }),
  postAdminJwtResponse200: t.Object({}),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
