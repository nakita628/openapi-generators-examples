import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  worker: Schema.String.annotate({
                    description: 'minimum version for normal workers',
                  }),
                  agent: Schema.String.annotate({
                    description: 'minimum version for agent workers',
                  }),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
