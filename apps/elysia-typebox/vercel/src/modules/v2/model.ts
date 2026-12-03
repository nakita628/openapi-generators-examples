import { t, type UnwrapSchema } from 'elysia'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  DriveSchema,
  FlagSchema,
  MarketplaceFlagSchema,
  NamedSandboxSchema,
  PaginationSchema,
  SandboxPublicRouteSchema,
  SessionSchema,
  SessionCommandSchema,
  SnapshotSchema,
  TeamSchema,
  TeamLimitedSchema,
} from '../../components/schemas'

export const V2Model = {
  listProjectChecksParams: t.Object({ projectIdOrName: t.String() }),
  listProjectChecksQuery: t.Object({
    blocks: t.Optional(
      t.UnionEnum(
        ['build-start', 'deployment-start', 'deployment-alias', 'deployment-promotion', 'none'],
        { default: undefined },
      ),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listProjectChecksResponse200: t.Object({
    availableNativeChecks: t.Array(t.String()),
    checks: t.Array(
      t.Object({
        blocks: t.UnionEnum(
          ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
          { default: undefined },
        ),
        createdAt: t.Number(),
        deletedAt: t.Optional(t.Number()),
        id: t.String(),
        isRerequestable: t.Union([t.Literal(false), t.Literal(true)]),
        name: t.String(),
        ownerId: t.String(),
        projectId: t.String(),
        requires: t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        source: t.Union([
          t.Object({
            externalResourceId: t.Optional(t.String()),
            integrationConfigurationId: t.String(),
            integrationId: t.String(),
            kind: t.Literal('integration'),
            resourceId: t.Optional(t.String()),
          }),
          t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
          t.Object({
            externalCheckName: t.String(),
            kind: t.Literal('git-provider'),
            provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
          }),
        ]),
        sourceIntegrationConfigurationId: t.Optional(t.String()),
        sourceKind: t.UnionEnum(
          [
            'git-provider',
            'integration',
            'vercel',
            'webhook',
            'integration',
            'webhook',
            'git-provider',
          ],
          { default: undefined },
        ),
        targets: t.Array(t.String()),
        timeout: t.Number(),
        updatedAt: t.Number(),
      }),
    ),
  }),
  createProjectCheckParams: t.Object({ projectIdOrName: t.String() }),
  createProjectCheckQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createProjectCheckBody: t.Object({
    name: t.String(),
    isRerequestable: t.Optional(
      t.Boolean({
        description:
          'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
      }),
    ),
    requires: t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: 'deployment-url' }),
    targets: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". If omitted, defaults to ["production"]. "all" cannot be combined with other targets.',
      }),
    ),
    blocks: t.Optional(
      t.UnionEnum(
        ['build-start', 'deployment-start', 'deployment-alias', 'deployment-promotion', 'none'],
        { default: 'deployment-alias' },
      ),
    ),
    source: t.Optional(
      t.Union([
        t.Object(
          {
            kind: t.Optional(t.String({ default: 'integration' })),
            integrationId: t.Optional(t.String()),
            integrationConfigurationId: t.Optional(t.String()),
            resourceId: t.Optional(t.String()),
            externalResourceId: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        t.Object({ kind: t.String(), webhookId: t.Optional(t.String()) }),
        t.Object({
          kind: t.String({
            description:
              'Imports Git provider check results, such as GitHub check runs or commit statuses, as Deployment Checks.',
          }),
          externalCheckName: t.String({
            description:
              'The Git provider check name or context to match, for example a GitHub Actions job name.',
          }),
          provider: t.Literal('github'),
        }),
      ]),
    ),
    timeout: t.Optional(t.Number({ default: 300 })),
  }),
  createProjectCheckResponse200: t.Object({
    blocks: t.UnionEnum(
      ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
      { default: undefined },
    ),
    createdAt: t.Number(),
    deletedAt: t.Optional(t.Number()),
    id: t.String(),
    isRerequestable: t.Union([t.Literal(false), t.Literal(true)]),
    name: t.String(),
    ownerId: t.String(),
    projectId: t.String(),
    requires: t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
    source: t.Union([
      t.Object({
        externalResourceId: t.Optional(t.String()),
        integrationConfigurationId: t.String(),
        integrationId: t.String(),
        kind: t.Literal('integration'),
        resourceId: t.Optional(t.String()),
      }),
      t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
      t.Object({
        externalCheckName: t.String(),
        kind: t.Literal('git-provider'),
        provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
      }),
    ]),
    sourceIntegrationConfigurationId: t.Optional(t.String()),
    sourceKind: t.UnionEnum(
      [
        'git-provider',
        'integration',
        'vercel',
        'webhook',
        'integration',
        'webhook',
        'git-provider',
      ],
      { default: undefined },
    ),
    targets: t.Array(t.String()),
    timeout: t.Number(),
    updatedAt: t.Number(),
  }),
  getProjectCheckParams: t.Object({
    projectIdOrName: t.String(),
    checkId: t.String({
      example: 'stf_89ha9sdhh9a9',
      description: 'The ID of the resource that will be updated.',
    }),
  }),
  getProjectCheckQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectCheckResponse200: t.Object({
    blocks: t.UnionEnum(
      ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
      { default: undefined },
    ),
    createdAt: t.Number(),
    deletedAt: t.Optional(t.Number()),
    id: t.String(),
    isRerequestable: t.Union([t.Literal(false), t.Literal(true)]),
    name: t.String(),
    ownerId: t.String(),
    projectId: t.String(),
    requires: t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
    source: t.Union([
      t.Object({
        externalResourceId: t.Optional(t.String()),
        integrationConfigurationId: t.String(),
        integrationId: t.String(),
        kind: t.Literal('integration'),
        resourceId: t.Optional(t.String()),
      }),
      t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
      t.Object({
        externalCheckName: t.String(),
        kind: t.Literal('git-provider'),
        provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
      }),
    ]),
    sourceIntegrationConfigurationId: t.Optional(t.String()),
    sourceKind: t.UnionEnum(
      [
        'git-provider',
        'integration',
        'vercel',
        'webhook',
        'integration',
        'webhook',
        'git-provider',
      ],
      { default: undefined },
    ),
    targets: t.Array(t.String()),
    timeout: t.Number(),
    updatedAt: t.Number(),
  }),
  deleteProjectCheckParams: t.Object({ projectIdOrName: t.String(), checkId: t.String() }),
  deleteProjectCheckQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteProjectCheckResponse200: t.Object({ success: t.Literal(true) }),
  updateProjectCheckParams: t.Object({ projectIdOrName: t.String(), checkId: t.String() }),
  updateProjectCheckQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateProjectCheckBody: t.Object(
    {
      name: t.Optional(t.String()),
      isRerequestable: t.Optional(
        t.Boolean({
          description:
            'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
        }),
      ),
      requires: t.Optional(
        t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: 'deployment-url' }),
      ),
      targets: t.Optional(
        t.Array(t.String(), {
          description:
            'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". "all" cannot be combined with other targets.',
        }),
      ),
      blocks: t.Optional(
        t.UnionEnum(
          ['build-start', 'deployment-start', 'deployment-alias', 'deployment-promotion', 'none'],
          { default: 'deployment-alias' },
        ),
      ),
      timeout: t.Optional(t.Number({ default: 300 })),
    },
    { additionalProperties: false },
  ),
  updateProjectCheckResponse200: t.Object({
    blocks: t.UnionEnum(
      ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
      { default: undefined },
    ),
    createdAt: t.Number(),
    deletedAt: t.Optional(t.Number()),
    id: t.String(),
    isRerequestable: t.Union([t.Literal(false), t.Literal(true)]),
    name: t.String(),
    ownerId: t.String(),
    projectId: t.String(),
    requires: t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
    source: t.Union([
      t.Object({
        externalResourceId: t.Optional(t.String()),
        integrationConfigurationId: t.String(),
        integrationId: t.String(),
        kind: t.Literal('integration'),
        resourceId: t.Optional(t.String()),
      }),
      t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
      t.Object({
        externalCheckName: t.String(),
        kind: t.Literal('git-provider'),
        provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
      }),
    ]),
    sourceIntegrationConfigurationId: t.Optional(t.String()),
    sourceKind: t.UnionEnum(
      [
        'git-provider',
        'integration',
        'vercel',
        'webhook',
        'integration',
        'webhook',
        'git-provider',
      ],
      { default: undefined },
    ),
    targets: t.Array(t.String()),
    timeout: t.Number(),
    updatedAt: t.Number(),
  }),
  listCheckRunsParams: t.Object({
    projectIdOrName: t.String(),
    checkId: t.String({
      example: 'ckr_89ha9sdhh9a9',
      description: 'The ID of the resource that will be updated.',
    }),
  }),
  listCheckRunsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listCheckRunsResponse200: t.Object({
    runs: t.Array(
      t.Union([
        t.Object(
          {
            blocks: t.Optional(
              t.UnionEnum(
                [
                  'build-start',
                  'deployment-alias',
                  'deployment-promotion',
                  'deployment-start',
                  'none',
                ],
                { default: undefined },
              ),
            ),
            completedAt: t.Optional(t.Number()),
            conclusion: t.Optional(
              t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
                default: undefined,
              }),
            ),
            conclusionText: t.Optional(t.String()),
            createdAt: t.Number(),
            deploymentId: t.String(),
            expectationRef: t.Optional(
              t.Object({
                invocationAttempt: t.Number(),
                invocationId: t.String(),
                jobDefinitionId: t.String(),
                jobRunAttempt: t.Number(),
              }),
            ),
            expectationRevision: t.Optional(
              t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
            ),
            externalId: t.Optional(t.String()),
            externalUrl: t.Optional(t.String()),
            id: t.String(),
            name: t.String(),
            output: t.Optional(t.Object({})),
            ownerId: t.String(),
            projectId: t.Optional(t.String()),
            requires: t.Optional(
              t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
            ),
            startedAt: t.Optional(t.Number()),
            status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
            targets: t.Optional(t.Array(t.String())),
            taskSummary: t.Optional(
              t.Object({
                failed: t.Number(),
                pending: t.Number(),
                succeeded: t.Number(),
                total: t.Number(),
              }),
            ),
            timeout: t.Number(),
            updatedAt: t.Number(),
            checkId: t.String(),
            source: t.Union([
              t.Object({
                externalResourceId: t.Optional(t.String()),
                integrationConfigurationId: t.String(),
                integrationId: t.String(),
                kind: t.Literal('integration'),
                resourceId: t.Optional(t.String()),
              }),
              t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
              t.Object({
                externalCheckName: t.String(),
                kind: t.Literal('git-provider'),
                provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
              }),
              t.Object(
                {
                  origin: t.Optional(t.UnionEnum(['api', 'platform'], { default: undefined })),
                  subKind: t.Optional(t.Literal('vercel-native-check')),
                },
                { description: 'Native Vercel checks — check definition and check run `source`.' },
              ),
              t.Object(
                {
                  origin: t.Literal('api'),
                  selection: t.Union([
                    t.Object({ kind: t.Literal('invocation') }),
                    t.Object({ kind: t.Literal('deployment') }),
                    t.Object({
                      failIfNoMatch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      filters: t.Array(t.String()),
                      job: t.Literal('Turborepo'),
                      kind: t.Literal('turborepo'),
                      task: t.String(),
                    }),
                  ]),
                  subKind: t.Literal('vercel-ci-check'),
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
        t.Object(
          {
            blocks: t.Optional(
              t.UnionEnum(
                [
                  'build-start',
                  'deployment-alias',
                  'deployment-promotion',
                  'deployment-start',
                  'none',
                ],
                { default: undefined },
              ),
            ),
            completedAt: t.Optional(t.Number()),
            conclusion: t.Optional(
              t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
                default: undefined,
              }),
            ),
            conclusionText: t.Optional(t.String()),
            createdAt: t.Number(),
            deploymentId: t.String(),
            expectationRef: t.Optional(
              t.Object({
                invocationAttempt: t.Number(),
                invocationId: t.String(),
                jobDefinitionId: t.String(),
                jobRunAttempt: t.Number(),
              }),
            ),
            expectationRevision: t.Optional(
              t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
            ),
            externalId: t.Optional(t.String()),
            externalUrl: t.Optional(t.String()),
            id: t.String(),
            name: t.String(),
            output: t.Optional(t.Object({})),
            ownerId: t.String(),
            projectId: t.Optional(t.String()),
            requires: t.Optional(
              t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
            ),
            startedAt: t.Optional(t.Number()),
            status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
            targets: t.Optional(t.Array(t.String())),
            taskSummary: t.Optional(
              t.Object({
                failed: t.Number(),
                pending: t.Number(),
                succeeded: t.Number(),
                total: t.Number(),
              }),
            ),
            timeout: t.Number(),
            updatedAt: t.Number(),
            source: t.Union([
              t.Object(
                {
                  invocationAttempt: t.Optional(t.Number()),
                  invocationId: t.String(),
                  jobDefinitionId: t.String(),
                  origin: t.Literal('config'),
                  subKind: t.Literal('vercel-ci'),
                },
                {
                  description: 'Config-driven CI task — check run `source` only (no parent check).',
                },
              ),
              t.Object(
                { origin: t.Literal('platform'), subKind: t.Literal('vercel-ci-sentinel') },
                { description: 'CI sentinel — check run `source` only (no parent check).' },
              ),
            ]),
          },
          { description: 'Vercel CI check run without a parent `check` (no `checkId` field).' },
        ),
      ]),
    ),
  }),
  listDeploymentCheckRunsParams: t.Object({ deploymentId: t.String() }),
  listDeploymentCheckRunsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listDeploymentCheckRunsResponse200: t.Object({
    runs: t.Array(
      t.Union([
        t.Object(
          {
            blocks: t.Optional(
              t.UnionEnum(
                [
                  'build-start',
                  'deployment-alias',
                  'deployment-promotion',
                  'deployment-start',
                  'none',
                ],
                { default: undefined },
              ),
            ),
            completedAt: t.Optional(t.Number()),
            conclusion: t.Optional(
              t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
                default: undefined,
              }),
            ),
            conclusionText: t.Optional(t.String()),
            createdAt: t.Number(),
            deploymentId: t.String(),
            expectationRef: t.Optional(
              t.Object({
                invocationAttempt: t.Number(),
                invocationId: t.String(),
                jobDefinitionId: t.String(),
                jobRunAttempt: t.Number(),
              }),
            ),
            expectationRevision: t.Optional(
              t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
            ),
            externalId: t.Optional(t.String()),
            externalUrl: t.Optional(t.String()),
            id: t.String(),
            name: t.String(),
            output: t.Optional(t.Object({})),
            ownerId: t.String(),
            projectId: t.Optional(t.String()),
            requires: t.Optional(
              t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
            ),
            startedAt: t.Optional(t.Number()),
            status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
            targets: t.Optional(t.Array(t.String())),
            taskSummary: t.Optional(
              t.Object({
                failed: t.Number(),
                pending: t.Number(),
                succeeded: t.Number(),
                total: t.Number(),
              }),
            ),
            timeout: t.Number(),
            updatedAt: t.Number(),
            checkId: t.String(),
            source: t.Union([
              t.Object({
                externalResourceId: t.Optional(t.String()),
                integrationConfigurationId: t.String(),
                integrationId: t.String(),
                kind: t.Literal('integration'),
                resourceId: t.Optional(t.String()),
              }),
              t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
              t.Object({
                externalCheckName: t.String(),
                kind: t.Literal('git-provider'),
                provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
              }),
              t.Object(
                {
                  origin: t.Optional(t.UnionEnum(['api', 'platform'], { default: undefined })),
                  subKind: t.Optional(t.Literal('vercel-native-check')),
                },
                { description: 'Native Vercel checks — check definition and check run `source`.' },
              ),
              t.Object(
                {
                  origin: t.Literal('api'),
                  selection: t.Union([
                    t.Object({ kind: t.Literal('invocation') }),
                    t.Object({ kind: t.Literal('deployment') }),
                    t.Object({
                      failIfNoMatch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      filters: t.Array(t.String()),
                      job: t.Literal('Turborepo'),
                      kind: t.Literal('turborepo'),
                      task: t.String(),
                    }),
                  ]),
                  subKind: t.Literal('vercel-ci-check'),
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
        t.Object(
          {
            blocks: t.Optional(
              t.UnionEnum(
                [
                  'build-start',
                  'deployment-alias',
                  'deployment-promotion',
                  'deployment-start',
                  'none',
                ],
                { default: undefined },
              ),
            ),
            completedAt: t.Optional(t.Number()),
            conclusion: t.Optional(
              t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
                default: undefined,
              }),
            ),
            conclusionText: t.Optional(t.String()),
            createdAt: t.Number(),
            deploymentId: t.String(),
            expectationRef: t.Optional(
              t.Object({
                invocationAttempt: t.Number(),
                invocationId: t.String(),
                jobDefinitionId: t.String(),
                jobRunAttempt: t.Number(),
              }),
            ),
            expectationRevision: t.Optional(
              t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
            ),
            externalId: t.Optional(t.String()),
            externalUrl: t.Optional(t.String()),
            id: t.String(),
            name: t.String(),
            output: t.Optional(t.Object({})),
            ownerId: t.String(),
            projectId: t.Optional(t.String()),
            requires: t.Optional(
              t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
            ),
            startedAt: t.Optional(t.Number()),
            status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
            targets: t.Optional(t.Array(t.String())),
            taskSummary: t.Optional(
              t.Object({
                failed: t.Number(),
                pending: t.Number(),
                succeeded: t.Number(),
                total: t.Number(),
              }),
            ),
            timeout: t.Number(),
            updatedAt: t.Number(),
            source: t.Union([
              t.Object(
                {
                  invocationAttempt: t.Optional(t.Number()),
                  invocationId: t.String(),
                  jobDefinitionId: t.String(),
                  origin: t.Literal('config'),
                  subKind: t.Literal('vercel-ci'),
                },
                {
                  description: 'Config-driven CI task — check run `source` only (no parent check).',
                },
              ),
              t.Object(
                { origin: t.Literal('platform'), subKind: t.Literal('vercel-ci-sentinel') },
                { description: 'CI sentinel — check run `source` only (no parent check).' },
              ),
            ]),
          },
          { description: 'Vercel CI check run without a parent `check` (no `checkId` field).' },
        ),
      ]),
    ),
  }),
  createDeploymentCheckRunParams: t.Object({ deploymentId: t.String() }),
  createDeploymentCheckRunQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createDeploymentCheckRunBody: t.Object({ checkId: t.String() }),
  createDeploymentCheckRunResponse200: t.Union([
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        checkId: t.String(),
        source: t.Union([
          t.Object({
            externalResourceId: t.Optional(t.String()),
            integrationConfigurationId: t.String(),
            integrationId: t.String(),
            kind: t.Literal('integration'),
            resourceId: t.Optional(t.String()),
          }),
          t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
          t.Object({
            externalCheckName: t.String(),
            kind: t.Literal('git-provider'),
            provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
          }),
          t.Object(
            {
              origin: t.Optional(t.UnionEnum(['api', 'platform'], { default: undefined })),
              subKind: t.Optional(t.Literal('vercel-native-check')),
            },
            { description: 'Native Vercel checks — check definition and check run `source`.' },
          ),
          t.Object(
            {
              origin: t.Literal('api'),
              selection: t.Union([
                t.Object({ kind: t.Literal('invocation') }),
                t.Object({ kind: t.Literal('deployment') }),
                t.Object({
                  failIfNoMatch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  filters: t.Array(t.String()),
                  job: t.Literal('Turborepo'),
                  kind: t.Literal('turborepo'),
                  task: t.String(),
                }),
              ]),
              subKind: t.Literal('vercel-ci-check'),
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
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        source: t.Union([
          t.Object(
            {
              invocationAttempt: t.Optional(t.Number()),
              invocationId: t.String(),
              jobDefinitionId: t.String(),
              origin: t.Literal('config'),
              subKind: t.Literal('vercel-ci'),
            },
            { description: 'Config-driven CI task — check run `source` only (no parent check).' },
          ),
          t.Object(
            { origin: t.Literal('platform'), subKind: t.Literal('vercel-ci-sentinel') },
            { description: 'CI sentinel — check run `source` only (no parent check).' },
          ),
        ]),
      },
      { description: 'Vercel CI check run without a parent `check` (no `checkId` field).' },
    ),
  ]),
  getDeploymentCheckRunParams: t.Object({
    deploymentId: t.String(),
    checkRunId: t.String({
      example: 'ckr_89ha9sdhh9a9',
      description: 'The ID of the resource that will be updated.',
    }),
  }),
  getDeploymentCheckRunQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDeploymentCheckRunResponse200: t.Union([
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        checkId: t.String(),
        source: t.Union([
          t.Object({
            externalResourceId: t.Optional(t.String()),
            integrationConfigurationId: t.String(),
            integrationId: t.String(),
            kind: t.Literal('integration'),
            resourceId: t.Optional(t.String()),
          }),
          t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
          t.Object({
            externalCheckName: t.String(),
            kind: t.Literal('git-provider'),
            provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
          }),
          t.Object(
            {
              origin: t.Optional(t.UnionEnum(['api', 'platform'], { default: undefined })),
              subKind: t.Optional(t.Literal('vercel-native-check')),
            },
            { description: 'Native Vercel checks — check definition and check run `source`.' },
          ),
          t.Object(
            {
              origin: t.Literal('api'),
              selection: t.Union([
                t.Object({ kind: t.Literal('invocation') }),
                t.Object({ kind: t.Literal('deployment') }),
                t.Object({
                  failIfNoMatch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  filters: t.Array(t.String()),
                  job: t.Literal('Turborepo'),
                  kind: t.Literal('turborepo'),
                  task: t.String(),
                }),
              ]),
              subKind: t.Literal('vercel-ci-check'),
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
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        source: t.Union([
          t.Object(
            {
              invocationAttempt: t.Optional(t.Number()),
              invocationId: t.String(),
              jobDefinitionId: t.String(),
              origin: t.Literal('config'),
              subKind: t.Literal('vercel-ci'),
            },
            { description: 'Config-driven CI task — check run `source` only (no parent check).' },
          ),
          t.Object(
            { origin: t.Literal('platform'), subKind: t.Literal('vercel-ci-sentinel') },
            { description: 'CI sentinel — check run `source` only (no parent check).' },
          ),
        ]),
      },
      { description: 'Vercel CI check run without a parent `check` (no `checkId` field).' },
    ),
  ]),
  updateDeploymentCheckRunParams: t.Object({ deploymentId: t.String(), checkRunId: t.String() }),
  updateDeploymentCheckRunQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateDeploymentCheckRunBody: t.Object(
    {
      externalId: t.Optional(t.String()),
      externalUrl: t.Optional(t.String({ format: 'uri', pattern: '^https?://|^sso:' })),
      status: t.Optional(t.UnionEnum(['queued', 'running', 'completed'], { default: undefined })),
      output: t.Optional(t.Object({})),
      completedAt: t.Optional(t.Number()),
      conclusion: t.Optional(
        t.UnionEnum(['canceled', 'skipped', 'timeout', 'failed', 'neutral', 'succeeded'], {
          default: undefined,
        }),
      ),
      conclusionText: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
  updateDeploymentCheckRunResponse200: t.Union([
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        checkId: t.String(),
        source: t.Union([
          t.Object({
            externalResourceId: t.Optional(t.String()),
            integrationConfigurationId: t.String(),
            integrationId: t.String(),
            kind: t.Literal('integration'),
            resourceId: t.Optional(t.String()),
          }),
          t.Object({ kind: t.Literal('webhook'), webhookId: t.Optional(t.String()) }),
          t.Object({
            externalCheckName: t.String(),
            kind: t.Literal('git-provider'),
            provider: t.UnionEnum(['bitbucket', 'github', 'gitlab'], { default: undefined }),
          }),
          t.Object(
            {
              origin: t.Optional(t.UnionEnum(['api', 'platform'], { default: undefined })),
              subKind: t.Optional(t.Literal('vercel-native-check')),
            },
            { description: 'Native Vercel checks — check definition and check run `source`.' },
          ),
          t.Object(
            {
              origin: t.Literal('api'),
              selection: t.Union([
                t.Object({ kind: t.Literal('invocation') }),
                t.Object({ kind: t.Literal('deployment') }),
                t.Object({
                  failIfNoMatch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  filters: t.Array(t.String()),
                  job: t.Literal('Turborepo'),
                  kind: t.Literal('turborepo'),
                  task: t.String(),
                }),
              ]),
              subKind: t.Literal('vercel-ci-check'),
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
    t.Object(
      {
        blocks: t.Optional(
          t.UnionEnum(
            ['build-start', 'deployment-alias', 'deployment-promotion', 'deployment-start', 'none'],
            { default: undefined },
          ),
        ),
        completedAt: t.Optional(t.Number()),
        conclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'neutral', 'skipped', 'succeeded', 'timeout'], {
            default: undefined,
          }),
        ),
        conclusionText: t.Optional(t.String()),
        createdAt: t.Number(),
        deploymentId: t.String(),
        expectationRef: t.Optional(
          t.Object({
            invocationAttempt: t.Number(),
            invocationId: t.String(),
            jobDefinitionId: t.String(),
            jobRunAttempt: t.Number(),
          }),
        ),
        expectationRevision: t.Optional(
          t.Number({ description: 'Latest aggregate revision applied to this check run.' }),
        ),
        externalId: t.Optional(t.String()),
        externalUrl: t.Optional(t.String()),
        id: t.String(),
        name: t.String(),
        output: t.Optional(t.Object({})),
        ownerId: t.String(),
        projectId: t.Optional(t.String()),
        requires: t.Optional(
          t.UnionEnum(['build-ready', 'deployment-url', 'none'], { default: undefined }),
        ),
        startedAt: t.Optional(t.Number()),
        status: t.UnionEnum(['completed', 'queued', 'running'], { default: undefined }),
        targets: t.Optional(t.Array(t.String())),
        taskSummary: t.Optional(
          t.Object({
            failed: t.Number(),
            pending: t.Number(),
            succeeded: t.Number(),
            total: t.Number(),
          }),
        ),
        timeout: t.Number(),
        updatedAt: t.Number(),
        source: t.Union([
          t.Object(
            {
              invocationAttempt: t.Optional(t.Number()),
              invocationId: t.String(),
              jobDefinitionId: t.String(),
              origin: t.Literal('config'),
              subKind: t.Literal('vercel-ci'),
            },
            { description: 'Config-driven CI task — check run `source` only (no parent check).' },
          ),
          t.Object(
            { origin: t.Literal('platform'), subKind: t.Literal('vercel-ci-sentinel') },
            { description: 'CI sentinel — check run `source` only (no parent check).' },
          ),
        ]),
      },
      { description: 'Vercel CI check run without a parent `check` (no `checkId` field).' },
    ),
  ]),
  listConnectorsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of connectors to return. Defaults to 20.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Return only connectors connected to this project.' }),
    ),
    search: t.Optional(
      t.String({ maxLength: 100, description: 'Search connector names, UIDs, and services.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Comma-separated connector types: `slack`, `discord`, `github`, `linear`, `linq`, `salesforce`, `sendblue`, `snowflake`, `snowflake-wif`, `microsoft-entra`, `api-key`, `photon`, `oauth`, or `custom`.',
      }),
    ),
    service: t.Optional(
      t.String({ description: 'Comma-separated provider or service identifiers.' }),
    ),
    sort: t.Optional(
      t.UnionEnum(['name', 'createdAt', 'updatedAt'], {
        description:
          'Sort by name in ascending order, or by creation or update time in descending order.',
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateConnectorParams: t.Object({
    connector: t.String({
      description:
        'Stable connector ID or URL-encoded team- or organization-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
    }),
  }),
  updateConnectorQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listConnectorProjectConnectionsParams: t.Object({
    connector: t.String({
      description:
        'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
    }),
  }),
  listConnectorProjectConnectionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of project connections to return. Defaults to 50.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listProjectConnectorConnectionsParams: t.Object({
    projectId: t.String({ description: 'Vercel project ID.' }),
  }),
  listProjectConnectorConnectionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of connector connections to return. Defaults to 50.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createRecordParams: t.Object({
    domain: t.String({
      example: 'example.com',
      description: 'The domain used to create the DNS record.',
    }),
  }),
  createRecordQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createRecordBody: t.Union([
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('A', { description: 'Must be of type `A`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          format: 'ipv4',
          example: '192.0.2.42',
          description: 'The record value must be a valid IPv4 address.',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          format: 'ipv6',
          example: '2001:DB8::42',
          description: 'An AAAA record pointing to an IPv6 address.',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          example: 'cname.vercel-dns.com',
          description:
            'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('CAA', { description: 'Must be of type `CAA`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          example: '0 issue "letsencrypt.org"',
          description:
            'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.Optional(
          t.String({
            example: 'cname.vercel-dns.com',
            description: 'A CNAME record mapping to another domain name.',
          }),
        ),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          example: 'subdomain',
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        type: t.Literal('MX', { description: 'Must be of type `MX`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          example: '10 mail.example.com.',
          description:
            'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
        }),
        mxPriority: t.Number({ minimum: 0, maximum: 65535, example: 10 }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('SRV', { description: 'Must be of type `SRV`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        srv: t.Object(
          {
            priority: t.Union([t.Number({ minimum: 0, maximum: 65535, example: 10 }), t.Null()]),
            weight: t.Union([t.Number({ minimum: 0, maximum: 65535, example: 10 }), t.Null()]),
            port: t.Union([t.Number({ minimum: 0, maximum: 65535, example: 5000 }), t.Null()]),
            target: t.String({ example: 'host.example.com' }),
          },
          { additionalProperties: false },
        ),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('TXT', { description: 'Must be of type `TXT`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.String({
          example: 'hello',
          description: 'A TXT record containing arbitrary text.',
        }),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({ example: 'subdomain', description: 'A subdomain name.' }),
        type: t.Literal('NS', { description: 'Must be of type `NS`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        value: t.Optional(
          t.String({ example: 'ns1.example.com', description: 'An NS domain value.' }),
        ),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        type: t.Literal('HTTPS', { description: 'Must be of type `HTTPS`.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            example: 60,
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        https: t.Object(
          {
            priority: t.Union([t.Number({ minimum: 0, maximum: 65535, example: 10 }), t.Null()]),
            target: t.String({ example: 'host.example.com' }),
            params: t.Optional(t.String({ example: 'alpn=h2,h3' })),
          },
          { additionalProperties: false },
        ),
        comment: t.Optional(
          t.String({
            maxLength: 500,
            example: 'used to verify ownership of domain',
            description: 'A comment to add context on what this DNS record is for',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  createRecordResponse200: t.Union([
    t.Object({ uid: t.Optional(t.String()), updated: t.Number() }),
    t.Object({
      uid: t.String({
        example: 'rec_V0fra8eEgQwEpFhYG2vTzC3K',
        description: 'The id of the newly created DNS record',
      }),
    }),
  ]),
  removeRecordParams: t.Object({
    domain: t.String({ example: 'example.com' }),
    recordId: t.String({ example: 'rec_V0fra8eEgQwEpFhYG2vTzC3K' }),
  }),
  removeRecordQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  removeRecordResponse200: t.Object({}),
  listFlagsV2Params: t.Object({
    projectIdOrName: t.String({ description: 'The project id or name' }),
  }),
  listFlagsV2Query: t.Object({
    state: t.Optional(
      t.UnionEnum(['active', 'archived'], {
        description: 'The state of the flags to retrieve. Defaults to `active`.',
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of flags to return.',
        default: 25,
      }),
    ),
    cursor: t.Optional(t.String({ description: 'Pagination cursor to continue from.' })),
    search: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Search flags by their slug or description. Case-insensitive.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
      }),
    ),
    createdBy: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Filter flags by the id of the entity that created them (a user or team id).',
      }),
    ),
    maintainerIds: t.Optional(
      t.Array(t.String({ maxLength: 24 }), {
        maxItems: 25,
        description:
          'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
      }),
    ),
    includeMarketplaceFlags: t.Optional(
      t.Boolean({
        description:
          'Whether to include Marketplace experimentation items in the paginated response. Defaults to false.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listFlagsV2Response200: t.Object({
    pagination: t.Object({ next: t.Union([t.String(), t.Null()]) }),
    data: t.Array(t.Union([FlagSchema, MarketplaceFlagSchema])),
  }),
  listTeamFlagsV2Params: t.Object({
    teamId: t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' }),
  }),
  listTeamFlagsV2Query: t.Object({
    state: t.Optional(
      t.UnionEnum(['active', 'archived'], {
        description: 'The state of the flags to retrieve. Defaults to `active`.',
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of flags to return.',
        default: 25,
      }),
    ),
    cursor: t.Optional(t.String({ description: 'Pagination cursor to continue from.' })),
    search: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Search flags by their slug or description. Case-insensitive.',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(['boolean', 'string', 'number', 'json'], {
        description: 'The kind of flags to retrieve.',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
      }),
    ),
    createdBy: t.Optional(
      t.String({
        maxLength: 256,
        description: 'Filter flags by the id of the entity that created them (a user or team id).',
      }),
    ),
    maintainerIds: t.Optional(
      t.Array(t.String({ maxLength: 24 }), {
        maxItems: 25,
        description:
          'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
      }),
    ),
    includeMarketplaceFlags: t.Optional(
      t.Boolean({
        description:
          'Whether to include Marketplace experimentation items in the paginated response. Defaults to false.',
      }),
    ),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listTeamFlagsV2Response200: t.Object({
    pagination: t.Object({ next: t.Union([t.String(), t.Null()]) }),
    data: t.Array(t.Union([FlagSchema, MarketplaceFlagSchema])),
  }),
  getIntegrationLogDrainsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getIntegrationLogDrainsResponse200: t.Array(
    t.Object({
      branch: t.Optional(
        t.String({ example: 'feature/*', description: 'The branch regexp of log drain' }),
      ),
      clientId: t.Optional(
        t.String({
          example: 'oac_xRhY4LAB7yLhUADD69EvV7ct',
          description: 'The oauth2 client application id that created this log drain',
        }),
      ),
      configurationId: t.Optional(
        t.String({
          example: 'icfg_3bwCLgxL8qt5kjRLcv2Dit7F',
          description: 'The client configuration this log drain was created with',
        }),
      ),
      createdAt: t.Number({
        example: 1558531915505,
        description: 'A timestamp that tells you when the log drain was created',
      }),
      createdFrom: t.Optional(
        t.UnionEnum(['integration', 'self-served'], {
          example: 'integration',
          description: 'Whether the log drain was created by an integration or by a user',
          default: undefined,
        }),
      ),
      deliveryFormat: t.Optional(
        t.UnionEnum(['json', 'ndjson', 'protobuf'], {
          example: 'json',
          description: 'The delivery log format',
          default: undefined,
        }),
      ),
      environments: t.Optional(
        t.Array(
          t.UnionEnum(['preview', 'production'], {
            example: ['production'],
            description: 'The environment of log drain',
            default: undefined,
          }),
          { example: ['production'], description: 'The environment of log drain' },
        ),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          example: '{"Authorization": "Bearer 123"}',
          description: 'The headers to send with the request',
        }),
      ),
      id: t.String({
        example: 'ld_nBuA7zCID8g4QZ8g',
        description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
      }),
      name: t.String({ example: 'My first log drain', description: 'The name of the log drain' }),
      ownerId: t.String({
        example: 'kr1PsOIzqEL5Xg6M4VZcZosf',
        description: 'The identifier of the team or user whose events will trigger the log drain',
      }),
      projectId: t.Optional(
        t.Union([
          t.String({ example: 'AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb' }),
          t.Null(),
        ]),
      ),
      projectIds: t.Optional(
        t.Array(t.String(), {
          example: 'AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb',
          description: 'The identifier of the projects this log drain is associated with',
        }),
      ),
      samplingRate: t.Optional(
        t.Number({ example: 0.5, description: 'The sampling rate of log drain' }),
      ),
      source: t.Union([
        t.Object({
          defaultFor: t.Optional(
            t.UnionEnum(['eve-tracing', 'nextjs-tracing'], {
              description: 'Informational marker for a system-owned default drain.',
              default: undefined,
            }),
          ),
          kind: t.Literal('self-served'),
        }),
        t.Object({
          externalResourceId: t.Optional(t.String()),
          integrationConfigurationId: t.String(),
          integrationId: t.String(),
          kind: t.Literal('integration'),
          resourceId: t.Optional(t.String()),
        }),
      ]),
      sources: t.Optional(
        t.Array(
          t.UnionEnum(['build', 'edge', 'external', 'firewall', 'lambda', 'redirect', 'static'], {
            example: ['build', 'edge'],
            description:
              'The sources from which logs are currently being delivered to this log drain.',
            default: undefined,
          }),
          {
            example: ['build', 'edge'],
            description:
              'The sources from which logs are currently being delivered to this log drain.',
          },
        ),
      ),
      url: t.String({
        example: 'https://example.com/log-drain',
        description: 'The URL to call when logs are generated',
      }),
    }),
  ),
  createLogDrainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createLogDrainBody: t.Object({
    name: t.String({
      pattern: '^[A-z0-9_ -]+$',
      maxLength: 100,
      example: 'My first log drain',
      description: 'The name of the log drain',
    }),
    projectIds: t.Optional(
      t.Array(t.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
    ),
    secret: t.Optional(
      t.String({
        pattern: '^[A-z0-9_ -]+$',
        maxLength: 100,
        example: 'a1Xsfd325fXcs',
        description:
          'A secret to sign log drain notification headers so a consumer can verify their authenticity',
      }),
    ),
    deliveryFormat: t.Optional(
      t.UnionEnum(['json', 'ndjson'], {
        example: 'json',
        description: 'The delivery log format',
        default: undefined,
      }),
    ),
    url: t.String({
      format: 'uri',
      pattern: '^https?://',
      example: 'https://example.com/log-drain',
      description:
        'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`.',
    }),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external', 'firewall'], {
          default: undefined,
        }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Headers to be sent together with the request',
      }),
    ),
    environments: t.Optional(
      t.Array(t.UnionEnum(['preview', 'production'], { default: undefined }), {
        minItems: 1,
        uniqueItems: true,
      }),
    ),
  }),
  createLogDrainResponse200: t.Object({
    branch: t.Optional(
      t.String({ example: 'feature/*', description: 'The branch regexp of log drain' }),
    ),
    clientId: t.Optional(
      t.String({
        example: 'oac_xRhY4LAB7yLhUADD69EvV7ct',
        description: 'The oauth2 client application id that created this log drain',
      }),
    ),
    configurationId: t.Optional(
      t.String({
        example: 'icfg_3bwCLgxL8qt5kjRLcv2Dit7F',
        description: 'The client configuration this log drain was created with',
      }),
    ),
    createdAt: t.Number({
      example: 1558531915505,
      description: 'A timestamp that tells you when the log drain was created',
    }),
    createdFrom: t.Optional(
      t.UnionEnum(['integration', 'self-served'], {
        example: 'integration',
        description: 'Whether the log drain was created by an integration or by a user',
        default: undefined,
      }),
    ),
    deliveryFormat: t.Optional(
      t.UnionEnum(['json', 'ndjson', 'protobuf'], {
        example: 'json',
        description: 'The delivery log format',
        default: undefined,
      }),
    ),
    environments: t.Optional(
      t.Array(
        t.UnionEnum(['preview', 'production'], {
          example: ['production'],
          description: 'The environment of log drain',
          default: undefined,
        }),
        { example: ['production'], description: 'The environment of log drain' },
      ),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        example: '{"Authorization": "Bearer 123"}',
        description: 'The headers to send with the request',
      }),
    ),
    id: t.String({
      example: 'ld_nBuA7zCID8g4QZ8g',
      description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
    }),
    name: t.String({ example: 'My first log drain', description: 'The name of the log drain' }),
    ownerId: t.String({
      example: 'kr1PsOIzqEL5Xg6M4VZcZosf',
      description: 'The identifier of the team or user whose events will trigger the log drain',
    }),
    projectId: t.Optional(
      t.Union([t.String({ example: 'AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb' }), t.Null()]),
    ),
    projectIds: t.Optional(
      t.Array(t.String(), {
        example: 'AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb',
        description: 'The identifier of the projects this log drain is associated with',
      }),
    ),
    samplingRate: t.Optional(
      t.Number({ example: 0.5, description: 'The sampling rate of log drain' }),
    ),
    source: t.Union([
      t.Object({
        defaultFor: t.Optional(
          t.UnionEnum(['eve-tracing', 'nextjs-tracing'], {
            description: 'Informational marker for a system-owned default drain.',
            default: undefined,
          }),
        ),
        kind: t.Literal('self-served'),
      }),
      t.Object({
        externalResourceId: t.Optional(t.String()),
        integrationConfigurationId: t.String(),
        integrationId: t.String(),
        kind: t.Literal('integration'),
        resourceId: t.Optional(t.String()),
      }),
    ]),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['build', 'edge', 'external', 'firewall', 'lambda', 'redirect', 'static'], {
          example: ['build', 'edge'],
          description:
            'The sources from which logs are currently being delivered to this log drain.',
          default: undefined,
        }),
        {
          example: ['build', 'edge'],
          description:
            'The sources from which logs are currently being delivered to this log drain.',
        },
      ),
    ),
    url: t.String({
      example: 'https://example.com/log-drain',
      description: 'The URL to call when logs are generated',
    }),
  }),
  createObservabilityQueryBody: t.Object({
    metric: t.String({ description: 'Metric id' }),
    scope: t.Object({}, { description: 'Owner or project scope for the query' }),
    aggregation: t.Optional(
      t.String({
        description:
          'Aggregation function to apply. Some aggregations require a dimension: use <agg>/<dimension>, for example unique/visitor_id.',
      }),
    ),
    groupBy: t.Optional(
      t.Array(t.String(), {
        description:
          "Dimensions to group results by. JSON dimensions support nested refs, for example event_data/checkout_step. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' or event_data/'some property''s/value'.",
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          "Filter to apply to the query. JSON dimensions support nested refs, for example event_data/checkout_step eq 'payment'. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' eq true or event_data/'some property''s/value' eq true.",
      }),
    ),
    limit: t.Optional(t.Number({ description: 'Maximum number of results' })),
    orderBy: t.Optional(
      t.String({
        description:
          'Rollup column to order grouped results by. Use the generated rollup key for the requested metric and aggregation. Defaults to the query engine count rollup.',
      }),
    ),
    orderDirection: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Direction to order grouped results by. Defaults to desc.',
        default: undefined,
      }),
    ),
    granularity: t.Optional(t.Object({}, { description: 'Time bucket size' })),
    startTime: t.Optional(t.String({ description: 'Start timestamp' })),
    endTime: t.Optional(t.String({ description: 'End timestamp' })),
    bucketTimezone: t.Optional(
      t.String({
        description:
          "IANA timezone (e.g. Europe/Paris) used only to align calendar buckets (1d/1mo) to that zone's day/month boundaries. startTime/endTime and all output timestamps are always UTC. No effect on sub-day granularities.",
      }),
    ),
  }),
  createObservabilityQueryResponse200: t.Object({}),
  getObservabilitySchemaResponse200: t.Object({
    metrics: t.Array(t.Object({ description: t.String(), id: t.String() })),
  }),
  getObservabilitySchemaByMetricIdParams: t.Object({ metricId: t.String() }),
  getObservabilitySchemaByMetricIdResponse200: t.Array(
    t.Object({
      aggregations: t.Array(t.String()),
      defaultAggregation: t.String(),
      description: t.String(),
      dimensions: t.Array(
        t.Object({ description: t.Optional(t.String()), label: t.String(), name: t.String() }),
      ),
      id: t.String(),
      unit: t.String(),
    }),
  ),
  listNamedSandboxesQuery: t.Object({
    project: t.Optional(
      t.String({
        example: 'prj_abc123',
        description: 'The unique identifier or name of the project to list named sandboxes for.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 50,
        example: 20,
        description:
          'Maximum number of named sandboxes to return in the response. Used for pagination.',
        default: 20,
      }),
    ),
    sortBy: t.Optional(
      t.UnionEnum(['createdAt', 'name', 'statusUpdatedAt', 'currentSnapshotId'], {
        description: 'Field to sort by.',
        default: 'createdAt',
      }),
    ),
    namePrefix: t.Optional(
      t.String({
        description:
          'Filter named sandboxes whose name starts with this prefix. Only valid when sortBy=name.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque pagination cursor from a previous response.' }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort direction. Defaults to desc.',
        default: 'desc',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['running', 'stopping', 'stopped'], {
        description: 'Filter named sandboxes by status. Only valid when sortBy is createdAt.',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Filter sandboxes by tag. Format: \\"key:value\\". Only one tag filter is supported at a time.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listNamedSandboxesResponse200: t.Object({
    pagination: t.Object({ count: t.Number(), next: t.Union([t.String(), t.Null()]) }),
    sandboxes: t.Array(NamedSandboxSchema),
  }),
  createSandboxesV2Query: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesV2Body: t.Object(
    {
      networkPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              mode: t.UnionEnum(
                ['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'],
                {
                  example: 'custom',
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  default: undefined,
                },
              ),
              allowedDomains: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    example: ['api.github.com', '*.npmjs.org'],
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                  },
                ),
              ),
              allowedCIDRs: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    example: ['35.192.0.0/12', '104.16.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                  },
                ),
              ),
              deniedCIDRs: t.Optional(
                t.Array(
                  t.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    example: ['35.192.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                  },
                ),
              ),
              injectionRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      domain: t.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: t.Record(t.String(), t.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: t.Optional(
                        t.Object(
                          {
                            path: t.Optional(
                              t.Object(
                                {
                                  exact: t.Optional(
                                    t.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: t.Optional(
                                    t.String({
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
                            method: t.Optional(
                              t.Array(t.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                            headers: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
          t.Object(
            {
              allow: t.Optional(
                t.Union([
                  t.Array(t.String()),
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object(
                        {
                          match: t.Optional(
                            t.Object(
                              {
                                path: t.Optional(
                                  t.Object(
                                    {
                                      exact: t.Optional(
                                        t.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: t.Optional(
                                        t.String({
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
                                method: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                headers: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                          transform: t.Optional(
                            t.Array(
                              t.Object(
                                { headers: t.Optional(t.Record(t.String(), t.String())) },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: t.Optional(
                            t.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: t.Optional(
                            t.Object(
                              {
                                statusCode: t.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: t.Optional(
                                  t.Record(t.String(), t.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: t.Optional(
                                  t.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: t.Optional(
                                  t.String({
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
              subnets: t.Optional(
                t.Object(
                  { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      runtime: t.Optional(
        t.UnionEnum(['node22', 'node24', 'node26', 'python3.13'], {
          example: 'node24',
          description:
            'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
          default: 'node24',
        }),
      ),
      architecture: t.Optional(
        t.UnionEnum(['amd64', 'arm64'], { example: 'arm64', default: undefined }),
      ),
      resources: t.Optional(
        t.Object(
          {
            vcpus: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 2,
                description:
                  'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                default: 2,
              }),
            ),
            memory: t.Optional(
              t.Integer({
                minimum: 2048,
                maximum: 9007199254740991,
                example: 4096,
                description:
                  'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
              }),
            ),
          },
          { additionalProperties: false, description: 'Resources to define the VM' },
        ),
      ),
      source: t.Optional(
        t.Union(
          [
            t.Object(
              {
                type: t.Unknown(),
                url: t.String({
                  format: 'uri',
                  example: 'https://github.com/vercel/next.js.git',
                  description: 'The URL of the Git repository to clone.',
                }),
                username: t.Optional(
                  t.String({
                    description:
                      'Username for Git authentication. Required together with password for private repositories.',
                  }),
                ),
                password: t.Optional(
                  t.String({
                    description:
                      'Password or personal access token for Git authentication. Required together with username for private repositories.',
                  }),
                ),
                depth: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 1,
                    description:
                      'Create a shallow clone with history truncated to the specified number of commits. Useful for faster cloning of large repositories.',
                  }),
                ),
                revision: t.Optional(
                  t.String({
                    example: 'main',
                    description:
                      'The specific commit SHA, branch name, or tag to checkout after cloning.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Clone a Git repository into the sandbox.',
              },
            ),
            t.Object(
              {
                type: t.Unknown(),
                url: t.String({
                  format: 'uri',
                  example: 'https://example.com/project.tar.gz',
                  description: 'URL of a gzipped tarball (.tar.gz) to download and extract.',
                }),
              },
              {
                additionalProperties: false,
                description: 'Download and extract a gzipped tarball into the sandbox.',
              },
            ),
            t.Object(
              {
                type: t.Unknown(),
                snapshotId: t.String({
                  example: 'snap_abc123',
                  description: 'The unique identifier of the snapshot to restore.',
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
      projectId: t.Optional(
        t.String({
          example: 'prj_abc123',
          description: 'The target project slug or ID in which the sandbox will be assigned to.',
        }),
      ),
      ports: t.Optional(
        t.Array(
          t.Not(t.Literal(23456), {
            description:
              'A port number to expose from the sandbox. Must be between 1024 and 65535.',
          }),
          {
            maxItems: 15,
            uniqueItems: true,
            example: [3000, 4000],
            description:
              'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
          },
        ),
      ),
      image: t.Optional(t.String({ maxLength: 255, description: 'Image to use for the sandbox.' })),
      timeout: t.Optional(
        t.Integer({
          minimum: 1000,
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', HELLO: 'world' },
          description:
            'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
          default: {},
        }),
      ),
      mounts: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              drive: t.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 64,
                description: 'Name of the drive to mount. The drive must already exist.',
              }),
              mode: t.Optional(
                t.UnionEnum(['snapshot', 'read-write'], {
                  description:
                    'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                  default: undefined,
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
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'The Vercel region in which to create the sandbox.',
            default: [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
          },
        ),
      ),
      failoverRegions: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
            { default: undefined },
          ),
          {
            maxItems: 19,
            uniqueItems: true,
            example: ['sfo1', 'cle1'],
            description:
              'The regions the sandbox falls back to when it cannot be created in `region`.',
          },
        ),
      ),
      networkId: t.Optional(
        t.String({
          maxLength: 255,
          description: 'The Connect network id for the target Secure Compute private network.',
        }),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          example: 'my-sandbox',
          description:
            'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
        }),
      ),
      persistent: t.Optional(
        t.Boolean({
          description:
            'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.',
          default: true,
        }),
      ),
      snapshotExpiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          example: 604800000,
          description:
            'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
        }),
      ),
      expiryNotificationLeadTime: t.Optional(
        t.Integer({
          minimum: 60000,
          maximum: 3600000,
          example: 300000,
          description:
            'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
        }),
      ),
      keepLastSnapshots: t.Optional(
        t.Object(
          {
            count: t.Integer({
              minimum: 1,
              maximum: 10,
              description: 'Number of most recent snapshots to keep.',
            }),
            expiration: t.Optional(
              t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
                description:
                  'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
              }),
            ),
            deleteEvicted: t.Optional(
              t.Boolean({
                description: 'Whether to immediately delete evicted snapshots. Defaults to true.',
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
      tags: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 256 }), {
          maxProperties: 5,
          example: { env: 'staging', team: 'platform' },
          description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesV2Response200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  listDrivesQuery: t.Object({
    projectId: t.Optional(
      t.String({
        example: 'prj_abc123',
        description:
          'The project ID or name associated with the drives. Required unless using a Vercel OIDC token scoped to a project.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 50,
        example: 20,
        description: 'Maximum number of drives to return in the response. Used for pagination.',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque pagination cursor from a previous response.' }),
    ),
    sortBy: t.Optional(
      t.UnionEnum(['createdAt', 'updatedAt', 'name'], {
        description: 'Field to sort drives by.',
        default: 'createdAt',
      }),
    ),
    namePrefix: t.Optional(
      t.String({
        description:
          'Filter drives whose name starts with this prefix. Only valid when sortBy=name.',
      }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Sort direction for results.', default: 'desc' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listDrivesResponse200: t.Object({
    drives: t.Array(DriveSchema),
    pagination: t.Object({ count: t.Number(), next: t.Union([t.String(), t.Null()]) }),
  }),
  getDriveParams: t.Object({
    nameOrId: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 64,
      example: 'workspace',
      description: 'The drive name or ID.',
    }),
  }),
  getDriveQuery: t.Object({
    projectId: t.Optional(
      t.String({
        example: 'prj_abc123',
        description:
          'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDriveResponse200: t.Object({ drive: DriveSchema }),
  deleteDriveParams: t.Object({
    nameOrId: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 64,
      example: 'workspace',
      description: 'The drive name or ID.',
    }),
  }),
  deleteDriveQuery: t.Object({
    projectId: t.Optional(
      t.String({
        example: 'prj_abc123',
        description:
          'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteDriveResponse200: t.Object({ drive: DriveSchema }),
  getOrCreateDriveParams: t.Object({
    nameOrId: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 64,
      example: 'workspace',
      description:
        'Name for the drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
    }),
  }),
  getOrCreateDriveQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getOrCreateDriveBody: t.Object(
    {
      projectId: t.Optional(
        t.String({
          example: 'prj_abc123',
          description:
            'The project ID or name to associate the drive with. Required unless using a Vercel OIDC token scoped to a project.',
        }),
      ),
      maxSizeBytes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Maximum drive size in bytes. Must be a multiple of 4096 bytes. Defaults to 1 TiB when omitted (1 GiB for Hobby). The maximum quota is 16 TiB. Request a quota above 16 TiB at https://vercel.com/help.',
        }),
      ),
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'Region where the drive is stored. Defaults to iad1.',
            default: 'iad1',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getOrCreateDriveResponse200: t.Object({ drive: DriveSchema }),
  getOrCreateDriveResponse201: t.Object({ drive: DriveSchema }),
  forkDriveParams: t.Object({
    nameOrId: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 64,
      example: 'workspace',
      description: 'Name of the source drive to fork.',
    }),
  }),
  forkDriveQuery: t.Object({
    projectId: t.Optional(
      t.String({
        example: 'prj_abc123',
        description:
          'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  forkDriveBody: t.Object(
    {
      name: t.String({
        pattern: '^[a-zA-Z0-9_-]+$',
        maxLength: 64,
        example: 'workspace-fork',
        description:
          'Name for the forked drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
      }),
    },
    { additionalProperties: false },
  ),
  forkDriveResponse201: t.Object({ drive: DriveSchema }),
  listSessionSnapshotsQuery: t.Object({
    project: t.Optional(
      t.String({
        example: 'prj_abc123',
        description: 'The unique identifier or name of the project to list snapshots for.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_-]+$',
        maxLength: 128,
        example: 'my-sandbox',
        description:
          'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
      }),
    ),
    limit: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 50,
        example: 20,
        description: 'Maximum number of snapshots to return in the response. Used for pagination.',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque pagination cursor from a previous response.' }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort direction for results by creation time.',
        default: 'desc',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listSessionSnapshotsResponse200: t.Union([
    t.Object({}),
    t.Object({
      pagination: t.Object({ count: t.Number(), next: t.Union([t.String(), t.Null()]) }),
      snapshots: t.Array(SnapshotSchema),
    }),
  ]),
  getSessionSnapshotParams: t.Object({
    snapshotId: t.String({
      pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
      maxLength: 33,
      example: 'snap_1234567890123456789012345678',
      description: 'The unique identifier of the snapshot to retrieve.',
    }),
  }),
  getSessionSnapshotQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getSessionSnapshotResponse200: t.Object({ snapshot: SnapshotSchema }),
  deleteSessionSnapshotParams: t.Object({
    snapshotId: t.String({
      pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
      maxLength: 33,
      example: 'snap_1234567890123456789012345678',
      description: 'The unique identifier of the snapshot to delete.',
    }),
  }),
  deleteSessionSnapshotQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteSessionSnapshotResponse200: t.Object({ snapshot: SnapshotSchema }),
  listSessionsQuery: t.Object({
    project: t.Optional(
      t.String({
        example: 'prj_abc123',
        description: 'The unique identifier or name of the project to list sessions for.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_-]+$',
        maxLength: 128,
        example: 'my-sandbox',
        description:
          'Filter sessions by sandbox name. Only sessions belonging to the specified sandbox are returned.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 50,
        example: 20,
        description: 'Maximum number of sessions to return in the response. Used for pagination.',
        default: 20,
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque pagination cursor from a previous response.' }),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'Sort direction for results by creation time.',
        default: 'desc',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listSessionsResponse200: t.Union([
    t.Object({}),
    t.Object({
      pagination: t.Object({ count: t.Number(), next: t.Union([t.String(), t.Null()]) }),
      sessions: t.Array(SessionSchema),
    }),
  ]),
  getSessionParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to retrieve.',
    }),
  }),
  getSessionQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getSessionResponse200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    session: SessionSchema,
  }),
  getNamedSandboxParams: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 128,
      example: 'my-sandbox',
      description:
        'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
    }),
  }),
  getNamedSandboxQuery: t.Object({
    projectId: t.Optional(
      t.String({
        example: 'prj_abc123',
        description: 'The project ID or name (required when not using OIDC token).',
      }),
    ),
    resume: t.Optional(
      t.Boolean({
        description:
          'Whether to automatically resume a stopped named sandbox by creating a new instance from its snapshot. Defaults to false.',
        default: false,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getNamedSandboxResponse200: t.Object({
    resumed: t.Union([t.Literal(false), t.Literal(true)]),
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  deleteSandboxParams: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 128,
      example: 'my-sandbox',
      description: 'The sandbox name to delete.',
    }),
  }),
  deleteSandboxQuery: t.Object({
    projectId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
      }),
    ),
    deleteOrphanSnapshots: t.Optional(
      t.Boolean({
        description:
          'When true, snapshots of the deleted sandbox that are not referenced by any other sandbox are also deleted asynchronously. Defaults to false.',
        default: false,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteSandboxResponse200: t.Object({ sandbox: NamedSandboxSchema }),
  updateSandboxParams: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 128,
      example: 'my-sandbox',
      description: 'The sandbox to update.',
    }),
  }),
  updateSandboxQuery: t.Object({
    projectId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
      }),
    ),
    resume: t.Optional(
      t.Boolean({
        description:
          'Whether to automatically resume a stopped named sandbox by creating a new instance from its snapshot. Defaults to false.',
        default: false,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateSandboxBody: t.Object(
    {
      resources: t.Optional(
        t.Object(
          {
            vcpus: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 2,
                description:
                  'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
              }),
            ),
            memory: t.Optional(
              t.Integer({
                minimum: 2048,
                maximum: 9007199254740991,
                example: 4096,
                description:
                  'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
              }),
            ),
          },
          { additionalProperties: false, description: 'Resources to define the VM' },
        ),
      ),
      runtime: t.Optional(
        t.UnionEnum(['node22', 'node24', 'node26', 'python3.13'], {
          example: 'node24',
          description:
            'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
          default: undefined,
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          minimum: 1000,
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
        }),
      ),
      persistent: t.Optional(
        t.Boolean({
          description:
            'Whether the sandbox persists its state across restarts via automatic snapshots.',
        }),
      ),
      snapshotExpiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          example: 604800000,
          description:
            'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
        }),
      ),
      expiryNotificationLeadTime: t.Optional(
        t.Integer({
          minimum: 60000,
          maximum: 3600000,
          example: 300000,
          description:
            'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
        }),
      ),
      keepLastSnapshots: t.Optional(
        t.Union(
          [
            t.String(),
            t.Object(
              {
                count: t.Integer({
                  minimum: 1,
                  maximum: 10,
                  description: 'Number of most recent snapshots to keep.',
                }),
                expiration: t.Optional(
                  t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
                    description:
                      'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                  }),
                ),
                deleteEvicted: t.Optional(
                  t.Boolean({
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
      networkPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              mode: t.UnionEnum(
                ['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'],
                {
                  example: 'custom',
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  default: undefined,
                },
              ),
              allowedDomains: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    example: ['api.github.com', '*.npmjs.org'],
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                  },
                ),
              ),
              allowedCIDRs: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    example: ['35.192.0.0/12', '104.16.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                  },
                ),
              ),
              deniedCIDRs: t.Optional(
                t.Array(
                  t.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    example: ['35.192.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                  },
                ),
              ),
              injectionRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      domain: t.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: t.Record(t.String(), t.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: t.Optional(
                        t.Object(
                          {
                            path: t.Optional(
                              t.Object(
                                {
                                  exact: t.Optional(
                                    t.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: t.Optional(
                                    t.String({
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
                            method: t.Optional(
                              t.Array(t.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                            headers: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
          t.Object(
            {
              allow: t.Optional(
                t.Union([
                  t.Array(t.String()),
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object(
                        {
                          match: t.Optional(
                            t.Object(
                              {
                                path: t.Optional(
                                  t.Object(
                                    {
                                      exact: t.Optional(
                                        t.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: t.Optional(
                                        t.String({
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
                                method: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                headers: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                          transform: t.Optional(
                            t.Array(
                              t.Object(
                                { headers: t.Optional(t.Record(t.String(), t.String())) },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: t.Optional(
                            t.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: t.Optional(
                            t.Object(
                              {
                                statusCode: t.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: t.Optional(
                                  t.Record(t.String(), t.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: t.Optional(
                                  t.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: t.Optional(
                                  t.String({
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
              subnets: t.Optional(
                t.Object(
                  { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'The Vercel region in which to create the sandbox.',
            default: undefined,
          },
        ),
      ),
      failoverRegions: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
            { default: undefined },
          ),
          {
            maxItems: 19,
            uniqueItems: true,
            example: ['sfo1', 'cle1'],
            description:
              'The regions the sandbox falls back to when it cannot be created in `region`.',
          },
        ),
      ),
      mounts: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              drive: t.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 64,
                description: 'Name of the drive to mount. The drive must already exist.',
              }),
              mode: t.Optional(
                t.UnionEnum(['snapshot', 'read-write'], {
                  description:
                    'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                  default: undefined,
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
      networkId: t.Optional(
        t.Union([t.String(), t.String({ maxLength: 255 })], {
          description:
            'The Connect network id for the target Secure Compute private network. Set to null to remove the sandbox from Secure Compute.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', HELLO: 'world' },
          description:
            'Default environment variables for the sandbox. Set to empty object to clear.',
        }),
      ),
      ports: t.Optional(
        t.Array(
          t.Not(t.Literal(23456), {
            description:
              'A port number to expose from the sandbox. Must be between 1024 and 65535.',
          }),
          {
            maxItems: 15,
            uniqueItems: true,
            example: [3000, 4000],
            description:
              'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
          },
        ),
      ),
      currentSnapshotId: t.Optional(
        t.String({
          maxLength: 128,
          description:
            'The snapshot ID to set as the current snapshot. Must be active and belong to the same project.',
        }),
      ),
      tags: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 256 }), {
          maxProperties: 5,
          example: { env: 'staging', team: 'platform' },
          description:
            'Key-value tags to associate with the sandbox. Replaces existing tags. Set to empty object to clear. Maximum 5 tags.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  updateSandboxResponse200: t.Union([
    t.Object({ routes: t.Array(SandboxPublicRouteSchema), sandbox: NamedSandboxSchema }),
    t.Object({
      resumed: t.Union([t.Literal(false), t.Literal(true)]),
      routes: t.Array(SandboxPublicRouteSchema),
      sandbox: NamedSandboxSchema,
      session: SessionSchema,
    }),
  ]),
  listSessionCommandsParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to list commands for.',
    }),
  }),
  listSessionCommandsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listSessionCommandsResponse200: t.Object({ commands: t.Array(SessionCommandSchema) }),
  runSessionCommandParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session in which to execute the command.',
    }),
  }),
  runSessionCommandQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  runSessionCommandBody: t.Object(
    {
      command: t.String({
        example: 'npm',
        description:
          'The executable or shell command to run. This is the program name without arguments.',
      }),
      args: t.Optional(
        t.Array(t.String(), {
          example: ['install', '--save', 'lodash'],
          description:
            'Arguments to pass to the command. Each argument should be a separate array element.',
        }),
      ),
      cwd: t.Optional(
        t.String({
          example: '/home/vercel-sandbox',
          description:
            'The working directory in which to execute the command. Defaults to the sandbox home directory if not specified.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', DEBUG: 'true' },
          description:
            'Additional environment variables to set for this command. These are merged with the sandbox environment.',
          default: {},
        }),
      ),
      sudo: t.Optional(
        t.Boolean({
          description: 'Execute the command with root (superuser) privileges.',
          default: false,
        }),
      ),
      wait: t.Optional(
        t.Boolean({
          description:
            'If true, returns an ND-JSON stream that emits the command status when started and again when finished. Useful for synchronously waiting for command completion.',
          default: false,
        }),
      ),
      logs: t.Optional(
        t.Boolean({
          description:
            'If true, stream the logs of the command execution in real-time via ND-JSON. This is only applicable if `wait` is also true.',
          default: false,
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          minimum: 100,
          maximum: 18000000,
          example: 30000,
          description:
            'Maximum duration in milliseconds the command may run before it is killed with SIGKILL, up to 5 hours. Enforced at exec time, independently of `wait`.',
        }),
      ),
      attachStdin: t.Optional(
        t.Boolean({
          description:
            'If true, keeps the command stdin open so it can be written to with the stdin endpoint while the command runs. When false, the command reads from an empty stdin.',
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  runSessionCommandResponse200: t.Object({ command: SessionCommandSchema }),
  getSessionCommandParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session containing the command.',
    }),
    cmdId: t.String({
      example: 'cmd_abc123',
      description: 'The unique identifier of the command to retrieve.',
    }),
  }),
  getSessionCommandQuery: t.Object({
    wait: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          'If set to "true", the request will block until the command finishes execution and the response will include its exit code. Otherwise, `exitCode` is `null` unless a previous request waited for the command to finish.',
        default: 'false',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getSessionCommandResponse200: t.Object({ command: SessionCommandSchema }),
  killSessionCommandParams: t.Object({
    cmdId: t.String({
      example: 'cmd_abc123',
      description: 'The unique identifier of the command to terminate.',
    }),
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session containing the command.',
    }),
  }),
  killSessionCommandQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  killSessionCommandBody: t.Object(
    {
      signal: t.Number({
        example: 15,
        description:
          'The POSIX signal number to send to the process. Common values: 15 (SIGTERM) for graceful termination, 9 (SIGKILL) for forced termination.',
      }),
    },
    { additionalProperties: false },
  ),
  killSessionCommandResponse200: t.Object({ command: SessionCommandSchema }),
  writeSessionCommandStdinParams: t.Object({
    cmdId: t.String({
      example: 'cmd_abc123',
      description: 'The unique identifier of the command to write to.',
    }),
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session containing the command.',
    }),
  }),
  writeSessionCommandStdinQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  writeSessionCommandStdinBody: t.Object(
    {
      data: t.Optional(
        t.String({
          maxLength: 1000000,
          example: 'aGVsbG8K',
          description:
            'Base64-encoded bytes to write to the command stdin. The request body is limited to 1 MB, so send at most about 700 KB of data per request.',
        }),
      ),
      offset: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 0,
          description:
            'The position in the command stdin where `data` starts. Bytes before the total already written are skipped, so a resent request does not write them twice. Fails with 409 if it is past the bytes written so far. Without it, `data` is appended.',
        }),
      ),
      close: t.Optional(
        t.Boolean({
          description:
            'If true, closes the command stdin after writing `data`. Use this for commands that wait for end of input.',
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  writeSessionCommandStdinResponse200: t.Object({
    bytesWritten: t.Optional(t.Number()),
    command: SessionCommandSchema,
  }),
  getSessionCommandLogsParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session containing the command.',
    }),
    cmdId: t.String({
      example: 'cmd_abc123',
      description: 'The unique identifier of the command to stream logs for.',
    }),
  }),
  getSessionCommandLogsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  stopSessionParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to stop.',
    }),
  }),
  stopSessionQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  stopSessionResponse200: t.Union([
    t.Object({ session: SessionSchema }),
    t.Object({ sandbox: NamedSandboxSchema, session: SessionSchema, snapshot: SnapshotSchema }),
  ]),
  extendSessionTimeoutParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to extend the timeout for.',
    }),
  }),
  extendSessionTimeoutQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  extendSessionTimeoutBody: t.Object(
    {
      duration: t.Number({
        minimum: 1000,
        example: 300000,
        description:
          'The amount of time in milliseconds to add to the current timeout. Must be at least 1000ms (1 second).',
      }),
    },
    { additionalProperties: false },
  ),
  extendSessionTimeoutResponse200: t.Object({ session: SessionSchema }),
  updateSessionNetworkPolicyParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to update the network policy for.',
    }),
  }),
  updateSessionNetworkPolicyQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateSessionNetworkPolicyBody: t.Union([
    t.Object(
      {
        mode: t.UnionEnum(['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'], {
          example: 'custom',
          description:
            'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
          default: undefined,
        }),
        allowedDomains: t.Optional(
          t.Array(
            t.String({
              description:
                'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
            }),
            {
              example: ['api.github.com', '*.npmjs.org'],
              description:
                'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
            },
          ),
        ),
        allowedCIDRs: t.Optional(
          t.Array(
            t.String({
              description: 'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
            }),
            {
              example: ['35.192.0.0/12', '104.16.0.0/12'],
              description:
                'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
            },
          ),
        ),
        deniedCIDRs: t.Optional(
          t.Array(t.String({ description: 'An IP address range in CIDR notation to block.' }), {
            example: ['35.192.0.0/12'],
            description:
              'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
          }),
        ),
        injectionRules: t.Optional(
          t.Array(
            t.Object(
              {
                domain: t.String({
                  description:
                    'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                }),
                headers: t.Record(t.String(), t.String(), {
                  description:
                    'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                }),
                match: t.Optional(
                  t.Object(
                    {
                      path: t.Optional(
                        t.Object(
                          {
                            exact: t.Optional(
                              t.String({
                                description:
                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                              }),
                            ),
                            startsWith: t.Optional(
                              t.String({
                                description: 'Match values that start with the given prefix.',
                              }),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'Match on the request path. Comparison is case-sensitive.',
                          },
                        ),
                      ),
                      method: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                        }),
                      ),
                      queryString: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              key: t.Optional(
                                t.Object(
                                  {
                                    exact: t.Optional(
                                      t.String({
                                        description:
                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                      }),
                                    ),
                                    startsWith: t.Optional(
                                      t.String({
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
                              value: t.Optional(
                                t.Object(
                                  {
                                    exact: t.Optional(
                                      t.String({
                                        description:
                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                      }),
                                    ),
                                    startsWith: t.Optional(
                                      t.String({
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
                      headers: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              key: t.Optional(
                                t.Object(
                                  {
                                    exact: t.Optional(
                                      t.String({
                                        description:
                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                      }),
                                    ),
                                    startsWith: t.Optional(
                                      t.String({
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
                              value: t.Optional(
                                t.Object(
                                  {
                                    exact: t.Optional(
                                      t.String({
                                        description:
                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                      }),
                                    ),
                                    startsWith: t.Optional(
                                      t.String({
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
    t.Object(
      {
        allow: t.Optional(
          t.Union([
            t.Array(t.String()),
            t.Record(
              t.String(),
              t.Array(
                t.Object(
                  {
                    match: t.Optional(
                      t.Object(
                        {
                          path: t.Optional(
                            t.Object(
                              {
                                exact: t.Optional(
                                  t.String({
                                    description:
                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                  }),
                                ),
                                startsWith: t.Optional(
                                  t.String({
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
                          method: t.Optional(
                            t.Array(t.String(), {
                              description:
                                'HTTP methods to match. Any single match succeeds (OR semantics).',
                            }),
                          ),
                          queryString: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  key: t.Optional(
                                    t.Object(
                                      {
                                        exact: t.Optional(
                                          t.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: t.Optional(
                                          t.String({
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
                                  value: t.Optional(
                                    t.Object(
                                      {
                                        exact: t.Optional(
                                          t.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: t.Optional(
                                          t.String({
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
                          headers: t.Optional(
                            t.Array(
                              t.Object(
                                {
                                  key: t.Optional(
                                    t.Object(
                                      {
                                        exact: t.Optional(
                                          t.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: t.Optional(
                                          t.String({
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
                                  value: t.Optional(
                                    t.Object(
                                      {
                                        exact: t.Optional(
                                          t.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: t.Optional(
                                          t.String({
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
                    transform: t.Optional(
                      t.Array(
                        t.Object(
                          { headers: t.Optional(t.Record(t.String(), t.String())) },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    forwardURL: t.Optional(
                      t.String({
                        description:
                          'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                      }),
                    ),
                    response: t.Optional(
                      t.Object(
                        {
                          statusCode: t.Integer({
                            minimum: 200,
                            maximum: 599,
                            description: 'HTTP status code returned to the sandbox.',
                          }),
                          headers: t.Optional(
                            t.Record(t.String(), t.String(), {
                              description:
                                'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                            }),
                          ),
                          body: t.Optional(
                            t.String({
                              description: 'UTF-8 response body. Requires `contentType`.',
                            }),
                          ),
                          contentType: t.Optional(
                            t.String({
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
        subnets: t.Optional(
          t.Object(
            { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  updateSessionNetworkPolicyResponse200: t.Object({ session: SessionSchema }),
  readSessionFileParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to read the file from.',
    }),
  }),
  readSessionFileQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  readSessionFileBody: t.Object(
    {
      cwd: t.Optional(
        t.String({
          example: '/home/vercel-sandbox',
          description:
            'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
        }),
      ),
      path: t.String({
        example: 'dist/agent-output.md',
        description:
          'The path of the file to read. Can be absolute or relative to the working directory.',
      }),
    },
    { additionalProperties: false },
  ),
  createSessionDirectoryParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to create the directory in.',
    }),
  }),
  createSessionDirectoryQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSessionDirectoryBody: t.Object(
    {
      cwd: t.Optional(
        t.String({
          example: '/home/vercel-sandbox',
          description:
            'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
        }),
      ),
      path: t.String({
        example: 'src/components',
        description:
          'The path of the directory to create. Can be absolute or relative to the working directory.',
      }),
      recursive: t.Optional(
        t.Boolean({
          description:
            'If true, creates parent directories as needed (like `mkdir -p`). If false, fails if parent directories do not exist.',
          default: true,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSessionDirectoryResponse200: t.Object({}),
  writeSessionFilesParams: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to write files to.',
    }),
  }),
  writeSessionFilesQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  writeSessionFilesHeaders: t.Object({
    'x-cwd': t.Optional(
      t.String({
        example: '/home/vercel-sandbox',
        description:
          'The target directory where the tarball contents will be extracted. If not specified, files are extracted to the sandbox home directory.',
      }),
    ),
  }),
  writeSessionFilesResponse200: t.Object({}),
  createSandboxesSessionsBySessionIdSnapshotV2Params: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to snapshot.',
    }),
  }),
  createSandboxesSessionsBySessionIdSnapshotV2Query: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesSessionsBySessionIdSnapshotV2Body: t.Object(
    {
      expiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          description:
            'The number of milliseconds after which the snapshot will expire and be deleted. Use 0 for no expiration.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesSessionsBySessionIdSnapshotV2Response201: t.Object({
    session: SessionSchema,
    snapshot: SnapshotSchema,
  }),
  createSandboxesByNameForkV2Params: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 128,
      description: 'Name of the source sandbox to fork.',
    }),
  }),
  createSandboxesByNameForkV2Query: t.Object({
    projectId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The ID of the project the source sandbox belongs to. Required unless authenticating with an OIDC token.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesByNameForkV2Body: t.Object(
    {
      networkPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              mode: t.UnionEnum(
                ['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'],
                {
                  example: 'custom',
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  default: undefined,
                },
              ),
              allowedDomains: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    example: ['api.github.com', '*.npmjs.org'],
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                  },
                ),
              ),
              allowedCIDRs: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    example: ['35.192.0.0/12', '104.16.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                  },
                ),
              ),
              deniedCIDRs: t.Optional(
                t.Array(
                  t.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    example: ['35.192.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                  },
                ),
              ),
              injectionRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      domain: t.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: t.Record(t.String(), t.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: t.Optional(
                        t.Object(
                          {
                            path: t.Optional(
                              t.Object(
                                {
                                  exact: t.Optional(
                                    t.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: t.Optional(
                                    t.String({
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
                            method: t.Optional(
                              t.Array(t.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                            headers: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
          t.Object(
            {
              allow: t.Optional(
                t.Union([
                  t.Array(t.String()),
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object(
                        {
                          match: t.Optional(
                            t.Object(
                              {
                                path: t.Optional(
                                  t.Object(
                                    {
                                      exact: t.Optional(
                                        t.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: t.Optional(
                                        t.String({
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
                                method: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                headers: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                          transform: t.Optional(
                            t.Array(
                              t.Object(
                                { headers: t.Optional(t.Record(t.String(), t.String())) },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: t.Optional(
                            t.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: t.Optional(
                            t.Object(
                              {
                                statusCode: t.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: t.Optional(
                                  t.Record(t.String(), t.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: t.Optional(
                                  t.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: t.Optional(
                                  t.String({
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
              subnets: t.Optional(
                t.Object(
                  { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      resources: t.Optional(
        t.Object(
          {
            vcpus: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 2,
                description:
                  'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                default: 2,
              }),
            ),
            memory: t.Optional(
              t.Integer({
                minimum: 2048,
                maximum: 9007199254740991,
                example: 4096,
                description:
                  'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
              }),
            ),
          },
          { additionalProperties: false, description: 'Resources to define the VM' },
        ),
      ),
      ports: t.Optional(
        t.Array(
          t.Not(t.Literal(23456), {
            description:
              'A port number to expose from the sandbox. Must be between 1024 and 65535.',
          }),
          {
            maxItems: 15,
            uniqueItems: true,
            example: [3000, 4000],
            description:
              'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
          },
        ),
      ),
      image: t.Optional(t.String({ maxLength: 255, description: 'Image to use for the sandbox.' })),
      timeout: t.Optional(
        t.Integer({
          minimum: 1000,
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', HELLO: 'world' },
          description:
            'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
          default: {},
        }),
      ),
      mounts: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              drive: t.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 64,
                description: 'Name of the drive to mount. The drive must already exist.',
              }),
              mode: t.Optional(
                t.UnionEnum(['snapshot', 'read-write'], {
                  description:
                    'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                  default: undefined,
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
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'The Vercel region in which to create the sandbox.',
            default: [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
          },
        ),
      ),
      failoverRegions: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
            { default: undefined },
          ),
          {
            maxItems: 19,
            uniqueItems: true,
            example: ['sfo1', 'cle1'],
            description:
              'The regions the sandbox falls back to when it cannot be created in `region`.',
          },
        ),
      ),
      networkId: t.Optional(
        t.String({
          maxLength: 255,
          description: 'The Connect network id for the target Secure Compute private network.',
        }),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          example: 'my-sandbox-fork',
          description:
            'Name for the forked sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores). A random name is generated when omitted.',
        }),
      ),
      persistent: t.Optional(
        t.Boolean({
          description:
            'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to the source sandbox setting.',
        }),
      ),
      snapshotExpiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          example: 604800000,
          description:
            'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
        }),
      ),
      expiryNotificationLeadTime: t.Optional(
        t.Integer({
          minimum: 60000,
          maximum: 3600000,
          example: 300000,
          description:
            'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. Defaults to the source sandbox setting.',
        }),
      ),
      keepLastSnapshots: t.Optional(
        t.Object(
          {
            count: t.Integer({
              minimum: 1,
              maximum: 10,
              description: 'Number of most recent snapshots to keep.',
            }),
            expiration: t.Optional(
              t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
                description:
                  'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
              }),
            ),
            deleteEvicted: t.Optional(
              t.Boolean({
                description: 'Whether to immediately delete evicted snapshots. Defaults to true.',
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
      tags: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 256 }), {
          maxProperties: 5,
          example: { env: 'staging', team: 'platform' },
          description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesByNameForkV2Response200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  inviteUserToTeamParams: t.Object({
    teamId: t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' }),
  }),
  inviteUserToTeamQuery: t.Object({ slug: t.Optional(t.String({ example: 'my-team-url-slug' })) }),
  inviteUserToTeamBody: t.Array(
    t.Object({
      email: t.String({
        format: 'email',
        example: 'john@example.com',
        description: 'The email address of the user to invite',
      }),
      role: t.Optional(
        t.UnionEnum(
          [
            'OWNER',
            'MEMBER',
            'DEVELOPER',
            'SECURITY',
            'BILLING',
            'VIEWER',
            'VIEWER_FOR_PLUS',
            'CONTRIBUTOR',
          ],
          { example: 'VIEWER', description: 'The role of the user to invite', default: 'VIEWER' },
        ),
      ),
      projects: t.Optional(
        t.Array(
          t.Object(
            {
              projectId: t.String({
                maxLength: 64,
                example: 'prj_ndlgr43fadlPyCtREAqxxdyFK',
                description: 'The ID of the project.',
              }),
              role: t.UnionEnum(['ADMIN', 'PROJECT_VIEWER', 'PROJECT_DEVELOPER', 'PROJECT_GUEST'], {
                example: 'ADMIN',
                description: 'Sets the project roles for the invited user',
                default: undefined,
              }),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    }),
  ),
  getTeamParams: t.Object({ teamId: t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' }) }),
  getTeamQuery: t.Object({ slug: t.Optional(t.String({ example: 'my-team-url-slug' })) }),
  patchTeamParams: t.Object({ teamId: t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' }) }),
  patchTeamQuery: t.Object({ slug: t.Optional(t.String({ example: 'my-team-url-slug' })) }),
  patchTeamBody: t.Object(
    {
      avatar: t.Optional(
        t.Union([
          t.String({
            pattern: '^[0-9a-f]+$',
            maxLength: 40,
            description: 'The hash value of an uploaded image, or `null` to clear the avatar.',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.String({
          maxLength: 140,
          example: 'Our mission is to make cloud computing accessible to everyone',
          description:
            'A short text that describes the team. Set to an empty string to clear the description. Omit to keep the current description.',
        }),
      ),
      emailDomain: t.Optional(
        t.Union([t.String({ format: 'regex', example: 'example.com' }), t.Null()]),
      ),
      name: t.Optional(
        t.String({ maxLength: 256, example: 'My Team', description: 'The name of the team.' }),
      ),
      previewDeploymentSuffix: t.Optional(
        t.Union([
          t.String({
            format: 'hostname',
            example: 'example.dev',
            description: 'Suffix that will be used for all preview deployments.',
          }),
          t.Null(),
        ]),
      ),
      regenerateInviteCode: t.Optional(
        t.Boolean({
          example: true,
          description: 'Create a new invite code and replace the current one.',
        }),
      ),
      saml: t.Optional(
        t.Object(
          {
            enforced: t.Optional(
              t.Boolean({
                example: true,
                description: 'Require that members of the team use SAML Single Sign-On.',
              }),
            ),
            roles: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.UnionEnum(
                    [
                      'OWNER',
                      'MEMBER',
                      'DEVELOPER',
                      'SECURITY',
                      'BILLING',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                      'CONTRIBUTOR',
                    ],
                    { default: undefined },
                  ),
                  t.Object(
                    { accessGroupId: t.String({ pattern: '^ag_[A-z0-9_ -]+$' }) },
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
      slug: t.Optional(t.String({ example: 'my-team', description: 'A new slug for the team.' })),
      enablePreviewFeedback: t.Optional(
        t.String({
          example: 'on',
          description: 'Enable preview toolbar: one of on, off or default.',
        }),
      ),
      enableProductionFeedback: t.Optional(
        t.String({
          example: 'on',
          description: 'Enable production toolbar: one of on, off or default.',
        }),
      ),
      sensitiveEnvironmentVariablePolicy: t.Optional(
        t.String({
          example: 'on',
          description: 'Sensitive environment variable policy: one of on, off or default.',
        }),
      ),
      disjunctiveProductionSecretPolicy: t.Optional(
        t.String({
          example: 'on',
          description:
            'Require production secrets to be in their own environment group: one of on, off or default.',
        }),
      ),
      remoteCaching: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                example: true,
                description: 'Enable or disable remote caching for the team.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Whether or not remote caching is enabled for the team',
          },
        ),
      ),
      hideIpAddresses: t.Optional(
        t.Boolean({
          example: false,
          description: 'Display or hide IP addresses in Monitoring queries.',
        }),
      ),
      hideIpAddressesInLogDrains: t.Optional(
        t.Boolean({ example: false, description: 'Display or hide IP addresses in Log Drains.' }),
      ),
      dpAccessRequestsMode: t.Optional(
        t.UnionEnum(['all', 'none', 'email-domain'], {
          example: 'none',
          description: 'Controls who can request access to protected deployments.',
          default: undefined,
        }),
      ),
      requireVerifiedCommits: t.Optional(
        t.Boolean({
          example: true,
          description:
            'When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created.',
        }),
      ),
      disableRepositoryDispatchEvents: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting.',
        }),
      ),
      defaultDeploymentProtection: t.Optional(
        t.Object(
          {
            passwordProtection: t.Optional(
              t.Union([
                t.Object(
                  {
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                        'all_except_custom_domains',
                      ],
                      {
                        description:
                          'Specify if the password will apply to every Deployment Target or just Preview',
                        default: undefined,
                      },
                    ),
                    password: t.Optional(
                      t.Union([
                        t.String({
                          maxLength: 72,
                          description:
                            'The password that will be used to protect Project Deployments',
                        }),
                        t.Null(),
                      ]),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Allows to protect project deployments with a password',
                  },
                ),
                t.Null(),
              ]),
            ),
            ssoProtection: t.Optional(
              t.Union([
                t.Object(
                  {
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                        'all_except_custom_domains',
                      ],
                      {
                        description:
                          'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                        default: 'preview',
                      },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          {
            additionalProperties: false,
            description: 'Default deployment protection settings for new projects.',
          },
        ),
      ),
      defaultPassport: t.Optional(
        t.Union([
          t.Object(
            {
              connectorId: t.String(),
              deploymentType: t.Optional(
                t.UnionEnum(
                  [
                    'all',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                    'all_except_custom_domains',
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
          t.Null(),
        ]),
      ),
      defaultExpirationSettings: t.Optional(
        t.Object(
          {
            expiration: t.Optional(
              t.UnionEnum(
                ['3y', '2y', '1y', '6m', '3m', '2m', '1m', '2w', '1w', '1d', 'unlimited'],
                {
                  example: '1y',
                  description: 'The time period to keep non-production deployments for',
                  default: undefined,
                },
              ),
            ),
            expirationProduction: t.Optional(
              t.UnionEnum(
                ['3y', '2y', '1y', '6m', '3m', '2m', '1m', '2w', '1w', '1d', 'unlimited'],
                {
                  example: '1y',
                  description: 'The time period to keep production deployments for',
                  default: undefined,
                },
              ),
            ),
            expirationCanceled: t.Optional(
              t.UnionEnum(['1y', '6m', '3m', '2m', '1m', '2w', '1w', '1d', 'unlimited'], {
                example: '1y',
                description: 'The time period to keep canceled deployments for',
                default: undefined,
              }),
            ),
            expirationErrored: t.Optional(
              t.UnionEnum(['1y', '6m', '3m', '2m', '1m', '2w', '1w', '1d', 'unlimited'], {
                example: '1y',
                description: 'The time period to keep errored deployments for',
                default: undefined,
              }),
            ),
            keepCurrentRetention: t.Optional(
              t.Boolean({
                description:
                  'When true, opts a Pro team out of the upcoming deployment-storage retention reduce. Does not change expiration settings. Unmetered teams also require acknowledgeStorageBilling.',
              }),
            ),
            acknowledgeStorageBilling: t.Optional(
              t.Boolean({
                description:
                  'Required with keepCurrentRetention for unmetered Pro teams; acknowledges that keeping current retention will incur storage billing on a later date.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      deploymentPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              gitSources: t.Optional(
                t.Union([
                  t.Array(
                    t.Object(
                      {
                        enabled: t.Boolean(),
                        environments: t.Array(
                          t.Union([
                            t.Object(
                              {
                                type: t.Literal('system'),
                                target: t.UnionEnum(['production', 'preview'], {
                                  default: undefined,
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              { type: t.Literal('custom'), environmentId: t.String() },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                        sources: t.Array(
                          t.Union([
                            t.Object(
                              {
                                provider: t.UnionEnum(['github', 'bitbucket'], {
                                  default: undefined,
                                }),
                                org: t.String(),
                                repo: t.Optional(t.String()),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              {
                                provider: t.Literal('gitlab'),
                                namespace: t.String(),
                                project: t.Optional(t.String()),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  t.String(),
                ]),
              ),
              deploymentSources: t.Optional(
                t.Union([
                  t.Array(
                    t.Object(
                      {
                        enabled: t.Boolean(),
                        environments: t.Array(
                          t.Union([
                            t.Object(
                              {
                                type: t.Literal('system'),
                                target: t.UnionEnum(['production', 'preview'], {
                                  default: undefined,
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            t.Object(
                              { type: t.Literal('custom'), environmentId: t.String() },
                              { additionalProperties: false },
                            ),
                          ]),
                        ),
                        sources: t.Array(
                          t.UnionEnum(
                            ['git', 'cli', 'rest-api', 'deploy-hook', 'integration', 'v0'],
                            { default: undefined },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  t.String(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Composable deployment-time policy. Each rule type holds a list of rules, one per environment scope.',
            },
          ),
          t.String(),
        ]),
      ),
      strictDeploymentProtectionSettings: t.Optional(
        t.Object(
          {
            enabled: t.Boolean({
              example: true,
              description: 'Enable or disable strict deployment protection settings.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'When enabled, deployment protection settings require stricter permissions (owner-only).',
          },
        ),
      ),
      strictShareableLinks: t.Optional(
        t.Object(
          {
            enabled: t.Boolean({
              example: true,
              description: 'Enable or disable requiring Owner role to create shareable links.',
            }),
          },
          {
            additionalProperties: false,
            description: 'When enabled, creating shareable links requires Owner role.',
          },
        ),
      ),
      strictPasswordProtectionSettings: t.Optional(
        t.Object(
          {
            enabled: t.Boolean({
              example: true,
              description:
                'Enable or disable requiring Owner role to change project password protection.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'When enabled, adding, changing, or removing project password protection requires Owner role.',
          },
        ),
      ),
      strictConnectors: t.Optional(
        t.Object(
          {
            enabled: t.Boolean({
              example: true,
              description: 'Enable or disable requiring Owner role to manage connectors.',
            }),
          },
          {
            additionalProperties: false,
            description: 'When enabled, creating and managing connectors requires Owner role.',
          },
        ),
      ),
      nsnbConfig: t.Optional(
        t.Union([
          t.Object(
            {
              preference: t.UnionEnum(['auto-approval', 'manual-approval', 'block'], {
                description: 'The NSNB preference for the team.',
                default: undefined,
              }),
            },
            { additionalProperties: false, description: 'NSNB configuration for the team.' },
          ),
          t.String(),
        ]),
      ),
      defaultProjectJobs: t.Optional(
        t.Union([
          t.Object(
            {
              lint: t.Optional(
                t.Object({ targets: t.Array(t.String()) }, { additionalProperties: false }),
              ),
              typecheck: t.Optional(
                t.Object({ targets: t.Array(t.String()) }, { additionalProperties: false }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Default job configuration applied to new projects created in this team.',
            },
          ),
          t.String(),
        ]),
      ),
      resourceConfig: t.Optional(
        t.Object(
          {
            buildMachine: t.Optional(
              t.Object(
                {
                  default: t.Optional(
                    t.UnionEnum(['basic', 'enhanced', 'turbo', 'standard', 'elastic'], {
                      example: 'standard',
                      description:
                        'Default build machine type for new builds: standard, enhanced, turbo, or elastic.',
                      default: undefined,
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Build machine configuration.' },
              ),
            ),
          },
          { additionalProperties: false, description: 'Resource configuration for the team.' },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getTeamsQuery: t.Object({
    limit: t.Optional(
      t.Number({ example: 20, description: 'Maximum number of Teams which may be returned.' }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Timestamp (in milliseconds) to only include Teams created since then.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Timestamp (in milliseconds) to only include Teams created until then.',
      }),
    ),
  }),
  getTeamsResponse200: t.Union([
    t.Object({ pagination: PaginationSchema, teams: t.Array(TeamSchema) }),
    t.Object(
      { pagination: PaginationSchema, teams: t.Array(t.Union([TeamSchema, TeamLimitedSchema])) },
      { description: 'A paginated list of teams.' },
    ),
  ]),
  uploadFileQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  uploadFileHeaders: t.Object({
    'content-length': t.Optional(t.Number({ description: 'The file size in bytes' })),
    'x-vercel-digest': t.Optional(
      t.String({ maxLength: 40, description: 'The file SHA1 used to check the integrity' }),
    ),
    'x-now-digest': t.Optional(
      t.String({
        maxLength: 40,
        description: 'The file SHA1 used to check the integrity',
        deprecated: true,
      }),
    ),
    'x-now-size': t.Optional(
      t.Number({
        description: 'The file size as an alternative to `Content-Length`',
        deprecated: true,
      }),
    ),
  }),
  uploadFileBody: t.Uint8Array(),
  uploadFileResponse200: t.Union([
    t.Object({
      urls: t.Array(t.String(), {
        example: ['example-upload.aws.com'],
        description: 'Array of URLs where the file was updated',
      }),
    }),
    t.Object({}),
  ]),
  getAuthUserResponse200: t.Object(
    { user: t.Union([AuthUserSchema, AuthUserLimitedSchema]) },
    { description: 'Successful response.' },
  ),
  getRootResponse200: t.Object({}),
  getByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    digest: t.String({
      pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
      maxLength: 255,
      example: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description: 'Content-addressable digest (algorithm:hex).',
    }),
  }),
  deleteByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    digest: t.String({
      pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
      maxLength: 255,
      example: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description: 'Content-addressable digest (algorithm:hex).',
    }),
  }),
  headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    digest: t.String({
      pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
      maxLength: 255,
      example: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description: 'Content-addressable digest (algorithm:hex).',
    }),
  }),
  headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigestResponse200: t.Unknown(),
  getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    uuid: t.String({
      pattern: '^[a-f0-9]{40}$',
      maxLength: 40,
      example: '0123456789abcdef0123456789abcdef01234567',
      description: 'Blob upload session identifier.',
    }),
  }),
  getByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse204: t.Unknown(),
  replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    uuid: t.String({
      pattern: '^[a-f0-9]{40}$',
      maxLength: 40,
      example: '0123456789abcdef0123456789abcdef01234567',
      description: 'Blob upload session identifier.',
    }),
  }),
  replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidQuery: t.Object({
    digest: t.String({
      pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
      maxLength: 255,
      example: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description: 'Content-addressable digest (algorithm:hex).',
    }),
  }),
  replaceByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse201: t.Unknown(),
  deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    uuid: t.String({
      pattern: '^[a-f0-9]{40}$',
      maxLength: 40,
      example: '0123456789abcdef0123456789abcdef01234567',
      description: 'Blob upload session identifier.',
    }),
  }),
  deleteByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse204: t.Unknown(),
  updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    uuid: t.String({
      pattern: '^[a-f0-9]{40}$',
      maxLength: 40,
      example: '0123456789abcdef0123456789abcdef01234567',
      description: 'Blob upload session identifier.',
    }),
  }),
  updateByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsByUuidResponse202: t.Unknown(),
  createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
  }),
  createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsQuery: t.Object({
    mount: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
        maxLength: 255,
        description: 'Digest of the blob to mount from another repository.',
      }),
    ),
    from: t.Optional(
      t.String({
        pattern:
          '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?\\\\/[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?\\\\/[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
        maxLength: 255,
        description: 'Source repository to mount the blob from.',
      }),
    ),
  }),
  createByTeamSlugByProjectSlugByRepositoryNameBlobsUploadsResponse202: t.Unknown(),
  getByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    reference: t.String({
      pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
      maxLength: 255,
      example: 'latest',
      description: 'Manifest reference: a tag or digest.',
    }),
  }),
  replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    reference: t.String({
      pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
      maxLength: 255,
      example: 'latest',
      description: 'Manifest reference: a tag or digest.',
    }),
  }),
  replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse201: t.Unknown(),
  deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    reference: t.String({
      pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
      maxLength: 255,
      example: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description: 'Content-addressable digest (algorithm:hex).',
    }),
  }),
  deleteByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse202: t.Unknown(),
  headByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
    reference: t.String({
      pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
      maxLength: 255,
      example: 'latest',
      description: 'Manifest reference: a tag or digest.',
    }),
  }),
  headByTeamSlugByProjectSlugByRepositoryNameManifestsByReferenceResponse200: t.Unknown(),
  getByTeamSlugByProjectSlugByRepositoryNameTagsListParams: t.Object({
    teamSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'team-slug',
      description: 'Single Docker repository team slug component.',
    }),
    projectSlug: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
      maxLength: 255,
      example: 'project-slug',
      description: 'Single Docker repository project slug component.',
    }),
    repositoryName: t.String({
      pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
      maxLength: 255,
      example: 'nginx',
      description: 'Single Docker repository name component.',
    }),
  }),
  getByTeamSlugByProjectSlugByRepositoryNameTagsListQuery: t.Object({
    n: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    last: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'Opaque pagination cursor returned by a previous list response.',
      }),
    ),
  }),
  getByTeamSlugByProjectSlugByRepositoryNameTagsListResponse200: t.Object({
    name: t.String(),
    tags: t.Array(t.String()),
  }),
  listVercelCiInvocationsQuery: t.Object({
    provider: t.Optional(
      t.UnionEnum(['github', 'gitlab', 'bitbucket', 'vercel', 'cursor-origin'], {
        description: 'Repository provider (e.g., \\"github\\").',
        default: undefined,
      }),
    ),
    repository: t.Optional(
      t.String({ description: 'Repository slug (e.g., \\"vercel/next.js\\").' }),
    ),
    branchName: t.Optional(t.String({ description: 'Branch name (e.g., \\"main\\").' })),
    snapshot: t.Optional(t.String({ description: 'Snapshot/commit hash.' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'new',
            'awaiting_admission',
            'awaiting_approval',
            'skipped',
            'bootstrapping',
            'bootstrapping_failed',
            'snapshotted',
            'sandbox_named',
            'jobs_on_hive_clone_dispatched',
            'jobs_on_hive_dispatched',
            'jobs_on_hive_completed',
            'jobs_on_hive_failed',
            'awaiting_jobs',
            'completed',
          ],
          { default: undefined },
        ),
        { minItems: 1 },
      ),
    ),
    conclusion: t.Optional(
      t.Array(t.UnionEnum(['succeeded', 'failed', 'skipped'], { default: undefined }), {
        minItems: 1,
      }),
    ),
    source: t.Optional(
      t.Array(t.UnionEnum(['vercel-ci', 'vercel-native-checks'], { default: undefined }), {
        minItems: 1,
      }),
    ),
    authorGitHubId: t.Optional(t.String()),
    author: t.Optional(t.String({ description: 'GitHub author login.' })),
    createdAfter: t.Optional(t.Number()),
    createdBefore: t.Optional(t.Number()),
    limit: t.Optional(
      t.Number({ description: 'Number of results per page (default: 20, max: 100).' }),
    ),
    cursor: t.Optional(t.String({ description: 'Pagination cursor from a previous response.' })),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listVercelCiInvocationsResponse200: t.Object({
    invocations: t.Array(
      t.Object({
        invocationId: t.String(),
        attempt: t.Number(),
        teamId: t.String(),
        source: t.Union([
          t.Object({ type: t.Literal('vercel-ci') }),
          t.Object({
            type: t.Literal('vercel-native-checks'),
            deploymentId: t.String(),
            projectId: t.String(),
            deploymentTargetSlug: t.String(),
          }),
        ]),
        createdAt: t.Number(),
        repositoryKey: t.String(),
        ref: t.String(),
        commitSha: t.String(),
        skipped: t.Optional(t.Object({ reason: t.String() })),
        bootstrappingStarted: t.Optional(t.Object({ startedAt: t.Number() })),
        bootstrappingFailed: t.Optional(t.Object({ reason: t.String() })),
        sandboxSnapshotted: t.Optional(
          t.Object({
            sandboxSnapshotId: t.String(),
            workingDirectory: t.String(),
            snapshottedAt: t.Optional(t.Number()),
          }),
        ),
        sandboxNamed: t.Optional(
          t.Object({
            sandboxName: t.String(),
            workingDirectory: t.String(),
            readyAt: t.Optional(t.Number()),
          }),
        ),
        jobDefinitionsCreated: t.Optional(
          t.Object({
            names: t.Array(t.String()),
            source: t.Optional(
              t.Union([
                t.Literal('turbo-json'),
                t.Literal('vercel-ci-config'),
                t.Literal('project-settings'),
              ]),
            ),
            scheduledAt: t.Optional(t.Number()),
          }),
        ),
        completed: t.Optional(
          t.Object({
            completedAt: t.Number(),
            conclusion: t.Optional(
              t.Union([t.Literal('succeeded'), t.Literal('failed'), t.Literal('skipped')]),
            ),
          }),
        ),
        setupConclusion: t.Optional(
          t.Object(
            {
              result: t.Union([t.Literal('succeeded'), t.Literal('failed'), t.Literal('skipped')]),
            },
            {
              description:
                'The terminal setup result. Omitted while invocation setup is still running.',
            },
          ),
        ),
        runConclusion: t.Optional(
          t.Object(
            {
              result: t.Union([t.Literal('succeeded'), t.Literal('failed'), t.Literal('skipped')]),
            },
            {
              description:
                'The aggregate outcome of every job in the invocation. Omitted while jobs are still running. Any failed job → "failed"; any (non-cascade) skipped job → "skipped"; else "succeeded". Present on completed invocations written after the field shipped; absent on older rows.',
            },
          ),
        ),
        status: t.Union([
          t.Literal('new'),
          t.Literal('awaiting_admission'),
          t.Literal('awaiting_approval'),
          t.Literal('skipped'),
          t.Literal('bootstrapping'),
          t.Literal('bootstrapping_failed'),
          t.Literal('snapshotted'),
          t.Literal('sandbox_named'),
          t.Literal('jobs_on_hive_clone_dispatched'),
          t.Literal('jobs_on_hive_dispatched'),
          t.Literal('jobs_on_hive_completed'),
          t.Literal('jobs_on_hive_failed'),
          t.Literal('awaiting_jobs'),
          t.Literal('completed'),
        ]),
      }),
    ),
    repositories: t.Object({}),
    pagination: t.Object({ nextCursor: t.Optional(t.String()) }),
  }),
  listVercelCiInvocationsResponse401: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listVercelCiInvocationsResponse403: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listVercelCiInvocationsResponse429: t.Object({
    error: t.Object({ code: t.String(), name: t.String(), message: t.String(), limit: t.Number() }),
  }),
  listVercelCiInvocationsResponse500: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listVercelCiBranchesQuery: t.Object({
    query: t.Optional(t.String({ maxLength: 100 })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 50 })),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listVercelCiBranchesResponse200: t.Object({
    branches: t.Array(t.Object({ name: t.String(), count: t.Number() })),
  }),
  listVercelCiBranchesResponse401: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listVercelCiBranchesResponse403: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listVercelCiBranchesResponse429: t.Object({
    error: t.Object({ code: t.String(), name: t.String(), message: t.String(), limit: t.Number() }),
  }),
  listVercelCiBranchesResponse500: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  listDeploymentAliasesParams: t.Object({
    deploymentId: t.String({
      example: 'dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa',
      description: 'The ID of the deployment the aliases should be listed for',
    }),
  }),
  listDeploymentAliasesQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listDeploymentAliasesResponse200: t.Object({
    aliases: t.Array(
      t.Object(
        {
          alias: t.String({
            example: 'my-alias.vercel.app',
            description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
          }),
          created: t.Date({
            example: '2017-04-26T23:00:34.232Z',
            description: 'The date when the alias was created',
          }),
          protectionBypass: t.Optional(
            t.Record(
              t.String(),
              t.Union([
                t.Object(
                  {
                    createdAt: t.Number(),
                    createdBy: t.String(),
                    expires: t.Optional(t.Number()),
                    scope: t.Literal('shareable-link'),
                  },
                  { description: 'The protection bypass for the alias' },
                ),
                t.Object(
                  {
                    access: t.UnionEnum(['granted', 'requested'], { default: undefined }),
                    createdAt: t.Number(),
                    lastUpdatedAt: t.Number(),
                    lastUpdatedBy: t.String(),
                    scope: t.Literal('user'),
                  },
                  { description: 'The protection bypass for the alias' },
                ),
                t.Object(
                  {
                    createdAt: t.Number(),
                    createdBy: t.String(),
                    scope: t.Literal('alias-protection-override'),
                  },
                  { description: 'The protection bypass for the alias' },
                ),
                t.Object(
                  {
                    createdAt: t.Number(),
                    lastUpdatedAt: t.Number(),
                    lastUpdatedBy: t.String(),
                    scope: t.Literal('email_invite'),
                  },
                  { description: 'The protection bypass for the alias' },
                ),
              ]),
              { description: 'The protection bypass for the alias' },
            ),
          ),
          redirect: t.Optional(
            t.Union([
              t.String({
                description: 'Target destination domain for redirect when the alias is a redirect',
              }),
              t.Null(),
            ]),
          ),
          uid: t.String({
            example: '2WjyKQmM8ZnGcJsPWMrHRHrE',
            description: 'The unique identifier of the alias',
          }),
        },
        { description: 'A list of the aliases assigned to the deployment' },
      ),
      { description: 'A list of the aliases assigned to the deployment' },
    ),
  }),
  assignAliasParams: t.Object({ deploymentId: t.String() }),
  assignAliasQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  assignAliasBody: t.Object({
    alias: t.Optional(
      t.String({
        example: 'my-alias.vercel.app',
        description: 'The alias we want to assign to the deployment defined in the URL',
      }),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        }),
        t.Null(),
      ]),
    ),
  }),
  assignAliasResponse200: t.Object({
    alias: t.String({ example: 'my-alias.vercel.app', description: 'The assigned alias name' }),
    created: t.Date({
      example: '2017-04-26T23:00:34.232Z',
      description: 'The date when the alias was created',
    }),
    oldDeploymentId: t.Optional(
      t.Union([
        t.String({
          example: 'dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa',
          description:
            'The unique identifier of the previously aliased deployment, only received when the alias was used before',
        }),
        t.Null(),
      ]),
    ),
    uid: t.String({
      example: '2WjyKQmM8ZnGcJsPWMrHRHrE',
      description: 'The unique identifier of the alias',
    }),
  }),
  deleteAliasParams: t.Object({ aliasId: t.String() }),
  deleteAliasQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAliasResponse200: t.Object({ status: t.Literal('SUCCESS') }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
