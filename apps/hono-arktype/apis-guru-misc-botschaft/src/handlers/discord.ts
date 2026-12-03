import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DiscordMessageRequestSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
    sValidator(
      'query',
      type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' }),
    ),
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/discord',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
