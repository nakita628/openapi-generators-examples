import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateAWireDrawdownRequestParametersSchema,
  ErrorSchema,
  WireDrawdownRequestSchema,
  WireDrawdownRequestListSchema,
} from '../components'

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    describeRoute({
      operationId: 'list_wire_drawdown_requests',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireDrawdownRequestListSchema) } },
          description: 'Wire Drawdown Request List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Wire Drawdown Requests',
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
  .post(
    '/wire_drawdown_requests',
    describeRoute({
      operationId: 'create_a_wire_drawdown_request',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireDrawdownRequestSchema) } },
          description: 'Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Wire Drawdown Request',
    }),
    validator('json', CreateAWireDrawdownRequestParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    describeRoute({
      operationId: 'retrieve_a_wire_drawdown_request',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireDrawdownRequestSchema) } },
          description: 'Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Wire Drawdown Request',
    }),
    validator(
      'param',
      v.object({
        wire_drawdown_request_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Drawdown Request to retrieve.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
