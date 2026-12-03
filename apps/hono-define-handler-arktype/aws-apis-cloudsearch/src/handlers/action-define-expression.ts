import { Hono } from 'hono'
import { getActionDefineExpressionHandler, postActionDefineExpressionHandler } from '../routes'

export const actionDefineExpressionHandler = new Hono()
  .get(
    '/#Action=DefineExpression',
    getActionDefineExpressionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DefineExpression',
    postActionDefineExpressionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
