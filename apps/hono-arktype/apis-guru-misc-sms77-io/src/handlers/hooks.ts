import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hooksHandler = new Hono()
  .get('/hooks', sValidator('query', type({ action: "'read'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/hooks',
    sValidator(
      'query',
      type({
        action: "'subscribe' | 'unsubscribe'",
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'target_url?': 'string',
        'event_type?': "'all' | 'sms_mo' | 'dlr' | 'voice_status'",
        'request_method?': "'POST' | 'JSON' | 'GET'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
