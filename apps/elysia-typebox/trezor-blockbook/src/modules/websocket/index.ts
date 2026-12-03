import { Elysia, t } from 'elysia'
import { WebsocketModel } from './model'

export const websocket = new Elysia().get('/websocket', () => { throw new Error('Not implemented') }, {
  response: { 101: t.Void(), 400: t.Void() },
  detail: {
    tags: ['WebSocket'],
    summary: 'WebSocket upgrade endpoint.',
    description:
      'Connect with a WebSocket client and exchange JSON messages using the\nWsRequest/WsResponse schemas. The endpoint can also be explored through\n/test-websocket.html on a Blockbook instance.\n\nDuring a backend reorg, new-block notifications can contain a block\nhash at the same or even smaller height.\n\nLoad estimate: Variable; idle connections are low, request methods\ncost roughly like their REST equivalents, and subscriptions grow with\nconnection count, subscribed addresses, and event frequency.',
    operationId: 'connectWebSocket',
  },
})
