import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postCheckSpellingHandler = defineHandler({
  header: { '~standard': type({ 'x-rapidapi-key?': 'string' })['~standard'] },
  json: { '~standard': type({ 'lang_code?': 'string', 'text?': 'string' })['~standard'] },
})
