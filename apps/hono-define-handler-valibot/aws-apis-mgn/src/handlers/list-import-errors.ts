import { Hono } from 'hono'
import { postListImportErrorsHandler } from '../routes'

export const listImportErrorsHandler = new Hono().post(
  '/ListImportErrors',
  postListImportErrorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
