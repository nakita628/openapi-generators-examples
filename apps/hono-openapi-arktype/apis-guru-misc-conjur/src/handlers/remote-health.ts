import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  describeRoute({
    description:
      'Use the remote_health route to check the health of any Conjur Enterprise Server from any other Conjur Enterprise Server.\nWith this route, you can check master health relative to a follower, or follower health relative\nto a standby, and so on.\n',
    operationId: 'remoteHealth',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({})) } },
        description: 'The tests were successful',
      },
      '502': { description: 'The tests failed' },
    },
    summary: 'Health info about a given Conjur Enterprise server',
    tags: ['status'],
  }),
  validator('param', type({ remote: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
