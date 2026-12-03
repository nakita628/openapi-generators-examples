import { Elysia, t } from 'elysia'
import {
  CreditDebitIndicatorSchema,
  EndBalanceSchema,
  ErrorSchema,
  PaginationSchema,
  StartBalanceSchema,
  StatementSchema,
  StatementLineSchema,
  StatementLinesSchema,
  StatementsSchema,
} from '../../components/schemas'
import { StatementsModel } from './model'

export const statements = new Elysia()
  .model({
    CreditDebitIndicator: CreditDebitIndicatorSchema,
    EndBalance: EndBalanceSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    StartBalance: StartBalanceSchema,
    Statement: StatementSchema,
    StatementLine: StatementLineSchema,
    StatementLines: StatementLinesSchema,
    Statements: StatementsSchema,
  })
  .get('/Statements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatementsModel.getStatementsQuery,
    headers: StatementsModel.getStatementsHeaders,
    response: { 200: 'Statements', 400: t.Void() },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Retrieve all statements',
      description: 'By passing in parameters, you can search for matching statements',
      operationId: 'getStatements',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
  .post('/Statements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StatementsModel.createStatementsHeaders,
    body: 'Statements',
    response: {
      202: 'Statements',
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      413: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Creates one or more new statements',
      operationId: 'createStatements',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
  .get('/Statements/:statementId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatementsModel.getStatementParams,
    headers: StatementsModel.getStatementHeaders,
    response: { 200: 'Statement', 404: t.Void() },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Retrieve single statement based on unique id provided',
      description: 'By passing in a statement id, you can search for matching statements',
      operationId: 'getStatement',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
