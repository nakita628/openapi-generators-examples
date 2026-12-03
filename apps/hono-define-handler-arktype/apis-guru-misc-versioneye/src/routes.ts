import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySecurityScheme = { in: 'header', name: 'apiKey', type: 'apiKey' }

export const getApiV1ScansHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string', 'per_page?': 'string' })['~standard'] },
})

export const getApiV1ScansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1ScansIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', file_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'per_page?': 'string' })['~standard'] },
})
