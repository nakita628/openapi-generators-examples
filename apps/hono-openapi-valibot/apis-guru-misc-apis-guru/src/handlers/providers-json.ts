import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const providersJsonHandler = new Hono().get(
  '/providers.json',
  describeRoute({
    description: 'List all the providers in the directory\n',
    operationId: 'getProviders',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all providers',
    tags: ['APIs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
