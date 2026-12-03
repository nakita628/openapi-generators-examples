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

export const getOcsV2PhpAppsAppstoreApiV1AppsCategoriesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.array(z.object({ id: z.string(), displayName: z.string() })),
    }),
  }),
})

export const getOcsV2PhpAppsAppstoreApiV1AppsHandler = defineHandler({
  query: z.object({ details: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          groups: z.array(z.string()),
          internal: z.boolean(),
          isCompatible: z.boolean(),
          missingDependencies: z.array(z.string()).exactOptional(),
        }),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsEnableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    appId: z.string().meta({ description: '- The app to enable' }),
    groups: z
      .array(z.string())
      .default([])
      .meta({ description: '- The groups to enable the app for' })
      .exactOptional(),
    force: z
      .boolean()
      .default(false)
      .meta({
        description:
          '- Whether to force enable the app even if Nextcloud version requirements are not met',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ update_required: z.boolean() }) }),
  }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsDisableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ appId: z.string().meta({ description: '- The app to disable' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsUninstallHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ appId: z.string().meta({ description: '- The app to uninstall' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsUpdateHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ appId: z.string().meta({ description: '- The app to update' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1BundlesEnableHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ bundleId: z.string().meta({ description: '- The bundle to enable' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }),
})
