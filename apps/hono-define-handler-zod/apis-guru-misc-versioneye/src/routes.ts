import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySecurityScheme = { in: 'header', name: 'apiKey', type: 'apiKey' }

export const getApiV1ScansHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional(), per_page: z.string().exactOptional() }),
})

export const getApiV1ScansIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiV1ScansIdFilesFileIdHandler = defineHandler({
  param: z.object({ id: z.string(), file_id: z.string() }),
  query: z.object({ per_page: z.string().exactOptional() }),
})
