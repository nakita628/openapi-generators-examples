import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeySecurityScheme = { in: 'header', name: 'apiKey', type: 'apiKey' }

export const getApiV1ScansHandler = defineHandler({
  query: v.partial(v.object({ name: v.string(), per_page: v.string() })),
})

export const getApiV1ScansIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiV1ScansIdFilesFileIdHandler = defineHandler({
  param: v.object({ id: v.string(), file_id: v.string() }),
  query: v.partial(v.object({ per_page: v.string() })),
})
