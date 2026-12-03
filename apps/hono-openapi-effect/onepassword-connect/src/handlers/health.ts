import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ServiceDependencySchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'GetServerHealth',
    tags: ['Health'],
    summary: 'Get state of the server and its dependencies.',
    servers: [{ url: 'http://localhost:8080' }],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  name: Schema.String,
                  version: Schema.String.annotate({ description: "The Connect server's version" }),
                  dependencies: Schema.optionalKey(Schema.Array(ServiceDependencySchema)),
                }),
              ),
            ),
            examples: {
              WaitingForAPIRequest: {
                value: {
                  name: '1Password Connect API',
                  version: '1.2.1',
                  dependencies: [
                    { service: 'sync', status: 'TOKEN_NEEDED' },
                    {
                      service: 'sqlite',
                      status: 'ACTIVE',
                      message: 'Connected to./1password.sqlite',
                    },
                  ],
                },
                summary: 'API server waiting for first authenticated request',
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
