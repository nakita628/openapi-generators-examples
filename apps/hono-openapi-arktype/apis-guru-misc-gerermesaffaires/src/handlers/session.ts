import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { SessionResponse } from '../components'

export const sessionHandler = new Hono().get(
  '/session',
  describeRoute({
    description: 'Returns member id of user logged',
    responses: { '200': SessionResponse },
    security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
