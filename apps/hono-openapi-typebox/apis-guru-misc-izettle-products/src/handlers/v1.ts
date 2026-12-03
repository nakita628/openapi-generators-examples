import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  TaxRateSchema,
  TaxRateProductCountResponseSchema,
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/taxes',
    describeRoute({
      operationId: 'getTaxRates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxRatesResponseSchema))),
            },
          },
          description: 'List of tax rates',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get all available tax rates',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/taxes',
    describeRoute({
      operationId: 'createTaxRates',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaxRatesResponseSchema)) },
          },
          description: 'Tax rates created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Create new tax rates',
      tags: ['taxes'],
    }),
    validator('json', toStandardSchemaV1(TaxRatesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/count',
    describeRoute({
      operationId: 'getProductCountForAllTaxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRateProductCountResponseSchema)),
            },
          },
          description: 'Count of products for each tax rate',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get all tax rates and a count of products associated with each',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/settings',
    describeRoute({
      operationId: 'getTaxSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaxSettingsResponseSchema)) },
          },
          description: 'Tax settings',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get the organization tax settings ',
      tags: ['taxes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/settings',
    describeRoute({
      operationId: 'setTaxationMode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaxSettingsResponseSchema)) },
          },
          description: 'Updated tax settings',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update the organization tax settings',
      tags: ['taxes'],
    }),
    validator('json', toStandardSchemaV1(TaxSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'getTaxRate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxRateSchema)) } },
          description: 'Single tax rate',
        },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
      summary: 'Get a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'updateTaxRate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaxRateSchema)) } },
          description: 'Updated tax rate',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid request body',
        },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Update a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(TaxRateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    describeRoute({
      operationId: 'deleteTaxRate',
      responses: {
        '204': { description: 'Tax rate deleted' },
        '403': { description: 'Not a sales tax user' },
        '404': { description: 'Tax rate not found' },
      },
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
      summary: 'Delete a single tax rate',
      tags: ['taxes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
