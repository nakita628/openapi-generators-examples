import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name you will use to describe this API Key.'),
        'scopes?': type('string[]').describe(
          'The individual permissions that you are giving to this API Key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:api_key_id',
    sValidator('param', type({ api_key_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_keys/:api_key_id',
    sValidator('param', type({ api_key_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ name: 'string', 'scopes?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:api_key_id',
    sValidator('param', type({ api_key_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:api_key_id',
    sValidator('param', type({ api_key_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ name: type('string').describe('The new name of the API Key.') })),
    (c) => { throw new Error('Not implemented') },
  )
