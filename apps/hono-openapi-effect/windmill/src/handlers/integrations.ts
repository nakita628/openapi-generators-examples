import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    describeRoute({
      summary: 'list hub integrations',
      operationId: 'listHubIntegrations',
      tags: ['integration'],
      responses: {
        '200': {
          description: 'integrations details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.String,
                      documented: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
                        }),
                      ),
                      picks: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'how often the integration has been picked, absent on a hub that does not count picks',
                        }),
                      ),
                      display_name: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'the label the hub curates for the integration, null or absent where it names none',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/hub/:app/meta',
    describeRoute({
      summary: 'get hub integration metadata',
      operationId: 'getHubIntegrationMeta',
      tags: ['integration'],
      responses: {
        '200': {
          description: 'integration metadata',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    app: Schema.String,
                    display_name: Schema.String,
                    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    docs_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    curated: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
                      }),
                    ),
                    metadata_source: Schema.optionalKey(
                      Schema.Literals(['curated', 'derived']).annotate({
                        description:
                          'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
                      }),
                    ),
                    meta: Schema.optionalKey(
                      Schema.NullOr(Schema.Unknown).annotate({
                        description:
                          "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
                      }),
                    ),
                    meta_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    derived: Schema.optionalKey(
                      Schema.Struct({
                        api_hosts: Schema.Array(
                          Schema.Struct({ host: Schema.String, count: Schema.Number }),
                        ),
                        style: Schema.Literals(['fetch', 'sdk', 'mixed', 'unknown']),
                        languages: Schema.Record(Schema.String, Schema.Number),
                        script_counts: Schema.Struct({
                          total: Schema.Number,
                          by_kind: Schema.Record(Schema.String, Schema.Number),
                        }),
                        top_scripts: Schema.Array(
                          Schema.Struct({
                            path: Schema.String,
                            ask_id: Schema.optionalKey(Schema.Number),
                            version_id: Schema.optionalKey(Schema.Number),
                            summary: Schema.String,
                            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            kind: Schema.String,
                            language: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            views: Schema.optionalKey(Schema.Number),
                            votes: Schema.optionalKey(Schema.Number),
                          }),
                        ),
                      }).annotate({
                        description: "facts computed from the integration's shipped scripts",
                      }),
                    ),
                    resource_types: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number),
                          name: Schema.String,
                          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          schema: Schema.Unknown.annotate({
                            description:
                              "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
                          }),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
