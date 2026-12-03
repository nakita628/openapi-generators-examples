import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.array(
                z.object({
                  id: z.int().meta({ description: 'Instance ID' }),
                  name: z.string().meta({ description: 'Display name' }),
                  type: z.enum(['radarr', 'sonarr']).meta({ description: 'Type of Arr instance' }),
                  url: z
                    .string()
                    .meta({
                      description: "Instance URL used by Profilarr's backend for API calls",
                    }),
                  external_url: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
                      examples: ['https://radarr.example.com'],
                    })
                    .exactOptional(),
                  tags: z
                    .string()
                    .nullable()
                    .meta({ description: 'JSON array of tags' })
                    .exactOptional(),
                  enabled: z.int().meta({ description: 'Whether the instance is active (0 or 1)' }),
                  library_refresh_interval: z
                    .int()
                    .meta({
                      description: 'Library cache refresh interval in minutes (0 = manual)',
                    }),
                  library_last_refreshed_at: z
                    .string()
                    .nullable()
                    .meta({ description: 'Last library refresh timestamp' })
                    .exactOptional(),
                  detected_version: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
                      examples: ['5.0.0.2569'],
                    })
                    .exactOptional(),
                  detected_api: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
                      examples: ['v5'],
                    })
                    .exactOptional(),
                  detected_at: z
                    .string()
                    .nullable()
                    .meta({ description: 'When the last successful version probe ran' })
                    .exactOptional(),
                  created_at: z.string().meta({ description: 'Creation timestamp' }),
                  updated_at: z.string().meta({ description: 'Last update timestamp' }),
                }),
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
              z.object({
                error: z
                  .string()
                  .meta({ description: 'Error message', examples: ['Unauthorized'] }),
              }),
            ),
            example: { error: 'API key does not have read access to Arr' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
