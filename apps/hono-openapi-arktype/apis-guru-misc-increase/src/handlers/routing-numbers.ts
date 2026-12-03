import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, RoutingNumberListSchema } from '../components'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  describeRoute({
    description:
      'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
    operationId: 'list_routing_numbers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(RoutingNumberListSchema) } },
        description: 'Routing Number List',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'List Routing Numbers',
  }),
  validator(
    'query',
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      routing_number: type('string')
        .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
        .describe('Filter financial institutions by routing number.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
