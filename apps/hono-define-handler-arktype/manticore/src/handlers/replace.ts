import { Hono } from 'hono'
import { postReplaceHandler } from '../routes'

export const replaceHandler = new Hono().post(
  '/replace',
  postReplaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
