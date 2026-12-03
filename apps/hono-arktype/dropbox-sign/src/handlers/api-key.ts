import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountApiKeyCreateRequestSchema, AccountApiKeyUpdateRequestSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get('/api_key', sValidator('query', type({ 'account_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api_key',
    sValidator('query', type({ 'account_id?': 'string' })),
    sValidator('json', AccountApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      }),
    ),
    sValidator('query', type({ 'account_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      }),
    ),
    sValidator('query', type({ 'account_id?': 'string' })),
    sValidator('json', AccountApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
      }),
    ),
    sValidator('query', type({ 'account_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
