import { Elysia, t } from 'elysia'
import { WebsocketModel } from './model'

export const websocket = new Elysia()
  .get('/websocket/attach', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebsocketModel.getWebsocketAttachQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['websocket'],
      summary: 'Attach a websocket',
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan AttachStart operation HTTP request will be created and hijacked.\n**Access policy**: authenticated',
      operationId: 'getWebsocketAttach',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/websocket/exec', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebsocketModel.getWebsocketExecQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['websocket'],
      summary: 'Execute a websocket',
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan ExecStart operation HTTP request will be created and hijacked.',
      operationId: 'getWebsocketExec',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/websocket/kubernetes-shell', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebsocketModel.getWebsocketKubernetesShellQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['websocket'],
      summary: 'Execute a websocket on kubectl shell pod',
      description:
        'The request will be upgraded to the websocket protocol. The request will proxy input from the client to the pod via long-lived websocket connection.\n**Access policy**: authenticated',
      operationId: 'getWebsocketKubernetesShell',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/websocket/pod', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebsocketModel.getWebsocketPodQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['websocket'],
      summary: 'Execute a websocket on pod',
      description:
        'The request will be upgraded to the websocket protocol.\n**Access policy**: authenticated',
      operationId: 'getWebsocketPod',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
