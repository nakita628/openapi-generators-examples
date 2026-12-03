import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAWireDrawdownRequestParametersSchema,
  ErrorSchema,
  WireDrawdownRequestSchema,
  WireDrawdownRequestListSchema,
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

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    describeRoute({
      operationId: 'list_wire_drawdown_requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WireDrawdownRequestListSchema)),
            },
          },
          description: 'Wire Drawdown Request List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Wire Drawdown Requests',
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
  .post(
    '/wire_drawdown_requests',
    describeRoute({
      operationId: 'create_a_wire_drawdown_request',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireDrawdownRequestSchema)) },
          },
          description: 'Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create a Wire Drawdown Request',
    }),
    validator('json', toStandardSchemaV1(CreateAWireDrawdownRequestParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    describeRoute({
      operationId: 'retrieve_a_wire_drawdown_request',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WireDrawdownRequestSchema)) },
          },
          description: 'Wire Drawdown Request',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Wire Drawdown Request',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          wire_drawdown_request_id: Type.String({
            description: 'The identifier of the Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
