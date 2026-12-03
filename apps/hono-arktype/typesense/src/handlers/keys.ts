import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeySchemaSchema } from '../components'

export const keysHandler = new Hono()
  .get('/keys', (c) => { throw new Error('Not implemented') })
  .post('/keys', sValidator('json', ApiKeySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:keyId',
    sValidator(
      'param',
      type({
        keyId: type('string')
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
  .delete(
    '/keys/:keyId',
    sValidator(
      'param',
      type({
        keyId: type('string')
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
