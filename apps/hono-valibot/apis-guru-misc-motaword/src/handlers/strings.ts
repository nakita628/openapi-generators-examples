import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DeprecatedStringTranslationContentSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    sValidator(
      'query',
      v.object({
        source_language: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/strings', sValidator('json', TranslationMemoryUnitSchema), (c) => { throw new Error('Not implemented') })
  .post('/strings', sValidator('json', DeprecatedStringTranslationContentSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/strings/:languageCode/package',
    sValidator('param', v.object({ languageCode: v.string() })),
    sValidator(
      'query',
      v.object({
        async: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strings/:languageCode/package/status',
    sValidator('param', v.object({ languageCode: v.string() })),
    sValidator('query', v.object({ async_request_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
