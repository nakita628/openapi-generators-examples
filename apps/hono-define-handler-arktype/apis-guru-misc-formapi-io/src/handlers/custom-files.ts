import { Hono } from 'hono'
import { postCustomFilesHandler } from '../routes'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  postCustomFilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
