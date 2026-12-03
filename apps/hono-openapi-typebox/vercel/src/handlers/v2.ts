import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectConnectorListSchema,
  ConnectConnectorUpdateResultSchema,
  ConnectUpdateConnectorRequestSchema,
  ConnectConnectorProjectConnectionListSchema,
  ConnectProjectConnectorConnectionListSchema,
  ConnectErrorSchema,
  PaginationSchema,
  DriveSchema,
  FlagSchema,
  MarketplaceFlagSchema,
  NamedSandboxSchema,
  SandboxPublicRouteSchema,
  SessionSchema,
  SnapshotSchema,
  SessionCommandSchema,
  InvitedTeamMemberSchema,
  TeamSchema,
  TeamLimitedSchema,
  AuthUserSchema,
  AuthUserLimitedSchema,
} from '../components'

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

export const v2Handler = new Hono()
  .get(
    '/v2/projects/:projectIdOrName/checks',
    describeRoute({
      description: 'List all checks for a project, optionally filtered by target.',
      operationId: 'listProjectChecks',
      security: [{ bearerToken: [] }],
      summary: 'List all checks for a project',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    availableNativeChecks: Type.Array(Type.String()),
                    checks: Type.Array(
                      Type.Object({
                        blocks: Type.Union([
                          Type.Literal('build-start'),
                          Type.Literal('deployment-alias'),
                          Type.Literal('deployment-promotion'),
                          Type.Literal('deployment-start'),
                          Type.Literal('none'),
                        ]),
                        createdAt: Type.Number(),
                        deletedAt: Type.Optional(Type.Number()),
                        id: Type.String(),
                        isRerequestable: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        name: Type.String(),
                        ownerId: Type.String(),
                        projectId: Type.String(),
                        requires: Type.Union([
                          Type.Literal('build-ready'),
                          Type.Literal('deployment-url'),
                          Type.Literal('none'),
                        ]),
                        source: Type.Union([
                          Type.Object({
                            externalResourceId: Type.Optional(Type.String()),
                            integrationConfigurationId: Type.String(),
                            integrationId: Type.String(),
                            kind: Type.Literal('integration'),
                            resourceId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            kind: Type.Literal('webhook'),
                            webhookId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            externalCheckName: Type.String(),
                            kind: Type.Literal('git-provider'),
                            provider: Type.Union([
                              Type.Literal('bitbucket'),
                              Type.Literal('github'),
                              Type.Literal('gitlab'),
                            ]),
                          }),
                        ]),
                        sourceIntegrationConfigurationId: Type.Optional(Type.String()),
                        sourceKind: Type.Union([
                          Type.Literal('git-provider'),
                          Type.Literal('integration'),
                          Type.Literal('vercel'),
                          Type.Literal('webhook'),
                          Type.Literal('integration'),
                          Type.Literal('webhook'),
                          Type.Literal('git-provider'),
                        ]),
                        targets: Type.Array(Type.String()),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectIdOrName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          blocks: Type.Optional(
            Type.Union([
              Type.Literal('build-start'),
              Type.Literal('deployment-start'),
              Type.Literal('deployment-alias'),
              Type.Literal('deployment-promotion'),
              Type.Literal('none'),
            ]),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectIdOrName/checks',
    describeRoute({
      description: 'Creates a new check for a project.',
      operationId: 'createProjectCheck',
      security: [{ bearerToken: [] }],
      summary: 'Create a check',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    blocks: Type.Union([
                      Type.Literal('build-start'),
                      Type.Literal('deployment-alias'),
                      Type.Literal('deployment-promotion'),
                      Type.Literal('deployment-start'),
                      Type.Literal('none'),
                    ]),
                    createdAt: Type.Number(),
                    deletedAt: Type.Optional(Type.Number()),
                    id: Type.String(),
                    isRerequestable: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    name: Type.String(),
                    ownerId: Type.String(),
                    projectId: Type.String(),
                    requires: Type.Union([
                      Type.Literal('build-ready'),
                      Type.Literal('deployment-url'),
                      Type.Literal('none'),
                    ]),
                    source: Type.Union([
                      Type.Object({
                        externalResourceId: Type.Optional(Type.String()),
                        integrationConfigurationId: Type.String(),
                        integrationId: Type.String(),
                        kind: Type.Literal('integration'),
                        resourceId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        kind: Type.Literal('webhook'),
                        webhookId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        externalCheckName: Type.String(),
                        kind: Type.Literal('git-provider'),
                        provider: Type.Union([
                          Type.Literal('bitbucket'),
                          Type.Literal('github'),
                          Type.Literal('gitlab'),
                        ]),
                      }),
                    ]),
                    sourceIntegrationConfigurationId: Type.Optional(Type.String()),
                    sourceKind: Type.Union([
                      Type.Literal('git-provider'),
                      Type.Literal('integration'),
                      Type.Literal('vercel'),
                      Type.Literal('webhook'),
                      Type.Literal('integration'),
                      Type.Literal('webhook'),
                      Type.Literal('git-provider'),
                    ]),
                    targets: Type.Array(Type.String()),
                    timeout: Type.Number(),
                    updatedAt: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectIdOrName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          isRerequestable: Type.Optional(
            Type.Boolean({
              description:
                'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
            }),
          ),
          requires: Type.Optional(
            Type.Union(
              [Type.Literal('build-ready'), Type.Literal('deployment-url'), Type.Literal('none')],
              { default: 'deployment-url' },
            ),
          ),
          targets: Type.Optional(
            Type.Array(Type.String(), {
              uniqueItems: true,
              description:
                'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". If omitted, defaults to ["production"]. "all" cannot be combined with other targets.',
            }),
          ),
          blocks: Type.Optional(
            Type.Union(
              [
                Type.Literal('build-start'),
                Type.Literal('deployment-start'),
                Type.Literal('deployment-alias'),
                Type.Literal('deployment-promotion'),
                Type.Literal('none'),
              ],
              { default: 'deployment-alias' },
            ),
          ),
          source: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  kind: Type.Optional(Type.String({ default: 'integration' })),
                  integrationId: Type.Optional(Type.String()),
                  integrationConfigurationId: Type.Optional(Type.String()),
                  resourceId: Type.Optional(Type.String()),
                  externalResourceId: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object({ kind: Type.String(), webhookId: Type.Optional(Type.String()) }),
              Type.Object({
                kind: Type.String({
                  description:
                    'Imports Git provider check results, such as GitHub check runs or commit statuses, as Deployment Checks.',
                }),
                externalCheckName: Type.String({
                  description:
                    'The Git provider check name or context to match, for example a GitHub Actions job name.',
                }),
                provider: Type.Literal('github'),
              }),
            ]),
          ),
          timeout: Type.Optional(Type.Number({ default: 300 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    describeRoute({
      description: 'Return a detailed response for a single check.',
      operationId: 'getProjectCheck',
      security: [{ bearerToken: [] }],
      summary: 'Get a check',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    blocks: Type.Union([
                      Type.Literal('build-start'),
                      Type.Literal('deployment-alias'),
                      Type.Literal('deployment-promotion'),
                      Type.Literal('deployment-start'),
                      Type.Literal('none'),
                    ]),
                    createdAt: Type.Number(),
                    deletedAt: Type.Optional(Type.Number()),
                    id: Type.String(),
                    isRerequestable: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    name: Type.String(),
                    ownerId: Type.String(),
                    projectId: Type.String(),
                    requires: Type.Union([
                      Type.Literal('build-ready'),
                      Type.Literal('deployment-url'),
                      Type.Literal('none'),
                    ]),
                    source: Type.Union([
                      Type.Object({
                        externalResourceId: Type.Optional(Type.String()),
                        integrationConfigurationId: Type.String(),
                        integrationId: Type.String(),
                        kind: Type.Literal('integration'),
                        resourceId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        kind: Type.Literal('webhook'),
                        webhookId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        externalCheckName: Type.String(),
                        kind: Type.Literal('git-provider'),
                        provider: Type.Union([
                          Type.Literal('bitbucket'),
                          Type.Literal('github'),
                          Type.Literal('gitlab'),
                        ]),
                      }),
                    ]),
                    sourceIntegrationConfigurationId: Type.Optional(Type.String()),
                    sourceKind: Type.Union([
                      Type.Literal('git-provider'),
                      Type.Literal('integration'),
                      Type.Literal('vercel'),
                      Type.Literal('webhook'),
                      Type.Literal('integration'),
                      Type.Literal('webhook'),
                      Type.Literal('git-provider'),
                    ]),
                    targets: Type.Array(Type.String()),
                    timeout: Type.Number(),
                    updatedAt: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectIdOrName: Type.String(),
          checkId: Type.String({
            description: 'The ID of the resource that will be updated.',
            examples: ['stf_89ha9sdhh9a9'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    describeRoute({
      description: 'Delete an existing check and all of its runs.',
      operationId: 'deleteProjectCheck',
      security: [{ bearerToken: [] }],
      summary: 'Delete a check',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Literal(true) }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectIdOrName: Type.String(), checkId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    describeRoute({
      description: 'Update an existing check.',
      operationId: 'updateProjectCheck',
      security: [{ bearerToken: [] }],
      summary: 'Update a check',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    blocks: Type.Union([
                      Type.Literal('build-start'),
                      Type.Literal('deployment-alias'),
                      Type.Literal('deployment-promotion'),
                      Type.Literal('deployment-start'),
                      Type.Literal('none'),
                    ]),
                    createdAt: Type.Number(),
                    deletedAt: Type.Optional(Type.Number()),
                    id: Type.String(),
                    isRerequestable: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    name: Type.String(),
                    ownerId: Type.String(),
                    projectId: Type.String(),
                    requires: Type.Union([
                      Type.Literal('build-ready'),
                      Type.Literal('deployment-url'),
                      Type.Literal('none'),
                    ]),
                    source: Type.Union([
                      Type.Object({
                        externalResourceId: Type.Optional(Type.String()),
                        integrationConfigurationId: Type.String(),
                        integrationId: Type.String(),
                        kind: Type.Literal('integration'),
                        resourceId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        kind: Type.Literal('webhook'),
                        webhookId: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        externalCheckName: Type.String(),
                        kind: Type.Literal('git-provider'),
                        provider: Type.Union([
                          Type.Literal('bitbucket'),
                          Type.Literal('github'),
                          Type.Literal('gitlab'),
                        ]),
                      }),
                    ]),
                    sourceIntegrationConfigurationId: Type.Optional(Type.String()),
                    sourceKind: Type.Union([
                      Type.Literal('git-provider'),
                      Type.Literal('integration'),
                      Type.Literal('vercel'),
                      Type.Literal('webhook'),
                      Type.Literal('integration'),
                      Type.Literal('webhook'),
                      Type.Literal('git-provider'),
                    ]),
                    targets: Type.Array(Type.String()),
                    timeout: Type.Number(),
                    updatedAt: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectIdOrName: Type.String(), checkId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(Type.String()),
            isRerequestable: Type.Optional(
              Type.Boolean({
                description:
                  'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
              }),
            ),
            requires: Type.Optional(
              Type.Union(
                [Type.Literal('build-ready'), Type.Literal('deployment-url'), Type.Literal('none')],
                { default: 'deployment-url' },
              ),
            ),
            targets: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". "all" cannot be combined with other targets.',
              }),
            ),
            blocks: Type.Optional(
              Type.Union(
                [
                  Type.Literal('build-start'),
                  Type.Literal('deployment-start'),
                  Type.Literal('deployment-alias'),
                  Type.Literal('deployment-promotion'),
                  Type.Literal('none'),
                ],
                { default: 'deployment-alias' },
              ),
            ),
            timeout: Type.Optional(Type.Number({ default: 300 })),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/checks/:checkId/runs',
    describeRoute({
      description: 'List all runs associated with a given check.',
      operationId: 'listCheckRuns',
      security: [{ bearerToken: [] }],
      summary: 'List runs for a check',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    runs: Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            blocks: Type.Optional(
                              Type.Union([
                                Type.Literal('build-start'),
                                Type.Literal('deployment-alias'),
                                Type.Literal('deployment-promotion'),
                                Type.Literal('deployment-start'),
                                Type.Literal('none'),
                              ]),
                            ),
                            completedAt: Type.Optional(Type.Number()),
                            conclusion: Type.Optional(
                              Type.Union([
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('neutral'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                                Type.Literal('timeout'),
                              ]),
                            ),
                            conclusionText: Type.Optional(Type.String()),
                            createdAt: Type.Number(),
                            deploymentId: Type.String(),
                            expectationRef: Type.Optional(
                              Type.Object({
                                invocationAttempt: Type.Number(),
                                invocationId: Type.String(),
                                jobDefinitionId: Type.String(),
                                jobRunAttempt: Type.Number(),
                              }),
                            ),
                            expectationRevision: Type.Optional(
                              Type.Number({
                                description: 'Latest aggregate revision applied to this check run.',
                              }),
                            ),
                            externalId: Type.Optional(Type.String()),
                            externalUrl: Type.Optional(Type.String()),
                            id: Type.String(),
                            name: Type.String(),
                            output: Type.Optional(Type.Any()),
                            ownerId: Type.String(),
                            projectId: Type.Optional(Type.String()),
                            requires: Type.Optional(
                              Type.Union([
                                Type.Literal('build-ready'),
                                Type.Literal('deployment-url'),
                                Type.Literal('none'),
                              ]),
                            ),
                            startedAt: Type.Optional(Type.Number()),
                            status: Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('queued'),
                              Type.Literal('running'),
                            ]),
                            targets: Type.Optional(Type.Array(Type.String())),
                            taskSummary: Type.Optional(
                              Type.Object({
                                failed: Type.Number(),
                                pending: Type.Number(),
                                succeeded: Type.Number(),
                                total: Type.Number(),
                              }),
                            ),
                            timeout: Type.Number(),
                            updatedAt: Type.Number(),
                            checkId: Type.String(),
                            source: Type.Union([
                              Type.Object({
                                externalResourceId: Type.Optional(Type.String()),
                                integrationConfigurationId: Type.String(),
                                integrationId: Type.String(),
                                kind: Type.Literal('integration'),
                                resourceId: Type.Optional(Type.String()),
                              }),
                              Type.Object({
                                kind: Type.Literal('webhook'),
                                webhookId: Type.Optional(Type.String()),
                              }),
                              Type.Object({
                                externalCheckName: Type.String(),
                                kind: Type.Literal('git-provider'),
                                provider: Type.Union([
                                  Type.Literal('bitbucket'),
                                  Type.Literal('github'),
                                  Type.Literal('gitlab'),
                                ]),
                              }),
                              Type.Object(
                                {
                                  origin: Type.Optional(
                                    Type.Union([Type.Literal('api'), Type.Literal('platform')]),
                                  ),
                                  subKind: Type.Optional(Type.Literal('vercel-native-check')),
                                },
                                {
                                  description:
                                    'Native Vercel checks — check definition and check run `source`.',
                                },
                              ),
                              Type.Object(
                                {
                                  origin: Type.Literal('api'),
                                  selection: Type.Union([
                                    Type.Object({ kind: Type.Literal('invocation') }),
                                    Type.Object({ kind: Type.Literal('deployment') }),
                                    Type.Object({
                                      failIfNoMatch: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      filters: Type.Array(Type.String()),
                                      job: Type.Literal('Turborepo'),
                                      kind: Type.Literal('turborepo'),
                                      task: Type.String(),
                                    }),
                                  ]),
                                  subKind: Type.Literal('vercel-ci-check'),
                                },
                                {
                                  description:
                                    'Project-defined CI requirement; its selection is frozen on each check run.',
                                },
                              ),
                            ]),
                          },
                          {
                            description: 'Check run backed by a project-level `check` definition.',
                          },
                        ),
                        Type.Object(
                          {
                            blocks: Type.Optional(
                              Type.Union([
                                Type.Literal('build-start'),
                                Type.Literal('deployment-alias'),
                                Type.Literal('deployment-promotion'),
                                Type.Literal('deployment-start'),
                                Type.Literal('none'),
                              ]),
                            ),
                            completedAt: Type.Optional(Type.Number()),
                            conclusion: Type.Optional(
                              Type.Union([
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('neutral'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                                Type.Literal('timeout'),
                              ]),
                            ),
                            conclusionText: Type.Optional(Type.String()),
                            createdAt: Type.Number(),
                            deploymentId: Type.String(),
                            expectationRef: Type.Optional(
                              Type.Object({
                                invocationAttempt: Type.Number(),
                                invocationId: Type.String(),
                                jobDefinitionId: Type.String(),
                                jobRunAttempt: Type.Number(),
                              }),
                            ),
                            expectationRevision: Type.Optional(
                              Type.Number({
                                description: 'Latest aggregate revision applied to this check run.',
                              }),
                            ),
                            externalId: Type.Optional(Type.String()),
                            externalUrl: Type.Optional(Type.String()),
                            id: Type.String(),
                            name: Type.String(),
                            output: Type.Optional(Type.Any()),
                            ownerId: Type.String(),
                            projectId: Type.Optional(Type.String()),
                            requires: Type.Optional(
                              Type.Union([
                                Type.Literal('build-ready'),
                                Type.Literal('deployment-url'),
                                Type.Literal('none'),
                              ]),
                            ),
                            startedAt: Type.Optional(Type.Number()),
                            status: Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('queued'),
                              Type.Literal('running'),
                            ]),
                            targets: Type.Optional(Type.Array(Type.String())),
                            taskSummary: Type.Optional(
                              Type.Object({
                                failed: Type.Number(),
                                pending: Type.Number(),
                                succeeded: Type.Number(),
                                total: Type.Number(),
                              }),
                            ),
                            timeout: Type.Number(),
                            updatedAt: Type.Number(),
                            source: Type.Union([
                              Type.Object(
                                {
                                  invocationAttempt: Type.Optional(Type.Number()),
                                  invocationId: Type.String(),
                                  jobDefinitionId: Type.String(),
                                  origin: Type.Literal('config'),
                                  subKind: Type.Literal('vercel-ci'),
                                },
                                {
                                  description:
                                    'Config-driven CI task — check run `source` only (no parent check).',
                                },
                              ),
                              Type.Object(
                                {
                                  origin: Type.Literal('platform'),
                                  subKind: Type.Literal('vercel-ci-sentinel'),
                                },
                                {
                                  description:
                                    'CI sentinel — check run `source` only (no parent check).',
                                },
                              ),
                            ]),
                          },
                          {
                            description:
                              'Vercel CI check run without a parent `check` (no `checkId` field).',
                          },
                        ),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectIdOrName: Type.String(),
          checkId: Type.String({
            description: 'The ID of the resource that will be updated.',
            examples: ['ckr_89ha9sdhh9a9'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:deploymentId/check-runs',
    describeRoute({
      description: 'List all check runs for a deployment.',
      operationId: 'listDeploymentCheckRuns',
      security: [{ bearerToken: [] }],
      summary: 'List check runs for a deployment',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    runs: Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            blocks: Type.Optional(
                              Type.Union([
                                Type.Literal('build-start'),
                                Type.Literal('deployment-alias'),
                                Type.Literal('deployment-promotion'),
                                Type.Literal('deployment-start'),
                                Type.Literal('none'),
                              ]),
                            ),
                            completedAt: Type.Optional(Type.Number()),
                            conclusion: Type.Optional(
                              Type.Union([
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('neutral'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                                Type.Literal('timeout'),
                              ]),
                            ),
                            conclusionText: Type.Optional(Type.String()),
                            createdAt: Type.Number(),
                            deploymentId: Type.String(),
                            expectationRef: Type.Optional(
                              Type.Object({
                                invocationAttempt: Type.Number(),
                                invocationId: Type.String(),
                                jobDefinitionId: Type.String(),
                                jobRunAttempt: Type.Number(),
                              }),
                            ),
                            expectationRevision: Type.Optional(
                              Type.Number({
                                description: 'Latest aggregate revision applied to this check run.',
                              }),
                            ),
                            externalId: Type.Optional(Type.String()),
                            externalUrl: Type.Optional(Type.String()),
                            id: Type.String(),
                            name: Type.String(),
                            output: Type.Optional(Type.Any()),
                            ownerId: Type.String(),
                            projectId: Type.Optional(Type.String()),
                            requires: Type.Optional(
                              Type.Union([
                                Type.Literal('build-ready'),
                                Type.Literal('deployment-url'),
                                Type.Literal('none'),
                              ]),
                            ),
                            startedAt: Type.Optional(Type.Number()),
                            status: Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('queued'),
                              Type.Literal('running'),
                            ]),
                            targets: Type.Optional(Type.Array(Type.String())),
                            taskSummary: Type.Optional(
                              Type.Object({
                                failed: Type.Number(),
                                pending: Type.Number(),
                                succeeded: Type.Number(),
                                total: Type.Number(),
                              }),
                            ),
                            timeout: Type.Number(),
                            updatedAt: Type.Number(),
                            checkId: Type.String(),
                            source: Type.Union([
                              Type.Object({
                                externalResourceId: Type.Optional(Type.String()),
                                integrationConfigurationId: Type.String(),
                                integrationId: Type.String(),
                                kind: Type.Literal('integration'),
                                resourceId: Type.Optional(Type.String()),
                              }),
                              Type.Object({
                                kind: Type.Literal('webhook'),
                                webhookId: Type.Optional(Type.String()),
                              }),
                              Type.Object({
                                externalCheckName: Type.String(),
                                kind: Type.Literal('git-provider'),
                                provider: Type.Union([
                                  Type.Literal('bitbucket'),
                                  Type.Literal('github'),
                                  Type.Literal('gitlab'),
                                ]),
                              }),
                              Type.Object(
                                {
                                  origin: Type.Optional(
                                    Type.Union([Type.Literal('api'), Type.Literal('platform')]),
                                  ),
                                  subKind: Type.Optional(Type.Literal('vercel-native-check')),
                                },
                                {
                                  description:
                                    'Native Vercel checks — check definition and check run `source`.',
                                },
                              ),
                              Type.Object(
                                {
                                  origin: Type.Literal('api'),
                                  selection: Type.Union([
                                    Type.Object({ kind: Type.Literal('invocation') }),
                                    Type.Object({ kind: Type.Literal('deployment') }),
                                    Type.Object({
                                      failIfNoMatch: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      filters: Type.Array(Type.String()),
                                      job: Type.Literal('Turborepo'),
                                      kind: Type.Literal('turborepo'),
                                      task: Type.String(),
                                    }),
                                  ]),
                                  subKind: Type.Literal('vercel-ci-check'),
                                },
                                {
                                  description:
                                    'Project-defined CI requirement; its selection is frozen on each check run.',
                                },
                              ),
                            ]),
                          },
                          {
                            description: 'Check run backed by a project-level `check` definition.',
                          },
                        ),
                        Type.Object(
                          {
                            blocks: Type.Optional(
                              Type.Union([
                                Type.Literal('build-start'),
                                Type.Literal('deployment-alias'),
                                Type.Literal('deployment-promotion'),
                                Type.Literal('deployment-start'),
                                Type.Literal('none'),
                              ]),
                            ),
                            completedAt: Type.Optional(Type.Number()),
                            conclusion: Type.Optional(
                              Type.Union([
                                Type.Literal('canceled'),
                                Type.Literal('failed'),
                                Type.Literal('neutral'),
                                Type.Literal('skipped'),
                                Type.Literal('succeeded'),
                                Type.Literal('timeout'),
                              ]),
                            ),
                            conclusionText: Type.Optional(Type.String()),
                            createdAt: Type.Number(),
                            deploymentId: Type.String(),
                            expectationRef: Type.Optional(
                              Type.Object({
                                invocationAttempt: Type.Number(),
                                invocationId: Type.String(),
                                jobDefinitionId: Type.String(),
                                jobRunAttempt: Type.Number(),
                              }),
                            ),
                            expectationRevision: Type.Optional(
                              Type.Number({
                                description: 'Latest aggregate revision applied to this check run.',
                              }),
                            ),
                            externalId: Type.Optional(Type.String()),
                            externalUrl: Type.Optional(Type.String()),
                            id: Type.String(),
                            name: Type.String(),
                            output: Type.Optional(Type.Any()),
                            ownerId: Type.String(),
                            projectId: Type.Optional(Type.String()),
                            requires: Type.Optional(
                              Type.Union([
                                Type.Literal('build-ready'),
                                Type.Literal('deployment-url'),
                                Type.Literal('none'),
                              ]),
                            ),
                            startedAt: Type.Optional(Type.Number()),
                            status: Type.Union([
                              Type.Literal('completed'),
                              Type.Literal('queued'),
                              Type.Literal('running'),
                            ]),
                            targets: Type.Optional(Type.Array(Type.String())),
                            taskSummary: Type.Optional(
                              Type.Object({
                                failed: Type.Number(),
                                pending: Type.Number(),
                                succeeded: Type.Number(),
                                total: Type.Number(),
                              }),
                            ),
                            timeout: Type.Number(),
                            updatedAt: Type.Number(),
                            source: Type.Union([
                              Type.Object(
                                {
                                  invocationAttempt: Type.Optional(Type.Number()),
                                  invocationId: Type.String(),
                                  jobDefinitionId: Type.String(),
                                  origin: Type.Literal('config'),
                                  subKind: Type.Literal('vercel-ci'),
                                },
                                {
                                  description:
                                    'Config-driven CI task — check run `source` only (no parent check).',
                                },
                              ),
                              Type.Object(
                                {
                                  origin: Type.Literal('platform'),
                                  subKind: Type.Literal('vercel-ci-sentinel'),
                                },
                                {
                                  description:
                                    'CI sentinel — check run `source` only (no parent check).',
                                },
                              ),
                            ]),
                          },
                          {
                            description:
                              'Vercel CI check run without a parent `check` (no `checkId` field).',
                          },
                        ),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:deploymentId/check-runs',
    describeRoute({
      description: 'Creates a new check run for a deployment.',
      operationId: 'createDeploymentCheckRun',
      security: [{ bearerToken: [] }],
      summary: 'Create a check run',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        checkId: Type.String(),
                        source: Type.Union([
                          Type.Object({
                            externalResourceId: Type.Optional(Type.String()),
                            integrationConfigurationId: Type.String(),
                            integrationId: Type.String(),
                            kind: Type.Literal('integration'),
                            resourceId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            kind: Type.Literal('webhook'),
                            webhookId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            externalCheckName: Type.String(),
                            kind: Type.Literal('git-provider'),
                            provider: Type.Union([
                              Type.Literal('bitbucket'),
                              Type.Literal('github'),
                              Type.Literal('gitlab'),
                            ]),
                          }),
                          Type.Object(
                            {
                              origin: Type.Optional(
                                Type.Union([Type.Literal('api'), Type.Literal('platform')]),
                              ),
                              subKind: Type.Optional(Type.Literal('vercel-native-check')),
                            },
                            {
                              description:
                                'Native Vercel checks — check definition and check run `source`.',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('api'),
                              selection: Type.Union([
                                Type.Object({ kind: Type.Literal('invocation') }),
                                Type.Object({ kind: Type.Literal('deployment') }),
                                Type.Object({
                                  failIfNoMatch: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  filters: Type.Array(Type.String()),
                                  job: Type.Literal('Turborepo'),
                                  kind: Type.Literal('turborepo'),
                                  task: Type.String(),
                                }),
                              ]),
                              subKind: Type.Literal('vercel-ci-check'),
                            },
                            {
                              description:
                                'Project-defined CI requirement; its selection is frozen on each check run.',
                            },
                          ),
                        ]),
                      },
                      { description: 'Check run backed by a project-level `check` definition.' },
                    ),
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        source: Type.Union([
                          Type.Object(
                            {
                              invocationAttempt: Type.Optional(Type.Number()),
                              invocationId: Type.String(),
                              jobDefinitionId: Type.String(),
                              origin: Type.Literal('config'),
                              subKind: Type.Literal('vercel-ci'),
                            },
                            {
                              description:
                                'Config-driven CI task — check run `source` only (no parent check).',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('platform'),
                              subKind: Type.Literal('vercel-ci-sentinel'),
                            },
                            {
                              description:
                                'CI sentinel — check run `source` only (no parent check).',
                            },
                          ),
                        ]),
                      },
                      {
                        description:
                          'Vercel CI check run without a parent `check` (no `checkId` field).',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploymentId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ checkId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:deploymentId/check-runs/:checkRunId',
    describeRoute({
      description: 'Return a detailed response for a single check run.',
      operationId: 'getDeploymentCheckRun',
      security: [{ bearerToken: [] }],
      summary: 'Get a check run',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        checkId: Type.String(),
                        source: Type.Union([
                          Type.Object({
                            externalResourceId: Type.Optional(Type.String()),
                            integrationConfigurationId: Type.String(),
                            integrationId: Type.String(),
                            kind: Type.Literal('integration'),
                            resourceId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            kind: Type.Literal('webhook'),
                            webhookId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            externalCheckName: Type.String(),
                            kind: Type.Literal('git-provider'),
                            provider: Type.Union([
                              Type.Literal('bitbucket'),
                              Type.Literal('github'),
                              Type.Literal('gitlab'),
                            ]),
                          }),
                          Type.Object(
                            {
                              origin: Type.Optional(
                                Type.Union([Type.Literal('api'), Type.Literal('platform')]),
                              ),
                              subKind: Type.Optional(Type.Literal('vercel-native-check')),
                            },
                            {
                              description:
                                'Native Vercel checks — check definition and check run `source`.',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('api'),
                              selection: Type.Union([
                                Type.Object({ kind: Type.Literal('invocation') }),
                                Type.Object({ kind: Type.Literal('deployment') }),
                                Type.Object({
                                  failIfNoMatch: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  filters: Type.Array(Type.String()),
                                  job: Type.Literal('Turborepo'),
                                  kind: Type.Literal('turborepo'),
                                  task: Type.String(),
                                }),
                              ]),
                              subKind: Type.Literal('vercel-ci-check'),
                            },
                            {
                              description:
                                'Project-defined CI requirement; its selection is frozen on each check run.',
                            },
                          ),
                        ]),
                      },
                      { description: 'Check run backed by a project-level `check` definition.' },
                    ),
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        source: Type.Union([
                          Type.Object(
                            {
                              invocationAttempt: Type.Optional(Type.Number()),
                              invocationId: Type.String(),
                              jobDefinitionId: Type.String(),
                              origin: Type.Literal('config'),
                              subKind: Type.Literal('vercel-ci'),
                            },
                            {
                              description:
                                'Config-driven CI task — check run `source` only (no parent check).',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('platform'),
                              subKind: Type.Literal('vercel-ci-sentinel'),
                            },
                            {
                              description:
                                'CI sentinel — check run `source` only (no parent check).',
                            },
                          ),
                        ]),
                      },
                      {
                        description:
                          'Vercel CI check run without a parent `check` (no `checkId` field).',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String(),
          checkRunId: Type.String({
            description: 'The ID of the resource that will be updated.',
            examples: ['ckr_89ha9sdhh9a9'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/deployments/:deploymentId/check-runs/:checkRunId',
    describeRoute({
      description: 'Update an existing check run for a deployment.',
      operationId: 'updateDeploymentCheckRun',
      security: [{ bearerToken: [] }],
      summary: 'Update a check run',
      tags: ['checks-v2'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        checkId: Type.String(),
                        source: Type.Union([
                          Type.Object({
                            externalResourceId: Type.Optional(Type.String()),
                            integrationConfigurationId: Type.String(),
                            integrationId: Type.String(),
                            kind: Type.Literal('integration'),
                            resourceId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            kind: Type.Literal('webhook'),
                            webhookId: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            externalCheckName: Type.String(),
                            kind: Type.Literal('git-provider'),
                            provider: Type.Union([
                              Type.Literal('bitbucket'),
                              Type.Literal('github'),
                              Type.Literal('gitlab'),
                            ]),
                          }),
                          Type.Object(
                            {
                              origin: Type.Optional(
                                Type.Union([Type.Literal('api'), Type.Literal('platform')]),
                              ),
                              subKind: Type.Optional(Type.Literal('vercel-native-check')),
                            },
                            {
                              description:
                                'Native Vercel checks — check definition and check run `source`.',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('api'),
                              selection: Type.Union([
                                Type.Object({ kind: Type.Literal('invocation') }),
                                Type.Object({ kind: Type.Literal('deployment') }),
                                Type.Object({
                                  failIfNoMatch: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  filters: Type.Array(Type.String()),
                                  job: Type.Literal('Turborepo'),
                                  kind: Type.Literal('turborepo'),
                                  task: Type.String(),
                                }),
                              ]),
                              subKind: Type.Literal('vercel-ci-check'),
                            },
                            {
                              description:
                                'Project-defined CI requirement; its selection is frozen on each check run.',
                            },
                          ),
                        ]),
                      },
                      { description: 'Check run backed by a project-level `check` definition.' },
                    ),
                    Type.Object(
                      {
                        blocks: Type.Optional(
                          Type.Union([
                            Type.Literal('build-start'),
                            Type.Literal('deployment-alias'),
                            Type.Literal('deployment-promotion'),
                            Type.Literal('deployment-start'),
                            Type.Literal('none'),
                          ]),
                        ),
                        completedAt: Type.Optional(Type.Number()),
                        conclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('neutral'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                            Type.Literal('timeout'),
                          ]),
                        ),
                        conclusionText: Type.Optional(Type.String()),
                        createdAt: Type.Number(),
                        deploymentId: Type.String(),
                        expectationRef: Type.Optional(
                          Type.Object({
                            invocationAttempt: Type.Number(),
                            invocationId: Type.String(),
                            jobDefinitionId: Type.String(),
                            jobRunAttempt: Type.Number(),
                          }),
                        ),
                        expectationRevision: Type.Optional(
                          Type.Number({
                            description: 'Latest aggregate revision applied to this check run.',
                          }),
                        ),
                        externalId: Type.Optional(Type.String()),
                        externalUrl: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        output: Type.Optional(Type.Any()),
                        ownerId: Type.String(),
                        projectId: Type.Optional(Type.String()),
                        requires: Type.Optional(
                          Type.Union([
                            Type.Literal('build-ready'),
                            Type.Literal('deployment-url'),
                            Type.Literal('none'),
                          ]),
                        ),
                        startedAt: Type.Optional(Type.Number()),
                        status: Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('queued'),
                          Type.Literal('running'),
                        ]),
                        targets: Type.Optional(Type.Array(Type.String())),
                        taskSummary: Type.Optional(
                          Type.Object({
                            failed: Type.Number(),
                            pending: Type.Number(),
                            succeeded: Type.Number(),
                            total: Type.Number(),
                          }),
                        ),
                        timeout: Type.Number(),
                        updatedAt: Type.Number(),
                        source: Type.Union([
                          Type.Object(
                            {
                              invocationAttempt: Type.Optional(Type.Number()),
                              invocationId: Type.String(),
                              jobDefinitionId: Type.String(),
                              origin: Type.Literal('config'),
                              subKind: Type.Literal('vercel-ci'),
                            },
                            {
                              description:
                                'Config-driven CI task — check run `source` only (no parent check).',
                            },
                          ),
                          Type.Object(
                            {
                              origin: Type.Literal('platform'),
                              subKind: Type.Literal('vercel-ci-sentinel'),
                            },
                            {
                              description:
                                'CI sentinel — check run `source` only (no parent check).',
                            },
                          ),
                        ]),
                      },
                      {
                        description:
                          'Vercel CI check run without a parent `check` (no `checkId` field).',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '413': { description: 'The output provided is too large' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deploymentId: Type.String(), checkRunId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            externalId: Type.Optional(Type.String()),
            externalUrl: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
            status: Type.Optional(
              Type.Union([
                Type.Literal('queued'),
                Type.Literal('running'),
                Type.Literal('completed'),
              ]),
            ),
            output: Type.Optional(Type.Object({})),
            completedAt: Type.Optional(Type.Number()),
            conclusion: Type.Optional(
              Type.Union([
                Type.Literal('canceled'),
                Type.Literal('skipped'),
                Type.Literal('timeout'),
                Type.Literal('failed'),
                Type.Literal('neutral'),
                Type.Literal('succeeded'),
              ]),
            ),
            conclusionText: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/connectors',
    describeRoute({
      description: 'List connectors that belong to a team.',
      operationId: 'listConnectors',
      security: [{ bearerToken: [] }],
      summary: 'List connectors',
      tags: ['connect'],
      responses: {
        '200': {
          description: 'A page of connectors.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectConnectorListSchema)),
            },
          },
        },
        '400': {
          description: 'One of the provided values in the request query is invalid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '404': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '409': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '410': {
          description: 'The requested resource is no longer available.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '422': {
          description: 'The request cannot be completed in the current state.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal error occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '501': { description: '' },
        '504': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
          ),
          projectId: Type.Optional(
            Type.String({ description: 'Return only connectors connected to this project.' }),
          ),
          search: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Search connector names, UIDs, and services.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Comma-separated connector types: `slack`, `discord`, `github`, `linear`, `linq`, `salesforce`, `sendblue`, `snowflake`, `snowflake-wif`, `microsoft-entra`, `api-key`, `photon`, `oauth`, or `custom`.',
            }),
          ),
          service: Type.Optional(
            Type.String({ description: 'Comma-separated provider or service identifiers.' }),
          ),
          sort: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('createdAt'), Type.Literal('updatedAt')],
              {
                description:
                  'Sort by name in ascending order, or by creation or update time in descending order.',
              },
            ),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/connect/connectors/:connector',
    describeRoute({
      description:
        'Update a connector and return the connector with any service-side update signals that the caller must handle.',
      operationId: 'updateConnector',
      security: [{ bearerToken: [] }],
      summary: 'Update a connector',
      tags: ['connect'],
      responses: {
        '200': {
          description: 'The updated connector and any required service-side follow-up signals.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectConnectorUpdateResultSchema)),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '409': {
          description: 'The request conflicts with the current resource state.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '410': {
          description: 'The requested resource is no longer available.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '422': {
          description: 'The request cannot be completed in the current state.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal error occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '501': { description: '' },
        '502': {
          description: 'A dependency returned an invalid or unsuccessful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '504': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connector: Type.String({
            description:
              'Stable connector ID or URL-encoded team- or organization-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConnectUpdateConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/connectors/:connector/projects',
    describeRoute({
      description:
        'List the projects connected to a connector and the environments where each connection is available.',
      operationId: 'listConnectorProjectConnections',
      security: [{ bearerToken: [] }],
      summary: 'List projects for a connector',
      tags: ['connect'],
      responses: {
        '200': {
          description: 'A page of project connections for the connector.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectConnectorProjectConnectionListSchema)),
            },
          },
        },
        '400': {
          description: 'One of the provided values in the request query is invalid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '409': {
          description: 'The request conflicts with the current resource state.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '410': {
          description: 'The requested resource is no longer available.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal error occurred.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          connector: Type.String({
            description:
              'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/projects/:projectId/connectors',
    describeRoute({
      description:
        'List the connectors connected to a project and the environments where each connection is available.',
      operationId: 'listProjectConnectorConnections',
      security: [{ bearerToken: [] }],
      summary: 'List connectors for a project',
      tags: ['connect'],
      responses: {
        '200': {
          description: 'A page of connector connections for the project.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectProjectConnectorConnectionListSchema)),
            },
          },
        },
        '400': {
          description: 'One of the provided values in the request query is invalid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
        '410': {
          description: 'The requested resource is no longer available.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String({ description: 'Vercel project ID.' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    describeRoute({
      description: 'Creates a DNS record for a domain.',
      operationId: 'createRecord',
      security: [{ bearerToken: [] }],
      summary: 'Create a DNS record',
      tags: ['dns'],
      responses: {
        '200': {
          description: 'Successful response showing the uid of the newly created DNS record.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ uid: Type.Optional(Type.String()), updated: Type.Number() }),
                    Type.Object({
                      uid: Type.String({
                        description: 'The id of the newly created DNS record',
                        examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'],
                      }),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The domain used to create the DNS record.',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('A', { description: 'Must be of type `A`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                format: 'ipv4',
                description: 'The record value must be a valid IPv4 address.',
                examples: ['192.0.2.42'],
              }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                format: 'ipv6',
                description: 'An AAAA record pointing to an IPv6 address.',
                examples: ['2001:DB8::42'],
              }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                description:
                  'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
                examples: ['cname.vercel-dns.com'],
              }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('CAA', { description: 'Must be of type `CAA`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                description:
                  'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
                examples: ['0 issue "letsencrypt.org"'],
              }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.Optional(
                Type.String({
                  description: 'A CNAME record mapping to another domain name.',
                  examples: ['cname.vercel-dns.com'],
                }),
              ),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'A subdomain name or an empty string for the root domain.',
                examples: ['subdomain'],
              }),
              type: Type.Literal('MX', { description: 'Must be of type `MX`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                description:
                  'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
                examples: ['10 mail.example.com.'],
              }),
              mxPriority: Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              type: Type.Literal('SRV', { description: 'Must be of type `SRV`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              srv: Type.Object(
                {
                  priority: Type.Union([
                    Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                    Type.Null(),
                  ]),
                  weight: Type.Union([
                    Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                    Type.Null(),
                  ]),
                  port: Type.Union([
                    Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [5000] })]),
                    Type.Null(),
                  ]),
                  target: Type.String({ examples: ['host.example.com'] }),
                },
                { additionalProperties: false },
              ),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
              name: Type.Unknown(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              type: Type.Literal('TXT', { description: 'Must be of type `TXT`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.String({
                description: 'A TXT record containing arbitrary text.',
                examples: ['hello'],
              }),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
              name: Type.Unknown(),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              name: Type.String({ description: 'A subdomain name.', examples: ['subdomain'] }),
              type: Type.Literal('NS', { description: 'Must be of type `NS`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              value: Type.Optional(
                Type.String({ description: 'An NS domain value.', examples: ['ns1.example.com'] }),
              ),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              type: Type.Literal('HTTPS', { description: 'Must be of type `HTTPS`.' }),
              ttl: Type.Optional(
                Type.Number({
                  minimum: 60,
                  maximum: 2147483647,
                  description:
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  examples: [60],
                }),
              ),
              https: Type.Object(
                {
                  priority: Type.Union([
                    Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                    Type.Null(),
                  ]),
                  target: Type.String({ examples: ['host.example.com'] }),
                  params: Type.Optional(Type.String({ examples: ['alpn=h2,h3'] })),
                },
                { additionalProperties: false },
              ),
              comment: Type.Optional(
                Type.String({
                  maxLength: 500,
                  description: 'A comment to add context on what this DNS record is for',
                  examples: ['used to verify ownership of domain'],
                }),
              ),
              name: Type.Unknown(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    describeRoute({
      description: 'Removes an existing DNS record from a domain name.',
      operationId: 'removeRecord',
      security: [{ bearerToken: [] }],
      summary: 'Delete a DNS record',
      tags: ['dns'],
      responses: {
        '200': {
          description: 'Successful response by removing the specified DNS record.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({ examples: ['example.com'] }),
          recordId: Type.String({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/feature-flags/flags',
    describeRoute({
      description: 'Retrieve feature flags for a project. Returns an opaque cursor for pagination.',
      operationId: 'listFlagsV2',
      security: [{ bearerToken: [] }],
      summary: 'List flags',
      tags: ['feature-flags'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Object({ next: Type.Union([Type.String(), Type.Null()]) }),
                    data: Type.Array(Type.Union([FlagSchema, MarketplaceFlagSchema])),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('archived')], {
              description: 'The state of the flags to retrieve. Defaults to `active`.',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Pagination cursor to continue from.' }),
          ),
          search: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Search flags by their slug or description. Case-insensitive.',
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
            }),
          ),
          createdBy: Type.Optional(
            Type.String({
              maxLength: 256,
              description:
                'Filter flags by the id of the entity that created them (a user or team id).',
            }),
          ),
          maintainerIds: Type.Optional(
            Type.Array(Type.String({ maxLength: 24 }), {
              maxItems: 25,
              description:
                'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
            }),
          ),
          includeMarketplaceFlags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/feature-flags/flags',
    describeRoute({
      description:
        'Retrieve all feature flags for a team across all projects. Returns an opaque cursor for pagination.',
      operationId: 'listTeamFlagsV2',
      security: [{ bearerToken: [] }],
      summary: 'List all flags for a team',
      tags: ['feature-flags'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Object({ next: Type.Union([Type.String(), Type.Null()]) }),
                    data: Type.Array(Type.Union([FlagSchema, MarketplaceFlagSchema])),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('archived')], {
              description: 'The state of the flags to retrieve. Defaults to `active`.',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Pagination cursor to continue from.' }),
          ),
          search: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Search flags by their slug or description. Case-insensitive.',
            }),
          ),
          kind: Type.Optional(
            Type.Union(
              [
                Type.Literal('boolean'),
                Type.Literal('string'),
                Type.Literal('number'),
                Type.Literal('json'),
              ],
              { description: 'The kind of flags to retrieve.' },
            ),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
            }),
          ),
          createdBy: Type.Optional(
            Type.String({
              maxLength: 256,
              description:
                'Filter flags by the id of the entity that created them (a user or team id).',
            }),
          ),
          maintainerIds: Type.Optional(
            Type.Array(Type.String({ maxLength: 24 }), {
              maxItems: 25,
              description:
                'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
            }),
          ),
          includeMarketplaceFlags: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    describeRoute({
      description:
        'Retrieves a list of all Integration log drains that are defined for the authenticated user or team. When using an OAuth2 token, the list is limited to log drains created by the authenticated integration.',
      operationId: 'getIntegrationLogDrains',
      security: [{ bearerToken: [] }],
      summary: 'Retrieves a list of Integration log drains (deprecated)',
      tags: ['logDrains'],
      responses: {
        '200': {
          description: 'A list of log drains',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      branch: Type.Optional(
                        Type.String({
                          description: 'The branch regexp of log drain',
                          examples: ['feature/*'],
                        }),
                      ),
                      clientId: Type.Optional(
                        Type.String({
                          description:
                            'The oauth2 client application id that created this log drain',
                          examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
                        }),
                      ),
                      configurationId: Type.Optional(
                        Type.String({
                          description: 'The client configuration this log drain was created with',
                          examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                        }),
                      ),
                      createdAt: Type.Number({
                        description: 'A timestamp that tells you when the log drain was created',
                        examples: [1558531915505],
                      }),
                      createdFrom: Type.Optional(
                        Type.Union([Type.Literal('integration'), Type.Literal('self-served')], {
                          description:
                            'Whether the log drain was created by an integration or by a user',
                          examples: ['integration'],
                        }),
                      ),
                      deliveryFormat: Type.Optional(
                        Type.Union(
                          [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('protobuf')],
                          { description: 'The delivery log format', examples: ['json'] },
                        ),
                      ),
                      environments: Type.Optional(
                        Type.Array(
                          Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                            description: 'The environment of log drain',
                            examples: [['production']],
                          }),
                          {
                            description: 'The environment of log drain',
                            examples: [['production']],
                          },
                        ),
                      ),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.String(), {
                          description: 'The headers to send with the request',
                          examples: ['{"Authorization": "Bearer 123"}'],
                        }),
                      ),
                      id: Type.String({
                        description:
                          'The unique identifier of the log drain. Always prefixed with `ld_`',
                        examples: ['ld_nBuA7zCID8g4QZ8g'],
                      }),
                      name: Type.String({
                        description: 'The name of the log drain',
                        examples: ['My first log drain'],
                      }),
                      ownerId: Type.String({
                        description:
                          'The identifier of the team or user whose events will trigger the log drain',
                        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                      }),
                      projectId: Type.Optional(
                        Type.Union([
                          Type.String({
                            examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      projectIds: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'The identifier of the projects this log drain is associated with',
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                      ),
                      samplingRate: Type.Optional(
                        Type.Number({
                          description: 'The sampling rate of log drain',
                          examples: [0.5],
                        }),
                      ),
                      source: Type.Union([
                        Type.Object({
                          defaultFor: Type.Optional(
                            Type.Union(
                              [Type.Literal('eve-tracing'), Type.Literal('nextjs-tracing')],
                              {
                                description:
                                  'Informational marker for a system-owned default drain.',
                              },
                            ),
                          ),
                          kind: Type.Literal('self-served'),
                        }),
                        Type.Object({
                          externalResourceId: Type.Optional(Type.String()),
                          integrationConfigurationId: Type.String(),
                          integrationId: Type.String(),
                          kind: Type.Literal('integration'),
                          resourceId: Type.Optional(Type.String()),
                        }),
                      ]),
                      sources: Type.Optional(
                        Type.Array(
                          Type.Union(
                            [
                              Type.Literal('build'),
                              Type.Literal('edge'),
                              Type.Literal('external'),
                              Type.Literal('firewall'),
                              Type.Literal('lambda'),
                              Type.Literal('redirect'),
                              Type.Literal('static'),
                            ],
                            {
                              description:
                                'The sources from which logs are currently being delivered to this log drain.',
                              examples: [['build', 'edge']],
                            },
                          ),
                          {
                            description:
                              'The sources from which logs are currently being delivered to this log drain.',
                            examples: [['build', 'edge']],
                          },
                        ),
                      ),
                      url: Type.String({
                        description: 'The URL to call when logs are generated',
                        examples: ['https://example.com/log-drain'],
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: '' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    describeRoute({
      description:
        'Creates an Integration log drain. This endpoint must be called with an OAuth2 client (integration), since log drains are tied to integrations. If it is called with a different token type it will produce a 400 error.',
      operationId: 'createLogDrain',
      security: [{ bearerToken: [] }],
      summary: 'Creates a new Integration Log Drain (deprecated)',
      tags: ['logDrains'],
      responses: {
        '200': {
          description: 'The log drain was successfully created',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    branch: Type.Optional(
                      Type.String({
                        description: 'The branch regexp of log drain',
                        examples: ['feature/*'],
                      }),
                    ),
                    clientId: Type.Optional(
                      Type.String({
                        description: 'The oauth2 client application id that created this log drain',
                        examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
                      }),
                    ),
                    configurationId: Type.Optional(
                      Type.String({
                        description: 'The client configuration this log drain was created with',
                        examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'],
                      }),
                    ),
                    createdAt: Type.Number({
                      description: 'A timestamp that tells you when the log drain was created',
                      examples: [1558531915505],
                    }),
                    createdFrom: Type.Optional(
                      Type.Union([Type.Literal('integration'), Type.Literal('self-served')], {
                        description:
                          'Whether the log drain was created by an integration or by a user',
                        examples: ['integration'],
                      }),
                    ),
                    deliveryFormat: Type.Optional(
                      Type.Union(
                        [Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('protobuf')],
                        { description: 'The delivery log format', examples: ['json'] },
                      ),
                    ),
                    environments: Type.Optional(
                      Type.Array(
                        Type.Union([Type.Literal('preview'), Type.Literal('production')], {
                          description: 'The environment of log drain',
                          examples: [['production']],
                        }),
                        { description: 'The environment of log drain', examples: [['production']] },
                      ),
                    ),
                    headers: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'The headers to send with the request',
                        examples: ['{"Authorization": "Bearer 123"}'],
                      }),
                    ),
                    id: Type.String({
                      description:
                        'The unique identifier of the log drain. Always prefixed with `ld_`',
                      examples: ['ld_nBuA7zCID8g4QZ8g'],
                    }),
                    name: Type.String({
                      description: 'The name of the log drain',
                      examples: ['My first log drain'],
                    }),
                    ownerId: Type.String({
                      description:
                        'The identifier of the team or user whose events will trigger the log drain',
                      examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
                    }),
                    projectId: Type.Optional(
                      Type.Union([
                        Type.String({
                          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    projectIds: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The identifier of the projects this log drain is associated with',
                        examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
                      }),
                    ),
                    samplingRate: Type.Optional(
                      Type.Number({
                        description: 'The sampling rate of log drain',
                        examples: [0.5],
                      }),
                    ),
                    source: Type.Union([
                      Type.Object({
                        defaultFor: Type.Optional(
                          Type.Union(
                            [Type.Literal('eve-tracing'), Type.Literal('nextjs-tracing')],
                            {
                              description: 'Informational marker for a system-owned default drain.',
                            },
                          ),
                        ),
                        kind: Type.Literal('self-served'),
                      }),
                      Type.Object({
                        externalResourceId: Type.Optional(Type.String()),
                        integrationConfigurationId: Type.String(),
                        integrationId: Type.String(),
                        kind: Type.Literal('integration'),
                        resourceId: Type.Optional(Type.String()),
                      }),
                    ]),
                    sources: Type.Optional(
                      Type.Array(
                        Type.Union(
                          [
                            Type.Literal('build'),
                            Type.Literal('edge'),
                            Type.Literal('external'),
                            Type.Literal('firewall'),
                            Type.Literal('lambda'),
                            Type.Literal('redirect'),
                            Type.Literal('static'),
                          ],
                          {
                            description:
                              'The sources from which logs are currently being delivered to this log drain.',
                            examples: [['build', 'edge']],
                          },
                        ),
                        {
                          description:
                            'The sources from which logs are currently being delivered to this log drain.',
                          examples: [['build', 'edge']],
                        },
                      ),
                    ),
                    url: Type.String({
                      description: 'The URL to call when logs are generated',
                      examples: ['https://example.com/log-drain'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nThe provided token is not from an OAuth2 Client',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[A-z0-9_ -]+$',
            maxLength: 100,
            description: 'The name of the log drain',
            examples: ['My first log drain'],
          }),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
          secret: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9_ -]+$',
              maxLength: 100,
              description:
                'A secret to sign log drain notification headers so a consumer can verify their authenticity',
              examples: ['a1Xsfd325fXcs'],
            }),
          ),
          deliveryFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('ndjson')], {
              description: 'The delivery log format',
              examples: ['json'],
            }),
          ),
          url: Type.String({
            format: 'uri',
            pattern: '^https?://',
            description:
              'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`.',
            examples: ['https://example.com/log-drain'],
          }),
          sources: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('static'),
                Type.Literal('lambda'),
                Type.Literal('build'),
                Type.Literal('edge'),
                Type.Literal('external'),
                Type.Literal('firewall'),
              ]),
              { minItems: 1, uniqueItems: true },
            ),
          ),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Headers to be sent together with the request',
            }),
          ),
          environments: Type.Optional(
            Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('production')]), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/observability/query',
    describeRoute({
      description: '',
      operationId: 'createObservabilityQuery',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '408': { description: '' },
        '410': { description: '' },
        '413': { description: '' },
        '422': { description: '' },
        '500': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          metric: Type.String({ description: 'Metric id' }),
          scope: Type.Object({}, { description: 'Owner or project scope for the query' }),
          aggregation: Type.Optional(
            Type.String({
              description:
                'Aggregation function to apply. Some aggregations require a dimension: use <agg>/<dimension>, for example unique/visitor_id.',
            }),
          ),
          groupBy: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Dimensions to group results by. JSON dimensions support nested refs, for example event_data/checkout_step. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' or event_data/'some property''s/value'.",
            }),
          ),
          filter: Type.Optional(
            Type.String({
              description:
                "Filter to apply to the query. JSON dimensions support nested refs, for example event_data/checkout_step eq 'payment'. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' eq true or event_data/'some property''s/value' eq true.",
            }),
          ),
          limit: Type.Optional(Type.Number({ description: 'Maximum number of results' })),
          orderBy: Type.Optional(
            Type.String({
              description:
                'Rollup column to order grouped results by. Use the generated rollup key for the requested metric and aggregation. Defaults to the query engine count rollup.',
            }),
          ),
          orderDirection: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Direction to order grouped results by. Defaults to desc.',
            }),
          ),
          granularity: Type.Optional(Type.Object({}, { description: 'Time bucket size' })),
          startTime: Type.Optional(Type.String({ description: 'Start timestamp' })),
          endTime: Type.Optional(Type.String({ description: 'End timestamp' })),
          bucketTimezone: Type.Optional(
            Type.String({
              description:
                "IANA timezone (e.g. Europe/Paris) used only to align calendar buckets (1d/1mo) to that zone's day/month boundaries. startTime/endTime and all output timestamps are always UTC. No effect on sub-day granularities.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/observability/schema',
    describeRoute({
      description: '',
      operationId: 'getObservabilitySchema',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    metrics: Type.Array(
                      Type.Object({ description: Type.String(), id: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: '' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/observability/schema/:metricId',
    describeRoute({
      description: '',
      operationId: 'getObservabilitySchemaByMetricId',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      aggregations: Type.Array(Type.String()),
                      defaultAggregation: Type.String(),
                      description: Type.String(),
                      dimensions: Type.Array(
                        Type.Object({
                          description: Type.Optional(Type.String()),
                          label: Type.String(),
                          name: Type.String(),
                        }),
                      ),
                      id: Type.String(),
                      unit: Type.String(),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ metricId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes',
    describeRoute({
      description:
        'Retrieves a paginated list of named sandboxes belonging to a specific project. Results can be sorted by creation time or name, and optionally filtered by name prefix or status. Overdue sessions for running and stopping sandboxes are recovered before returning the page, so an entry may no longer match its queried status after recovery.',
      operationId: 'listNamedSandboxes',
      security: [{ bearerToken: [] }],
      summary: 'List sandboxes',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pagination: Type.Object({
                      count: Type.Number(),
                      next: Type.Union([Type.String(), Type.Null()]),
                    }),
                    sandboxes: Type.Array(NamedSandboxSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          project: Type.Optional(
            Type.String({
              description:
                'The unique identifier or name of the project to list named sandboxes for.',
              examples: ['prj_abc123'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '20',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('createdAt'),
                Type.Literal('name'),
                Type.Literal('statusUpdatedAt'),
                Type.Literal('currentSnapshotId'),
              ],
              { description: 'Field to sort by.', default: 'createdAt' },
            ),
          ),
          namePrefix: Type.Optional(
            Type.String({
              description:
                'Filter named sandboxes whose name starts with this prefix. Only valid when sortBy=name.',
            }),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction. Defaults to desc.',
              default: 'desc',
            }),
          ),
          status: Type.Optional(
            Type.Union(
              [Type.Literal('running'), Type.Literal('stopping'), Type.Literal('stopped')],
              {
                description:
                  'Filter named sandboxes by status. Only valid when sortBy is createdAt.',
              },
            ),
          ),
          tags: Type.Optional(
            Type.Union([Type.String(), Type.Array(Type.String())], {
              description:
                'Filter sandboxes by tag. Format: \\"key:value\\". Only one tag filter is supported at a time.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes',
    describeRoute({
      description:
        'Creates a named sandbox environment. Named sandboxes have a unique name within a project and support automatic snapshotting on shutdown.',
      operationId: 'createSandboxesV2',
      security: [{ bearerToken: [] }],
      summary: 'Create a named sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    routes: Type.Array(SandboxPublicRouteSchema),
                    sandbox: NamedSandboxSchema,
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: 'The concurrency limit has been exceeded.' },
        '500': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networkPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mode: Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('custom'),
                        Type.Literal('default-allow'),
                        Type.Literal('default-deny'),
                      ],
                      {
                        description:
                          'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                        examples: ['custom'],
                      },
                    ),
                    allowedDomains: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                        }),
                        {
                          description:
                            'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                          examples: [['api.github.com', '*.npmjs.org']],
                        },
                      ),
                    ),
                    allowedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                          examples: [['35.192.0.0/12', '104.16.0.0/12']],
                        },
                      ),
                    ),
                    deniedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'An IP address range in CIDR notation to block.',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                          examples: [['35.192.0.0/12']],
                        },
                      ),
                    ),
                    injectionRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String({
                              description:
                                'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                            }),
                            headers: Type.Record(Type.String(), Type.String(), {
                              description:
                                'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                            }),
                            match: Type.Optional(
                              Type.Object(
                                {
                                  path: Type.Optional(
                                    Type.Object(
                                      {
                                        exact: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match values that start with the given prefix.',
                                          }),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description:
                                          'Match on the request path. Comparison is case-sensitive.',
                                      },
                                    ),
                                  ),
                                  method: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'HTTP methods to match. Any single match succeeds (OR semantics).',
                                    }),
                                  ),
                                  queryString: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          description:
                            'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
                  },
                ),
                Type.Object(
                  {
                    allow: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String()),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              {
                                match: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Object(
                                          {
                                            exact: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                              }),
                                            ),
                                            startsWith: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match values that start with the given prefix.',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description:
                                              'Match on the request path. Comparison is case-sensitive.',
                                          },
                                        ),
                                      ),
                                      method: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                                        }),
                                      ),
                                      queryString: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                      headers: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                    },
                                  ),
                                ),
                                transform: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                ),
                                forwardURL: Type.Optional(
                                  Type.String({
                                    description:
                                      'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                                  }),
                                ),
                                response: Type.Optional(
                                  Type.Object(
                                    {
                                      statusCode: Type.Integer({
                                        minimum: 200,
                                        maximum: 599,
                                        description: 'HTTP status code returned to the sandbox.',
                                      }),
                                      headers: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                        }),
                                      ),
                                      body: Type.Optional(
                                        Type.String({
                                          description:
                                            'UTF-8 response body. Requires `contentType`.',
                                        }),
                                      ),
                                      contentType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Value of the `Content-Type` response header. Required when `body` is set.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                                    },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          {
                            description:
                              'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                          },
                        ),
                      ]),
                    ),
                    subnets: Type.Optional(
                      Type.Object(
                        {
                          allow: Type.Optional(Type.Array(Type.String())),
                          deny: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ),
            runtime: Type.Optional(
              Type.Union(
                [
                  Type.Literal('node22'),
                  Type.Literal('node24'),
                  Type.Literal('node26'),
                  Type.Literal('python3.13'),
                ],
                {
                  description:
                    'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
                  examples: ['node24'],
                  default: 'node24',
                },
              ),
            ),
            architecture: Type.Optional(
              Type.Union([Type.Literal('amd64'), Type.Literal('arm64')], { examples: ['arm64'] }),
            ),
            resources: Type.Optional(
              Type.Object(
                {
                  vcpus: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      description:
                        'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                      examples: [2],
                      default: 2,
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Integer({
                      minimum: 2048,
                      description:
                        'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
                      examples: [4096],
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Resources to define the VM' },
              ),
            ),
            source: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a Git repository.' }),
                      url: Type.String({
                        format: 'uri',
                        description: 'The URL of the Git repository to clone.',
                        examples: ['https://github.com/vercel/next.js.git'],
                      }),
                      username: Type.Optional(
                        Type.String({
                          description:
                            'Username for Git authentication. Required together with password for private repositories.',
                        }),
                      ),
                      password: Type.Optional(
                        Type.String({
                          description:
                            'Password or personal access token for Git authentication. Required together with username for private repositories.',
                        }),
                      ),
                      depth: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          description:
                            'Create a shallow clone with history truncated to the specified number of commits. Useful for faster cloning of large repositories.',
                          examples: [1],
                        }),
                      ),
                      revision: Type.Optional(
                        Type.String({
                          description:
                            'The specific commit SHA, branch name, or tag to checkout after cloning.',
                          examples: ['main'],
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Clone a Git repository into the sandbox.',
                    },
                  ),
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a tarball.' }),
                      url: Type.String({
                        format: 'uri',
                        description: 'URL of a gzipped tarball (.tar.gz) to download and extract.',
                        examples: ['https://example.com/project.tar.gz'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Download and extract a gzipped tarball into the sandbox.',
                    },
                  ),
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a snapshot.' }),
                      snapshotId: Type.String({
                        description: 'The unique identifier of the snapshot to restore.',
                        examples: ['snap_abc123'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Restore the sandbox filesystem from an existing snapshot.',
                    },
                  ),
                ],
                {
                  description:
                    'The source from which to initialize the sandbox filesystem. Can be a Git repository, a tarball URL, or an existing snapshot.',
                },
              ),
            ),
            projectId: Type.Optional(
              Type.String({
                description:
                  'The target project slug or ID in which the sandbox will be assigned to.',
                examples: ['prj_abc123'],
              }),
            ),
            ports: Type.Optional(
              Type.Array(
                Type.Integer({
                  minimum: 1024,
                  maximum: 65535,
                  description:
                    'A port number to expose from the sandbox. Must be between 1024 and 65535.',
                }),
                {
                  maxItems: 15,
                  uniqueItems: true,
                  description:
                    'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
                  examples: [[3000, 4000]],
                },
              ),
            ),
            image: Type.Optional(
              Type.String({ maxLength: 255, description: 'Image to use for the sandbox.' }),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 1000,
                description:
                  'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
                examples: [300000],
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
                examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
                default: {},
              }),
            ),
            mounts: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    drive: Type.String({
                      pattern: '^[a-zA-Z0-9_-]+$',
                      maxLength: 64,
                      description: 'Name of the drive to mount. The drive must already exist.',
                    }),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('snapshot'), Type.Literal('read-write')], {
                        description:
                          'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxProperties: 4,
                  description: 'List of drives to mount to the sandbox at the provided path.',
                },
              ),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'The Vercel region in which to create the sandbox.',
                  examples: ['iad1'],
                },
              ),
            ),
            failoverRegions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ]),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  description:
                    'The regions the sandbox falls back to when it cannot be created in `region`.',
                  examples: [['sfo1', 'cle1']],
                },
              ),
            ),
            networkId: Type.Optional(
              Type.String({
                maxLength: 255,
                description:
                  'The Connect network id for the target Secure Compute private network.',
              }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 128,
                description:
                  'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
                examples: ['my-sandbox'],
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.',
                default: true,
              }),
            ),
            snapshotExpiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
                examples: [604800000],
              }),
            ),
            expiryNotificationLeadTime: Type.Optional(
              Type.Integer({
                minimum: 60000,
                maximum: 3600000,
                description:
                  'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
                examples: [300000],
              }),
            ),
            keepLastSnapshots: Type.Optional(
              Type.Object(
                {
                  count: Type.Integer({
                    minimum: 1,
                    maximum: 10,
                    description: 'Number of most recent snapshots to keep.',
                  }),
                  expiration: Type.Optional(
                    Type.Union([Type.Any(), Type.Integer()], {
                      description:
                        'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                    }),
                  ),
                  deleteEvicted: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to immediately delete evicted snapshots. Defaults to true.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Protect the N most recent snapshots with different expiration/deletion behavior.',
                },
              ),
            ),
            tags: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
                maxProperties: 5,
                description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
                examples: [{ env: 'staging', team: 'platform' }],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/drives',
    describeRoute({
      description: 'Retrieves a paginated list of drives belonging to a specific project.',
      operationId: 'listDrives',
      security: [{ bearerToken: [] }],
      summary:
        'Deprecated: Use GET /v1/drives. Requires the read:drive app scope instead of read:sandbox, and drive:list instead of vercelRun:read. List drives',
      tags: ['sandboxes'],
      deprecated: true,
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    drives: Type.Array(DriveSchema),
                    pagination: Type.Object({
                      count: Type.Number(),
                      next: Type.Union([Type.String(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name associated with the drives. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '20',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
          ),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('createdAt'), Type.Literal('updatedAt'), Type.Literal('name')],
              { description: 'Field to sort drives by.', default: 'createdAt' },
            ),
          ),
          namePrefix: Type.Optional(
            Type.String({
              description:
                'Filter drives whose name starts with this prefix. Only valid when sortBy=name.',
            }),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction for results.',
              default: 'desc',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/drives/:nameOrId',
    describeRoute({
      description:
        "Gets an existing drive by project and name or drive ID. Returns 404 if doesn't exist.",
      operationId: 'getDrive',
      security: [{ bearerToken: [] }],
      summary:
        'Deprecated: Use GET /v1/drives/:nameOrId. Requires the read:drive app scope instead of read:sandbox, and drive:read instead of vercelRun:read. Get a drive',
      tags: ['sandboxes'],
      deprecated: true,
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ drive: DriveSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nameOrId: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description: 'The drive name or ID.',
            examples: ['workspace'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/drives/:nameOrId',
    describeRoute({
      description:
        'Deletes a drive by project and name or drive ID. Attached drives cannot be deleted. Stop or replace the session currently using the drive before retrying deletion.',
      operationId: 'deleteDrive',
      security: [{ bearerToken: [] }],
      summary:
        'Deprecated: Use DELETE /v1/drives/:nameOrId. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:delete instead of vercelRun:delete.\nEmits drive-deleted activity events instead of sandbox-drive-deleted. Delete a drive',
      tags: ['sandboxes'],
      deprecated: true,
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ drive: DriveSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nameOrId: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description: 'The drive name or ID.',
            examples: ['workspace'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/drives/:name',
    describeRoute({
      description:
        'Gets an existing drive by project and name, or creates it when it does not exist.',
      operationId: 'getOrCreateDrive',
      security: [{ bearerToken: [] }],
      summary:
        'Deprecated: Use POST /v1/drives/:name. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:create instead of vercelRun:create.\nEmits drive-created activity events instead of sandbox-drive-created. Get or create a drive',
      tags: ['sandboxes'],
      deprecated: true,
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ drive: DriveSchema }))),
            },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ drive: DriveSchema }))),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description:
              'Name for the drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
            examples: ['workspace'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            projectId: Type.Optional(
              Type.String({
                description:
                  'The project ID or name to associate the drive with. Required unless using a Vercel OIDC token scoped to a project.',
                examples: ['prj_abc123'],
              }),
            ),
            maxSizeBytes: Type.Optional(
              Type.Integer({
                description:
                  'Maximum drive size in bytes. Must be a multiple of 4096 bytes. Defaults to 1 TiB when omitted (1 GiB for Hobby). The maximum quota is 16 TiB. Request a quota above 16 TiB at https://vercel.com/help.',
              }),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'Region where the drive is stored. Defaults to iad1.',
                  examples: ['iad1'],
                  default: 'iad1',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/drives/:name/fork',
    describeRoute({
      description:
        'Fork the provided drive into a new one with the provided name, inheriting the region and max size.',
      operationId: 'forkDrive',
      security: [{ bearerToken: [] }],
      summary:
        'Deprecated: Use POST /v1/drives/:name/fork. Requires the read-write:drive app scope instead of read-write:sandbox, and drive:read and drive:create instead of vercelRun:read and vercelRun:create.\nEmits drive-created activity events instead of sandbox-drive-created. Fork a drive',
      tags: ['sandboxes'],
      deprecated: true,
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ drive: DriveSchema }))),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description: 'Name of the source drive to fork.',
            examples: ['workspace'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[a-zA-Z0-9_-]+$',
              maxLength: 64,
              description:
                'Name for the forked drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
              examples: ['workspace-fork'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/snapshots',
    describeRoute({
      description: 'Retrieves a paginated list of snapshots for a specific project.',
      operationId: 'listSessionSnapshots',
      security: [{ bearerToken: [] }],
      summary: 'List snapshots',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({}),
                    Type.Object({
                      pagination: Type.Object({
                        count: Type.Number(),
                        next: Type.Union([Type.String(), Type.Null()]),
                      }),
                      snapshots: Type.Array(SnapshotSchema),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          project: Type.Optional(
            Type.String({
              description: 'The unique identifier or name of the project to list snapshots for.',
              examples: ['prj_abc123'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9_-]+$',
              maxLength: 128,
              description:
                'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
              examples: ['my-sandbox'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '20',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction for results by creation time.',
              default: 'desc',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/snapshots/:snapshotId',
    describeRoute({
      description:
        'Retrieves detailed information about a specific snapshot, including its creation time, size, expiration date, and the source session it was created from.',
      operationId: 'getSessionSnapshot',
      security: [{ bearerToken: [] }],
      summary: 'Get a snapshot',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ snapshot: SnapshotSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          snapshotId: Type.String({
            pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
            maxLength: 33,
            description: 'The unique identifier of the snapshot to retrieve.',
            examples: ['snap_1234567890123456789012345678'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/snapshots/:snapshotId',
    describeRoute({
      description:
        'Permanently deletes a snapshot and frees its associated storage. This action cannot be undone. After deletion, the snapshot can no longer be used to create new sessions.',
      operationId: 'deleteSessionSnapshot',
      security: [{ bearerToken: [] }],
      summary: 'Delete a snapshot',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ snapshot: SnapshotSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          snapshotId: Type.String({
            pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
            maxLength: 33,
            description: 'The unique identifier of the snapshot to delete.',
            examples: ['snap_1234567890123456789012345678'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions',
    describeRoute({
      description:
        'Retrieves a paginated list of sessions belonging to a specific sandbox. Results are sorted by creation time and paginated using an opaque cursor.',
      operationId: 'listSessions',
      security: [{ bearerToken: [] }],
      summary: 'List sessions',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The list of sessions matching the request filters.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({}),
                    Type.Object({
                      pagination: Type.Object({
                        count: Type.Number(),
                        next: Type.Union([Type.String(), Type.Null()]),
                      }),
                      sessions: Type.Array(SessionSchema),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          project: Type.Optional(
            Type.String({
              description: 'The unique identifier or name of the project to list sessions for.',
              examples: ['prj_abc123'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9_-]+$',
              maxLength: 128,
              description:
                'Filter sessions by sandbox name. Only sessions belonging to the specified sandbox are returned.',
              examples: ['my-sandbox'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '20',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction for results by creation time.',
              default: 'desc',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId',
    describeRoute({
      description:
        'Retrieves detailed information about a specific session, including its current status, resource configuration, and exposed routes.',
      operationId: 'getSession',
      security: [{ bearerToken: [] }],
      summary: 'Get a session',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The session was retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    routes: Type.Array(SandboxPublicRouteSchema),
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to retrieve.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:name',
    describeRoute({
      description:
        'Retrieves a named sandbox by name, including its current sandbox and routes. If the sandbox is stopped and resume is true, a new sandbox will be created from the most recent snapshot. Returns 404 if the named sandbox or its configuration no longer exists.',
      operationId: 'getNamedSandbox',
      security: [{ bearerToken: [] }],
      summary: 'Get a named sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    resumed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    routes: Type.Array(SandboxPublicRouteSchema),
                    sandbox: NamedSandboxSchema,
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: 'The concurrency limit has been exceeded.' },
        '500': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description:
              'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
            examples: ['my-sandbox'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              description: 'The project ID or name (required when not using OIDC token).',
              examples: ['prj_abc123'],
            }),
          ),
          resume: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/:name',
    describeRoute({
      description:
        'Deletes a sandbox by name. If sandboxes are currently running, they will be stopped first. This operation deletes all sandbox entities with the given name and the named sandbox metadata. When the config item is already missing, the returned sandbox uses stored metadata and defaults; config fields may be stale.',
      operationId: 'deleteSandbox',
      security: [{ bearerToken: [] }],
      summary: 'Delete a sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ sandbox: NamedSandboxSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description: 'The sandbox name to delete.',
            examples: ['my-sandbox'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
            }),
          ),
          deleteOrphanSnapshots: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sandboxes/:name',
    describeRoute({
      description:
        'Updates the configuration of a sandbox. Only the provided fields will be modified; omitted fields remain unchanged.',
      operationId: 'updateSandbox',
      security: [{ bearerToken: [] }],
      summary: 'Update a sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      routes: Type.Array(SandboxPublicRouteSchema),
                      sandbox: NamedSandboxSchema,
                    }),
                    Type.Object({
                      resumed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      routes: Type.Array(SandboxPublicRouteSchema),
                      sandbox: NamedSandboxSchema,
                      session: SessionSchema,
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description: 'The sandbox to update.',
            examples: ['my-sandbox'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
            }),
          ),
          resume: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            resources: Type.Optional(
              Type.Object(
                {
                  vcpus: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      description:
                        'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                      examples: [2],
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Integer({
                      minimum: 2048,
                      description:
                        'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
                      examples: [4096],
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Resources to define the VM' },
              ),
            ),
            runtime: Type.Optional(
              Type.Union(
                [
                  Type.Literal('node22'),
                  Type.Literal('node24'),
                  Type.Literal('node26'),
                  Type.Literal('python3.13'),
                ],
                {
                  description:
                    'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
                  examples: ['node24'],
                },
              ),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 1000,
                description:
                  'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
                examples: [300000],
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sandbox persists its state across restarts via automatic snapshots.',
              }),
            ),
            snapshotExpiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
                examples: [604800000],
              }),
            ),
            expiryNotificationLeadTime: Type.Optional(
              Type.Integer({
                minimum: 60000,
                maximum: 3600000,
                description:
                  'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
                examples: [300000],
              }),
            ),
            keepLastSnapshots: Type.Optional(
              Type.Union(
                [
                  Type.String(),
                  Type.Object(
                    {
                      count: Type.Integer({
                        minimum: 1,
                        maximum: 10,
                        description: 'Number of most recent snapshots to keep.',
                      }),
                      expiration: Type.Optional(
                        Type.Union([Type.Any(), Type.Integer()], {
                          description:
                            'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                        }),
                      ),
                      deleteEvicted: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether to immediately delete evicted snapshots. Defaults to true.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ],
                {
                  description:
                    'Protect the N most recent snapshots with different expiration/deletion behavior. Set to null to clear.',
                },
              ),
            ),
            networkPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mode: Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('custom'),
                        Type.Literal('default-allow'),
                        Type.Literal('default-deny'),
                      ],
                      {
                        description:
                          'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                        examples: ['custom'],
                      },
                    ),
                    allowedDomains: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                        }),
                        {
                          description:
                            'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                          examples: [['api.github.com', '*.npmjs.org']],
                        },
                      ),
                    ),
                    allowedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                          examples: [['35.192.0.0/12', '104.16.0.0/12']],
                        },
                      ),
                    ),
                    deniedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'An IP address range in CIDR notation to block.',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                          examples: [['35.192.0.0/12']],
                        },
                      ),
                    ),
                    injectionRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String({
                              description:
                                'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                            }),
                            headers: Type.Record(Type.String(), Type.String(), {
                              description:
                                'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                            }),
                            match: Type.Optional(
                              Type.Object(
                                {
                                  path: Type.Optional(
                                    Type.Object(
                                      {
                                        exact: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match values that start with the given prefix.',
                                          }),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description:
                                          'Match on the request path. Comparison is case-sensitive.',
                                      },
                                    ),
                                  ),
                                  method: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'HTTP methods to match. Any single match succeeds (OR semantics).',
                                    }),
                                  ),
                                  queryString: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          description:
                            'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
                  },
                ),
                Type.Object(
                  {
                    allow: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String()),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              {
                                match: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Object(
                                          {
                                            exact: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                              }),
                                            ),
                                            startsWith: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match values that start with the given prefix.',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description:
                                              'Match on the request path. Comparison is case-sensitive.',
                                          },
                                        ),
                                      ),
                                      method: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                                        }),
                                      ),
                                      queryString: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                      headers: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                    },
                                  ),
                                ),
                                transform: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                ),
                                forwardURL: Type.Optional(
                                  Type.String({
                                    description:
                                      'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                                  }),
                                ),
                                response: Type.Optional(
                                  Type.Object(
                                    {
                                      statusCode: Type.Integer({
                                        minimum: 200,
                                        maximum: 599,
                                        description: 'HTTP status code returned to the sandbox.',
                                      }),
                                      headers: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                        }),
                                      ),
                                      body: Type.Optional(
                                        Type.String({
                                          description:
                                            'UTF-8 response body. Requires `contentType`.',
                                        }),
                                      ),
                                      contentType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Value of the `Content-Type` response header. Required when `body` is set.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                                    },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          {
                            description:
                              'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                          },
                        ),
                      ]),
                    ),
                    subnets: Type.Optional(
                      Type.Object(
                        {
                          allow: Type.Optional(Type.Array(Type.String())),
                          deny: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'The Vercel region in which to create the sandbox.',
                  examples: ['iad1'],
                },
              ),
            ),
            failoverRegions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ]),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  description:
                    'The regions the sandbox falls back to when it cannot be created in `region`.',
                  examples: [['sfo1', 'cle1']],
                },
              ),
            ),
            mounts: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    drive: Type.String({
                      pattern: '^[a-zA-Z0-9_-]+$',
                      maxLength: 64,
                      description: 'Name of the drive to mount. The drive must already exist.',
                    }),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('snapshot'), Type.Literal('read-write')], {
                        description:
                          'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxProperties: 4,
                  description:
                    'Drives to mount to the sandbox at the provided path. Replaces the current mounts; an empty object removes them all. Changes take effect when the next session starts.',
                },
              ),
            ),
            networkId: Type.Optional(
              Type.Union([Type.String(), Type.String({ maxLength: 255 })], {
                description:
                  'The Connect network id for the target Secure Compute private network. Set to null to remove the sandbox from Secure Compute.',
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Default environment variables for the sandbox. Set to empty object to clear.',
                examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
              }),
            ),
            ports: Type.Optional(
              Type.Array(
                Type.Integer({
                  minimum: 1024,
                  maximum: 65535,
                  description:
                    'A port number to expose from the sandbox. Must be between 1024 and 65535.',
                }),
                {
                  maxItems: 15,
                  uniqueItems: true,
                  description:
                    'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
                  examples: [[3000, 4000]],
                },
              ),
            ),
            currentSnapshotId: Type.Optional(
              Type.String({
                maxLength: 128,
                description:
                  'The snapshot ID to set as the current snapshot. Must be active and belong to the same project.',
              }),
            ),
            tags: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
                maxProperties: 5,
                description:
                  'Key-value tags to associate with the sandbox. Replaces existing tags. Set to empty object to clear. Maximum 5 tags.',
                examples: [{ env: 'staging', team: 'platform' }],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId/cmd',
    describeRoute({
      description:
        'Retrieves a list of all commands that have been executed in a session, including their current status, exit codes, and execution times, ordered from the most recent to the oldest.',
      operationId: 'listSessionCommands',
      security: [{ bearerToken: [] }],
      summary: 'List commands',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The list of commands executed in the session.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ commands: Type.Array(SessionCommandSchema) })),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to list commands for.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd',
    describeRoute({
      description:
        'Executes a shell command inside a running session. The command runs asynchronously and returns immediately with a command ID that can be used to track its progress and retrieve its output. Optionally, use the `wait` parameter to stream the command status until completion. When `wait` is true, send `Accept: application/vnd.vercel.sandbox.command-stream+cbor-seq` to receive the stream as a CBOR Sequence (RFC 8742) instead of ND-JSON. Each item is a two-element array `[TYPE, PAYLOAD]`. `TYPE` is `1` for stdout or `2` for stderr with the raw output as a byte string, `3` for a stream failure with a `{ code, message }` map, or `128` for the `SessionCommand` as a map, sent when the command starts and again when it finishes.',
      operationId: 'runSessionCommand',
      security: [{ bearerToken: [] }],
      summary: 'Execute a command',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ command: SessionCommandSchema }))),
            },
            'application/vnd.vercel.sandbox.command-stream+cbor-seq': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ data: Type.String(), stream: Type.String() }),
                    Type.Object({ command: SessionCommandSchema }),
                    Type.Object({
                      data: Type.Object({
                        code: Type.Literal('sandbox_stream_closed'),
                        message: Type.Literal(
                          'Sandbox stream was closed and is not accepting commands.',
                        ),
                      }),
                      stream: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session in which to execute the command.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            command: Type.String({
              description:
                'The executable or shell command to run. This is the program name without arguments.',
              examples: ['npm'],
            }),
            args: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Arguments to pass to the command. Each argument should be a separate array element.',
                examples: [['install', '--save', 'lodash']],
              }),
            ),
            cwd: Type.Optional(
              Type.String({
                description:
                  'The working directory in which to execute the command. Defaults to the sandbox home directory if not specified.',
                examples: ['/home/vercel-sandbox'],
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Additional environment variables to set for this command. These are merged with the sandbox environment.',
                examples: [{ NODE_ENV: 'production', DEBUG: 'true' }],
                default: {},
              }),
            ),
            sudo: Type.Optional(
              Type.Boolean({
                description: 'Execute the command with root (superuser) privileges.',
                default: false,
              }),
            ),
            wait: Type.Optional(
              Type.Boolean({
                description:
                  'If true, returns an ND-JSON stream that emits the command status when started and again when finished. Useful for synchronously waiting for command completion.',
                default: false,
              }),
            ),
            logs: Type.Optional(
              Type.Boolean({
                description:
                  'If true, stream the logs of the command execution in real-time via ND-JSON. This is only applicable if `wait` is also true.',
                default: false,
              }),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 100,
                maximum: 18000000,
                description:
                  'Maximum duration in milliseconds the command may run before it is killed with SIGKILL, up to 5 hours. Enforced at exec time, independently of `wait`.',
                examples: [30000],
              }),
            ),
            attachStdin: Type.Optional(
              Type.Boolean({
                description:
                  'If true, keeps the command stdin open so it can be written to with the stdin endpoint while the command runs. When false, the command reads from an empty stdin.',
                default: false,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId',
    describeRoute({
      description:
        'Retrieves the current status and details of a command executed in a session. Without `wait`, the stored command is returned as-is: its `exitCode` is `null` unless a previous request waited for the command to finish. Set `wait` to `true` to block until the command finishes and get its exit code.',
      operationId: 'getSessionCommand',
      security: [{ bearerToken: [] }],
      summary: 'Get a command',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description:
            'The command data. `exitCode` is set if this or a previous request waited for the command to finish, and `null` otherwise.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ command: SessionCommandSchema }))),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session containing the command.',
            examples: ['sbx_abc123'],
          }),
          cmdId: Type.String({
            description: 'The unique identifier of the command to retrieve.',
            examples: ['cmd_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          wait: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                'If set to "true", the request will block until the command finishes execution and the response will include its exit code. Otherwise, `exitCode` is `null` unless a previous request waited for the command to finish.',
              default: 'false',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/kill',
    describeRoute({
      description:
        'Sends a signal to terminate a running command in a session. The signal can be used to gracefully stop (SIGTERM) or forcefully kill (SIGKILL) the process. The command must still be running for this operation to succeed.',
      operationId: 'killSessionCommand',
      security: [{ bearerToken: [] }],
      summary: 'Kill a command',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The command was terminated successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ command: SessionCommandSchema }))),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cmdId: Type.String({
            description: 'The unique identifier of the command to terminate.',
            examples: ['cmd_abc123'],
          }),
          sessionId: Type.String({
            description: 'The unique identifier of the session containing the command.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            signal: Type.Number({
              description:
                'The POSIX signal number to send to the process. Common values: 15 (SIGTERM) for graceful termination, 9 (SIGKILL) for forced termination.',
              examples: [15],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/stdin',
    describeRoute({
      description:
        'Writes data to the stdin of a running command, and optionally closes it. The command must have been started with `attachStdin` set to true. Writes are applied in the order they are received. Send them one at a time to keep the data in order. A write returns once the command has accepted the data, and fails with a 504 after 30 seconds if the command is not reading stdin. Each write counts against the sandbox control plane rate limit, so batch small writes where possible. Set `offset` to the position in stdin where `data` starts to make a request safe to resend, for example after a 502 or 504: bytes the command has already received are skipped, and an offset past them fails with a 409. The response returns `bytesWritten`, the total written so far, and a 504 includes it in the error when the sandbox reports it. A request with no `data` and no `close` writes nothing and returns it.',
      operationId: 'writeSessionCommandStdin',
      security: [{ bearerToken: [] }],
      summary: 'Write to command stdin',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: "The data was written to the command's stdin.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bytesWritten: Type.Optional(Type.Number()),
                    command: SessionCommandSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '502': { description: '' },
        '504': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          cmdId: Type.String({
            description: 'The unique identifier of the command to write to.',
            examples: ['cmd_abc123'],
          }),
          sessionId: Type.String({
            description: 'The unique identifier of the session containing the command.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            data: Type.Optional(
              Type.String({
                maxLength: 1000000,
                description:
                  'Base64-encoded bytes to write to the command stdin. The request body is limited to 1 MB, so send at most about 700 KB of data per request.',
                examples: ['aGVsbG8K'],
              }),
            ),
            offset: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'The position in the command stdin where `data` starts. Bytes before the total already written are skipped, so a resent request does not write them twice. Fails with 409 if it is past the bytes written so far. Without it, `data` is appended.',
                examples: [0],
              }),
            ),
            close: Type.Optional(
              Type.Boolean({
                description:
                  'If true, closes the command stdin after writing `data`. Use this for commands that wait for end of input.',
                default: false,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/logs',
    describeRoute({
      description:
        'Streams the output of a command in real-time using newline-delimited JSON (ND-JSON). Each entry includes the output data and stream type. Stream types include `stdout`, `stderr`, and `error` (for stream failures). Send `Accept: application/vnd.vercel.sandbox.command-stream+cbor-seq` to receive the raw output bytes as a CBOR Sequence (RFC 8742) instead. Each item is a two-element array `[TYPE, PAYLOAD]`, where `TYPE` is `1` for stdout or `2` for stderr with the raw output as a byte string, or `3` for a stream failure with a `{ code, message }` map.',
      operationId: 'getSessionCommandLogs',
      security: [{ bearerToken: [] }],
      summary: 'Stream command logs',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/vnd.vercel.sandbox.command-stream+cbor-seq': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/x-ndjson': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ data: Type.String(), stream: Type.String() }),
                    Type.Object({
                      data: Type.Object({
                        code: Type.Literal('sandbox_stream_closed'),
                        message: Type.Literal(
                          'Sandbox stream was closed and is not accepting commands.',
                        ),
                      }),
                      stream: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session containing the command.',
            examples: ['sbx_abc123'],
          }),
          cmdId: Type.String({
            description: 'The unique identifier of the command to stream logs for.',
            examples: ['cmd_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/stop',
    describeRoute({
      description:
        'Stops a running session and releases its allocated resources. All running processes within the session will be terminated. This action cannot be undone. A stopped session cannot be restarted.',
      operationId: 'stopSession',
      security: [{ bearerToken: [] }],
      summary: 'Stop a session',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The session was stopped successfully.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ session: SessionSchema }),
                    Type.Object({
                      sandbox: NamedSandboxSchema,
                      session: SessionSchema,
                      snapshot: SnapshotSchema,
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to stop.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/extend-timeout',
    describeRoute({
      description:
        'Extends the maximum execution time of a running session. The session must be active and able to accept commands. The total timeout cannot exceed the maximum allowed limit for your account.',
      operationId: 'extendSessionTimeout',
      security: [{ bearerToken: [] }],
      summary: 'Extend session timeout',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The session timeout was extended successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ session: SessionSchema }))),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to extend the timeout for.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            duration: Type.Number({
              minimum: 1000,
              description:
                'The amount of time in milliseconds to add to the current timeout. Must be at least 1000ms (1 second).',
              examples: [300000],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/network-policy',
    describeRoute({
      description:
        'Replaces the network access policy of a running session. Use this to control which external hosts the session can communicate with. This is a full replacement. Any previously configured network rules will be overwritten.',
      operationId: 'updateSessionNetworkPolicy',
      security: [{ bearerToken: [] }],
      summary: 'Update network policy',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The session network policy was updated successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ session: SessionSchema }))),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to update the network policy for.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              mode: Type.Union(
                [
                  Type.Literal('allow-all'),
                  Type.Literal('deny-all'),
                  Type.Literal('custom'),
                  Type.Literal('default-allow'),
                  Type.Literal('default-deny'),
                ],
                {
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  examples: ['custom'],
                },
              ),
              allowedDomains: Type.Optional(
                Type.Array(
                  Type.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                    examples: [['api.github.com', '*.npmjs.org']],
                  },
                ),
              ),
              allowedCIDRs: Type.Optional(
                Type.Array(
                  Type.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                    examples: [['35.192.0.0/12', '104.16.0.0/12']],
                  },
                ),
              ),
              deniedCIDRs: Type.Optional(
                Type.Array(
                  Type.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                    examples: [['35.192.0.0/12']],
                  },
                ),
              ),
              injectionRules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      domain: Type.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: Type.Record(Type.String(), Type.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: Type.Optional(
                        Type.Object(
                          {
                            path: Type.Optional(
                              Type.Object(
                                {
                                  exact: Type.Optional(
                                    Type.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: Type.Optional(
                                    Type.String({
                                      description: 'Match values that start with the given prefix.',
                                    }),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Match on the request path. Comparison is case-sensitive.',
                                },
                              ),
                            ),
                            method: Type.Optional(
                              Type.Array(Type.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    key: Type.Optional(
                                      Type.Object(
                                        {
                                          exact: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match values that start with the given prefix.',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Matcher for the entry key (header name or query key).',
                                        },
                                      ),
                                    ),
                                    value: Type.Optional(
                                      Type.Object(
                                        {
                                          exact: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match values that start with the given prefix.',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description: 'Matcher for the entry value.',
                                        },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  description:
                                    'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                },
                              ),
                            ),
                            headers: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    key: Type.Optional(
                                      Type.Object(
                                        {
                                          exact: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match values that start with the given prefix.',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Matcher for the entry key (header name or query key).',
                                        },
                                      ),
                                    ),
                                    value: Type.Optional(
                                      Type.Object(
                                        {
                                          exact: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: Type.Optional(
                                            Type.String({
                                              description:
                                                'Match values that start with the given prefix.',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description: 'Matcher for the entry value.',
                                        },
                                      ),
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  description:
                                    'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                          },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    description:
                      'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                  },
                ),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
            },
          ),
          Type.Object(
            {
              allow: Type.Optional(
                Type.Union([
                  Type.Array(Type.String()),
                  Type.Record(
                    Type.String(),
                    Type.Array(
                      Type.Object(
                        {
                          match: Type.Optional(
                            Type.Object(
                              {
                                path: Type.Optional(
                                  Type.Object(
                                    {
                                      exact: Type.Optional(
                                        Type.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: Type.Optional(
                                        Type.String({
                                          description:
                                            'Match values that start with the given prefix.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Match on the request path. Comparison is case-sensitive.',
                                    },
                                  ),
                                ),
                                method: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        key: Type.Optional(
                                          Type.Object(
                                            {
                                              exact: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match values that start with the given prefix.',
                                                }),
                                              ),
                                            },
                                            {
                                              additionalProperties: false,
                                              description:
                                                'Matcher for the entry key (header name or query key).',
                                            },
                                          ),
                                        ),
                                        value: Type.Optional(
                                          Type.Object(
                                            {
                                              exact: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match values that start with the given prefix.',
                                                }),
                                              ),
                                            },
                                            {
                                              additionalProperties: false,
                                              description: 'Matcher for the entry value.',
                                            },
                                          ),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                    {
                                      description:
                                        'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                    },
                                  ),
                                ),
                                headers: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        key: Type.Optional(
                                          Type.Object(
                                            {
                                              exact: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match values that start with the given prefix.',
                                                }),
                                              ),
                                            },
                                            {
                                              additionalProperties: false,
                                              description:
                                                'Matcher for the entry key (header name or query key).',
                                            },
                                          ),
                                        ),
                                        value: Type.Optional(
                                          Type.Object(
                                            {
                                              exact: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Match values that start with the given prefix.',
                                                }),
                                              ),
                                            },
                                            {
                                              additionalProperties: false,
                                              description: 'Matcher for the entry value.',
                                            },
                                          ),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                    {
                                      description:
                                        'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                    },
                                  ),
                                ),
                              },
                              {
                                additionalProperties: false,
                                description:
                                  'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                              },
                            ),
                          ),
                          transform: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  headers: Type.Optional(Type.Record(Type.String(), Type.String())),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: Type.Optional(
                            Type.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: Type.Optional(
                            Type.Object(
                              {
                                statusCode: Type.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: Type.Optional(
                                  Type.Record(Type.String(), Type.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: Type.Optional(
                                  Type.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Value of the `Content-Type` response header. Required when `body` is set.',
                                  }),
                                ),
                              },
                              {
                                additionalProperties: false,
                                description:
                                  'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    {
                      description:
                        'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                    },
                  ),
                ]),
              ),
              subnets: Type.Optional(
                Type.Object(
                  {
                    allow: Type.Optional(Type.Array(Type.String())),
                    deny: Type.Optional(Type.Array(Type.String())),
                  },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/read',
    describeRoute({
      description:
        "Downloads the contents of a file from a session's filesystem. The file content is returned as a binary stream with appropriate Content-Disposition headers for file download.",
      operationId: 'readSessionFile',
      security: [{ bearerToken: [] }],
      summary: 'Read a file',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to read the file from.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            cwd: Type.Optional(
              Type.String({
                description:
                  'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
                examples: ['/home/vercel-sandbox'],
              }),
            ),
            path: Type.String({
              description:
                'The path of the file to read. Can be absolute or relative to the working directory.',
              examples: ['dist/agent-output.md'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/mkdir',
    describeRoute({
      description:
        "Creates a new directory in a session's filesystem. By default, parent directories are created recursively if they don't exist (similar to `mkdir -p`).",
      operationId: 'createSessionDirectory',
      security: [{ bearerToken: [] }],
      summary: 'Create a directory',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The directory was created successfully.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to create the directory in.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            cwd: Type.Optional(
              Type.String({
                description:
                  'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
                examples: ['/home/vercel-sandbox'],
              }),
            ),
            path: Type.String({
              description:
                'The path of the directory to create. Can be absolute or relative to the working directory.',
              examples: ['src/components'],
            }),
            recursive: Type.Optional(
              Type.Boolean({
                description:
                  'If true, creates parent directories as needed (like `mkdir -p`). If false, fails if parent directories do not exist.',
                default: true,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/write',
    describeRoute({
      description:
        "Uploads and extracts files to a session's filesystem. Files must be uploaded as a gzipped tarball (`.tar.gz`) with the `Content-Type` header set to `application/gzip`. The tarball contents are extracted to the session's working directory, or to a custom directory specified via the `x-cwd` header.",
      operationId: 'writeSessionFiles',
      security: [{ bearerToken: [] }],
      summary: 'Write files',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: 'The files were successfully written to the session.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nOne of the provided values in the headers is invalid',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to write files to.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-cwd': Type.Optional(
            Type.String({
              description:
                'The target directory where the tarball contents will be extracted. If not specified, files are extracted to the sandbox home directory.',
              examples: ['/home/vercel-sandbox'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/snapshot',
    describeRoute({
      description:
        "Creates a point-in-time snapshot of a running session's filesystem. Snapshots can be used to quickly restore a session to a previous state or to create new sessions with pre-configured environments. The session must be running and able to accept commands for a snapshot to be created. The session will be terminated after the snapshot is created.",
      operationId: 'createSandboxesSessionsBySessionIdSnapshotV2',
      security: [{ bearerToken: [] }],
      summary: 'Create a snapshot',
      tags: ['sandboxes'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ session: SessionSchema, snapshot: SnapshotSchema }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
        '504': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to snapshot.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            expiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'The number of milliseconds after which the snapshot will expire and be deleted. Use 0 for no expiration.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:name/fork',
    describeRoute({
      description:
        "Forks a named sandbox, creating a new named sandbox from the source's configuration. Resources, timeout, ports, tags, network policy, mounts, Connect network, image, persistence, snapshot settings and — unlike the SDK-side fork — environment variables are copied from the source automatically (`interactive` is not). When the source has a snapshot the fork starts from it; otherwise it starts from the source's runtime/image. Any field provided in the request body overrides the value copied from the source. Forking requires Sandbox Read and Create in the project. The caller must be allowed by any stored source principals policy, which the fork inherits. Private image overrides require registry read access unless the repository is shared with the team. Connect networks must be actively linked to the project.",
      operationId: 'createSandboxesByNameForkV2',
      security: [{ bearerToken: [] }],
      summary: 'Fork a named sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    routes: Type.Array(SandboxPublicRouteSchema),
                    sandbox: NamedSandboxSchema,
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: 'The concurrency limit has been exceeded.' },
        '500': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description: 'Name of the source sandbox to fork.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                'The ID of the project the source sandbox belongs to. Required unless authenticating with an OIDC token.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networkPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mode: Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('custom'),
                        Type.Literal('default-allow'),
                        Type.Literal('default-deny'),
                      ],
                      {
                        description:
                          'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                        examples: ['custom'],
                      },
                    ),
                    allowedDomains: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                        }),
                        {
                          description:
                            'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                          examples: [['api.github.com', '*.npmjs.org']],
                        },
                      ),
                    ),
                    allowedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                          examples: [['35.192.0.0/12', '104.16.0.0/12']],
                        },
                      ),
                    ),
                    deniedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'An IP address range in CIDR notation to block.',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                          examples: [['35.192.0.0/12']],
                        },
                      ),
                    ),
                    injectionRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String({
                              description:
                                'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                            }),
                            headers: Type.Record(Type.String(), Type.String(), {
                              description:
                                'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                            }),
                            match: Type.Optional(
                              Type.Object(
                                {
                                  path: Type.Optional(
                                    Type.Object(
                                      {
                                        exact: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match values that start with the given prefix.',
                                          }),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description:
                                          'Match on the request path. Comparison is case-sensitive.',
                                      },
                                    ),
                                  ),
                                  method: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'HTTP methods to match. Any single match succeeds (OR semantics).',
                                    }),
                                  ),
                                  queryString: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          description:
                            'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
                  },
                ),
                Type.Object(
                  {
                    allow: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String()),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              {
                                match: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Object(
                                          {
                                            exact: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                              }),
                                            ),
                                            startsWith: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match values that start with the given prefix.',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description:
                                              'Match on the request path. Comparison is case-sensitive.',
                                          },
                                        ),
                                      ),
                                      method: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                                        }),
                                      ),
                                      queryString: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                      headers: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                    },
                                  ),
                                ),
                                transform: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                ),
                                forwardURL: Type.Optional(
                                  Type.String({
                                    description:
                                      'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                                  }),
                                ),
                                response: Type.Optional(
                                  Type.Object(
                                    {
                                      statusCode: Type.Integer({
                                        minimum: 200,
                                        maximum: 599,
                                        description: 'HTTP status code returned to the sandbox.',
                                      }),
                                      headers: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                        }),
                                      ),
                                      body: Type.Optional(
                                        Type.String({
                                          description:
                                            'UTF-8 response body. Requires `contentType`.',
                                        }),
                                      ),
                                      contentType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Value of the `Content-Type` response header. Required when `body` is set.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                                    },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          {
                            description:
                              'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                          },
                        ),
                      ]),
                    ),
                    subnets: Type.Optional(
                      Type.Object(
                        {
                          allow: Type.Optional(Type.Array(Type.String())),
                          deny: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ),
            resources: Type.Optional(
              Type.Object(
                {
                  vcpus: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      description:
                        'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                      examples: [2],
                      default: 2,
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Integer({
                      minimum: 2048,
                      description:
                        'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
                      examples: [4096],
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Resources to define the VM' },
              ),
            ),
            ports: Type.Optional(
              Type.Array(
                Type.Integer({
                  minimum: 1024,
                  maximum: 65535,
                  description:
                    'A port number to expose from the sandbox. Must be between 1024 and 65535.',
                }),
                {
                  maxItems: 15,
                  uniqueItems: true,
                  description:
                    'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
                  examples: [[3000, 4000]],
                },
              ),
            ),
            image: Type.Optional(
              Type.String({ maxLength: 255, description: 'Image to use for the sandbox.' }),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 1000,
                description:
                  'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
                examples: [300000],
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
                examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
                default: {},
              }),
            ),
            mounts: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    drive: Type.String({
                      pattern: '^[a-zA-Z0-9_-]+$',
                      maxLength: 64,
                      description: 'Name of the drive to mount. The drive must already exist.',
                    }),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('snapshot'), Type.Literal('read-write')], {
                        description:
                          'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxProperties: 4,
                  description: 'List of drives to mount to the sandbox at the provided path.',
                },
              ),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'The Vercel region in which to create the sandbox.',
                  examples: ['iad1'],
                },
              ),
            ),
            failoverRegions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ]),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  description:
                    'The regions the sandbox falls back to when it cannot be created in `region`.',
                  examples: [['sfo1', 'cle1']],
                },
              ),
            ),
            networkId: Type.Optional(
              Type.String({
                maxLength: 255,
                description:
                  'The Connect network id for the target Secure Compute private network.',
              }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 128,
                description:
                  'Name for the forked sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores). A random name is generated when omitted.',
                examples: ['my-sandbox-fork'],
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to the source sandbox setting.',
              }),
            ),
            snapshotExpiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
                examples: [604800000],
              }),
            ),
            expiryNotificationLeadTime: Type.Optional(
              Type.Integer({
                minimum: 60000,
                maximum: 3600000,
                description:
                  'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. Defaults to the source sandbox setting.',
                examples: [300000],
              }),
            ),
            keepLastSnapshots: Type.Optional(
              Type.Object(
                {
                  count: Type.Integer({
                    minimum: 1,
                    maximum: 10,
                    description: 'Number of most recent snapshots to keep.',
                  }),
                  expiration: Type.Optional(
                    Type.Union([Type.Any(), Type.Integer()], {
                      description:
                        'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                    }),
                  ),
                  deleteEvicted: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to immediately delete evicted snapshots. Defaults to true.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Protect the N most recent snapshots with different expiration/deletion behavior.',
                },
              ),
            ),
            tags: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
                maxProperties: 5,
                description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
                examples: [{ env: 'staging', team: 'platform' }],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/teams/:teamId/members',
    describeRoute({
      description:
        'Invite a user to join the team specified in the URL. The authenticated user needs to be an `OWNER` in order to successfully invoke this endpoint. The user to be invited must be specified by email.',
      operationId: 'inviteUserToTeam',
      security: [{ bearerToken: [] }],
      summary: 'Invite a user',
      tags: ['teams'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvitedTeamMemberSchema)) },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': {
          description:
            'You do not have permission to access this resource.\nThe authenticated user must be a team owner to perform the action',
        },
        '404': { description: '' },
        '410': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            email: Type.String({
              format: 'email',
              description: 'The email address of the user to invite',
              examples: ['john@example.com'],
            }),
            role: Type.Optional(
              Type.Union(
                [
                  Type.Literal('OWNER'),
                  Type.Literal('MEMBER'),
                  Type.Literal('DEVELOPER'),
                  Type.Literal('SECURITY'),
                  Type.Literal('BILLING'),
                  Type.Literal('VIEWER'),
                  Type.Literal('VIEWER_FOR_PLUS'),
                  Type.Literal('CONTRIBUTOR'),
                ],
                {
                  description: 'The role of the user to invite',
                  examples: ['VIEWER'],
                  default: 'VIEWER',
                },
              ),
            ),
            projects: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    projectId: Type.String({
                      maxLength: 64,
                      description: 'The ID of the project.',
                      examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
                    }),
                    role: Type.Union(
                      [
                        Type.Literal('ADMIN'),
                        Type.Literal('PROJECT_VIEWER'),
                        Type.Literal('PROJECT_DEVELOPER'),
                        Type.Literal('PROJECT_GUEST'),
                      ],
                      {
                        description: 'Sets the project roles for the invited user',
                        examples: ['ADMIN'],
                      },
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    describeRoute({
      description: 'Get information for the Team specified by the `teamId` parameter.',
      operationId: 'getTeam',
      security: [{ bearerToken: [] }],
      summary: 'Get a Team',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'The requested team',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': {
          description:
            'You do not have permission to access this resource.\nNot authorized to access the team.',
        },
        '404': { description: 'Team was not found.' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    describeRoute({
      description:
        'Update the information of a Team specified by the `teamId` parameter. The request body should contain the information that will be updated on the Team.',
      operationId: 'patchTeam',
      security: [{ bearerToken: [] }],
      summary: 'Update a Team',
      tags: ['teams'],
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TeamSchema)) } },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': { description: '' },
        '403': {
          description:
            'You do not have permission to access this resource.\nNot authorized to update the team. Must be an OWNER.',
        },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '428': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            avatar: Type.Optional(
              Type.Union([
                Type.String({
                  pattern: '^[0-9a-f]+$',
                  maxLength: 40,
                  description:
                    'The hash value of an uploaded image, or `null` to clear the avatar.',
                }),
                Type.Null(),
              ]),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 140,
                description:
                  'A short text that describes the team. Set to an empty string to clear the description. Omit to keep the current description.',
                examples: ['Our mission is to make cloud computing accessible to everyone'],
              }),
            ),
            emailDomain: Type.Optional(
              Type.Union([Type.String({ examples: ['example.com'] }), Type.Null()]),
            ),
            name: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'The name of the team.',
                examples: ['My Team'],
              }),
            ),
            previewDeploymentSuffix: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Suffix that will be used for all preview deployments.',
                  examples: ['example.dev'],
                }),
                Type.Null(),
              ]),
            ),
            regenerateInviteCode: Type.Optional(
              Type.Boolean({
                description: 'Create a new invite code and replace the current one.',
                examples: [true],
              }),
            ),
            saml: Type.Optional(
              Type.Object(
                {
                  enforced: Type.Optional(
                    Type.Boolean({
                      description: 'Require that members of the team use SAML Single Sign-On.',
                      examples: [true],
                    }),
                  ),
                  roles: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Union([
                          Type.Literal('OWNER'),
                          Type.Literal('MEMBER'),
                          Type.Literal('DEVELOPER'),
                          Type.Literal('SECURITY'),
                          Type.Literal('BILLING'),
                          Type.Literal('VIEWER'),
                          Type.Literal('VIEWER_FOR_PLUS'),
                          Type.Literal('CONTRIBUTOR'),
                        ]),
                        Type.Object(
                          { accessGroupId: Type.String({ pattern: '^ag_[A-z0-9_ -]+$' }) },
                          { additionalProperties: false },
                        ),
                      ]),
                      { description: 'Directory groups to role or access group mappings.' },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            slug: Type.Optional(
              Type.String({ description: 'A new slug for the team.', examples: ['my-team'] }),
            ),
            enablePreviewFeedback: Type.Optional(
              Type.String({
                description: 'Enable preview toolbar: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            enableProductionFeedback: Type.Optional(
              Type.String({
                description: 'Enable production toolbar: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            sensitiveEnvironmentVariablePolicy: Type.Optional(
              Type.String({
                description: 'Sensitive environment variable policy: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            disjunctiveProductionSecretPolicy: Type.Optional(
              Type.String({
                description:
                  'Require production secrets to be in their own environment group: one of on, off or default.',
                examples: ['on'],
              }),
            ),
            remoteCaching: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Optional(
                    Type.Boolean({
                      description: 'Enable or disable remote caching for the team.',
                      examples: [true],
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Whether or not remote caching is enabled for the team',
                },
              ),
            ),
            hideIpAddresses: Type.Optional(
              Type.Boolean({
                description: 'Display or hide IP addresses in Monitoring queries.',
                examples: [false],
              }),
            ),
            hideIpAddressesInLogDrains: Type.Optional(
              Type.Boolean({
                description: 'Display or hide IP addresses in Log Drains.',
                examples: [false],
              }),
            ),
            dpAccessRequestsMode: Type.Optional(
              Type.Union(
                [Type.Literal('all'), Type.Literal('none'), Type.Literal('email-domain')],
                {
                  description: 'Controls who can request access to protected deployments.',
                  examples: ['none'],
                },
              ),
            ),
            requireVerifiedCommits: Type.Optional(
              Type.Boolean({
                description:
                  'When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created.',
                examples: [true],
              }),
            ),
            disableRepositoryDispatchEvents: Type.Optional(
              Type.Boolean({
                description:
                  'Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting.',
                examples: [false],
              }),
            ),
            defaultDeploymentProtection: Type.Optional(
              Type.Object(
                {
                  passwordProtection: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          deploymentType: Type.Union(
                            [
                              Type.Literal('all'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('all_except_custom_domains'),
                            ],
                            {
                              description:
                                'Specify if the password will apply to every Deployment Target or just Preview',
                            },
                          ),
                          password: Type.Optional(
                            Type.Union([
                              Type.String({
                                maxLength: 72,
                                description:
                                  'The password that will be used to protect Project Deployments',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'Allows to protect project deployments with a password',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  ssoProtection: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          deploymentType: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('preview'),
                                Type.Literal('prod_deployment_urls_and_all_previews'),
                                Type.Literal('all_except_custom_domains'),
                              ],
                              {
                                description:
                                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                                default: 'preview',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description:
                            'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Default deployment protection settings for new projects.',
                },
              ),
            ),
            defaultPassport: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    connectorId: Type.String(),
                    deploymentType: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('all'),
                          Type.Literal('preview'),
                          Type.Literal('prod_deployment_urls_and_all_previews'),
                          Type.Literal('all_except_custom_domains'),
                        ],
                        { default: 'all' },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Default Passport configuration for new projects.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            defaultExpirationSettings: Type.Optional(
              Type.Object(
                {
                  expiration: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('3y'),
                        Type.Literal('2y'),
                        Type.Literal('1y'),
                        Type.Literal('6m'),
                        Type.Literal('3m'),
                        Type.Literal('2m'),
                        Type.Literal('1m'),
                        Type.Literal('2w'),
                        Type.Literal('1w'),
                        Type.Literal('1d'),
                        Type.Literal('unlimited'),
                      ],
                      {
                        description: 'The time period to keep non-production deployments for',
                        examples: ['1y'],
                      },
                    ),
                  ),
                  expirationProduction: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('3y'),
                        Type.Literal('2y'),
                        Type.Literal('1y'),
                        Type.Literal('6m'),
                        Type.Literal('3m'),
                        Type.Literal('2m'),
                        Type.Literal('1m'),
                        Type.Literal('2w'),
                        Type.Literal('1w'),
                        Type.Literal('1d'),
                        Type.Literal('unlimited'),
                      ],
                      {
                        description: 'The time period to keep production deployments for',
                        examples: ['1y'],
                      },
                    ),
                  ),
                  expirationCanceled: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('1y'),
                        Type.Literal('6m'),
                        Type.Literal('3m'),
                        Type.Literal('2m'),
                        Type.Literal('1m'),
                        Type.Literal('2w'),
                        Type.Literal('1w'),
                        Type.Literal('1d'),
                        Type.Literal('unlimited'),
                      ],
                      {
                        description: 'The time period to keep canceled deployments for',
                        examples: ['1y'],
                      },
                    ),
                  ),
                  expirationErrored: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('1y'),
                        Type.Literal('6m'),
                        Type.Literal('3m'),
                        Type.Literal('2m'),
                        Type.Literal('1m'),
                        Type.Literal('2w'),
                        Type.Literal('1w'),
                        Type.Literal('1d'),
                        Type.Literal('unlimited'),
                      ],
                      {
                        description: 'The time period to keep errored deployments for',
                        examples: ['1y'],
                      },
                    ),
                  ),
                  keepCurrentRetention: Type.Optional(
                    Type.Boolean({
                      description:
                        'When true, opts a Pro team out of the upcoming deployment-storage retention reduce. Does not change expiration settings. Unmetered teams also require acknowledgeStorageBilling.',
                    }),
                  ),
                  acknowledgeStorageBilling: Type.Optional(
                    Type.Boolean({
                      description:
                        'Required with keepCurrentRetention for unmetered Pro teams; acknowledges that keeping current retention will incur storage billing on a later date.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            deploymentPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    gitSources: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              enabled: Type.Boolean(),
                              environments: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('system'),
                                      target: Type.Union([
                                        Type.Literal('production'),
                                        Type.Literal('preview'),
                                      ]),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    { type: Type.Literal('custom'), environmentId: Type.String() },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              sources: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      provider: Type.Union([
                                        Type.Literal('github'),
                                        Type.Literal('bitbucket'),
                                      ]),
                                      org: Type.String(),
                                      repo: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      provider: Type.Literal('gitlab'),
                                      namespace: Type.String(),
                                      project: Type.Optional(Type.String()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.String(),
                      ]),
                    ),
                    deploymentSources: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object(
                            {
                              enabled: Type.Boolean(),
                              environments: Type.Array(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('system'),
                                      target: Type.Union([
                                        Type.Literal('production'),
                                        Type.Literal('preview'),
                                      ]),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    { type: Type.Literal('custom'), environmentId: Type.String() },
                                    { additionalProperties: false },
                                  ),
                                ]),
                              ),
                              sources: Type.Array(
                                Type.Union([
                                  Type.Literal('git'),
                                  Type.Literal('cli'),
                                  Type.Literal('rest-api'),
                                  Type.Literal('deploy-hook'),
                                  Type.Literal('integration'),
                                  Type.Literal('v0'),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        Type.String(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Composable deployment-time policy. Each rule type holds a list of rules, one per environment scope.',
                  },
                ),
                Type.String(),
              ]),
            ),
            strictDeploymentProtectionSettings: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean({
                    description: 'Enable or disable strict deployment protection settings.',
                    examples: [true],
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'When enabled, deployment protection settings require stricter permissions (owner-only).',
                },
              ),
            ),
            strictShareableLinks: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean({
                    description:
                      'Enable or disable requiring Owner role to create shareable links.',
                    examples: [true],
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'When enabled, creating shareable links requires Owner role.',
                },
              ),
            ),
            strictPasswordProtectionSettings: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean({
                    description:
                      'Enable or disable requiring Owner role to change project password protection.',
                    examples: [true],
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'When enabled, adding, changing, or removing project password protection requires Owner role.',
                },
              ),
            ),
            strictConnectors: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Boolean({
                    description: 'Enable or disable requiring Owner role to manage connectors.',
                    examples: [true],
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'When enabled, creating and managing connectors requires Owner role.',
                },
              ),
            ),
            nsnbConfig: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    preference: Type.Union(
                      [
                        Type.Literal('auto-approval'),
                        Type.Literal('manual-approval'),
                        Type.Literal('block'),
                      ],
                      { description: 'The NSNB preference for the team.' },
                    ),
                  },
                  { additionalProperties: false, description: 'NSNB configuration for the team.' },
                ),
                Type.String(),
              ]),
            ),
            defaultProjectJobs: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    lint: Type.Optional(
                      Type.Object(
                        { targets: Type.Array(Type.String()) },
                        { additionalProperties: false },
                      ),
                    ),
                    typecheck: Type.Optional(
                      Type.Object(
                        { targets: Type.Array(Type.String()) },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Default job configuration applied to new projects created in this team.',
                  },
                ),
                Type.String(),
              ]),
            ),
            resourceConfig: Type.Optional(
              Type.Object(
                {
                  buildMachine: Type.Optional(
                    Type.Object(
                      {
                        default: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('basic'),
                              Type.Literal('enhanced'),
                              Type.Literal('turbo'),
                              Type.Literal('standard'),
                              Type.Literal('elastic'),
                            ],
                            {
                              description:
                                'Default build machine type for new builds: standard, enhanced, turbo, or elastic.',
                              examples: ['standard'],
                            },
                          ),
                        ),
                      },
                      { additionalProperties: false, description: 'Build machine configuration.' },
                    ),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Resource configuration for the team.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    describeRoute({
      description:
        'Get a paginated list of all the Teams the authenticated User is a member of. An app-principal token needs `read:team` and lists only the team it is bound to.',
      operationId: 'getTeams',
      security: [{ bearerToken: [] }],
      summary: 'List all teams',
      tags: ['teams'],
      responses: {
        '200': {
          description: 'A paginated list of teams.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ pagination: PaginationSchema, teams: Type.Array(TeamSchema) }),
                    Type.Object(
                      {
                        pagination: PaginationSchema,
                        teams: Type.Array(Type.Union([TeamSchema, TeamLimitedSchema])),
                      },
                      { description: 'A paginated list of teams.' },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
  .post(
    '/v2/files',
    describeRoute({
      description:
        "Before you create a deployment you need to upload the required files for that deployment. To do it, you need to first upload each file to this endpoint. Once that's completed, you can create a new deployment with the uploaded files. The file content must be placed inside the body of the request. In the case of a successful response you'll receive a status code 200 with an empty body.",
      operationId: 'uploadFile',
      security: [{ bearerToken: [] }],
      summary: 'Upload Deployment Files',
      tags: ['deployments'],
      responses: {
        '200': {
          description: 'File already uploaded\nFile successfully uploaded',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      urls: Type.Array(Type.String(), {
                        description: 'Array of URLs where the file was updated',
                        examples: [['example-upload.aws.com']],
                      }),
                    }),
                    Type.Object({}),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the headers is invalid\nDigest is not valid\nFile size is not valid',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '426': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-length': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'x-vercel-digest': Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'The file SHA1 used to check the integrity',
            }),
          ),
          'x-now-digest': Type.Optional(
            Type.String({
              maxLength: 40,
              description: 'The file SHA1 used to check the integrity',
              deprecated: true,
            }),
          ),
          'x-now-size': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/v2/user',
    describeRoute({
      description: 'Retrieves information related to the currently authenticated User.',
      operationId: 'getAuthUser',
      security: [{ bearerToken: [] }],
      summary: 'Get the User',
      tags: ['user'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { user: Type.Union([AuthUserSchema, AuthUserLimitedSchema]) },
                    { description: 'Successful response.' },
                  ),
                ),
              ),
            },
          },
        },
        '302': { description: '' },
        '400': { description: '' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/',
    describeRoute({
      description:
        'GET /v2/ Docker Registry v2 version check. Returns a 401 challenge when no credentials are provided, prompting the Docker client to send auth. With valid credentials, returns 200 so the client can proceed.',
      operationId: 'getRoot',
      security: [],
      summary: 'Check registry API version support',
      tags: ['vcr'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': { description: '' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    describeRoute({
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Fetch a blob by digest.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
      security: [],
      summary: 'Download a blob',
      tags: ['vcr'],
      responses: {
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '416': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          digest: Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Content-addressable digest (algorithm:hex).',
            examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    describeRoute({
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Blob deletion is intentionally not supported. Matches the behaviour of most public registries.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
      security: [],
      summary: 'Delete a blob',
      tags: ['vcr'],
      responses: {
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '405': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          digest: Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Content-addressable digest (algorithm:hex).',
            examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    describeRoute({
      description:
        'HEAD /v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest Check whether a blob exists. Used by the Docker client before pushing a layer to avoid re-uploading content that already exists.',
      operationId: 'headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest',
      security: [],
      summary: 'Check if a blob exists',
      tags: ['vcr'],
      responses: {
        '200': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          digest: Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Content-addressable digest (algorithm:hex).',
            examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    describeRoute({
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Query the status of an in-progress blob upload. Used by clients to resume a partial upload after an interruption.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
      security: [],
      summary: 'Get blob upload status',
      tags: ['vcr'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          uuid: Type.String({
            pattern: '^[a-f0-9]{40}$',
            maxLength: 40,
            description: 'Blob upload session identifier.',
            examples: ['0123456789abcdef0123456789abcdef01234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    describeRoute({
      description:
        'PUT /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid?digest=<digest> Complete the blob upload. This may include a final chunk of data in the request body (monolithic upload) or just finalize a previous chunked upload.',
      operationId: 'replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
      security: [],
      summary: 'Complete a blob upload',
      tags: ['vcr'],
      responses: {
        '201': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '408': { description: '' },
        '410': { description: '' },
        '413': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          uuid: Type.String({
            pattern: '^[a-f0-9]{40}$',
            maxLength: 40,
            description: 'Blob upload session identifier.',
            examples: ['0123456789abcdef0123456789abcdef01234567'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          digest: Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Content-addressable digest (algorithm:hex).',
            examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    describeRoute({
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Cancel an in-flight blob upload. Aborts the underlying S3 multipart upload (if one was started) and discards the session.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
      security: [],
      summary: 'Cancel a blob upload',
      tags: ['vcr'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          uuid: Type.String({
            pattern: '^[a-f0-9]{40}$',
            maxLength: 40,
            description: 'Blob upload session identifier.',
            examples: ['0123456789abcdef0123456789abcdef01234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    describeRoute({
      description:
        'PATCH /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid Upload a chunk of blob data. The request body is streamed directly to S3 as a multipart upload part while hashing incrementally. The client may call this multiple times for chunked uploads.',
      operationId: 'updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuid',
      security: [],
      summary: 'Upload a blob chunk',
      tags: ['vcr'],
      responses: {
        '202': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '408': { description: '' },
        '410': { description: '' },
        '413': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          uuid: Type.String({
            pattern: '^[a-f0-9]{40}$',
            maxLength: 40,
            description: 'Blob upload session identifier.',
            examples: ['0123456789abcdef0123456789abcdef01234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/',
    describeRoute({
      description:
        'POST /v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/[?mount=<digest>&from=<repo>] Initiate a blob upload. Returns a UUID in the Location header that the client uses for subsequent PATCH (chunk) and PUT (complete) requests.',
      operationId: 'createByTeamSlugByProjectSlugByRepositoryNameBlobsUploads',
      security: [],
      summary: 'Start a blob upload',
      tags: ['vcr'],
      responses: {
        '202': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mount: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
              maxLength: 255,
              description: 'Digest of the blob to mount from another repository.',
            }),
          ),
          from: Type.Optional(
            Type.String({
              pattern:
                '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?\\\\/[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?\\\\/[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
              maxLength: 255,
              description: 'Source repository to mount the blob from.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    describeRoute({
      description:
        'GET /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Fetch a manifest by tag or digest.',
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
      security: [],
      summary: 'Pull an image manifest',
      tags: ['vcr'],
      responses: {
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          reference: Type.String({
            pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
            maxLength: 255,
            description: 'Manifest reference: a tag or digest.',
            examples: ['latest'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    describeRoute({
      description:
        'PUT /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Upload an image manifest. The digest is computed from the body and returned in the Docker-Content-Digest header.',
      operationId: 'replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
      security: [],
      summary: 'Push an image manifest',
      tags: ['vcr'],
      responses: {
        '201': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '413': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          reference: Type.String({
            pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
            maxLength: 255,
            description: 'Manifest reference: a tag or digest.',
            examples: ['latest'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    describeRoute({
      description:
        'DELETE /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Reference must be a digest.',
      operationId: 'deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
      security: [],
      summary: 'Delete an image manifest',
      tags: ['vcr'],
      responses: {
        '202': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          reference: Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Content-addressable digest (algorithm:hex).',
            examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    describeRoute({
      description:
        'HEAD /v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference Check whether a manifest exists. Used by Docker client during push to determine if a manifest (or config blob referenced by digest) is already present.',
      operationId: 'headByTeamSlugByProjectSlugByRepositoryNameManifestsByReference',
      security: [],
      summary: 'Check if a manifest exists',
      tags: ['vcr'],
      responses: {
        '200': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
          reference: Type.String({
            pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
            maxLength: 255,
            description: 'Manifest reference: a tag or digest.',
            examples: ['latest'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/tags/list',
    describeRoute({
      description:
        "GET /v2/:teamSlug/:projectSlug/:repositoryName/tags/list List the tags in a repository. The `last` parameter accepts the opaque cursor from a previous response's `Link` header. Unparseable cursors return HTTP 400 with code `invalid_cursor`.",
      operationId: 'getByTeamSlugByProjectSlugByRepositoryNameTagsList',
      security: [],
      summary: 'List image tags',
      tags: ['vcr'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ name: Type.String(), tags: Type.Array(Type.String()) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          teamSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository team slug component.',
            examples: ['team-slug'],
          }),
          projectSlug: Type.String({
            pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
            maxLength: 255,
            description: 'Single Docker repository project slug component.',
            examples: ['project-slug'],
          }),
          repositoryName: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          n: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          last: Type.Optional(
            Type.String({
              maxLength: 1024,
              description: 'Opaque pagination cursor returned by a previous list response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vercel-ci/invocations',
    describeRoute({
      description: 'List Invocations',
      operationId: 'listVercelCiInvocations',
      security: [{ bearerToken: [] }],
      summary:
        'List invocations for a team, optionally filtered by repository and invocation metadata',
      tags: ['vercel-ci'],
      responses: {
        '200': {
          description: 'Successfully listed invocations.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    invocations: Type.Array(
                      Type.Object({
                        invocationId: Type.String(),
                        attempt: Type.Number(),
                        teamId: Type.String(),
                        source: Type.Union([
                          Type.Object({ type: Type.Literal('vercel-ci') }),
                          Type.Object({
                            type: Type.Literal('vercel-native-checks'),
                            deploymentId: Type.String(),
                            projectId: Type.String(),
                            deploymentTargetSlug: Type.String(),
                          }),
                        ]),
                        createdAt: Type.Number(),
                        repositoryKey: Type.String(),
                        ref: Type.String(),
                        commitSha: Type.String(),
                        skipped: Type.Optional(Type.Object({ reason: Type.String() })),
                        bootstrappingStarted: Type.Optional(
                          Type.Object({ startedAt: Type.Number() }),
                        ),
                        bootstrappingFailed: Type.Optional(Type.Object({ reason: Type.String() })),
                        sandboxSnapshotted: Type.Optional(
                          Type.Object({
                            sandboxSnapshotId: Type.String(),
                            workingDirectory: Type.String(),
                            snapshottedAt: Type.Optional(Type.Number()),
                          }),
                        ),
                        sandboxNamed: Type.Optional(
                          Type.Object({
                            sandboxName: Type.String(),
                            workingDirectory: Type.String(),
                            readyAt: Type.Optional(Type.Number()),
                          }),
                        ),
                        jobDefinitionsCreated: Type.Optional(
                          Type.Object({
                            names: Type.Array(Type.String()),
                            source: Type.Optional(
                              Type.Union([
                                Type.Literal('turbo-json'),
                                Type.Literal('vercel-ci-config'),
                                Type.Literal('project-settings'),
                              ]),
                            ),
                            scheduledAt: Type.Optional(Type.Number()),
                          }),
                        ),
                        completed: Type.Optional(
                          Type.Object({
                            completedAt: Type.Number(),
                            conclusion: Type.Optional(
                              Type.Union([
                                Type.Literal('succeeded'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                              ]),
                            ),
                          }),
                        ),
                        setupConclusion: Type.Optional(
                          Type.Object(
                            {
                              result: Type.Union([
                                Type.Literal('succeeded'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                              ]),
                            },
                            {
                              description:
                                'The terminal setup result. Omitted while invocation setup is still running.',
                            },
                          ),
                        ),
                        runConclusion: Type.Optional(
                          Type.Object(
                            {
                              result: Type.Union([
                                Type.Literal('succeeded'),
                                Type.Literal('failed'),
                                Type.Literal('skipped'),
                              ]),
                            },
                            {
                              description:
                                'The aggregate outcome of every job in the invocation. Omitted while jobs are still running. Any failed job → "failed"; any (non-cascade) skipped job → "skipped"; else "succeeded". Present on completed invocations written after the field shipped; absent on older rows.',
                            },
                          ),
                        ),
                        status: Type.Union([
                          Type.Literal('new'),
                          Type.Literal('awaiting_admission'),
                          Type.Literal('awaiting_approval'),
                          Type.Literal('skipped'),
                          Type.Literal('bootstrapping'),
                          Type.Literal('bootstrapping_failed'),
                          Type.Literal('snapshotted'),
                          Type.Literal('sandbox_named'),
                          Type.Literal('jobs_on_hive_clone_dispatched'),
                          Type.Literal('jobs_on_hive_dispatched'),
                          Type.Literal('jobs_on_hive_completed'),
                          Type.Literal('jobs_on_hive_failed'),
                          Type.Literal('awaiting_jobs'),
                          Type.Literal('completed'),
                        ]),
                      }),
                    ),
                    repositories: Type.Object(
                      {},
                      {
                        patternProperties: {
                          '^(.*)$': Type.Object({ owner: Type.String(), name: Type.String() }),
                        },
                      },
                    ),
                    pagination: Type.Object({ nextCursor: Type.Optional(Type.String()) }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: '' },
        '410': { description: '' },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      code: Type.String(),
                      name: Type.String(),
                      message: Type.String(),
                      limit: Type.Number(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Optional(
            Type.Union(
              [
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('bitbucket'),
                Type.Literal('vercel'),
                Type.Literal('cursor-origin'),
              ],
              { description: 'Repository provider (e.g., \\"github\\").' },
            ),
          ),
          repository: Type.Optional(
            Type.String({ description: 'Repository slug (e.g., \\"vercel/next.js\\").' }),
          ),
          branchName: Type.Optional(
            Type.String({ description: 'Branch name (e.g., \\"main\\").' }),
          ),
          snapshot: Type.Optional(Type.String({ description: 'Snapshot/commit hash.' })),
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('new'),
                Type.Literal('awaiting_admission'),
                Type.Literal('awaiting_approval'),
                Type.Literal('skipped'),
                Type.Literal('bootstrapping'),
                Type.Literal('bootstrapping_failed'),
                Type.Literal('snapshotted'),
                Type.Literal('sandbox_named'),
                Type.Literal('jobs_on_hive_clone_dispatched'),
                Type.Literal('jobs_on_hive_dispatched'),
                Type.Literal('jobs_on_hive_completed'),
                Type.Literal('jobs_on_hive_failed'),
                Type.Literal('awaiting_jobs'),
                Type.Literal('completed'),
              ]),
              { minItems: 1 },
            ),
          ),
          conclusion: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('succeeded'),
                Type.Literal('failed'),
                Type.Literal('skipped'),
              ]),
              { minItems: 1 },
            ),
          ),
          source: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('vercel-ci'), Type.Literal('vercel-native-checks')]),
              { minItems: 1 },
            ),
          ),
          authorGitHubId: Type.Optional(Type.String()),
          author: Type.Optional(Type.String({ description: 'GitHub author login.' })),
          createdAfter: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdBefore: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Pagination cursor from a previous response.' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vercel-ci/branches',
    describeRoute({
      description: 'List branches',
      operationId: 'listVercelCiBranches',
      security: [{ bearerToken: [] }],
      summary: 'List Vercel CI branch suggestions for a team',
      tags: ['vercel-ci'],
      responses: {
        '200': {
          description: 'Successfully listed Vercel CI branch suggestions.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    branches: Type.Array(
                      Type.Object({ name: Type.String(), count: Type.Number() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: '' },
        '410': { description: '' },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      code: Type.String(),
                      name: Type.String(),
                      message: Type.String(),
                      limit: Type.Number(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String({ maxLength: 100 })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    describeRoute({
      description:
        'Retrieves all Aliases for the Deployment with the given ID. The authenticated user or team must own the deployment.',
      operationId: 'listDeploymentAliases',
      security: [{ bearerToken: [] }],
      summary: 'List Deployment Aliases',
      tags: ['aliases'],
      responses: {
        '200': {
          description: 'The list of aliases assigned to the deployment',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    aliases: Type.Array(
                      Type.Object(
                        {
                          alias: Type.String({
                            description:
                              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                            examples: ['my-alias.vercel.app'],
                          }),
                          created: Type.String({
                            format: 'date-time',
                            description: 'The date when the alias was created',
                            examples: ['2017-04-26T23:00:34.232Z'],
                          }),
                          protectionBypass: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Union([
                                Type.Object(
                                  {
                                    createdAt: Type.Number(),
                                    createdBy: Type.String(),
                                    expires: Type.Optional(Type.Number()),
                                    scope: Type.Literal('shareable-link'),
                                  },
                                  { description: 'The protection bypass for the alias' },
                                ),
                                Type.Object(
                                  {
                                    access: Type.Union([
                                      Type.Literal('granted'),
                                      Type.Literal('requested'),
                                    ]),
                                    createdAt: Type.Number(),
                                    lastUpdatedAt: Type.Number(),
                                    lastUpdatedBy: Type.String(),
                                    scope: Type.Literal('user'),
                                  },
                                  { description: 'The protection bypass for the alias' },
                                ),
                                Type.Object(
                                  {
                                    createdAt: Type.Number(),
                                    createdBy: Type.String(),
                                    scope: Type.Literal('alias-protection-override'),
                                  },
                                  { description: 'The protection bypass for the alias' },
                                ),
                                Type.Object(
                                  {
                                    createdAt: Type.Number(),
                                    lastUpdatedAt: Type.Number(),
                                    lastUpdatedBy: Type.String(),
                                    scope: Type.Literal('email_invite'),
                                  },
                                  { description: 'The protection bypass for the alias' },
                                ),
                              ]),
                              { description: 'The protection bypass for the alias' },
                            ),
                          ),
                          redirect: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Target destination domain for redirect when the alias is a redirect',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          uid: Type.String({
                            description: 'The unique identifier of the alias',
                            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                          }),
                        },
                        { description: 'A list of the aliases assigned to the deployment' },
                      ),
                      { description: 'A list of the aliases assigned to the deployment' },
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    describeRoute({
      description:
        'Creates a new alias for the deployment resolved from the given deployment or alias ID or URL. The authenticated user or team must own this deployment. If the desired alias is already assigned to another deployment, then it will be removed from the old deployment and assigned to the new one.',
      operationId: 'assignAlias',
      security: [{ bearerToken: [] }],
      summary: 'Assign an Alias',
      tags: ['aliases'],
      responses: {
        '200': {
          description: 'The alias was successfully assigned to the deployment',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    alias: Type.String({
                      description: 'The assigned alias name',
                      examples: ['my-alias.vercel.app'],
                    }),
                    created: Type.String({
                      format: 'date-time',
                      description: 'The date when the alias was created',
                      examples: ['2017-04-26T23:00:34.232Z'],
                    }),
                    oldDeploymentId: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The unique identifier of the previously aliased deployment, only received when the alias was used before',
                          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    uid: Type.String({
                      description: 'The unique identifier of the alias',
                      examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe cert for the provided alias is not ready\nThe deployment is not READY and can not be aliased\nThe supplied alias is invalid',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nIf no .vercel.app alias exists then we fail (nothing to mirror)',
        },
        '404': {
          description: 'The domain used for the alias was not found\nThe deployment was not found',
        },
        '409': {
          description:
            'The provided alias is already assigned to the given deployment\nThe domain is not allowed to be used',
        },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String()], {
            description: 'The deployment or alias ID or URL to assign from',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          alias: Type.Optional(
            Type.String({
              description: 'The alias we want to assign to the deployment defined in the URL',
              examples: ['my-alias.vercel.app'],
            }),
          ),
          redirect: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/aliases/:aliasId',
    describeRoute({
      description: 'Delete an Alias with the specified ID.',
      operationId: 'deleteAlias',
      security: [{ bearerToken: [] }],
      summary: 'Delete an Alias',
      tags: ['aliases'],
      responses: {
        '200': {
          description: 'The alias was successfully removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Literal('SUCCESS') })),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The alias was not found' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aliasId: Type.Union([Type.String()], {
            description: 'The ID or alias that will be removed',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
