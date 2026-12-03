import { t, type UnwrapSchema } from 'elysia'
import { EmailTokenSchema, PasswordSchema } from '../../components/schemas'

export const SetpasswordModel = {
  postSetpasswordBody: t.Object({
    confpassword: t.Intersect([t.Unknown(), PasswordSchema]),
    password: t.Intersect([t.Unknown(), PasswordSchema]),
    token: EmailTokenSchema,
  }),
  postSetpasswordResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Message' })),
  }),
  postSetpasswordResponse400: t.Object({
    error: t.Optional(t.String({ description: 'Error message' })),
  }),
} as const

export type SetpasswordModel = {
  [k in keyof typeof SetpasswordModel]: UnwrapSchema<(typeof SetpasswordModel)[k]>
}
