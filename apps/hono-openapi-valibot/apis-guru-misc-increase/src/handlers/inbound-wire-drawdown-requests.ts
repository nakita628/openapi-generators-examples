import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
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
        }),
      ),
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
      v.object({
        inbound_wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound Wire Drawdown Request to retrieve.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
