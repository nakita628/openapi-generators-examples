import { t, type UnwrapSchema } from 'elysia'
import { EmailTokenSchema } from '../../components/schemas'

export const CheckModel = {
  postCheckBody: t.Object({ token: EmailTokenSchema }),
  postCheckResponse200: t.Object({ message: t.Optional(t.String({ description: 'Message' })) }),
  postCheckResponse400: t.Object({ error: t.Optional(t.String({ description: 'Error message' })) }),
} as const

export type CheckModel = { [k in keyof typeof CheckModel]: UnwrapSchema<(typeof CheckModel)[k]> }
