import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddressCreateSchema,
  ValidateAddressRequestSchema,
  AddressResponseResponse,
  GetAllAddressResponseResponse,
  ValidateAddressResponseResponse,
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

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    describeRoute({
      description: 'Returns a list of your addresses.',
      operationId: 'findAddresss',
      responses: {
        '200': GetAllAddressResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all addresses',
      tags: ['Addresses'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          'filter[customer_reference][eq]': Type.Optional(Type.String()),
          'filter[customer_reference][contains]': Type.Optional(Type.String()),
          'filter[used_as_emergency]': Type.Optional(Type.String({ default: 'null' })),
          'filter[street_address][contains]': Type.Optional(Type.String({ default: 'null' })),
          'filter[address_book][eq]': Type.Optional(Type.String({ default: 'null' })),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Literal('first_name'),
                Type.Literal('last_name'),
                Type.Literal('business_name'),
                Type.Literal('street_address'),
              ],
              { examples: ['street_address'], default: 'created_at' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    describeRoute({
      description: 'Creates an address.',
      operationId: 'CreateAddress',
      responses: { '200': AddressResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates an address',
      tags: ['Addresses'],
    }),
    validator('json', toStandardSchemaV1(AddressCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses/actions/validate',
    describeRoute({
      description: 'Validates an address for emergency services.',
      operationId: 'validateAddress',
      responses: { '200': ValidateAddressResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Validate an address',
      tags: ['Addresses'],
    }),
    validator('json', toStandardSchemaV1(ValidateAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addresses/:id',
    describeRoute({
      description: 'Retrieves the details of an existing address.',
      operationId: 'getAddress',
      responses: {
        '200': AddressResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an address',
      tags: ['Addresses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addresses/:id',
    describeRoute({
      description: 'Deletes an existing address.',
      operationId: 'DeleteAddress',
      responses: {
        '200': AddressResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes an address',
      tags: ['Addresses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
