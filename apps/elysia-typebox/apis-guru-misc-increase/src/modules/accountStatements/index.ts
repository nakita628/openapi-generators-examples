import { Elysia } from 'elysia'
import {
  AccountStatementSchema,
  AccountStatementListSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AccountStatementsModel } from './model'

export const accountStatements = new Elysia()
  .model({
    AccountStatement: AccountStatementSchema,
    AccountStatementList: AccountStatementListSchema,
    Error: ErrorSchema,
  })
  .get('/account_statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountStatementsModel.list_account_statementsQuery,
    response: { 200: 'AccountStatementList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Account Statements',
      operationId: 'list_account_statements',
    },
  })
  .get('/account_statements/:account_statement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountStatementsModel.retrieve_an_account_statementParams,
    response: { 200: 'AccountStatement', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Account Statement',
      operationId: 'retrieve_an_account_statement',
    },
  })
