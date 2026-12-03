import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiResponseSchema = z.object({
  page: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const FindingsSchema = z.array(
  z.object({
    confidence: z.string().exactOptional(),
    description: z.string().exactOptional(),
    issue_id: z.int().exactOptional(),
    meta_links: z.array(z.string()).exactOptional(),
    meta_risk: z
      .object({
        cvss_base_score: z.array(z.string()).exactOptional(),
        cvss_vector: z.array(z.string()).exactOptional(),
        exploit_available: z.array(z.string()).exactOptional(),
        exploitability_ease: z.array(z.string()).exactOptional(),
        patch_publication_date: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    meta_tags: z.array(z.string()).exactOptional(),
    meta_vuln_refs: z
      .object({
        bid: z.array(z.string()).exactOptional(),
        cpe: z.array(z.string()).exactOptional(),
        cve: z.array(z.string()).exactOptional(),
        cwe: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    raw: z.string().exactOptional(),
    severity: z.enum(['info', 'low', 'medium', 'high']).exactOptional(),
    solution: z.string().exactOptional(),
    target_addrs: z.array(z.string()).exactOptional(),
    target_proto: z.array(z.string()).exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
)

export type Findings = z.infer<typeof FindingsSchema>

export const ScanDefinitionSchema = z.object({
  assets: z
    .array(
      z.object({
        criticity: z.enum(['low', 'medium', 'high']).exactOptional(),
        datatype: z
          .enum([
            'ip',
            'ip-range',
            'ip-subnet',
            'fqdn',
            'domain',
            'url',
            'keyword',
            'person',
            'organisation',
            'path',
            'application',
          ])
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['8.8.8.8'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  options: z.object({}).exactOptional(),
  scan_id: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type ScanDefinition = z.infer<typeof ScanDefinitionSchema>

export const getHandler = defineHandler({ response: ApiResponseSchema })

export const getCleanHandler = defineHandler({ response: ApiResponseSchema })

export const getCleanScanIdHandler = defineHandler({
  param: z.object({
    scanId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ApiResponseSchema,
})

export const getGetfindingsScanIdHandler = defineHandler({
  param: z.object({
    scanId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FindingsSchema,
})

export const getInfoHandler = defineHandler({ response: ApiResponseSchema })

export const getLivenessHandler = defineHandler({})

export const getReadinessHandler = defineHandler({})

export const getReloadconfigHandler = defineHandler({ response: ApiResponseSchema })

export const postStartscanHandler = defineHandler({
  json: ScanDefinitionSchema,
  response: ApiResponseSchema,
})

export const getStatusHandler = defineHandler({ response: ApiResponseSchema })

export const getStatusScanIdHandler = defineHandler({
  param: z.object({
    scanId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ApiResponseSchema,
})

export const getStopScanIdHandler = defineHandler({
  param: z.object({
    scanId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ApiResponseSchema,
})

export const getStopscansHandler = defineHandler({ response: ApiResponseSchema })

export const getTestHandler = defineHandler({})
