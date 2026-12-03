import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CISOrgSettingsSchema, ActionsSchema, OrganisationsSchema } from '../components'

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

export const organisationHandler = new Hono()
  .get(
    '/Organisation',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getOrganisations',
      summary: 'Retrieves Xero organisation details',
      responses: {
        '200': {
          description: 'Success - return response of type Organisation array with all Organisation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganisationsSchema)),
              example: {
                Id: '27b7a645-a3ee-43c8-b2c6-a2fa7b84c8c5',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552404447003)/',
                Organisations: [
                  {
                    APIKey: 'CTJ60UH519MXQIXEJSDPDALS3EOZ5Y',
                    Name: 'Dev Evangelist - Sid Test 3 (NZ-2016-02)',
                    LegalName: 'Dev Evangelist - Sid Test 3 (NZ-2016-02)',
                    PaysTax: true,
                    Version: 'NZ',
                    OrganisationType: 'COMPANY',
                    BaseCurrency: 'NZD',
                    CountryCode: 'NZ',
                    IsDemoCompany: false,
                    OrganisationStatus: 'ACTIVE',
                    TaxNumber: '071-138-054',
                    FinancialYearEndDay: 31,
                    FinancialYearEndMonth: 3,
                    SalesTaxBasis: 'PAYMENTS',
                    SalesTaxPeriod: 'TWOMONTHS',
                    DefaultSalesTax: 'Tax Exclusive',
                    DefaultPurchasesTax: 'Tax Exclusive',
                    PeriodLockDate: '/Date(1546214400000+0000)/',
                    EndOfYearLockDate: '/Date(1546214400000+0000)/',
                    CreatedDateUTC: '/Date(1455827393000)/',
                    OrganisationEntityType: 'COMPANY',
                    Timezone: 'NEWZEALANDSTANDARDTIME',
                    ShortCode: '!mBdtL',
                    OrganisationID: 'b2c885a9-4bb9-4a00-9b6e-6c2bf60b1a2b',
                    Edition: 'BUSINESS',
                    Class: 'PREMIUM',
                    Addresses: [],
                    Phones: [],
                    ExternalLinks: [],
                    PaymentTerms: {},
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Organisation/Actions',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getOrganisationActions',
      summary:
        'Retrieves a list of the key actions your app has permission to perform in the connected Xero organisation.',
      responses: {
        '200': {
          description: 'Success - return response of type Actions array with all key actions',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActionsSchema)),
              example: {
                Id: 'f02c0dd1-1917-4d57-9853-997f6bcaf2bc',
                Status: 'OK',
                ProviderName: 'Java OA2 dev 01',
                DateTimeUTC: '/Date(1602883301013)/',
                Actions: [
                  { Name: 'CreateApprovedInvoice', Status: 'ALLOWED' },
                  { Name: 'CreateDraftPurchaseOrder', Status: 'ALLOWED' },
                  { Name: 'CreateApprovedBill', Status: 'ALLOWED' },
                  { Name: 'AttachFilesIntoInvoice', Status: 'ALLOWED' },
                  { Name: 'UseMulticurrency', Status: 'ALLOWED' },
                  { Name: 'CreateDraftInvoice', Status: 'ALLOWED' },
                  { Name: 'CreateRepeatingInvoice', Status: 'ALLOWED' },
                  { Name: 'CreateRepeatingBill', Status: 'ALLOWED' },
                  { Name: 'CreateSentQuote', Status: 'ALLOWED' },
                  { Name: 'CreateInvoicePayment', Status: 'ALLOWED' },
                  { Name: 'CreateApprovedPurchaseOrder', Status: 'ALLOWED' },
                  { Name: 'CreateDraftQuote', Status: 'ALLOWED' },
                  { Name: 'CreateDraftBill', Status: 'ALLOWED' },
                ],
              },
            },
          },
        },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Organisation/:OrganisationID/CISSettings',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getOrganisationCISSettings',
      summary: 'Retrieves the CIS settings for the Xero organistaion.',
      responses: {
        '200': {
          description:
            'Success - return response of type Organisation array with specified Organisation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CISOrgSettingsSchema)),
              example: { CISSettings: [{ CISEnambed: true, Rate: 10 }] },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ OrganisationID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
