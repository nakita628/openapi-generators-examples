import { t } from 'elysia'

export const ApiResponseSchema = t.Object({
  page: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const FindingsSchema = t.Array(
  t.Object({
    confidence: t.Optional(t.String()),
    description: t.Optional(t.String()),
    issue_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    meta_links: t.Optional(t.Array(t.String())),
    meta_risk: t.Optional(
      t.Object({
        cvss_base_score: t.Optional(t.Array(t.String())),
        cvss_vector: t.Optional(t.Array(t.String())),
        exploit_available: t.Optional(t.Array(t.String())),
        exploitability_ease: t.Optional(t.Array(t.String())),
        patch_publication_date: t.Optional(t.Array(t.String())),
      }),
    ),
    meta_tags: t.Optional(t.Array(t.String())),
    meta_vuln_refs: t.Optional(
      t.Object({
        bid: t.Optional(t.Array(t.String())),
        cpe: t.Optional(t.Array(t.String())),
        cve: t.Optional(t.Array(t.String())),
        cwe: t.Optional(t.Array(t.String())),
      }),
    ),
    raw: t.Optional(t.String()),
    severity: t.Optional(t.UnionEnum(['info', 'low', 'medium', 'high'], { default: undefined })),
    solution: t.Optional(t.String()),
    target_addrs: t.Optional(t.Array(t.String())),
    target_proto: t.Optional(t.Array(t.String())),
    timestamp: t.Optional(t.Date()),
    title: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
)

export const ScanDefinitionSchema = t.Object({
  assets: t.Optional(
    t.Array(
      t.Object({
        criticity: t.Optional(t.UnionEnum(['low', 'medium', 'high'], { default: undefined })),
        datatype: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
        id: t.Optional(t.String({ example: '3' })),
        value: t.Optional(t.String({ example: '8.8.8.8' })),
      }),
    ),
  ),
  options: t.Optional(t.Object({})),
  scan_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})
