import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postSvgconvertHandler = defineHandler({
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  response: { '~standard': type({ 'blob_name?': 'string', 'blob_url?': 'string' })['~standard'] },
})
