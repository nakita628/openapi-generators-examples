import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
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
      z.object({
        wire_drawdown_request_id: z
          .string()
          .meta({ description: 'The identifier of the Wire Drawdown Request to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
