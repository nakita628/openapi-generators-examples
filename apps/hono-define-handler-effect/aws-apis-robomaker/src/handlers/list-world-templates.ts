import { Hono } from 'hono'
import { postListWorldTemplatesHandler } from '../routes'

export const listWorldTemplatesHandler = new Hono().post(
  '/listWorldTemplates',
  postListWorldTemplatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
