import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireDrawdownRequestListSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const inboundWireDrawdownRequestsHandler = new Hono()
  .get(
    '/inbound_wire_drawdown_requests',
    describeRoute({
      operationId: 'list_inbound_wire_drawdown_requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundWireDrawdownRequestListSchema)),
            },
          },
          description: 'Inbound Wire Drawdown Request List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Inbound Wire Drawdown Requests',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(InboundWireDrawdownRequestSchema)),
            },
          },
          description: 'Inbound Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Inbound Wire Drawdown Request',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inbound_wire_drawdown_request_id: Type.String({
            description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
