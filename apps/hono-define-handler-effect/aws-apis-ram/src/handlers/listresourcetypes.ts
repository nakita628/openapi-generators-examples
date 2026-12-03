import { Hono } from 'hono'
import { postListresourcetypesHandler } from '../routes'

export const listresourcetypesHandler = new Hono().post(
  '/listresourcetypes',
  postListresourcetypesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
