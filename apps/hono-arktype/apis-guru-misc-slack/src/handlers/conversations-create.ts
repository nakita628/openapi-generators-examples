import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsCreateHandler = new Hono().post(
  '/conversations.create',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'is_private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Create a private channel instead of a public one'),
      'name?': type('string').describe('Name of the public or private channel to create'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
