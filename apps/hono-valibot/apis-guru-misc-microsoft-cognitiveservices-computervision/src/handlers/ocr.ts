import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageUrlSchema } from '../components'

export const ocrHandler = new Hono().post(
  '/ocr',
  sValidator(
    'query',
    v.object({
      detectOrientation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      language: v.optional(
        v.picklist([
          'unk',
          'zh-Hans',
          'zh-Hant',
          'cs',
          'da',
          'nl',
          'en',
          'fi',
          'fr',
          'de',
          'el',
          'hu',
          'it',
          'ja',
          'ko',
          'nb',
          'pl',
          'pt',
          'ru',
          'es',
          'sv',
          'tr',
          'ar',
          'ro',
          'sr-Cyrl',
          'sr-Latn',
          'sk',
        ]),
        'unk',
      ),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
