import { Hono } from 'hono'
import { postFileToStringHandler } from '../routes'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  postFileToStringHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
