import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the environment variable'),
                      v.metadata({ examples: ['MY_SECRET_KEY'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('The value of the environment variable'),
                      v.metadata({ examples: ['SK_373892NSHFNCOWFO...'] }),
                    ),
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
