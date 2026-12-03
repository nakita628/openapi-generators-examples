import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      key: 'string',
      ip: 'string',
      'format?': "'json' | 'xml'",
      'lang?': type.enumerated(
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
      ),
    })['~standard'],
  },
})
