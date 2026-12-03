import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.partial(v.object({ '': v.array(v.string()) })),
                v.metadata({ examples: [['mynewdomain.at', 'newdomain.at']] }),
              ),
            ),
          },
        },
        description: 'List of domain suggestions',
      },
    },
    summary: 'Get .at domain name suggestions',
  }),
  validator('query', v.object({ term: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
