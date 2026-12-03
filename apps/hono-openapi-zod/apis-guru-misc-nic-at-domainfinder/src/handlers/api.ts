import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  describeRoute({
    description:
      'Provides a list of available .at domain names related to the given input term or domain',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({ '': z.array(z.string()).exactOptional() })
                .meta({ examples: [['mynewdomain.at', 'newdomain.at']] }),
            ),
          },
        },
        description: 'List of domain suggestions',
      },
    },
    summary: 'Get .at domain name suggestions',
  }),
  validator('query', z.object({ term: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
