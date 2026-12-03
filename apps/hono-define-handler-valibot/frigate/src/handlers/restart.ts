import { Hono } from 'hono'
import { postRestartHandler } from '../routes'

export const restartHandler = new Hono().post(
  '/restart',
  postRestartHandler(async (c) => { throw new Error('Not implemented') }),
)
