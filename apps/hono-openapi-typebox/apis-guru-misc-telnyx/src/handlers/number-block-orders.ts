import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateNumberBlockOrderRequestSchema,
  GenericErrorResponseResponse,
  ListNumberBlockOrdersResponseResponse,
  NumberBlockOrderResponseResponse,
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

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    describeRoute({
      description: 'Get a paginated list of number block orders.',
      operationId: 'listNumberBlockOrders',
      responses: {
        '200': ListNumberBlockOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number block orders',
      tags: ['Number Block Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[status]': Type.Optional(Type.String({ examples: ['pending'] })),
          'filter[created_at][gt]': Type.Optional(
            Type.String({ examples: ['2018-01-01T00:00:00.000000Z'] }),
          ),
          'filter[created_at][lt]': Type.Optional(
            Type.String({ examples: ['2018-01-01T00:00:00.000000Z'] }),
          ),
          'filter[phone_numbers.starting_number]': Type.Optional(
            Type.String({ examples: ['+19705555000'] }),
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
    '/number_block_orders',
    describeRoute({
      description: 'Creates a phone number block order.',
      operationId: 'createNumberBlockOrder',
      responses: { '200': NumberBlockOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a number block order',
      tags: ['Number Block Orders'],
    }),
    validator('json', toStandardSchemaV1(CreateNumberBlockOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_block_orders/:number_block_order_id',
    describeRoute({
      description: 'Get an existing phone number block order.',
      operationId: 'retrieveNumberBlockOrder',
      responses: { '200': NumberBlockOrderResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a number block order',
      tags: ['Number Block Orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ number_block_order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
