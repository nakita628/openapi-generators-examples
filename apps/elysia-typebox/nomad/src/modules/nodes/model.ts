import { t, type UnwrapSchema } from 'elysia'
import { NodeListStubSchema } from '../../components/schemas'

export const NodesModel = {
  GetNodesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
    resources: t.Optional(t.Boolean()),
  }),
  GetNodesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetNodesResponse200: t.Array(NodeListStubSchema),
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
