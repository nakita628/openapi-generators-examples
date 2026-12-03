import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIsSchema } from '../components'

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  describeRoute({
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
    operationId: 'getProvider',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(APIsSchema) } },
        description: 'OK',
      },
    },
    summary: 'List all APIs for a particular provider',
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
