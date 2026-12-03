import { Hono } from 'hono'
import { postClientsBatchDeleteHandler } from '../routes'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  postClientsBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
