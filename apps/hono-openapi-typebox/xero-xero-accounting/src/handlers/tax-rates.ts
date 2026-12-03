import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TaxRatesSchema, _400ErrorResponse } from '../components'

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

export const taxRatesHandler = new Hono()
  .get(
    '/TaxRates',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getTaxRates',
      summary: 'Retrieves tax rates',
      responses: {
        '200': {
          description: 'Success - return response of type TaxRates array with TaxRates',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRatesSchema)),
              example: {
                Id: '455d494d-9706-465b-b584-7086ca406b27',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555086839841)/',
                TaxRates: [
                  {
                    Name: '15% GST on Expenses',
                    TaxType: 'INPUT2',
                    ReportTaxType: 'INPUT',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: true,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: false,
                    DisplayTaxRate: 15,
                    EffectiveRate: 15,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 15, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                  {
                    Name: '15% GST on Income',
                    TaxType: 'OUTPUT2',
                    ReportTaxType: 'OUTPUT',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: false,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: true,
                    DisplayTaxRate: 15,
                    EffectiveRate: 15,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 15, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                  {
                    Name: 'GST on Imports',
                    TaxType: 'GSTONIMPORTS',
                    ReportTaxType: 'GSTONIMPORTS',
                    CanApplyToAssets: false,
                    CanApplyToEquity: false,
                    CanApplyToExpenses: false,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: false,
                    DisplayTaxRate: 0,
                    EffectiveRate: 0,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 0, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                  {
                    Name: 'No GST',
                    TaxType: 'NONE',
                    ReportTaxType: 'NONE',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: true,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: true,
                    DisplayTaxRate: 0,
                    EffectiveRate: 0,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 0, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                  {
                    Name: 'Zero Rated',
                    TaxType: 'ZERORATED',
                    ReportTaxType: 'OUTPUT',
                    CanApplyToAssets: false,
                    CanApplyToEquity: false,
                    CanApplyToExpenses: false,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: true,
                    DisplayTaxRate: 0,
                    EffectiveRate: 0,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 0, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TaxRates',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createTaxRates',
      summary: 'Creates one or more tax rates',
      responses: {
        '200': {
          description: 'Success - return response of type TaxRates array newly created TaxRate',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRatesSchema)),
              example: {
                Id: '9d2c5e56-fab4-450b-a5ff-d47409508eab',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555086839080)/',
                TaxRates: [
                  {
                    Name: 'SDKTax29067',
                    TaxType: 'TAX002',
                    ReportTaxType: 'INPUT',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: true,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: false,
                    DisplayTaxRate: 2.25,
                    EffectiveRate: 2.25,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'State Tax', Rate: 2.25, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaxRatesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TaxRates',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateTaxRate',
      summary: 'Updates tax rates',
      responses: {
        '200': {
          description: 'Success - return response of type TaxRates array updated TaxRate',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRatesSchema)),
              example: {
                Id: '12f4c453-2e25-41aa-a52f-6faaf6c05832',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555086839658)/',
                TaxRates: [
                  {
                    Name: 'SDKTax29067',
                    TaxType: 'TAX002',
                    ReportTaxType: 'INPUT',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: true,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: false,
                    DisplayTaxRate: 2.25,
                    EffectiveRate: 2.25,
                    Status: 'DELETED',
                    TaxComponents: [
                      { Name: 'State Tax', Rate: 2.25, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaxRatesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TaxRates/:TaxType',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getTaxRateByTaxType',
      summary: 'Retrieves a specific tax rate according to given TaxType code',
      responses: {
        '200': {
          description: 'Success - return response of type TaxRates array with one TaxRate',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaxRatesSchema)),
              example: {
                Id: '455d494d-9706-465b-b584-7086ca406b27',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550797359081)/',
                TaxRates: [
                  {
                    Name: '15% GST on Expenses',
                    TaxType: 'INPUT2',
                    ReportTaxType: 'INPUT',
                    CanApplyToAssets: true,
                    CanApplyToEquity: true,
                    CanApplyToExpenses: true,
                    CanApplyToLiabilities: true,
                    CanApplyToRevenue: false,
                    DisplayTaxRate: 15,
                    EffectiveRate: 15,
                    Status: 'ACTIVE',
                    TaxComponents: [
                      { Name: 'GST', Rate: 15, IsCompound: false, IsNonRecoverable: false },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ TaxType: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
