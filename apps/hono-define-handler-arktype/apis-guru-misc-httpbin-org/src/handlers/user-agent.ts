import { Hono } from 'hono'
import { getUserAgentHandler } from '../routes'

export const userAgentHandler = new Hono().get(
  '/user-agent',
  getUserAgentHandler(async (c) => { throw new Error('Not implemented') }),
)
