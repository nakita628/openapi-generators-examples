import { Hono } from 'hono'
import { postFindTerminalHandler } from '../routes'

export const findTerminalHandler = new Hono().post(
  '/findTerminal',
  postFindTerminalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
