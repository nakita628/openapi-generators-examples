import { Hono } from 'hono'
import { postGetMyCommandsHandler } from '../routes'

export const getMyCommandsHandler = new Hono().post(
  '/getMyCommands',
  postGetMyCommandsHandler(async (c) => { throw new Error('Not implemented') }),
)
