import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      routing_number: z
        .string()
        .length(9)
        .meta({ description: 'Filter financial institutions by routing number.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
