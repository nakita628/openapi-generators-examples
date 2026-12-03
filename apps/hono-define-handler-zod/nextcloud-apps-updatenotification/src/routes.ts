import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppSchema = z.object({ appId: z.string(), appName: z.string() })

export type App = z.infer<typeof AppSchema>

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

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler = defineHandler(
  {
    param: z.object({ apiVersion: z.literal('v1').default('v1'), newVersion: z.string() }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ missing: z.array(AppSchema), available: z.array(AppSchema) }),
      }),
    }),
  },
)

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler = defineHandler({
  param: z.object({ apiVersion: z.literal('v1').default('v1'), appId: z.string() }),
  query: z.object({ version: z.string().nullable().default(null).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ appName: z.string(), content: z.string(), version: z.string() }),
    }),
  }),
})
