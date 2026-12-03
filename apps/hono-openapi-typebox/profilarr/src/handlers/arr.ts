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
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    id: Type.Integer({ description: 'Instance ID' }),
                    name: Type.String({ description: 'Display name' }),
                    type: Type.Union([Type.Literal('radarr'), Type.Literal('sonarr')], {
                      description: 'Type of Arr instance',
                    }),
                    url: Type.String({
                      description: "Instance URL used by Profilarr's backend for API calls",
                    }),
                    external_url: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
                          examples: ['https://radarr.example.com'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    tags: Type.Optional(
                      Type.Union([Type.String({ description: 'JSON array of tags' }), Type.Null()]),
                    ),
                    enabled: Type.Integer({
                      description: 'Whether the instance is active (0 or 1)',
                    }),
                    library_refresh_interval: Type.Integer({
                      description: 'Library cache refresh interval in minutes (0 = manual)',
                    }),
                    library_last_refreshed_at: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Last library refresh timestamp' }),
                        Type.Null(),
                      ]),
                    ),
                    detected_version: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
                          examples: ['5.0.0.2569'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    detected_api: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
                          examples: ['v5'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    detected_at: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'When the last successful version probe ran' }),
                        Type.Null(),
                      ]),
                    ),
                    created_at: Type.String({ description: 'Creation timestamp' }),
                    updated_at: Type.String({ description: 'Last update timestamp' }),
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
              toStandardSchemaV1(
                Type.Object({
                  error: Type.String({ description: 'Error message', examples: ['Unauthorized'] }),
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
