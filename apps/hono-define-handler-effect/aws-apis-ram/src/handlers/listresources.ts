import { Hono } from 'hono'
import { postListresourcesHandler } from '../routes'

export const listresourcesHandler = new Hono().post(
  '/listresources',
  postListresourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
