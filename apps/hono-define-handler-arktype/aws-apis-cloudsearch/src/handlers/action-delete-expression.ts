import { Hono } from 'hono'
import { getActionDeleteExpressionHandler, postActionDeleteExpressionHandler } from '../routes'

export const actionDeleteExpressionHandler = new Hono()
  .get(
    '/#Action=DeleteExpression',
    getActionDeleteExpressionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteExpression',
    postActionDeleteExpressionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
