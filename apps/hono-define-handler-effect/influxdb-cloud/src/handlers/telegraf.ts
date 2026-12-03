import { Hono } from 'hono'
import { getTelegrafPluginsHandler } from '../routes'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  getTelegrafPluginsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
