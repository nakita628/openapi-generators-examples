import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboundWireDrawdownRequestListSchema)),
            },
          },
          description: 'Inbound Wire Drawdown Request List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List Inbound Wire Drawdown Requests',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema)),
            },
          },
          description: 'Inbound Wire Drawdown Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Inbound Wire Drawdown Request',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_wire_drawdown_request_id: Schema.String.annotate({
            description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
