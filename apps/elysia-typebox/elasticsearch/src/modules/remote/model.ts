import { t, type UnwrapSchema } from 'elysia'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../../components/schemas'

export const RemoteModel = {
  clusterRemoteInfoResponse200: t.Record(t.String(), ClusterRemoteInfoClusterRemoteInfoSchema),
} as const

export type RemoteModel = { [k in keyof typeof RemoteModel]: UnwrapSchema<(typeof RemoteModel)[k]> }
