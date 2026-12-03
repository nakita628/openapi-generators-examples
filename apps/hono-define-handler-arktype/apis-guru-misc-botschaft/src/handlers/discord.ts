import { Hono } from 'hono'
import { getDiscordHandler, postDiscordHandler } from '../routes'

export const discordHandler = new Hono()
  .get(
    '/discord',
    getDiscordHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/discord',
    postDiscordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
