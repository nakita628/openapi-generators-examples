import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateStreamMarkerBodySchema } from '../components'

export const streamsHandler = new Hono()
  .get('/streams/key', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/streams',
    sValidator(
      'query',
      type({
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'user_login?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'game_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': "'all' | 'live'",
        'language?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'before?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/followed',
    sValidator(
      'query',
      type({
        user_id: 'string',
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
    '/streams/markers',
    sValidator(
      'query',
      type({
        'user_id?': 'string',
        'video_id?': 'string',
        'first?': 'string',
        'before?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/streams/markers', sValidator('json', CreateStreamMarkerBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/streams/tags', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
