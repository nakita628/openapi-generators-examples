import { Hono } from 'hono'
import { postCommitTransactionHandler } from '../routes'

export const commitTransactionHandler = new Hono().post(
  '/CommitTransaction',
  postCommitTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
