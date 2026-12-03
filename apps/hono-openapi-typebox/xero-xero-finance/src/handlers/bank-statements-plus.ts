import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemSchema, BankStatementAccountingResponseSchema } from '../components'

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

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  describeRoute({
    security: [{ OAuth2: ['finance.bankstatementsplus.read'] }],
    tags: ['Finance'],
    operationId: 'getBankStatementAccounting',
    summary: 'Get Bank Statement Accounting',
    description:
      "For lenders that prefer using bank statement data as the source of truth.  We provide a data point that will allow access to customer bank statements, plus for reconciled bank transactions the matching accounting, invoice and billing data as well.  As customers reconcile bank statements to invoices and bills, this transaction detail will provide valuable insight for lender's assessment measures. ",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BankStatementAccountingResponseSchema)),
            example: {
              bankAccountId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
              bankAccountName: 'ANZ BANK',
              bankAccountCurrencyCode: 'NZD',
              statements: [
                {
                  statementId: '7c29eee9-47f0-4179-bd46-9adb4f21cc7f',
                  startDate: '2021-01-01',
                  endDate: '2021-01-02',
                  importedDateTimeUtc: '2021-01-02T12:00:00Z',
                  importSource: 'STMTIMPORTSRC/MANUAL',
                  startBalance: 10,
                  endBalance: 200,
                  indicativeStartBalance: 10,
                  indicativeEndBalance: 200,
                  statementLines: [
                    {
                      statementLineId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                      postedDate: '2021-01-01',
                      payee: 'ACME Thneeds ABC1234567890 SYDNEY',
                      reference: 'Eft',
                      notes: 'payment to bank',
                      chequeNo: '123',
                      amount: 100,
                      transactionDate: '2021-01-01',
                      type: 'Debit',
                      isReconciled: true,
                      isDuplicate: false,
                      isDeleted: false,
                      payments: [
                        {
                          paymentId: '47ec8431-23c2-4ef9-90e5-b440fe55d086',
                          batchPaymentId: 'ecc83387-ffaa-4023-b111-b3fd9e3e4a8e',
                          date: '2021-01-01',
                          amount: 80,
                          bankAmount: 80,
                          currencyRate: 1,
                          invoice: {
                            invoiceId: 'c01dd6ac-8835-4bf2-af8b-841db9534d7f',
                            contact: {
                              contactId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                              contactName: 'Bob',
                            },
                            total: 80,
                            lineItems: [
                              {
                                accountId: 'f7fe1049-d1cf-4d10-9df1-67a6e363015f',
                                reportingCode: 'REV.OTH',
                                lineAmount: 80,
                                accountType: 'REVENUE',
                              },
                            ],
                          },
                        },
                        {
                          paymentId: '54e8eee0-91a7-4a4d-bb9b-957302a2760a',
                          batchPaymentId: 'ecc83387-ffaa-4023-b111-b3fd9e3e4a8e',
                          date: '2021-01-01',
                          amount: 15,
                          bankAmount: 15,
                          currencyRate: 1,
                          creditNote: {
                            creditNoteId: 'c346d6a5-f013-4207-bc70-f2dd80a5f37f',
                            contact: {
                              contactId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                              contactName: 'Bob',
                            },
                            total: 15,
                            lineItems: [
                              {
                                accountId: 'f7fe1049-d1cf-4d10-9df1-67a6e363015f',
                                reportingCode: 'REV.OTH',
                                lineAmount: 15,
                                accountType: 'REVENUE',
                              },
                            ],
                          },
                        },
                        {
                          paymentId: 'f94dad64-658c-491f-b901-05d38e9e8702',
                          date: '2021-01-01',
                          amount: 5,
                          bankAmount: 5,
                          currencyRate: 1,
                          prepayment: {
                            prepaymentId: '995f81ae-0afd-4c84-bbe1-90bc7dfa4372',
                            contact: {
                              contactId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                              contactName: 'Bob',
                            },
                            total: 5,
                            lineItems: [
                              {
                                accountId: 'f7fe1049-d1cf-4d10-9df1-67a6e363015f',
                                reportingCode: 'REV.OTH',
                                lineAmount: 5,
                                accountType: 'REVENUE',
                              },
                            ],
                          },
                        },
                        {
                          paymentId: '6ffbe999-04c8-42d2-bf16-13947c5f1036',
                          date: '2021-01-01',
                          amount: 5,
                          bankAmount: 5,
                          currencyRate: 1,
                          overpayment: {
                            overpaymentId: '06575718-5100-4e02-8fbf-c2731a112836',
                            contact: {
                              contactId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                              contactName: 'Bob',
                            },
                            total: 5,
                            lineItems: [
                              {
                                accountId: 'f7fe1049-d1cf-4d10-9df1-67a6e363015f',
                                reportingCode: 'REV.OTH',
                                lineAmount: 5,
                                accountType: 'REVENUE',
                              },
                            ],
                          },
                        },
                      ],
                      bankTransactions: [
                        {
                          bankTransactionId: '55edf88c-6bf6-459a-bd9b-7f250df62eb2',
                          batchPaymentId: '2dce9b39-0427-41af-9739-9510e3b68211',
                          contact: {
                            contactId: '1234eee9-47f0-4179-bd46-9adb4f21cc7f',
                            contactName: 'Bob',
                          },
                          date: '2021-01-01',
                          amount: 20,
                          lineItems: [
                            {
                              accountId: 'f7fe1049-d1cf-4d10-9df1-67a6e363015f',
                              reportingCode: 'REV.OTH',
                              lineAmount: 20,
                              accountType: 'REVENUE',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          },
        },
      },
      '400': {
        description: 'BadRequest',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProblemSchema)),
            example: {
              type: 'invalid-request',
              title: 'InvalidRequest',
              status: 400,
              detail: 'AccountId was not supplied',
            },
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        BankAccountID: Type.String({ format: 'uuid' }),
        FromDate: Type.String({ examples: ['2020-07-01'] }),
        ToDate: Type.String({ examples: ['2021-06-30'] }),
        SummaryOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
