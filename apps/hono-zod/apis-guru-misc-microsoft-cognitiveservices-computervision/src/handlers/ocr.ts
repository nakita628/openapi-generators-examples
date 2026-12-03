import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const ocrHandler = new Hono().post(
  '/ocr',
  sValidator(
    'query',
    z.object({
      detectOrientation: z.stringbool().default(true),
      language: z
        .enum([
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
        ])
        .default('unk')
        .exactOptional(),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
