import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
                v.object({
                  base_url: v.string(),
                  app_slug: v.string(),
                  client_id: v.string(),
                  app_owner: v.optional(v.nullable(v.string())),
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
                v.array(
                  v.object({
                    installation_id: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    account_id: v.pipe(
                      v.string(),
                      v.description("GitHub login of the installation's account (org or user)"),
                    ),
                    assigned_workspaces: v.array(
                      v.object({ workspace_id: v.string(), provisioned_by_admin: v.boolean() }),
                    ),
                  }),
                ),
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
      v.object({
        workspace_id: v.string(),
        installation_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        workspace_id: v.string(),
        installation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
