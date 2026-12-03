import { Hono } from 'hono'
import { postListDomainsHandler } from '../routes'

export const listDomainsHandler = new Hono().post(
  '/listDomains',
  postListDomainsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
