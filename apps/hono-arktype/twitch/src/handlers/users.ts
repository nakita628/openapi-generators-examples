import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserExtensionsBodySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'login?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users', sValidator('query', type({ 'description?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/blocks',
    sValidator(
      'query',
      type({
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
  .put(
    '/users/blocks',
    sValidator(
      'query',
      type({
        target_user_id: 'string',
        'source_context?': "'chat' | 'whisper'",
        'reason?': "'harassment' | 'spam' | 'other'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/blocks', sValidator('query', type({ target_user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/extensions/list', (c) => { throw new Error('Not implemented') })
  .get('/users/extensions', sValidator('query', type({ 'user_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/users/extensions', sValidator('json', UpdateUserExtensionsBodySchema), (c) => { throw new Error('Not implemented') })
