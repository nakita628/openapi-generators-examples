import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireDrawdownRequestListSchema,
} from '../components'

export const inboundWireDrawdownRequestsHandler = new Hono()
  .get(
    '/inbound_wire_drawdown_requests',
    describeRoute({
      operationId: 'list_inbound_wire_drawdown_requests',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InboundWireDrawdownRequestListSchema) },
          },
          description: 'Inbound Wire Drawdown Request List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Inbound Wire Drawdown Requests',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound_wire_drawdown_requests/:inbound_wire_drawdown_request_id',
    describeRoute({
      operationId: 'retrieve_an_inbound_wire_drawdown_request',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboundWireDrawdownRequestSchema) } },
          description: 'Inbound Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Inbound Wire Drawdown Request',
    }),
    validator(
      'param',
      type({
        inbound_wire_drawdown_request_id: type('string').describe(
          'The identifier of the Inbound Wire Drawdown Request to retrieve.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
