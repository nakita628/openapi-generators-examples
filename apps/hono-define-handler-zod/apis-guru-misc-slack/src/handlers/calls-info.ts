import { Hono } from 'hono'
import { getCallsInfoHandler } from '../routes'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  getCallsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
