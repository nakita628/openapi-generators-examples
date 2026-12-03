import { Hono } from 'hono'
import { getBankStatementsPlusStatementsHandler } from '../routes'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  getBankStatementsPlusStatementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
