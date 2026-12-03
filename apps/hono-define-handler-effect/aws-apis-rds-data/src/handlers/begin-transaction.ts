import { Hono } from 'hono'
import { postBeginTransactionHandler } from '../routes'

export const beginTransactionHandler = new Hono().post(
  '/BeginTransaction',
  postBeginTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
