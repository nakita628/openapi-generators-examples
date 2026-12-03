import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppSchema = v.object({ appId: v.string(), appName: v.string() })

export type App = v.InferOutput<typeof AppSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler = defineHandler(
  {
    param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1'), newVersion: v.string() }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ missing: v.array(AppSchema), available: v.array(AppSchema) }),
      }),
    }),
  },
)

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler = defineHandler({
  param: v.object({ apiVersion: v.optional(v.literal('v1'), 'v1'), appId: v.string() }),
  query: v.object({ version: v.optional(v.nullable(v.string()), null) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ appName: v.string(), content: v.string(), version: v.string() }),
    }),
  }),
})
