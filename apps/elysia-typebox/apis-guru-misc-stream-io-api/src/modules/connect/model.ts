import { t, type UnwrapSchema } from 'elysia'
import { ConnectRequestSchema } from '../../components/schemas'

export const ConnectModel = {
  ConnectQuery: t.Object({ json: t.Optional(ConnectRequestSchema) }),
} as const

export type ConnectModel = {
  [k in keyof typeof ConnectModel]: UnwrapSchema<(typeof ConnectModel)[k]>
}
