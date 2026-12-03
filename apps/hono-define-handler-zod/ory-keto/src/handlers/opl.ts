import { Hono } from 'hono'
import { postOplSyntaxCheckHandler } from '../routes'

export const oplHandler = new Hono().post(
  '/opl/syntax/check',
  postOplSyntaxCheckHandler(async (c) => { throw new Error('Not implemented') }),
)
