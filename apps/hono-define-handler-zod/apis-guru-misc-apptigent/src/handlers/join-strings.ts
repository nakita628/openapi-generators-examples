import { Hono } from 'hono'
import { postJoinStringsHandler } from '../routes'

export const joinStringsHandler = new Hono().post(
  '/JoinStrings',
  postJoinStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
