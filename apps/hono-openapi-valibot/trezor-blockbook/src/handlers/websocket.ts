import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const websocketHandler = new Hono().get(
  '/websocket',
  describeRoute({
    tags: ['WebSocket'],
    operationId: 'connectWebSocket',
    summary: 'WebSocket upgrade endpoint.',
    description:
      'Connect with a WebSocket client and exchange JSON messages using the\nWsRequest/WsResponse schemas. The endpoint can also be explored through\n/test-websocket.html on a Blockbook instance.\n\nDuring a backend reorg, new-block notifications can contain a block\nhash at the same or even smaller height.\n\nLoad estimate: Variable; idle connections are low, request methods\ncost roughly like their REST equivalents, and subscriptions grow with\nconnection count, subscribed addresses, and event frequency.',
    servers: [
      {
        url: 'https://raw.githubusercontent.com/',
        description:
          'Current Blockbook instance. Use ws or wss with the current host for WebSocket clients.',
      },
    ],
    responses: {
      '101': { description: 'WebSocket protocol upgrade.' },
      '400': { description: 'Bad WebSocket upgrade request.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
