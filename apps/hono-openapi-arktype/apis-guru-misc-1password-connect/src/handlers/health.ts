import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ServiceDependencySchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    operationId: 'GetServerHealth',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              WaitingForAPIRequest: {
                summary: 'API server waiting for first authenticated request',
                value: {
                  dependencies: [
                    { service: 'sync', status: 'TOKEN_NEEDED' },
                    {
                      message: 'Connected to./1password.sqlite',
                      service: 'sqlite',
                      status: 'ACTIVE',
                    },
                  ],
                  name: '1Password Connect API',
                  version: '1.2.1',
                },
              },
            },
            schema: resolver(
              type({
                'dependencies?': type(ServiceDependencySchema).array(),
                name: 'string',
                version: type('string').describe("The Connect server's version"),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    servers: [{ url: 'http://localhost:8080' }],
    summary: 'Get state of the server and its dependencies.',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
