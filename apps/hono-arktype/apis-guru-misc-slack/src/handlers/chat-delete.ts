import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatDeleteHandler = new Hono().post(
  '/chat.delete',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      'channel?': type('string').describe('Channel containing the message to be deleted.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp of the message to be deleted.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
