import { Hono } from 'hono'
import { postListsBatchDeleteHandler } from '../routes'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  postListsBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
