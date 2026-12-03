import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GithubInstallationsSchema } from '../components'

export const githubAppHandler = new Hono()
  .get(
    '/github_app/connected_repositories',
    describeRoute({
      summary: 'get connected repositories',
      operationId: 'getGlobalConnectedRepositories',
      tags: ['Git Sync'],
      responses: {
        '200': {
          description: 'connected repositories',
          content: { 'application/json': { schema: resolver(GithubInstallationsSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github_app/ghes_config',
    describeRoute({
      summary: 'Get GHES app config',
      description:
        'Returns the GitHub Enterprise Server app configuration (without private key) for constructing the installation URL',
      operationId: 'getGhesConfig',
      tags: ['Git Sync'],
      responses: {
        '200': {
          description: 'GHES app configuration',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  base_url: 'string',
                  app_slug: 'string',
                  client_id: 'string',
                  'app_owner?': 'string | null',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/github_app/ghes/discover',
    describeRoute({
      summary: 'Discover GHES App installations',
      description:
        'Lists every installation the configured self-managed GitHub App can see,\nannotated with the workspaces in this Windmill instance the\ninstallation is currently assigned to. Super-admin only.\n',
      operationId: 'discoverGhesInstallations',
      tags: ['Git Sync'],
      responses: {
        '200': {
          description: 'Discovered installations',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    installation_id: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    account_id: type('string').describe(
                      "GitHub login of the installation's account (org or user)",
                    ),
                    assigned_workspaces: type(
                      type({ workspace_id: 'string', provisioned_by_admin: 'boolean' }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/github_app/ghes/assign',
    describeRoute({
      summary: 'Assign GHES installation to a workspace',
      description:
        'Assigns a discovered GHES App installation to a workspace. The resulting\ninstallation is marked as admin-provisioned, so workspace admins cannot\nremove it. Super-admin only.\n',
      operationId: 'assignGhesInstallation',
      tags: ['Git Sync'],
      responses: { '200': { description: 'Installation assigned' } },
    }),
    validator(
      'json',
      type({
        workspace_id: 'string',
        installation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/github_app/ghes/assign/:workspace_id/:installation_id',
    describeRoute({
      summary: 'Unassign GHES installation from a workspace',
      description:
        'Removes an installation (admin-provisioned or otherwise) from a\nworkspace. Super-admin only. Does not affect the installation on the\nGitHub side.\n',
      operationId: 'unassignGhesInstallation',
      tags: ['Git Sync'],
      responses: { '200': { description: 'Installation unassigned' } },
    }),
    validator(
      'param',
      type({
        workspace_id: 'string',
        installation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
