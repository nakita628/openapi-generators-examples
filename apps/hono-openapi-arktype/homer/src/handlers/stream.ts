import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { UnauthorizedResponse, ServerErrorResponse } from '../components'

export const streamHandler = new Hono().get(
  '/stream/hep',
  describeRoute({
    tags: ['Stream'],
    summary: 'WebSocket HEP stream',
    operationId: 'hepStreamConnect',
    responses: {
      '101': { description: 'Switching Protocols' },
      '401': UnauthorizedResponse,
      '500': ServerErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
