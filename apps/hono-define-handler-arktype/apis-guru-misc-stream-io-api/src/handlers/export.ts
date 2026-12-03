import { Hono } from 'hono'
import { postExportUsersHandler } from '../routes'

export const exportHandler = new Hono().post(
  '/export/users',
  postExportUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
