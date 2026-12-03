import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(
                  v.object({
                    name: v.string(),
                    documented: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
                        ),
                      ),
                    ),
                    picks: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'how often the integration has been picked, absent on a hub that does not count picks',
                        ),
                      ),
                    ),
                    display_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'the label the hub curates for the integration, null or absent where it names none',
                        ),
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
    validator('query', v.partial(v.object({ kind: v.string() }))),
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
                v.object({
                  app: v.string(),
                  display_name: v.string(),
                  description: v.optional(v.nullable(v.string())),
                  docs_url: v.optional(v.nullable(v.string())),
                  curated: v.optional(
                    v.pipe(
                      v.nullable(v.boolean()),
                      v.description(
                        'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
                      ),
                    ),
                  ),
                  metadata_source: v.optional(
                    v.pipe(
                      v.picklist(['curated', 'derived']),
                      v.description(
                        'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
                      ),
                    ),
                  ),
                  meta: v.optional(
                    v.pipe(
                      v.nullable(v.any()),
                      v.description(
                        "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
                      ),
                    ),
                  ),
                  meta_updated_at: v.optional(v.nullable(v.string())),
                  derived: v.optional(
                    v.pipe(
                      v.object({
                        api_hosts: v.array(v.object({ host: v.string(), count: v.number() })),
                        style: v.picklist(['fetch', 'sdk', 'mixed', 'unknown']),
                        languages: v.record(v.string(), v.number()),
                        script_counts: v.object({
                          total: v.number(),
                          by_kind: v.record(v.string(), v.number()),
                        }),
                        top_scripts: v.array(
                          v.object({
                            path: v.string(),
                            ask_id: v.optional(v.number()),
                            version_id: v.optional(v.number()),
                            summary: v.string(),
                            description: v.optional(v.nullable(v.string())),
                            kind: v.string(),
                            language: v.optional(v.nullable(v.string())),
                            views: v.optional(v.number()),
                            votes: v.optional(v.number()),
                          }),
                        ),
                      }),
                      v.description("facts computed from the integration's shipped scripts"),
                    ),
                  ),
                  resource_types: v.optional(
                    v.array(
                      v.object({
                        id: v.optional(v.number()),
                        name: v.string(),
                        description: v.optional(v.nullable(v.string())),
                        schema: v.pipe(
                          v.any(),
                          v.description(
                            "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
                          ),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ app: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
