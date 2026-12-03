import { t, type UnwrapSchema } from 'elysia'
import { ToolResourceSchema } from '../../components/schemas'

export const ToolsModel = {
  getToolsResponse200: t.Array(ToolResourceSchema),
  getToolsByNameParams: t.Object({ name: t.String() }),
  putToolsByNameParams: t.Object({ name: t.String() }),
  deleteToolsByNameParams: t.Object({ name: t.String() }),
  getToolsByNameStatusParams: t.Object({ name: t.String() }),
  getToolsByNameStatusResponse200: t.Object({
    readyReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updatedReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    availableReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    image: t.Optional(t.String()),
    replicaStatus: t.Optional(t.String()),
  }),
  getToolsByNameLogsParams: t.Object({ name: t.String() }),
  getToolsByNameLogsQuery: t.Object({
    instance: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type ToolsModel = { [k in keyof typeof ToolsModel]: UnwrapSchema<(typeof ToolsModel)[k]> }
