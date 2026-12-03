import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const arrHandler = new Hono().get(
  '/arr',
  describeRoute({
    operationId: 'listArrInstances',
    summary: 'List Arr Instances',
    description:
      'Returns all Arr instances (Radarr/Sonarr) with secrets stripped.\n\n**Use cases:**\n- Dashboard widgets showing connected instances\n- Automation scripts checking instance state\n- Prerequisite checks (e.g. onboarding)\n\n**Behavior:**\n- Returns an empty array if no instances are connected\n- The `api_key`, `basic_auth_username`, and `basic_auth_password` fields are never included\n',
    tags: ['Arr'],
    responses: {
      '200': {
        description: 'List of Arr instances',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Instance ID',
                    }),
                    name: Schema.String.annotate({ description: 'Display name' }),
                    type: Schema.Literals(['radarr', 'sonarr']).annotate({
                      description: 'Type of Arr instance',
                    }),
                    url: Schema.String.annotate({
                      description: "Instance URL used by Profilarr's backend for API calls",
                    }),
                    external_url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
                        jsonSchemaExamples: ['https://radarr.example.com'],
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'JSON array of tags' }),
                    ),
                    enabled: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Whether the instance is active (0 or 1)',
                    }),
                    library_refresh_interval: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Library cache refresh interval in minutes (0 = manual)',
                    }),
                    library_last_refreshed_at: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Last library refresh timestamp',
                      }),
                    ),
                    detected_version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
                        jsonSchemaExamples: ['5.0.0.2569'],
                      }),
                    ),
                    detected_api: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
                        jsonSchemaExamples: ['v5'],
                      }),
                    ),
                    detected_at: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'When the last successful version probe ran',
                      }),
                    ),
                    created_at: Schema.String.annotate({ description: 'Creation timestamp' }),
                    updated_at: Schema.String.annotate({ description: 'Last update timestamp' }),
                  }),
                ),
              ),
            ),
          },
        },
      },
      '401': { description: 'Not authenticated' },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  error: Schema.String.annotate({
                    description: 'Error message',
                    jsonSchemaExamples: ['Unauthorized'],
                  }),
                }),
              ),
            ),
            example: { error: 'API key does not have read access to Arr' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
