import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GithubInstallationsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    base_url: Schema.String,
                    app_slug: Schema.String,
                    client_id: Schema.String,
                    app_owner: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      installation_id: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                      account_id: Schema.String.annotate({
                        description: "GitHub login of the installation's account (org or user)",
                      }),
                      assigned_workspaces: Schema.Array(
                        Schema.Struct({
                          workspace_id: Schema.String,
                          provisioned_by_admin: Schema.Boolean,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String,
          installation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String,
          installation_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
