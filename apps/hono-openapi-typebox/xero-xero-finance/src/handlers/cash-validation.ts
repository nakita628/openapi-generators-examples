import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemSchema, CashValidationResponseSchema } from '../components'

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

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  describeRoute({
    security: [{ OAuth2: ['finance.cashvalidation.read'] }],
    tags: ['Finance'],
    summary: 'Get cash validation',
    operationId: 'getCashValidation',
    description: 'Summarizes the total cash position for each account for an org',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(CashValidationResponseSchema))),
            example: [
              {
                accountId: '73151de8-3676-4887-a021-edec960dd537',
                statementBalance: { value: 100, type: 'DEBIT' },
                statementBalanceDate: '2021-03-01',
                bankStatement: {
                  statementLines: {
                    unreconciledAmountPos: 4577,
                    unreconciledAmountNeg: -2367,
                    unreconciledLines: 8,
                    avgDaysUnreconciledPos: 112.265531,
                    avgDaysUnreconciledNeg: 149.298992,
                    earliestUnreconciledTransaction: '2019-03-01',
                    latestUnreconciledTransaction: '2021-03-01',
                    deletedAmount: 50,
                    totalAmount: 189,
                    dataSource: {
                      directBankFeed: 0,
                      fileUpload: 300,
                      manual: -188,
                      directBankFeedPos: 0,
                      fileUploadPos: 2223,
                      manualPos: 0,
                      directBankFeedNeg: 0,
                      fileUploadNeg: -1890,
                      manualNeg: -500,
                      otherPos: 0,
                      otherNeg: 0,
                      other: 100,
                    },
                    earliestReconciledTransaction: '2019-03-01',
                    latestReconciledTransaction: '2020-03-01',
                    reconciledAmountPos: 0,
                    reconciledAmountNeg: -288,
                    reconciledLines: 3,
                    totalAmountPos: 2245,
                    totalAmountNeg: -1995,
                  },
                  currentStatement: {
                    startDate: '2021-03-01',
                    endDate: '2021-03-01',
                    startBalance: 0,
                    endBalance: 0,
                    importedDateTimeUtc: '2021-03-09T05:22:14.3Z',
                    importSourceType: 'Manual',
                  },
                },
                cashAccount: {
                  unreconciledAmountPos: 1440,
                  unreconciledAmountNeg: -1000,
                  startingBalance: 0,
                  accountBalance: 0,
                  balanceCurrency: 'NZD',
                },
              },
            ],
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
              detail: "Invalid BalanceDate: '2020-01'",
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
        balanceDate: Type.Optional(Type.String()),
        asAtSystemDate: Type.Optional(Type.String()),
        beginDate: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
