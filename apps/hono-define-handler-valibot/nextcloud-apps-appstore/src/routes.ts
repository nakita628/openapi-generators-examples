import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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

export const getOcsV2PhpAppsAppstoreApiV1AppsCategoriesHandler = defineHandler({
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
      data: v.array(v.object({ id: v.string(), displayName: v.string() })),
    }),
  }),
})

export const getOcsV2PhpAppsAppstoreApiV1AppsHandler = defineHandler({
  query: v.object({
    details: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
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
      data: v.array(
        v.object({
          id: v.string(),
          name: v.string(),
          groups: v.array(v.string()),
          internal: v.boolean(),
          isCompatible: v.boolean(),
          missingDependencies: v.optional(v.array(v.string())),
        }),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsEnableHandler = defineHandler({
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
  json: v.object({
    appId: v.pipe(v.string(), v.description('- The app to enable')),
    groups: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description('- The groups to enable the app for'),
    ),
    force: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '- Whether to force enable the app even if Nextcloud version requirements are not met',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ update_required: v.boolean() }) }),
  }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsDisableHandler = defineHandler({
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
  json: v.object({ appId: v.pipe(v.string(), v.description('- The app to disable')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsUninstallHandler = defineHandler({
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
  json: v.object({ appId: v.pipe(v.string(), v.description('- The app to uninstall')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1AppsUpdateHandler = defineHandler({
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
  json: v.object({ appId: v.pipe(v.string(), v.description('- The app to update')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
})

export const postOcsV2PhpAppsAppstoreApiV1BundlesEnableHandler = defineHandler({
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
  json: v.object({ bundleId: v.pipe(v.string(), v.description('- The bundle to enable')) }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }),
})
