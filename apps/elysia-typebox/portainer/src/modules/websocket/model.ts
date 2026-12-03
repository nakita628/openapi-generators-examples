import { t, type UnwrapSchema } from 'elysia'

export const WebsocketModel = {
  getWebsocketAttachQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
    nodeName: t.Optional(t.String()),
  }),
  getWebsocketExecQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
    nodeName: t.Optional(t.String()),
  }),
  getWebsocketKubernetesShellQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getWebsocketPodQuery: t.Object({
    endpointId: t.Integer({ maximum: 9007199254740991 }),
    namespace: t.String(),
    podName: t.String(),
    containerName: t.String(),
    command: t.String(),
  }),
} as const

export type WebsocketModel = {
  [k in keyof typeof WebsocketModel]: UnwrapSchema<(typeof WebsocketModel)[k]>
}
