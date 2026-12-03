import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateNumberOrderRequestSchema,
  UpdateNumberOrderRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrdersResponseResponse,
  NumberOrderResponseResponse,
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

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    describeRoute({
      description: 'Get a paginated list of number orders.',
      operationId: 'listNumberOrders',
      responses: { '200': ListNumberOrdersResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List number orders',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[status]': Type.Optional(Type.String()),
          'filter[created_at][gt]': Type.Optional(Type.String()),
          'filter[created_at][lt]': Type.Optional(Type.String()),
          'filter[phone_numbers_count]': Type.Optional(Type.String()),
          'filter[customer_reference]': Type.Optional(Type.String()),
          'filter[requirements_met]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
    '/number_orders',
    describeRoute({
      description: 'Creates a phone number order.',
      operationId: 'createNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a number order',
      tags: ['Number Orders'],
    }),
    validator('json', toStandardSchemaV1(CreateNumberOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_orders/:number_order_id',
    describeRoute({
      description: 'Get an existing phone number order.',
      operationId: 'retrieveNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a number order',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ number_order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_orders/:number_order_id',
    describeRoute({
      description: 'Updates a phone number order.',
      operationId: 'updateNumberOrder',
      responses: { '200': NumberOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a number order',
      tags: ['Number Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ number_order_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateNumberOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
