import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import {
  ForbiddenResponse,
  MarketsResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const marketsHandler = new Hono().get(
  '/markets',
  describeRoute({
    description: 'Get the list of markets where Spotify is available.\n',
    operationId: 'get-available-markets',
    responses: {
      '200': MarketsResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
    security: [{ oauth_2_0: [] }],
    summary: 'Get Available Markets\n',
    tags: ['Markets'],
  }),
  (c) => { throw new Error('Not implemented') },
)
