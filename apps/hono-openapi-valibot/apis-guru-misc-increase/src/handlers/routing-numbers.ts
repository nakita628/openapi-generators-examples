import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      routing_number: v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description('Filter financial institutions by routing number.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
