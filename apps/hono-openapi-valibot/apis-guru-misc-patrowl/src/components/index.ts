import * as v from 'valibot'

export const ApiResponseSchema = v.pipe(
  v.partial(v.object({ page: v.string(), status: v.string() })),
  v.metadata({ ref: 'ApiResponse' }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const FindingsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        confidence: v.string(),
        description: v.string(),
        issue_id: v.pipe(v.number(), v.integer()),
        meta_links: v.array(v.string()),
        meta_risk: v.partial(
          v.object({
            cvss_base_score: v.array(v.string()),
            cvss_vector: v.array(v.string()),
            exploit_available: v.array(v.string()),
            exploitability_ease: v.array(v.string()),
            patch_publication_date: v.array(v.string()),
          }),
        ),
        meta_tags: v.array(v.string()),
        meta_vuln_refs: v.partial(
          v.object({
            bid: v.array(v.string()),
            cpe: v.array(v.string()),
            cve: v.array(v.string()),
            cwe: v.array(v.string()),
          }),
        ),
        raw: v.string(),
        severity: v.picklist(['info', 'low', 'medium', 'high']),
        solution: v.string(),
        target_addrs: v.array(v.string()),
        target_proto: v.array(v.string()),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        title: v.string(),
        type: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'Findings' }),
)

export type Findings = v.InferOutput<typeof FindingsSchema>

export const ScanDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.array(
        v.partial(
          v.object({
            criticity: v.picklist(['low', 'medium', 'high']),
            datatype: v.picklist([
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
            ]),
            id: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
            value: v.pipe(v.string(), v.metadata({ examples: ['8.8.8.8'] })),
          }),
        ),
      ),
      options: v.object({}),
      scan_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'ScanDefinition' }),
)

export type ScanDefinition = v.InferOutput<typeof ScanDefinitionSchema>
