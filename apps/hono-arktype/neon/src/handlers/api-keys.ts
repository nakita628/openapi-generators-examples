import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyCreateRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/api_keys', sValidator('json', ApiKeyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api_keys/:key_id',
    sValidator(
      'param',
      type({
        key_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
