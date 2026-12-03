import { Type, type Static } from 'typebox'

export const ApiResponseSchema = Type.Object(
  { page: Type.Optional(Type.String()), status: Type.Optional(Type.String()) },
  { ref: 'ApiResponse' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const FindingsSchema = Type.Array(
  Type.Object({
    confidence: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    issue_id: Type.Optional(Type.Integer()),
    meta_links: Type.Optional(Type.Array(Type.String())),
    meta_risk: Type.Optional(
      Type.Object({
        cvss_base_score: Type.Optional(Type.Array(Type.String())),
        cvss_vector: Type.Optional(Type.Array(Type.String())),
        exploit_available: Type.Optional(Type.Array(Type.String())),
        exploitability_ease: Type.Optional(Type.Array(Type.String())),
        patch_publication_date: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    meta_tags: Type.Optional(Type.Array(Type.String())),
    meta_vuln_refs: Type.Optional(
      Type.Object({
        bid: Type.Optional(Type.Array(Type.String())),
        cpe: Type.Optional(Type.Array(Type.String())),
        cve: Type.Optional(Type.Array(Type.String())),
        cwe: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    raw: Type.Optional(Type.String()),
    severity: Type.Optional(
      Type.Union([
        Type.Literal('info'),
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
      ]),
    ),
    solution: Type.Optional(Type.String()),
    target_addrs: Type.Optional(Type.Array(Type.String())),
    target_proto: Type.Optional(Type.Array(Type.String())),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  }),
  { ref: 'Findings' },
)

export type Findings = Static<typeof FindingsSchema>

export const ScanDefinitionSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(
        Type.Object({
          criticity: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')]),
          ),
          datatype: Type.Optional(
            Type.Union([
              Type.Literal('ip'),
              Type.Literal('ip-range'),
              Type.Literal('ip-subnet'),
              Type.Literal('fqdn'),
              Type.Literal('domain'),
              Type.Literal('url'),
              Type.Literal('keyword'),
              Type.Literal('person'),
              Type.Literal('organisation'),
              Type.Literal('path'),
              Type.Literal('application'),
            ]),
          ),
          id: Type.Optional(Type.String({ examples: ['3'] })),
          value: Type.Optional(Type.String({ examples: ['8.8.8.8'] })),
        }),
      ),
    ),
    options: Type.Optional(Type.Object({})),
    scan_id: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'ScanDefinition' },
)

export type ScanDefinition = Static<typeof ScanDefinitionSchema>
