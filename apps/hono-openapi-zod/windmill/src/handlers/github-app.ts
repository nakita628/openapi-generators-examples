import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
                z.object({
                  base_url: z.string(),
                  app_slug: z.string(),
                  client_id: z.string(),
                  app_owner: z.string().nullable().exactOptional(),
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
                z.array(
                  z.object({
                    installation_id: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
                    account_id: z
                      .string()
                      .meta({
                        description: "GitHub login of the installation's account (org or user)",
                      }),
                    assigned_workspaces: z.array(
                      z.object({ workspace_id: z.string(), provisioned_by_admin: z.boolean() }),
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
      z.object({
        workspace_id: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({ workspace_id: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
