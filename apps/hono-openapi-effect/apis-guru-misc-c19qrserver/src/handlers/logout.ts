import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    description: 'Log out by deleting your token off the server.',
    responses: { '200': { description: 'Success' } },
    summary: 'Log out',
    tags: ['Authentication'],
  }),
  (c) => { throw new Error('Not implemented') },
)
