import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsMarkHandler = new Hono().post(
  '/conversations.mark',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe('Channel or conversation to set the read cursor for.'),
      'ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Unique identifier of message you want marked as most recently seen in this conversation.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
