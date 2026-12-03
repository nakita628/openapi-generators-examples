import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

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

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  describeRoute({
    summary: 'Get scripts configuration',
    description: 'Return the configuration for all integration functions.',
    responses: {
      '200': {
        description: 'Successfully returned integration functions config',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  providerConfigKey: Type.Optional(Type.String()),
                  syncs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Number()),
                        name: Type.Optional(Type.String({ examples: ['github-issues'] })),
                        enabled: Type.Optional(Type.Boolean()),
                        type: Type.Optional(Type.String({ examples: ['sync'] })),
                        json_schema: Type.Optional(Type.Object({})),
                        runs: Type.Optional(Type.String({ examples: ['every 30 minutes'] })),
                        track_deletes: Type.Optional(Type.Boolean()),
                        auto_start: Type.Optional(Type.Boolean()),
                        last_deployed: Type.Optional(
                          Type.String({ examples: ['2024-02-01T09:09:03.502Z'] }),
                        ),
                        is_public: Type.Optional(Type.Boolean()),
                        pre_built: Type.Optional(Type.Boolean()),
                        version: Type.Optional(Type.String({ examples: ['0.0.3'] })),
                        attributes: Type.Optional(Type.Object({})),
                        input: Type.Optional(Type.Object({})),
                        returns: Type.Optional(
                          Type.Array(Type.String({ examples: ['GithubIssue'] })),
                        ),
                        description: Type.Optional(
                          Type.String({
                            examples: [
                              "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                            ],
                          }),
                        ),
                        scopes: Type.Optional(
                          Type.Array(Type.String({ examples: ['public_repo'] })),
                        ),
                        endpoints: Type.Optional(Type.Array(Type.Object({}))),
                        webhookSubscriptions: Type.Optional(Type.Array(Type.String())),
                        models: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.String(),
                              fields: Type.Optional(Type.Array(Type.Any())),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  actions: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Number()),
                        name: Type.Optional(Type.String({ examples: ['github-issues'] })),
                        type: Type.Optional(Type.String({ examples: ['action'] })),
                        last_deployed: Type.Optional(
                          Type.String({ examples: ['2024-02-28T20:16:38.052Z'] }),
                        ),
                        is_public: Type.Optional(Type.Boolean({ examples: [false] })),
                        pre_built: Type.Optional(Type.Boolean({ examples: [false] })),
                        version: Type.Optional(Type.String({ examples: ['4'] })),
                        attributes: Type.Optional(Type.Object({})),
                        input: Type.Optional(Type.Object({})),
                        returns: Type.Optional(Type.Object({})),
                        description: Type.Optional(
                          Type.String({
                            examples: [
                              "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                            ],
                          }),
                        ),
                        scopes: Type.Optional(
                          Type.Array(Type.String({ examples: ['public_repo'] })),
                        ),
                        endpoints: Type.Optional(Type.Array(Type.Object({}))),
                        models: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.String(),
                              fields: Type.Optional(Type.Array(Type.Any())),
                            }),
                          ),
                        ),
                      }),
                      {
                        description:
                          'Deprecated action definitions. Use tools for new on-demand functions.',
                      },
                    ),
                  ),
                  'on-events': Type.Optional(Type.Array(Type.String())),
                  provider: Type.Optional(Type.String({ examples: ['github'] })),
                }),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('nango'), Type.Literal('openai')])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
