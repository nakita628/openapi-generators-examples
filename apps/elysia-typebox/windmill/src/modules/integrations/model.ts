import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  listHubIntegrationsQuery: t.Object({ kind: t.Optional(t.String()) }),
  listHubIntegrationsResponse200: t.Array(
    t.Object({
      name: t.String(),
      documented: t.Optional(
        t.Boolean({
          description:
            'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
        }),
      ),
      picks: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'how often the integration has been picked, absent on a hub that does not count picks',
        }),
      ),
      display_name: t.Optional(
        t.Union([
          t.String({
            description:
              'the label the hub curates for the integration, null or absent where it names none',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  getHubIntegrationMetaParams: t.Object({ app: t.String() }),
  getHubIntegrationMetaResponse200: t.Object({
    app: t.String(),
    display_name: t.String(),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    docs_url: t.Optional(t.Union([t.String(), t.Null()])),
    curated: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
        }),
        t.Null(),
      ]),
    ),
    metadata_source: t.Optional(
      t.UnionEnum(['curated', 'derived'], {
        description:
          'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
        default: undefined,
      }),
    ),
    meta: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
          },
        ),
        t.Null(),
      ]),
    ),
    meta_updated_at: t.Optional(t.Union([t.String(), t.Null()])),
    derived: t.Optional(
      t.Object(
        {
          api_hosts: t.Array(t.Object({ host: t.String(), count: t.Number() })),
          style: t.UnionEnum(['fetch', 'sdk', 'mixed', 'unknown'], { default: undefined }),
          languages: t.Record(t.String(), t.Number()),
          script_counts: t.Object({ total: t.Number(), by_kind: t.Record(t.String(), t.Number()) }),
          top_scripts: t.Array(
            t.Object({
              path: t.String(),
              ask_id: t.Optional(t.Number()),
              version_id: t.Optional(t.Number()),
              summary: t.String(),
              description: t.Optional(t.Union([t.String(), t.Null()])),
              kind: t.String(),
              language: t.Optional(t.Union([t.String(), t.Null()])),
              views: t.Optional(t.Number()),
              votes: t.Optional(t.Number()),
            }),
          ),
        },
        { description: "facts computed from the integration's shipped scripts" },
      ),
    ),
    resource_types: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Number()),
          name: t.String(),
          description: t.Optional(t.Union([t.String(), t.Null()])),
          schema: t.Unknown(),
        }),
      ),
    ),
  }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
