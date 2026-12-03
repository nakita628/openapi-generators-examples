import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SimCardOrderCreateSchema,
  CreateSimCardOrderResponseResponse,
  GenericErrorResponseResponse,
  GetAllSimCardOrdersResponseResponse,
  GetSimCardOrderResponseResponse,
  ResourceNotFoundResponse,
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

export const simCardOrdersHandler = new Hono()
  .get(
    '/sim_card_orders',
    describeRoute({
      description: 'Get all SIM card orders according to filters.',
      operationId: 'SimCardOrdersGet',
      responses: {
        '200': GetAllSimCardOrdersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all SIM card orders',
      tags: ['SIM Card Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[created_at]': Type.Optional(
            Type.String({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
          'filter[updated_at]': Type.Optional(
            Type.String({ examples: ['2018-02-02T22:25:27.521Z'] }),
          ),
          'filter[quantity]': Type.Optional(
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
          'filter[cost.amount]': Type.Optional(Type.String({ examples: ['2.53'] })),
          'filter[cost.currency]': Type.Optional(Type.String({ examples: ['USD'] })),
          'filter[address.id]': Type.Optional(Type.String({ examples: ['1293384261075731499'] })),
          'filter[address.street_address]': Type.Optional(
            Type.String({ examples: ['311 W Superior St'] }),
          ),
          'filter[address.extended_address]': Type.Optional(
            Type.String({ examples: ['Suite 504'] }),
          ),
          'filter[address.locality]': Type.Optional(Type.String({ examples: ['Chicago'] })),
          'filter[address.administrative_area]': Type.Optional(Type.String({ examples: ['IL'] })),
          'filter[address.country_code]': Type.Optional(Type.String({ examples: ['US'] })),
          'filter[address.postal_code]': Type.Optional(Type.String({ examples: ['60654'] })),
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
    '/sim_card_orders',
    describeRoute({
      description: 'Creates a new order for SIM cards.',
      operationId: 'SimCardOrdersPost',
      responses: {
        '200': CreateSimCardOrderResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a SIM card order',
      tags: ['SIM Card Orders'],
    }),
    validator('json', toStandardSchemaV1(SimCardOrderCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_orders/:id',
    describeRoute({
      description: 'Get a single SIM card order by its ID.',
      operationId: 'SimCardOrderGet',
      responses: {
        '200': GetSimCardOrderResponseResponse,
        '404': ResourceNotFoundResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get a single SIM card order',
      tags: ['SIM Card Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
