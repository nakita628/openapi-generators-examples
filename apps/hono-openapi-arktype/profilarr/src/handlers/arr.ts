import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  id: type('number.integer').describe('Instance ID'),
                  name: type('string').describe('Display name'),
                  type: type("'radarr' | 'sonarr'").describe('Type of Arr instance'),
                  url: type('string').describe(
                    "Instance URL used by Profilarr's backend for API calls",
                  ),
                  'external_url?': type('string | null').describe(
                    'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
                  ),
                  'tags?': type('string | null').describe('JSON array of tags'),
                  enabled: type('number.integer').describe(
                    'Whether the instance is active (0 or 1)',
                  ),
                  library_refresh_interval: type('number.integer').describe(
                    'Library cache refresh interval in minutes (0 = manual)',
                  ),
                  'library_last_refreshed_at?': type('string | null').describe(
                    'Last library refresh timestamp',
                  ),
                  'detected_version?': type('string | null').describe(
                    'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
                  ),
                  'detected_api?': type('string | null').describe(
                    "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
                  ),
                  'detected_at?': type('string | null').describe(
                    'When the last successful version probe ran',
                  ),
                  created_at: type('string').describe('Creation timestamp'),
                  updated_at: type('string').describe('Last update timestamp'),
                }),
              ).array(),
            ),
          },
        },
      },
      '401': { description: 'Not authenticated' },
      '403': {
        description: 'API key does not have the required permission',
        content: {
          'application/json': {
            schema: resolver(type({ error: type('string').describe('Error message') })),
            example: { error: 'API key does not have read access to Arr' },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
