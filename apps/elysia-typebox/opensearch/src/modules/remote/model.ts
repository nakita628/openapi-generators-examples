import { t, type UnwrapSchema } from 'elysia'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../../components/schemas'

export const RemoteModel = {
  clusterRemoteInfo0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  clusterRemoteInfo0Response200: t.Record(t.String(), ClusterRemoteInfoClusterRemoteInfoSchema),
} as const

export type RemoteModel = { [k in keyof typeof RemoteModel]: UnwrapSchema<(typeof RemoteModel)[k]> }
