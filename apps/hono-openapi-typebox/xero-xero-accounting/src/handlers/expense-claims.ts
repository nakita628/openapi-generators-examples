import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExpenseClaimsSchema,
  HistoryRecordsSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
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

export const expenseClaimsHandler = new Hono()
  .get(
    '/ExpenseClaims',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getExpenseClaims',
      summary: 'Retrieves expense claims',
      responses: {
        '200': {
          description:
            'Success - return response of type ExpenseClaims array with all ExpenseClaims',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExpenseClaimsSchema)),
              example: {
                Id: 'f6a8867e-af29-41ee-8f77-855f5ff214fe',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552325853538)/',
                ExpenseClaims: [
                  {
                    ExpenseClaimID: '646b15ab-b874-4e13-82ae-f4385b2ac4b6',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1552325851767+0000)/',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
                    Receipts: [],
                    Payments: [],
                    Total: 40,
                    AmountDue: 40,
                    AmountPaid: 0,
                    ReportingDate: '/Date(1552262400000+0000)/',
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createExpenseClaims',
      summary: 'Creates expense claims',
      responses: {
        '200': {
          description:
            'Success - return response of type ExpenseClaims array with newly created ExpenseClaim',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExpenseClaimsSchema)),
              example: {
                Id: '4a0879a6-3860-4b73-adc6-f6a0e0f68fc8',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552325850201)/',
                ExpenseClaims: [
                  {
                    ExpenseClaimID: '646b15ab-b874-4e13-82ae-f4385b2ac4b6',
                    Status: 'SUBMITTED',
                    UpdatedDateUTC: '/Date(1552325850107+0000)/',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
                    Receipts: [
                      {
                        ReceiptID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        ReceiptNumber: 1,
                        Status: 'SUBMITTED',
                        User: {
                          UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                          EmailAddress: 'api@xero.com',
                          FirstName: 'API ',
                          LastName: 'Team',
                          UpdatedDateUTC: '/Date(1511957179217+0000)/',
                          IsSubscriber: true,
                          OrganisationRole: 'FINANCIALADVISER',
                        },
                        Contact: {
                          ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                          Name: 'Liam Gallagher',
                          Addresses: [],
                          Phones: [],
                          ContactGroups: [],
                          ContactPersons: [],
                          HasValidationErrors: false,
                        },
                        Date: '/Date(1552348800000+0000)/',
                        UpdatedDateUTC: '/Date(1552325848457+0000)/',
                        Reference: '',
                        LineAmountTypes: 'NoTax',
                        LineItems: [
                          {
                            Description: 'Foobar',
                            UnitAmount: 20,
                            TaxType: 'NONE',
                            TaxAmount: 0,
                            LineAmount: 40,
                            Tracking: [],
                            Quantity: 2,
                          },
                        ],
                        SubTotal: 40,
                        TotalTax: 0,
                        Total: 40,
                        ID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        HasAttachments: false,
                      },
                    ],
                    Payments: [],
                    Total: 40,
                    AmountDue: 40,
                    AmountPaid: 0,
                    StatusAttributeString: 'OK',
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
    validator('json', toStandardSchemaV1(ExpenseClaimsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getExpenseClaim',
      summary: 'Retrieves a specific expense claim using a unique expense claim Id',
      responses: {
        '200': {
          description:
            'Success - return response of type ExpenseClaims array with specified ExpenseClaim',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExpenseClaimsSchema)),
              example: {
                Id: 'b54bb45d-37da-4f53-9f1d-536302d6bad7',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552325854864)/',
                ExpenseClaims: [
                  {
                    ExpenseClaimID: '646b15ab-b874-4e13-82ae-f4385b2ac4b6',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1552325851767+0000)/',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
                    Receipts: [
                      {
                        ReceiptID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        ReceiptNumber: 1,
                        Status: 'AUTHORISED',
                        User: {
                          UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                          EmailAddress: 'api@xero.com',
                          FirstName: 'API ',
                          LastName: 'Team',
                          UpdatedDateUTC: '/Date(1511957179217+0000)/',
                          IsSubscriber: true,
                          OrganisationRole: 'FINANCIALADVISER',
                        },
                        Contact: {
                          ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                          Name: 'Liam Gallagher',
                          Addresses: [],
                          Phones: [],
                          ContactGroups: [],
                          ContactPersons: [],
                          HasValidationErrors: false,
                        },
                        Date: '/Date(1552348800000+0000)/',
                        UpdatedDateUTC: '/Date(1552325848457+0000)/',
                        Reference: '',
                        LineAmountTypes: 'NoTax',
                        LineItems: [
                          {
                            Description: 'Foobar',
                            UnitAmount: 20,
                            TaxType: 'NONE',
                            TaxAmount: 0,
                            LineAmount: 40,
                            AccountCode: '400',
                            Tracking: [],
                            Quantity: 2,
                          },
                        ],
                        SubTotal: 40,
                        TotalTax: 0,
                        Total: 40,
                        ID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        HasAttachments: false,
                      },
                    ],
                    Payments: [],
                    Total: 40,
                    AmountDue: 40,
                    AmountPaid: 0,
                    ReportingDate: '/Date(1552262400000+0000)/',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ExpenseClaims/:ExpenseClaimID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateExpenseClaim',
      summary: 'Updates a specific expense claims',
      responses: {
        '200': {
          description:
            'Success - return response of type ExpenseClaims array with updated ExpenseClaim',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExpenseClaimsSchema)),
              example: {
                Id: '8ee87f9c-058b-4f1b-b5b2-29569bf055d7',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552325851907)/',
                ExpenseClaims: [
                  {
                    ExpenseClaimID: '646b15ab-b874-4e13-82ae-f4385b2ac4b6',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1552325851767+0000)/',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
                    Receipts: [
                      {
                        ReceiptID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        ReceiptNumber: 1,
                        Status: 'AUTHORISED',
                        User: {
                          UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                          EmailAddress: 'api@xero.com',
                          FirstName: 'API ',
                          LastName: 'Team',
                          UpdatedDateUTC: '/Date(1511957179217+0000)/',
                          IsSubscriber: true,
                          OrganisationRole: 'FINANCIALADVISER',
                        },
                        Contact: {
                          ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                          Name: 'Liam Gallagher',
                          Addresses: [],
                          Phones: [],
                          ContactGroups: [],
                          ContactPersons: [],
                          HasValidationErrors: false,
                        },
                        Date: '/Date(1552348800000+0000)/',
                        UpdatedDateUTC: '/Date(1552325848457+0000)/',
                        Reference: '',
                        LineAmountTypes: 'NoTax',
                        LineItems: [
                          {
                            Description: 'Foobar',
                            UnitAmount: 20,
                            TaxType: 'NONE',
                            TaxAmount: 0,
                            LineAmount: 40,
                            AccountCode: '400',
                            Tracking: [],
                            Quantity: 2,
                          },
                        ],
                        SubTotal: 40,
                        TotalTax: 0,
                        Total: 40,
                        ID: 'dc1c7f6d-0a4c-402f-acac-551d62ce5816',
                        HasAttachments: false,
                      },
                    ],
                    Payments: [],
                    Total: 40,
                    AmountDue: 40,
                    AmountPaid: 0,
                    ReportingDate: '/Date(1552262400000+0000)/',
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
      'param',
      toStandardSchemaV1(Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExpenseClaimsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getExpenseClaimHistory',
      summary: 'Retrieves history records of a specific expense claim',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims/:ExpenseClaimID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createExpenseClaimHistory',
      summary: 'Creates a history record for a specific expense claim',
      responses: { '200': HistoryRecordCreatedResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(HistoryRecordsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
