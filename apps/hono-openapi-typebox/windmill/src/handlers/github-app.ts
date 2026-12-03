import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GithubInstallationsSchema } from '../components'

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GithubInstallationsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    base_url: Type.String(),
                    app_slug: Type.String(),
                    client_id: Type.String(),
                    app_owner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      installation_id: Type.Integer(),
                      account_id: Type.String({
                        description: "GitHub login of the installation's account (org or user)",
                      }),
                      assigned_workspaces: Type.Array(
                        Type.Object({
                          workspace_id: Type.String(),
                          provisioned_by_admin: Type.Boolean(),
                        }),
                      ),
                    }),
                  ),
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
      toStandardSchemaV1(
        Type.Object({ workspace_id: Type.String(), installation_id: Type.Integer() }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          workspace_id: Type.String(),
          installation_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
