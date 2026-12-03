import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        ip: Schema.String.annotate({ jsonSchemaExamples: ['8.8.8.8'] }),
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        lang: Schema.optionalKey(
          Schema.Literals([
            'ar',
            'cs',
            'da',
            'de',
            'en',
            'es',
            'et',
            'fi',
            'fr',
            'ga',
            'it',
            'ja',
            'ko',
            'ms',
            'nl',
            'pt',
            'ru',
            'sv',
            'tr',
            'vi',
            'zh-cn',
            'zh-tw',
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
