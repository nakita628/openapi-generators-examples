import { Hono } from 'hono'
import { postGroupsBatchDeleteHandler } from '../routes'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  postGroupsBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
