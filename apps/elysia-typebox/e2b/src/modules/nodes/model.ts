import { t, type UnwrapSchema } from 'elysia'
import { NodeSchema } from '../../components/schemas'

export const NodesModel = {
  getNodesQuery: t.Object({ clusterID: t.Optional(t.String({ format: 'uuid' })) }),
  getNodesResponse200: t.Array(NodeSchema),
  getNodesByNodeIDParams: t.Object({ nodeID: t.String() }),
  getNodesByNodeIDQuery: t.Object({ clusterID: t.Optional(t.String({ format: 'uuid' })) }),
  postNodesByNodeIDParams: t.Object({ nodeID: t.String() }),
  getNodesByNodeIDSandboxesParams: t.Object({ nodeID: t.String() }),
  getNodesByNodeIDSandboxesQuery: t.Object({ clusterID: t.Optional(t.String({ format: 'uuid' })) }),
} as const

export type NodesModel = { [k in keyof typeof NodesModel]: UnwrapSchema<(typeof NodesModel)[k]> }
