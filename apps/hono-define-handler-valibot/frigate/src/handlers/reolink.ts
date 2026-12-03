import { Hono } from 'hono'
import { getReolinkDetectHandler } from '../routes'

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  getReolinkDetectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
