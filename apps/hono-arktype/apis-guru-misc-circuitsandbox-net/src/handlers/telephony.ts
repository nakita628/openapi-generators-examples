import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const telephonyHandler = new Hono()
  .get('/telephony/deviceInfos', (c) => { throw new Error('Not implemented') })
  .get('/telephony/telephonyConversationId', (c) => { throw new Error('Not implemented') })
  .get(
    '/telephony/:telephonyConversationId/journal',
    sValidator(
      'param',
      type({
        telephonyConversationId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'timestamp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 9223372036854776000'),
        'numberOfEntries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'direction?': "'AFTER' | 'BEFORE' | 'BOTH'",
        'journalFilter?':
          "'ALL' | 'MISSED' | 'DIALED' | 'RECEIVED' | 'DIVERTED' | 'VOICEMAILS' | 'UNHERAD_VOICEMAILS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
