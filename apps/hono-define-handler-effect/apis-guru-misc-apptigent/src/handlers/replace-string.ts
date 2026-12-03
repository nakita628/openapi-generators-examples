import { Hono } from 'hono'
import { postReplaceStringHandler } from '../routes'

export const replaceStringHandler = new Hono().post(
  '/ReplaceString',
  postReplaceStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
