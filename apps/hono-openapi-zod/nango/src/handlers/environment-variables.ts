import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.array(
                z.object({
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the environment variable',
                      examples: ['MY_SECRET_KEY'],
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({
                      description: 'The value of the environment variable',
                      examples: ['SK_373892NSHFNCOWFO...'],
                    })
                    .exactOptional(),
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
