import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  apiKeyOwnerResponse200: t.Object({
    operations: t.Optional(
      t.Array(
        t.Object({
          limit: t.Optional(t.Number({ example: 1000000 })),
          name: t.Optional(t.String({ example: 'mock_usage' })),
          overage: t.Optional(t.Number({ example: 0 })),
          usage: t.Optional(t.Number({ example: 2382 })),
        }),
      ),
    ),
    user: t.Optional(
      t.Object({
        avatar: t.Optional(
          t.String({ example: 'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6' }),
        ),
        email: t.Optional(t.String({ example: 'janedoe@example.com' })),
        fullName: t.Optional(t.String({ example: 'Jane Doe' })),
        id: t.Optional(t.String({ example: '631643' })),
        isPublic: t.Optional(t.Boolean({ example: false })),
        username: t.Optional(t.String({ example: 'janedoe' })),
      }),
    ),
  }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
