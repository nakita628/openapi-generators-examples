import { Elysia } from 'elysia'
import {
  BankStatementResponseSchema,
  CashAccountResponseSchema,
  CashValidationResponseSchema,
  CurrentStatementResponseSchema,
  DataSourceResponseSchema,
  ProblemSchema,
  ProblemTypeSchema,
  StatementBalanceResponseSchema,
  StatementLinesResponseSchema,
} from '../../components/schemas'
import { CashvalidationModel } from './model'

export const cashvalidation = new Elysia()
  .model({
    BankStatementResponse: BankStatementResponseSchema,
    CashAccountResponse: CashAccountResponseSchema,
    CashValidationResponse: CashValidationResponseSchema,
    CurrentStatementResponse: CurrentStatementResponseSchema,
    DataSourceResponse: DataSourceResponseSchema,
    Problem: ProblemSchema,
    ProblemType: ProblemTypeSchema,
    StatementBalanceResponse: StatementBalanceResponseSchema,
    StatementLinesResponse: StatementLinesResponseSchema,
  })
  .get('/CashValidation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CashvalidationModel.getCashValidationQuery,
    headers: CashvalidationModel.getCashValidationHeaders,
    response: { 200: CashvalidationModel.getCashValidationResponse200, 400: 'Problem' },
    detail: {
      tags: ['Finance'],
      summary: 'Get cash validation',
      description: 'Summarizes the total cash position for each account for an org',
      operationId: 'getCashValidation',
      security: [{ OAuth2: ['finance.cashvalidation.read'] }],
    },
  })
