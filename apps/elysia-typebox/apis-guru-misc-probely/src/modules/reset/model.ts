import { t, type UnwrapSchema } from 'elysia'
import { UsernameSchema } from '../../components/schemas'

export const ResetModel = {
  postResetBody: t.Object({ email: UsernameSchema }),
  postResetResponse200: t.Object({ message: t.Optional(t.String({ description: 'Message' })) }),
  postResetResponse400: t.Object({ error: t.Optional(t.String({ description: 'Error message' })) }),
} as const

export type ResetModel = { [k in keyof typeof ResetModel]: UnwrapSchema<(typeof ResetModel)[k]> }
