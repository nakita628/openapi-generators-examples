import { t, type UnwrapSchema } from 'elysia'
import { AdapterSchema } from '../../components/schemas'

export const AdaptersModel = {
  getAdaptersResponse200: t.Array(AdapterSchema),
  postAdaptersBody: t.Object({
    name: t.String(),
    imageName: t.String(),
    imageVersion: t.String(),
    description: t.Optional(t.String()),
  }),
  getAdaptersByNameParams: t.Object({ name: t.String() }),
  putAdaptersByNameParams: t.Object({ name: t.String() }),
  deleteAdaptersByNameParams: t.Object({ name: t.String() }),
  getAdaptersByNameStatusParams: t.Object({ name: t.String() }),
  getAdaptersByNameStatusResponse200: t.Object({
    readyReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updatedReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    availableReplicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    image: t.Optional(t.String()),
    replicaStatus: t.Optional(t.String()),
  }),
  getAdaptersByNameLogsParams: t.Object({ name: t.String() }),
  postAdaptersByNameMcpParams: t.Object({ name: t.String() }),
  postAdaptersByNameMcpHeaders: t.Object({
    'mcp-protocol-version': t.Literal('2026-07-28'),
    'mcp-method': t.String(),
    'mcp-name': t.Optional(t.String()),
    accept: t.String({ example: 'application/json, text/event-stream' }),
  }),
  postAdaptersByNameMcpResponse200: t.Object({}),
  postAdaptersByNameMcpResponse400: t.Object({}),
} as const

export type AdaptersModel = {
  [k in keyof typeof AdaptersModel]: UnwrapSchema<(typeof AdaptersModel)[k]>
}
