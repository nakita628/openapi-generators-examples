import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartCommercialBodySchema, ModifyChannelInformationBodySchema } from '../components'

export const channelsHandler = new Hono()
  .post('/channels/commercial', sValidator('json', StartCommercialBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/channels/ads', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/ads/schedule/snooze',
    sValidator('query', type({ broadcaster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels',
    sValidator(
      'query',
      type({
        broadcaster_id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', ModifyChannelInformationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/editors', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/channels/followed',
    sValidator(
      'query',
      type({
        user_id: 'string',
        'broadcaster_id?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/followers',
    sValidator(
      'query',
      type({
        'user_id?': 'string',
        broadcaster_id: 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/vips',
    sValidator(
      'query',
      type({
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        broadcaster_id: 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/vips',
    sValidator('query', type({ user_id: 'string', broadcaster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/vips',
    sValidator('query', type({ user_id: 'string', broadcaster_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
