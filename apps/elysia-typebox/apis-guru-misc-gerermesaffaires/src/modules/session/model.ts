import { t, type UnwrapSchema } from 'elysia'
import { SessionSchema } from '../../components/schemas'

export const SessionModel = { getSessionResponse200: SessionSchema } as const

export type SessionModel = {
  [k in keyof typeof SessionModel]: UnwrapSchema<(typeof SessionModel)[k]>
}
