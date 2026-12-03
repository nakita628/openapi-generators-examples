import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHandler = defineHandler({
  query: z.object({
    key: z.string(),
    ip: z.string().meta({ examples: ['8.8.8.8'] }),
    format: z.enum(['json', 'xml']).exactOptional(),
    lang: z
      .enum([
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
      ])
      .exactOptional(),
  }),
})
