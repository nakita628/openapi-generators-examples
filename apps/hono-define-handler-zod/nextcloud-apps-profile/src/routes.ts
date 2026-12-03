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

export const SharedResourceSchema = z.object({
  label: z.string(),
  text: z.string(),
  href: z.string(),
  img: z.string(),
  themedIcon: z.boolean().exactOptional(),
})

export type SharedResource = z.infer<typeof SharedResourceSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsProfileApiV1ResourcesUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(SharedResourceSchema) }),
  }),
})
