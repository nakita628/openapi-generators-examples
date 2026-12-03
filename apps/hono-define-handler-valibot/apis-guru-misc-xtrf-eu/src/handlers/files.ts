import { Hono } from 'hono'
import { postFilesHandler } from '../routes'

export const filesHandler = new Hono().post(
  '/files',
  postFilesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
