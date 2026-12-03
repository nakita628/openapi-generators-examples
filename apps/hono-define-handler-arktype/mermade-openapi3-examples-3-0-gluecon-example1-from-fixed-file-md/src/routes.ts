import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const putFilesFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})
