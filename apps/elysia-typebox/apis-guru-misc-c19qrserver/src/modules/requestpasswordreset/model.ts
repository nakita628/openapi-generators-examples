import { t, type UnwrapSchema } from 'elysia'

export const RequestpasswordresetModel = {
  postRequestPasswordResetBody: t.Object(
    {
      email: t.Optional(
        t.String({
          example: 'user@example.com',
          description: 'The user whose password you want to reset',
        }),
      ),
    },
    { title: 'Sample' },
  ),
} as const

export type RequestpasswordresetModel = {
  [k in keyof typeof RequestpasswordresetModel]: UnwrapSchema<(typeof RequestpasswordresetModel)[k]>
}
