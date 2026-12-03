import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DeprecatedStringTranslationContentSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    sValidator(
      'query',
      type({
        'source_language?': 'string',
        'page?': type('string')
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
  .put('/strings', sValidator('json', TranslationMemoryUnitSchema), (c) => { throw new Error('Not implemented') })
  .post('/strings', sValidator('json', DeprecatedStringTranslationContentSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/strings/:languageCode/package',
    sValidator('param', type({ languageCode: 'string' })),
    sValidator(
      'query',
      type({
        'async?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string')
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
  .get(
    '/strings/:languageCode/package/status',
    sValidator('param', type({ languageCode: 'string' })),
    sValidator('query', type({ async_request_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
