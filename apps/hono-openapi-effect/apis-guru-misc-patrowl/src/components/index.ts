import { Schema } from 'effect'

export const ApiResponseSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ApiResponse' })

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const FindingsSchema = Schema.Array(
  Schema.Struct({
    confidence: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    issue_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    meta_links: Schema.optionalKey(Schema.Array(Schema.String)),
    meta_risk: Schema.optionalKey(
      Schema.Struct({
        cvss_base_score: Schema.optionalKey(Schema.Array(Schema.String)),
        cvss_vector: Schema.optionalKey(Schema.Array(Schema.String)),
        exploit_available: Schema.optionalKey(Schema.Array(Schema.String)),
        exploitability_ease: Schema.optionalKey(Schema.Array(Schema.String)),
        patch_publication_date: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
    meta_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    meta_vuln_refs: Schema.optionalKey(
      Schema.Struct({
        bid: Schema.optionalKey(Schema.Array(Schema.String)),
        cpe: Schema.optionalKey(Schema.Array(Schema.String)),
        cve: Schema.optionalKey(Schema.Array(Schema.String)),
        cwe: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
    raw: Schema.optionalKey(Schema.String),
    severity: Schema.optionalKey(Schema.Literals(['info', 'low', 'medium', 'high'])),
    solution: Schema.optionalKey(Schema.String),
    target_addrs: Schema.optionalKey(Schema.Array(Schema.String)),
    target_proto: Schema.optionalKey(Schema.Array(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
  }),
).annotate({ identifier: 'Findings' })

export type Findings = Schema.Schema.Type<typeof FindingsSchema>

export const ScanDefinitionSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        criticity: Schema.optionalKey(Schema.Literals(['low', 'medium', 'high'])),
        datatype: Schema.optionalKey(
          Schema.Literals([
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
        ),
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
        value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8.8.8.8'] })),
      }),
    ),
  ),
  options: Schema.optionalKey(Schema.Struct({})),
  scan_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ identifier: 'ScanDefinition' })

export type ScanDefinition = Schema.Schema.Type<typeof ScanDefinitionSchema>
