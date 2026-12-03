import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DeprecatedStringTranslationContentSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    sValidator(
      'query',
      z.object({
        source_language: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/strings', sValidator('json', TranslationMemoryUnitSchema), (c) => { throw new Error('Not implemented') })
  .post('/strings', sValidator('json', DeprecatedStringTranslationContentSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/strings/:languageCode/package',
    sValidator('param', z.object({ languageCode: z.string() })),
    sValidator(
      'query',
      z.object({
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        email: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strings/:languageCode/package/status',
    sValidator('param', z.object({ languageCode: z.string() })),
    sValidator('query', z.object({ async_request_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
