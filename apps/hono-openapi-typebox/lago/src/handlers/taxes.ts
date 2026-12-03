import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TaxesPaginatedSchema,
  TaxCreateInputSchema,
  TaxSchema,
  TaxUpdateInputSchema,
  UnauthorizedResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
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

export const taxesHandler = new Hono()
  .get(
    '/taxes',
    describeRoute({
      tags: ['taxes'],
      summary: 'List all taxes',
      description:
        'This endpoint retrieves all existing taxes representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'findAllTaxes',
      responses: {
        '200': {
          description: 'Taxes',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxesPaginatedSchema)),
              example: {
                taxes: [
                  {
                    lago_id: '41190609-391a-4368-9549-d4348a85a8cd',
                    name: 'TVA',
                    code: 'french_standard_vat',
                    description: 'French standard VAT',
                    rate: 20,
                    applied_to_organization: true,
                    applied_to_billing_entities_codes: ['acme_corp'],
                    created_at: '2023-07-06T14:35:58Z',
                  },
                  {
                    lago_id: '2e034a10-6652-4daf-a600-b085184f93ad',
                    name: 'TVA',
                    code: 'french_reduced_vat',
                    description: 'French reduced VAT',
                    rate: 5,
                    applied_to_organization: false,
                    applied_to_billing_entities_codes: [],
                    created_at: '2023-07-06T14:45:23Z',
                  },
                ],
                meta: {
                  current_page: 1,
                  next_page: null,
                  prev_page: null,
                  total_pages: 1,
                  total_count: 2,
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
  .post(
    '/taxes',
    describeRoute({
      tags: ['taxes'],
      summary: 'Create a tax',
      description:
        'This endpoint creates a new tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'createTax',
      responses: {
        '200': {
          description: 'Tax created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TaxCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxes/:code',
    describeRoute({
      tags: ['taxes'],
      summary: 'Retrieve a tax',
      description:
        'This endpoint retrieves an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer. The tax is identified by its unique code.',
      operationId: 'findTax',
      responses: {
        '200': {
          description: 'Tax',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/taxes/:code',
    describeRoute({
      tags: ['taxes'],
      summary: 'Update a tax',
      description:
        'This endpoint updates an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      operationId: 'updateTax',
      responses: {
        '200': {
          description: 'Tax updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    ),
    validator('json', toStandardSchemaV1(TaxUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/taxes/:code',
    describeRoute({
      tags: ['taxes'],
      summary: 'Delete a tax',
      description: 'This endpoint is used to delete a tax.',
      operationId: 'destroyTax',
      responses: {
        '200': {
          description: 'Tax deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
