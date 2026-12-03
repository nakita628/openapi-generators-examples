import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DeprecatedStringTranslationContentSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    tbValidator(
      'query',
      Type.Object({
        source_language: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/strings', tbValidator('json', TranslationMemoryUnitSchema), (c) => { throw new Error('Not implemented') })
  .post('/strings', tbValidator('json', DeprecatedStringTranslationContentSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/strings/:languageCode/package',
    tbValidator('param', Type.Object({ languageCode: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        async: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        email: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strings/:languageCode/package/status',
    tbValidator('param', Type.Object({ languageCode: Type.String() })),
    tbValidator('query', Type.Object({ async_request_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
