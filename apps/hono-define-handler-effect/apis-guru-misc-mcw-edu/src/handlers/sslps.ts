import { Hono } from 'hono'
import { getSslpsMappedChrStartStopMapKeyHandler } from '../routes'

export const sslpsHandler = new Hono().get(
  '/sslps/mapped/:chr/:start/:stop/:mapKey',
  getSslpsMappedChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
