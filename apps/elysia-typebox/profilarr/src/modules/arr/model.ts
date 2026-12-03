import { t, type UnwrapSchema } from 'elysia'

export const ArrModel = {
  listArrInstancesResponse200: t.Array(
    t.Object({
      id: t.Integer({ maximum: 9007199254740991, description: 'Instance ID' }),
      name: t.String({ description: 'Display name' }),
      type: t.UnionEnum(['radarr', 'sonarr'], {
        description: 'Type of Arr instance',
        default: undefined,
      }),
      url: t.String({ description: "Instance URL used by Profilarr's backend for API calls" }),
      external_url: t.Optional(
        t.Union([
          t.String({
            example: 'https://radarr.example.com',
            description:
              'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
          }),
          t.Null(),
        ]),
      ),
      tags: t.Optional(t.Union([t.String({ description: 'JSON array of tags' }), t.Null()])),
      enabled: t.Integer({
        maximum: 9007199254740991,
        description: 'Whether the instance is active (0 or 1)',
      }),
      library_refresh_interval: t.Integer({
        maximum: 9007199254740991,
        description: 'Library cache refresh interval in minutes (0 = manual)',
      }),
      library_last_refreshed_at: t.Optional(
        t.Union([t.String({ description: 'Last library refresh timestamp' }), t.Null()]),
      ),
      detected_version: t.Optional(
        t.Union([
          t.String({
            example: '5.0.0.2569',
            description:
              'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
          }),
          t.Null(),
        ]),
      ),
      detected_api: t.Optional(
        t.Union([
          t.String({
            example: 'v5',
            description:
              "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
          }),
          t.Null(),
        ]),
      ),
      detected_at: t.Optional(
        t.Union([
          t.String({ description: 'When the last successful version probe ran' }),
          t.Null(),
        ]),
      ),
      created_at: t.String({ description: 'Creation timestamp' }),
      updated_at: t.String({ description: 'Last update timestamp' }),
    }),
  ),
  listArrInstancesResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type ArrModel = { [k in keyof typeof ArrModel]: UnwrapSchema<(typeof ArrModel)[k]> }
