import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      documented: Type.Optional(
                        Type.Boolean({
                          description:
                            'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
                        }),
                      ),
                      picks: Type.Optional(
                        Type.Integer({
                          description:
                            'how often the integration has been picked, absent on a hub that does not count picks',
                        }),
                      ),
                      display_name: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'the label the hub curates for the integration, null or absent where it names none',
                          }),
                          Type.Null(),
                        ]),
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
    validator('query', toStandardSchemaV1(Type.Object({ kind: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    app: Type.String(),
                    display_name: Type.String(),
                    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    docs_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    curated: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    metadata_source: Type.Optional(
                      Type.Union([Type.Literal('curated'), Type.Literal('derived')], {
                        description:
                          'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
                      }),
                    ),
                    meta: Type.Optional(
                      Type.Union([
                        Type.Any({
                          description:
                            "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    meta_updated_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    derived: Type.Optional(
                      Type.Object(
                        {
                          api_hosts: Type.Array(
                            Type.Object({ host: Type.String(), count: Type.Number() }),
                          ),
                          style: Type.Union([
                            Type.Literal('fetch'),
                            Type.Literal('sdk'),
                            Type.Literal('mixed'),
                            Type.Literal('unknown'),
                          ]),
                          languages: Type.Record(Type.String(), Type.Number()),
                          script_counts: Type.Object({
                            total: Type.Number(),
                            by_kind: Type.Record(Type.String(), Type.Number()),
                          }),
                          top_scripts: Type.Array(
                            Type.Object({
                              path: Type.String(),
                              ask_id: Type.Optional(Type.Number()),
                              version_id: Type.Optional(Type.Number()),
                              summary: Type.String(),
                              description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              kind: Type.String(),
                              language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              views: Type.Optional(Type.Number()),
                              votes: Type.Optional(Type.Number()),
                            }),
                          ),
                        },
                        { description: "facts computed from the integration's shipped scripts" },
                      ),
                    ),
                    resource_types: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Number()),
                          name: Type.String(),
                          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          schema: Type.Any({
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
    validator('param', toStandardSchemaV1(Type.Object({ app: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
