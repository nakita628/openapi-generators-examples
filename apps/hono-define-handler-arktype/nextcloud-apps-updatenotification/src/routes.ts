import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppSchema = type({ appId: 'string', appName: 'string' })

export type App = typeof AppSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler = defineHandler(
  {
    param: { '~standard': type({ apiVersion: "'v1'", newVersion: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ missing: type(AppSchema).array(), available: type(AppSchema).array() }),
        }),
      })['~standard'],
    },
  },
)

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler = defineHandler({
  param: { '~standard': type({ apiVersion: "'v1'", appId: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ appName: 'string', content: 'string', version: 'string' }),
      }),
    })['~standard'],
  },
})
