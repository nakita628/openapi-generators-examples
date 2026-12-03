import { Hono } from 'hono'
import { postListFragmentsHandler } from '../routes'

export const listFragmentsHandler = new Hono().post(
  '/listFragments',
  postListFragmentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
