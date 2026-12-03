import { Elysia } from 'elysia'
import { ErrorSchema, RoutingNumberSchema, RoutingNumberListSchema } from '../../components/schemas'
import { RoutingNumbersModel } from './model'

export const routingNumbers = new Elysia()
  .model({
    Error: ErrorSchema,
    RoutingNumber: RoutingNumberSchema,
    RoutingNumberList: RoutingNumberListSchema,
  })
  .get('/routing_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoutingNumbersModel.list_routing_numbersQuery,
    response: { 200: 'RoutingNumberList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Routing Numbers',
      description:
        'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
      operationId: 'list_routing_numbers',
    },
  })
