import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postCheckSpellingHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-rapidapi-key': v.pipe(v.string(), v.metadata({ examples: [''] })) }),
  ),
  json: v.partial(
    v.object({
      lang_code: v.pipe(v.string(), v.metadata({ examples: ['ru'] })),
      text: v.pipe(v.string(), v.metadata({ examples: ['Добрый вее!'] })),
    }),
  ),
})
