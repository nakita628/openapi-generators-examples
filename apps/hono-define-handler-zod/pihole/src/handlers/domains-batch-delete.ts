import { Hono } from 'hono'
import { postDomainsBatchDeleteHandler } from '../routes'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  postDomainsBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
