import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateSubNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListSubNumberOrdersResponseResponse,
  SubNumberOrderResponseResponse,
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

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    describeRoute({
      description: 'Get a paginated list of sub number orders.',
      operationId: 'listSubNumberOrders',
      responses: {
        '200': ListSubNumberOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List sub number orders',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[user_id]': Type.Optional(
            Type.String({ format: 'uuid', examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
          ),
          'filter[order_request_id]': Type.Optional(
            Type.String({ format: 'uuid', examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
          ),
          'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
          'filter[phone_number_type]': Type.Optional(Type.String({ examples: ['local'] })),
          'filter[phone_numbers_count]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/sub_number_orders/:sub_number_order_id',
    describeRoute({
      description: 'Get an existing sub number order.',
      operationId: 'retrieveSubNumberOrder',
      responses: { '200': SubNumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a sub number order',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_number_order_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[include_phone_numbers]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    describeRoute({
      description: 'Updates a sub number order.',
      operationId: 'updateSubNumberOrder',
      responses: { '200': SubNumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a sub number order',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sub_number_order_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSubNumberOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
