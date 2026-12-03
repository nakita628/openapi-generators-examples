import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'data?': type(
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  ).array(),
                ).and(type('unknown[] >= 1')),
              }),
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
