import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const environmentVariablesHandler = new Hono().get(
  '/environment-variables',
  describeRoute({
    summary: 'Get environment variables',
    description: 'Retrieve the environment variables as added in the Nango dashboard',
    responses: {
      '200': {
        description: 'Retrieve the environment variables as added in the Nango dashboard',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  'name?': type('string').describe('The name of the environment variable'),
                  'value?': type('string').describe('The value of the environment variable'),
                }),
              ).array(),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
