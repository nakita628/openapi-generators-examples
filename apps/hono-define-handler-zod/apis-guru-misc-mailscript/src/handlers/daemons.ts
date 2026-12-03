import { Hono } from 'hono'
import { getDaemonsDaemonTokenHandler } from '../routes'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  getDaemonsDaemonTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
