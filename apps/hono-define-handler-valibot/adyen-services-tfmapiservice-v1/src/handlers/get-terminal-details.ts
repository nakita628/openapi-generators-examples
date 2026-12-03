import { Hono } from 'hono'
import { postGetTerminalDetailsHandler } from '../routes'

export const getTerminalDetailsHandler = new Hono().post(
  '/getTerminalDetails',
  postGetTerminalDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
