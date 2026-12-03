import { Hono } from 'hono'
import { getStatementsHandler } from '../routes'

export const statementsHandler = new Hono().get(
  '/statements',
  getStatementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
