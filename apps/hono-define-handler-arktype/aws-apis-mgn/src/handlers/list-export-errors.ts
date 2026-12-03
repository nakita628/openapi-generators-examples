import { Hono } from 'hono'
import { postListExportErrorsHandler } from '../routes'

export const listExportErrorsHandler = new Hono().post(
  '/ListExportErrors',
  postListExportErrorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
