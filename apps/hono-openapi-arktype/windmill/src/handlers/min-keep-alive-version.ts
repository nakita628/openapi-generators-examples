import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const minKeepAliveVersionHandler = new Hono().get(
  '/min_keep_alive_version',
  describeRoute({
    summary: 'get minimum worker versions required to stay alive',
    operationId: 'getMinKeepAliveVersion',
    tags: ['setting'],
    responses: {
      '200': {
        description: 'minimum keep-alive versions for workers and agents',
        content: {
          'application/json': {
            schema: resolver(
              type({
                worker: type('string').describe('minimum version for normal workers'),
                agent: type('string').describe('minimum version for agent workers'),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
