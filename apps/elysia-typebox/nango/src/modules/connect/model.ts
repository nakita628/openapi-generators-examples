import { t, type UnwrapSchema } from 'elysia'
import { ConnectSessionSchema } from '../../components/schemas'

export const ConnectModel = {
  postConnectSessionsResponse201: t.Object({ data: ConnectSessionSchema }),
  postConnectSessionsReconnectResponse201: t.Object({ data: ConnectSessionSchema }),
  getConnectSessionResponse200: t.Object({ data: ConnectSessionSchema }),
} as const

export type ConnectModel = {
  [k in keyof typeof ConnectModel]: UnwrapSchema<(typeof ConnectModel)[k]>
}
