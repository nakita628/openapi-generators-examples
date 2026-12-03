import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const ocrHandler = new Hono().post(
  '/ocr',
  sValidator(
    'query',
    type({
      detectOrientation: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': type.enumerated(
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
      ),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
