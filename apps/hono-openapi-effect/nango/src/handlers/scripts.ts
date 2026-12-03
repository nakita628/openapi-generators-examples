import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  providerConfigKey: Schema.optionalKey(Schema.String),
                  syncs: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['github-issues'] }),
                        ),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['sync'] }),
                        ),
                        json_schema: Schema.optionalKey(Schema.Struct({})),
                        runs: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['every 30 minutes'] }),
                        ),
                        track_deletes: Schema.optionalKey(Schema.Boolean),
                        auto_start: Schema.optionalKey(Schema.Boolean),
                        last_deployed: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2024-02-01T09:09:03.502Z'],
                          }),
                        ),
                        is_public: Schema.optionalKey(Schema.Boolean),
                        pre_built: Schema.optionalKey(Schema.Boolean),
                        version: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['0.0.3'] }),
                        ),
                        attributes: Schema.optionalKey(Schema.Struct({})),
                        input: Schema.optionalKey(Schema.Struct({})),
                        returns: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['GithubIssue'] }),
                          ),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                            ],
                          }),
                        ),
                        scopes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['public_repo'] }),
                          ),
                        ),
                        endpoints: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        webhookSubscriptions: Schema.optionalKey(Schema.Array(Schema.String)),
                        models: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.String,
                              fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  actions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['github-issues'] }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['action'] }),
                        ),
                        last_deployed: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2024-02-28T20:16:38.052Z'],
                          }),
                        ),
                        is_public: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        pre_built: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        version: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['4'] }),
                        ),
                        attributes: Schema.optionalKey(Schema.Struct({})),
                        input: Schema.optionalKey(Schema.Struct({})),
                        returns: Schema.optionalKey(Schema.Struct({})),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                            ],
                          }),
                        ),
                        scopes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['public_repo'] }),
                          ),
                        ),
                        endpoints: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        models: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.String,
                              fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            }),
                          ),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Deprecated action definitions. Use tools for new on-demand functions.',
                    }),
                  ),
                  'on-events': Schema.optionalKey(Schema.Array(Schema.String)),
                  provider: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['github'] }),
                  ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['nango', 'openai'])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
