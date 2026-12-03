import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postCheckSpellingHandler = defineHandler({
  header: z.object({
    'x-rapidapi-key': z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  }),
  json: z.object({
    lang_code: z
      .string()
      .meta({ examples: ['ru'] })
      .exactOptional(),
    text: z
      .string()
      .meta({ examples: ['Добрый вее!'] })
      .exactOptional(),
  }),
})
