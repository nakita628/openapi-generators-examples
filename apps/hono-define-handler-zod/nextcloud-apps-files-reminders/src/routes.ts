import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler = defineHandler({
  param: z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ dueDate: z.string().nullable() }) }),
  }),
})

export const putOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler = defineHandler({
  param: z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    dueDate: z.string().meta({ description: 'ISO 8601 formatted date time string' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsFilesRemindersApiVVersionFileIdHandler = defineHandler({
  param: z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
