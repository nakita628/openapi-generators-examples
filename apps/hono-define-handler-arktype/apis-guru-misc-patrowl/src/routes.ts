import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiResponseSchema = type({ 'page?': 'string', 'status?': 'string' })

export type ApiResponse = typeof ApiResponseSchema.infer

export const FindingsSchema = type(
  type({
    'confidence?': 'string',
    'description?': 'string',
    'issue_id?': 'number.integer',
    'meta_links?': 'string[]',
    'meta_risk?': type({
      'cvss_base_score?': 'string[]',
      'cvss_vector?': 'string[]',
      'exploit_available?': 'string[]',
      'exploitability_ease?': 'string[]',
      'patch_publication_date?': 'string[]',
    }),
    'meta_tags?': 'string[]',
    'meta_vuln_refs?': type({
      'bid?': 'string[]',
      'cpe?': 'string[]',
      'cve?': 'string[]',
      'cwe?': 'string[]',
    }),
    'raw?': 'string',
    'severity?': "'info' | 'low' | 'medium' | 'high'",
    'solution?': 'string',
    'target_addrs?': 'string[]',
    'target_proto?': 'string[]',
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'title?': 'string',
    'type?': 'string',
  }),
).array()

export type Findings = typeof FindingsSchema.infer

export const ScanDefinitionSchema = type({
  'assets?': type(
    type({
      'criticity?': "'low' | 'medium' | 'high'",
      'datatype?':
        "'ip' | 'ip-range' | 'ip-subnet' | 'fqdn' | 'domain' | 'url' | 'keyword' | 'person' | 'organisation' | 'path' | 'application'",
      'id?': 'string',
      'value?': 'string',
    }),
  ).array(),
  'options?': type({}),
  'scan_id?': 'number.integer',
})

export type ScanDefinition = typeof ScanDefinitionSchema.infer

export const getHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getCleanHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getCleanScanIdHandler = defineHandler({
  param: {
    '~standard': type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getGetfindingsScanIdHandler = defineHandler({
  param: {
    '~standard': type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FindingsSchema['~standard'] },
})

export const getInfoHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getLivenessHandler = defineHandler({})

export const getReadinessHandler = defineHandler({})

export const getReloadconfigHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postStartscanHandler = defineHandler({
  json: { '~standard': ScanDefinitionSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStatusHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStatusScanIdHandler = defineHandler({
  param: {
    '~standard': type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStopScanIdHandler = defineHandler({
  param: {
    '~standard': type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStopscansHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getTestHandler = defineHandler({})
