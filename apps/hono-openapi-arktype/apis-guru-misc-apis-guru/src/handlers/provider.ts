import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  describeRoute({
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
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
    summary: 'List all serviceNames for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
