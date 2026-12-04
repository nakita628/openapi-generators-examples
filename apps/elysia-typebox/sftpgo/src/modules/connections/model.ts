import { t, type UnwrapSchema } from 'elysia'
import { ConnectionStatusSchema } from '../../components/schemas'

export const ConnectionsModel = {
  get_connectionsResponse200: t.Array(ConnectionStatusSchema),
  close_connectionParams: t.Object({ connectionID: t.String() }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
