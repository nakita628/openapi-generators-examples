import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SlackMessageRequestSchema } from '../components'

export const slackHandler = new Hono()
  .get(
    '/slack',
    sValidator(
      'query',
      type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' }),
    ),
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/slack',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', SlackMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
