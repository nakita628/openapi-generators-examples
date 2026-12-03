import { Hono } from 'hono'
import { postListImportsHandler } from '../routes'

export const listImportsHandler = new Hono().post(
  '/ListImports',
  postListImportsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
