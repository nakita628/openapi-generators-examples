import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccessTokenPostSchema,
  ContextInstanceSchema,
  ContextSearchSchema,
  CreateApprovalRequestRequestSchema,
  CreatePipelineReleaseInputSchema,
  CreateReleasePipelineInputSchema,
  CreateWorkflowTemplateInputSchema,
  CustomRolePostSchema,
  CustomWorkflowInputSchema,
  DestinationPostSchema,
  EnvironmentPostSchema,
  ExperimentPatchInputSchema,
  ExperimentPostSchema,
  ExtinctionListPostSchema,
  FeatureFlagBodySchema,
  FlagCopyConfigPostSchema,
  FlagImportConfigurationPostSchema,
  FlagScheduledChangesInputSchema,
  FlagTriggerInputSchema,
  HoldoutPatchInputSchema,
  HoldoutPostRequestSchema,
  IntegrationConfigurationPostSchema,
  IntegrationDeliveryConfigurationPostSchema,
  IterationInputSchema,
  JSONPatchSchema,
  LayerPatchInputSchema,
  LayerPostSchema,
  MemberTeamsPostInputSchema,
  MetricGroupPostSchema,
  MetricPostSchema,
  NewMemberFormListPostSchema,
  PatchWithCommentSchema,
  PostFlagScheduledChangesInputSchema,
  ProjectPostSchema,
  RandomizationSettingsPutSchema,
  RelayAutoConfigPostSchema,
  SegmentBodySchema,
  SegmentUserStateSchema,
  StatementPostListSchema,
  UpdatePhaseStatusInputSchema,
  UpdateReleasePipelineInputSchema,
  UpsertContextKindPayloadSchema,
  UpsertFlagDefaultsPayloadSchema,
  ValuePutSchema,
  ApprovalRequestPatchInputSchema,
  CompleteSetupPostBodySchema,
  CreateCopyFlagConfigApprovalRequestRequestSchema,
  CreateFlagConfigApprovalRequestRequestSchema,
  FlagLinkPostSchema,
  FlagSempatchSchema,
  MembersPatchInputSchema,
  OauthClientPostSchema,
  PatchFlagsRequestSchema,
  PatchSegmentExpiringTargetInputRepSchema,
  PatchSegmentRequestSchema,
  PatchUsersRequestSchema,
  PostApprovalRequestApplyRequestSchema,
  PostApprovalRequestReviewRequestSchema,
  PutBranchSchema,
  RepositoryPostSchema,
  SubscriptionPostSchema,
  TeamPatchInputSchema,
  TeamPostInputSchema,
  TeamsPatchInputSchema,
  TriggerPostSchema,
  WarehouseSetupScriptPostBodySchema,
  WebhookPostSchema,
  AIConfigPostSchema,
  AIConfigPatchSchema,
  AIConfigVariationPostSchema,
  AIConfigVariationPatchSchema,
  ModelConfigPostSchema,
  ModelConfigPatchSchema,
  RestrictedModelsRequestSchema,
  AIConfigTargetingPatchSchema,
  AIToolPostSchema,
  AIToolPatchSchema,
  PromptSnippetPostSchema,
  PromptSnippetPatchSchema,
  AgentSkillPostSchema,
  AgentSkillPatchSchema,
  AgentGraphPostSchema,
  AgentGraphPatchSchema,
  AgentOptimizationPatchSchema,
  AgentOptimizationPostSchema,
  AgentOptimizationResultPostSchema,
  AgentOptimizationResultPatchSchema,
  CreateAnnouncementBodySchema,
  AnnouncementJSONPatchSchema,
  ApprovalRequestSettingsPatchSchema,
  ViewPostSchema,
  ViewPatchSchema,
  ViewLinkRequestSchema,
  StartEnvironmentReleaseRequestSchema,
  StopEnvironmentReleaseRequestSchema,
  PostEnvironmentReleasePlanRequestSchema,
  PutEnvironmentReleasePlanRequestSchema,
  PutDefaultEnvironmentReleasePlanRequestSchema,
  CreateFlagReleasePlanRequestSchema,
  PutFlagReleasePlanRequestSchema,
  PostSegmentScheduledChangeInputSchema,
  PatchSegmentScheduledChangeInputSchema,
  CreateIpAllowlistEntryRequestSchema,
  PatchIpAllowlistConfigRequestSchema,
  PatchIpAllowlistEntryRequestSchema,
  SdkKeyPostSchema,
  SdkKeyPatchSchema,
  SdkKeyViewsPutSchema,
  AdaptiveTriggerResourceKindSchema,
  CreateAdaptiveTriggerRequestSchema,
  UpdateAdaptiveTriggerRequestSchema,
  InsightsRepositoryProjectMappingsSchema,
  PostDeploymentEventInputSchema,
  PostInsightGroupParamsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v2', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/account/relay-auto-configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/account/relay-auto-configs',
    sValidator('json', RelayAutoConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The relay auto config id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The relay auto config id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The relay auto config id' }) }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The Relay Proxy configuration ID' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expiry: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of applications to return. Defaults to 10.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      z.object({ applicationKey: z.string().meta({ description: 'The application key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      z.object({ applicationKey: z.string().meta({ description: 'The application key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      z.object({ applicationKey: z.string().meta({ description: 'The application key' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    sValidator(
      'param',
      z.object({ applicationKey: z.string().meta({ description: 'The application key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of versions to return. Defaults to 50.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        versionKey: z.string().meta({ description: 'The application version key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      z.object({
        applicationKey: z.string().meta({ description: 'The application key' }),
        versionKey: z.string().meta({ description: 'The application version key' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests',
    sValidator('json', CreateApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The approval request ID' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/approval-requests/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The approval request ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The approval ID' }) })),
    sValidator('json', ApprovalRequestPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The approval request ID' }) }),
    ),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The approval request ID' }) }),
    ),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog',
    sValidator(
      'query',
      z.object({
        before: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
          })
          .exactOptional(),
        after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          })
          .exactOptional(),
        spec: z
          .string()
          .meta({
            description: 'A resource specifier that lets you filter audit log listings by resource',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog',
    sValidator(
      'query',
      z.object({
        before: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
          })
          .exactOptional(),
        after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
        rollup: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog/counts',
    sValidator(
      'query',
      z.object({
        before: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
          })
          .exactOptional(),
        after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          }),
        buckets: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'Number of time buckets to divide the range into. Default 50, max 500.',
          })
          .exactOptional(),
        member: z
          .string()
          .meta({
            description:
              'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the audit log entry' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/caller-identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/extinctions',
    sValidator(
      'query',
      z.object({
        repoName: z
          .string()
          .meta({ description: 'Filter results to a specific repository' })
          .exactOptional(),
        branchName: z
          .string()
          .meta({
            description:
              'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
          })
          .exactOptional(),
        projKey: z
          .string()
          .meta({ description: 'Filter results to a specific project' })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
        from: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
          })
          .exactOptional(),
        to: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories',
    sValidator(
      'query',
      z.object({
        withBranches: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data',
          })
          .exactOptional(),
        withReferencesForDefaultBranch: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          })
          .exactOptional(),
        projKey: z
          .string()
          .meta({
            description:
              'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
          })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/code-refs/repositories', sValidator('json', RepositoryPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      z.object({ repo: z.string().meta({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      z.object({ repo: z.string().meta({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      z.object({ repo: z.string().meta({ description: 'The repository name' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    sValidator(
      'param',
      z.object({
        repo: z.string().meta({ description: 'The repository name to delete branches for.' }),
      }),
    ),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    sValidator(
      'param',
      z.object({ repo: z.string().meta({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The url-encoded branch name' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        projKey: z
          .string()
          .meta({ description: 'Filter results to a specific project' })
          .exactOptional(),
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The URL-encoded branch name' }),
      }),
    ),
    sValidator('json', PutBranchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    sValidator(
      'param',
      z.object({
        repo: z.string().meta({ description: 'The repository name' }),
        branch: z.string().meta({ description: 'The URL-encoded branch name' }),
      }),
    ),
    sValidator('json', ExtinctionListPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/code-refs/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/statistics/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        flagKey: z
          .string()
          .meta({ description: 'Filter results to a specific flag key' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/destinations', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/destinations/generate-warehouse-destination-key-pair', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    sValidator(
      'param',
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    sValidator(
      'param',
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    sValidator(
      'param',
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({
            description:
              'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          }),
      }),
    ),
    sValidator('json', CompleteSetupPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    sValidator(
      'param',
      z.object({
        projKey: z.string().meta({ description: 'The project key' }),
        envKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({ description: 'The destination kind (snowflake-v2, redshift, clickhouse)' }),
      }),
    ),
    sValidator('json', WarehouseSetupScriptPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', DestinationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The Data Export destination ID' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', FlagLinkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag link ID or Key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag link ID' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        env: z.string().meta({ description: 'Optional environment filter' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        env: z
          .string()
          .meta({ description: 'Filter configurations by environment' })
          .exactOptional(),
        tag: z.string().meta({ description: 'Filter feature flags by tag' }).exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of feature flags to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({
            description:
              'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
          })
          .exactOptional(),
        summary: z
          .stringbool()
          .meta({
            description:
              'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          })
          .exactOptional(),
        compare: z
          .stringbool()
          .meta({
            description:
              'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        clone: z
          .string()
          .meta({
            description:
              'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FeatureFlagBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        env: z
          .string()
          .meta({ description: 'Filter configurations by environment' })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignoreConflicts: z
          .stringbool()
          .meta({
            description:
              'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
          })
          .exactOptional(),
        dryRun: z
          .stringbool()
          .meta({
            description:
              'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z
          .string()
          .meta({ description: 'The feature flag key. The key identifies the flag in your code.' }),
      }),
    ),
    sValidator('json', FlagCopyConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', TriggerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        id: z.string().meta({ description: 'The flag trigger ID' }),
      }),
    ),
    sValidator('json', FlagTriggerInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/big-segment-store', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
      }),
    ),
    sValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, either `redis` or `dynamodb`' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/featureStore', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
      }),
    ),
    sValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/flag-import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
      }),
    ),
    sValidator('json', FlagImportConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z
          .string()
          .meta({ description: 'The integration key, for example, `split`' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        integrationKey: z.string().meta({ description: 'The integration key' }),
        integrationId: z.string().meta({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      z.object({
        integrationKey: z
          .string()
          .meta({
            description:
              'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        includePending: z
          .stringbool()
          .meta({
            description:
              'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      z.object({ integrationKey: z.string().meta({ description: 'The integration key' }) }),
    ),
    sValidator('json', IntegrationConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'Integration configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'The ID of the integration configuration to be deleted' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      z.object({
        integrationConfigurationId: z
          .string()
          .meta({ description: 'The ID of the integration configuration' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      z.object({ integrationKey: z.string().meta({ description: 'The integration key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      z.object({ integrationKey: z.string().meta({ description: 'The integration key' }) }),
    ),
    sValidator('json', SubscriptionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The subscription ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The subscription ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      z.object({
        integrationKey: z.string().meta({ description: 'The integration key' }),
        id: z.string().meta({ description: 'The ID of the audit log subscription' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of members to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/members', sValidator('json', NewMemberFormListPostSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/members', sValidator('json', MembersPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/members/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The member ID' }) })),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/members/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The member ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The member ID' }) })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members/:id/teams',
    sValidator('param', z.object({ id: z.string().meta({ description: 'The member ID' }) })),
    sValidator('json', MemberTeamsPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/metrics/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', MetricPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
          })
          .exactOptional(),
        versionId: z
          .string()
          .meta({ description: 'The specific version ID of the metric' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricKey: z.string().meta({ description: 'The metric key' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/oauth/clients', sValidator('json', OauthClientPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', z.object({ clientId: z.string().meta({ description: 'The client ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', z.object({ clientId: z.string().meta({ description: 'The client ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', z.object({ clientId: z.string().meta({ description: 'The client ID' }) })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of projects to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/projects', sValidator('json', ProjectPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/context-kinds/:key',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        key: z.string().meta({ description: 'The context kind key' }),
      }),
    ),
    sValidator('json', UpsertContextKindPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of environments to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', EnvironmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expiry: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        attributeName: z.string().meta({ description: 'The attribute name' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        continuationToken: z
          .string()
          .meta({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        includeTotalCount: z
          .stringbool()
          .meta({
            description:
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ContextSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        contextKind: z.string().meta({ description: 'The context kind' }),
        contextKey: z.string().meta({ description: 'The context key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        kind: z.string().meta({ description: 'The context kind' }),
        key: z.string().meta({ description: 'The context key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        continuationToken: z
          .string()
          .meta({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          })
          .exactOptional(),
        includeTotalCount: z
          .stringbool()
          .meta({
            description:
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        kind: z
          .string()
          .meta({
            description:
              'The context kind. Multi-contexts are not stored, so delete each single context.',
          }),
        key: z.string().meta({ description: 'The context key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of experiments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        lifecycleState: z
          .string()
          .meta({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', ExperimentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        experimentKey: z.string().meta({ description: 'The experiment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        experimentKey: z.string().meta({ description: 'The experiment key' }),
      }),
    ),
    sValidator('json', ExperimentPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        experimentKey: z.string().meta({ description: 'The experiment key' }),
      }),
    ),
    sValidator('json', IterationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of feature flags to return. Defaults to -1, which returns all flags',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of holdouts to return in the response. Defaults to 20' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', HoldoutPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutId: z.string().meta({ description: 'The holdout experiment ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutKey: z.string().meta({ description: 'The holdout experiment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        holdoutKey: z.string().meta({ description: 'The holdout key' }),
      }),
    ),
    sValidator('json', HoldoutPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', RandomizationSettingsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of experiments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
        lifecycleState: z
          .string()
          .meta({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', UpsertFlagDefaultsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', CreateFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z
          .string()
          .meta({ description: 'The environment key for the target environment' }),
      }),
    ),
    sValidator('json', CreateCopyFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The feature flag approval request ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The feature flag approval request ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The approval ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The feature flag approval request ID' }),
      }),
    ),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The feature flag approval request ID' }),
      }),
    ),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        memberId: z
          .string()
          .meta({
            description:
              'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        memberId: z
          .string()
          .meta({
            description:
              'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignoreConflicts: z
          .stringbool()
          .meta({
            description:
              'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PostFlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The scheduled change id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The scheduled change id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        id: z.string().meta({ description: 'The scheduled change ID' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignoreConflicts: z
          .stringbool()
          .meta({
            description:
              'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', FlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .string()
          .meta({
            description:
              'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of workflows to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        templateKey: z
          .string()
          .meta({
            description: 'The template key to apply as a starting point for the new workflow',
          })
          .exactOptional(),
        dryRun: z
          .stringbool()
          .meta({ description: 'Whether to call the endpoint in dry-run mode' })
          .exactOptional(),
      }),
    ),
    sValidator('json', CustomWorkflowInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        workflowId: z.string().meta({ description: 'The workflow ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        workflowId: z.string().meta({ description: 'The workflow id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The migration flag key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', FlagSempatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
      }),
    ),
    sValidator('json', CreatePipelineReleaseInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        flagKey: z.string().meta({ description: 'The flag key' }),
        phaseId: z.string().meta({ description: 'The phase ID' }),
      }),
    ),
    sValidator('json', UpdatePhaseStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/layers',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', LayerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        layerKey: z.string().meta({ description: 'The layer key' }),
      }),
    ),
    sValidator('json', LayerPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'This parameter is reserved for future use and is not currently supported on this endpoint.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', MetricGroupPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        metricGroupKey: z.string().meta({ description: 'The metric group key' }),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of items to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator(
      'param',
      z.object({ projectKey: z.string().meta({ description: 'The project key' }) }),
    ),
    sValidator('json', CreateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
      }),
    ),
    sValidator('json', UpdateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The release pipeline key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        pipelineKey: z.string().meta({ description: 'The pipeline key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({
            description:
              'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of items to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/public-ip-list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The maximum number of custom roles to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/roles', sValidator('json', CustomRolePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      z.object({ customRoleKey: z.string().meta({ description: 'The custom role key or ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      z.object({ customRoleKey: z.string().meta({ description: 'The custom role key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      z.object({ customRoleKey: z.string().meta({ description: 'The custom role key' }) }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of segments to return. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', SegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dryRun: z
          .stringbool()
          .meta({
            description:
              'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        contextKey: z.string().meta({ description: 'The context key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        exportID: z.string().meta({ description: 'The export ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'CSV file containing keys' }).exactOptional(),
        mode: z
          .string()
          .meta({ description: 'Import mode. Use either `merge` or `replace`' })
          .exactOptional(),
        waitOnApprovals: z
          .stringbool()
          .meta({ description: 'Whether to wait for approvals before processing the import' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        importID: z.string().meta({ description: 'The import ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator('json', PatchSegmentExpiringTargetInputRepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        segmentKey: z.string().meta({ description: 'The segment key' }),
      }),
    ),
    sValidator('json', PatchSegmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of teams to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams',
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TeamPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/teams', sValidator('json', TeamsPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/teams/:teamKey',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key.' }) })),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/teams/:teamKey',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams/:teamKey',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key' }) })),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', TeamPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key' }) })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of maintainers to return in the response. Defaults to 20.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key' }) })),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'CSV file containing email addresses' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    sValidator('param', z.object({ teamKey: z.string().meta({ description: 'The team key' }) })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of roles to return in the response. Defaults to 20.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/templates',
    sValidator(
      'query',
      z.object({
        summary: z
          .stringbool()
          .meta({
            description: 'Whether the entire template object or just a summary should be returned',
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'The substring in either the name or description of a template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/templates', sValidator('json', CreateWorkflowTemplateInputSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/templates/:templateKey',
    sValidator(
      'param',
      z.object({ templateKey: z.string().meta({ description: 'The template key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens',
    sValidator(
      'query',
      z.object({
        showAll: z
          .stringbool()
          .meta({
            description:
              "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of access tokens to return in the response. Defaults to 25.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/tokens', sValidator('json', AccessTokenPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the access token' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the access token to update' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the access token to update' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens/:id/reset',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the access token to update' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expiry: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/ai-runs',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-contexts',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-mau',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        eventKind: z
          .string()
          .meta({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          })
          .exactOptional(),
        destinationKind: z
          .string()
          .meta({
            description:
              'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/events/:type',
    sValidator(
      'param',
      z.object({
        type: z
          .string()
          .meta({
            description: 'The type of event to retrieve. Must be either `received` or `published`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-events',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        eventKey: z
          .string()
          .meta({
            description:
              'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
          })
          .exactOptional(),
        eventKind: z
          .string()
          .meta({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-keys',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        experimentId: z
          .string()
          .meta({
            description:
              'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
          })
          .exactOptional(),
        sdktype: z
          .string()
          .meta({
            description:
              'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
          })
          .exactOptional(),
        sdk: z
          .string()
          .meta({
            description:
              'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description: 'If specified, filters results to either anonymous or nonanonymous users.',
          })
          .exactOptional(),
        groupby: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/bycategory',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/sdks',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
          })
          .exactOptional(),
        sdktype: z
          .string()
          .meta({
            description:
              'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/errors',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/logs',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/metrics',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/sessions',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/traces',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/sdk-versions/all',
    sValidator(
      'query',
      z.object({
        environmentId: z
          .string()
          .meta({ description: 'Filter to a specific environment ID.' })
          .exactOptional(),
        projectId: z
          .string()
          .meta({ description: 'Filter to a specific project ID.' })
          .exactOptional(),
        sdkName: z.string().meta({ description: 'Filter to a specific SDK name.' }).exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
          })
          .exactOptional(),
        sdkAppId: z
          .string()
          .meta({ description: 'Filter to a specific SDK application ID.' })
          .exactOptional(),
        connectionType: z
          .string()
          .meta({
            description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/usage/sdk-versions/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/usage/serverside-contexts',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/service-connections',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        connectionType: z
          .string()
          .meta({
            description:
              'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
          })
          .exactOptional(),
        relayVersion: z
          .string()
          .meta({
            description:
              'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
          })
          .exactOptional(),
        sdkAppId: z
          .string()
          .meta({
            description:
              'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source',
    sValidator(
      'param',
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/bysdkversion',
    sValidator(
      'param',
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          })
          .exactOptional(),
        tz: z
          .string()
          .meta({
            description: 'The timezone to use for breaks between days when returning daily data.',
          })
          .exactOptional(),
        sdk: z
          .string()
          .meta({
            description:
              'If included, this filters the returned series to only those that match this SDK name.',
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'If included, this filters the returned series to only those that match this SDK version.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/sdkversions',
    sValidator(
      'param',
      z.object({
        source: z
          .string()
          .meta({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-contexts',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        contextKind: z
          .string()
          .meta({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-mau',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        sdkName: z
          .string()
          .meta({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          })
          .exactOptional(),
        sdkType: z
          .string()
          .meta({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          })
          .exactOptional(),
        anonymous: z
          .string()
          .meta({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/vega-ai',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/warehouse-export',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          })
          .exactOptional(),
        projectKey: z
          .string()
          .meta({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          })
          .exactOptional(),
        environmentKey: z
          .string()
          .meta({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          })
          .exactOptional(),
        destinationKind: z
          .string()
          .meta({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
          })
          .exactOptional(),
        destination: z
          .string()
          .meta({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
          })
          .exactOptional(),
        aggregationType: z
          .string()
          .meta({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user-search/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        q: z
          .string()
          .meta({
            description:
              'Full-text search for users based on name, first name, last name, e-mail address, or key',
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          })
          .exactOptional(),
        searchAfter: z
          .string()
          .meta({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of elements to return per page' })
          .exactOptional(),
        searchAfter: z
          .string()
          .meta({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        featureFlagKey: z.string().meta({ description: 'The feature flag key' }),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        userKey: z.string().meta({ description: 'The user key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
      }),
    ),
    sValidator('json', PatchUsersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/versions', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/webhooks', sValidator('json', WebhookPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the webhook' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the webhook to delete' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'The ID of the webhook to update' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      z.object({
        kind: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pre: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        asOf: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    sValidator(
      'query',
      z.object({
        from: z.coerce.bigint().pipe(z.int64()),
        to: z.coerce.bigint().pipe(z.int64()),
        source: z.string().default('streaming').exactOptional(),
        dimension: z.string().default('project').exactOptional(),
        projectKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(5)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    sValidator('json', AIConfigTargetingPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', AIConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    sValidator('json', AIConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    sValidator('json', AIConfigVariationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), configKey: z.string(), variationKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), configKey: z.string(), variationKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), configKey: z.string(), variationKey: z.string() }),
    ),
    sValidator('json', AIConfigVariationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('query', z.object({ env: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        to: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        env: z.string(),
        contextKind: z.string().exactOptional(),
        contextKey: z.string().exactOptional(),
        includeShadow: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    sValidator('param', z.object({ projectKey: z.string(), configKey: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        to: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        env: z.string(),
        contextKind: z.string().exactOptional(),
        contextKey: z.string().exactOptional(),
        includeShadow: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        restricted: z.stringbool().exactOptional(),
        sort: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', ModelConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', z.object({ projectKey: z.string(), modelConfigKey: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', z.object({ projectKey: z.string(), modelConfigKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', z.object({ projectKey: z.string(), modelConfigKey: z.string() })),
    sValidator('json', ModelConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    sValidator('param', z.object({ projectKey: z.string(), modelConfigKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', AIToolPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    sValidator('param', z.object({ projectKey: z.string(), toolKey: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    sValidator('param', z.object({ projectKey: z.string(), toolKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', z.object({ projectKey: z.string(), toolKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', z.object({ projectKey: z.string(), toolKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', z.object({ projectKey: z.string(), toolKey: z.string() })),
    sValidator('json', AIToolPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', PromptSnippetPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', z.object({ projectKey: z.string(), snippetKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', z.object({ projectKey: z.string(), snippetKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', z.object({ projectKey: z.string(), snippetKey: z.string() })),
    sValidator('json', PromptSnippetPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    sValidator('param', z.object({ projectKey: z.string(), snippetKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    sValidator('param', z.object({ projectKey: z.string(), snippetKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', AgentSkillPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', z.object({ projectKey: z.string(), skillKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', z.object({ projectKey: z.string(), skillKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', z.object({ projectKey: z.string(), skillKey: z.string() })),
    sValidator('json', AgentSkillPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    sValidator('param', z.object({ projectKey: z.string(), skillKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    sValidator('param', z.object({ projectKey: z.string(), skillKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', AgentGraphPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', z.object({ projectKey: z.string(), graphKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', z.object({ projectKey: z.string(), graphKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', z.object({ projectKey: z.string(), graphKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', AgentGraphPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', AgentOptimizationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    sValidator('json', AgentOptimizationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    sValidator('json', AgentOptimizationResultPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    sValidator('param', z.object({ projectKey: z.string(), optimizationKey: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), optimizationKey: z.string(), runId: z.uuid() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), optimizationKey: z.string(), runId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), optimizationKey: z.string(), resultId: z.uuid() }),
    ),
    sValidator('json', AgentOptimizationResultPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/announcements',
    sValidator(
      'query',
      z.object({
        status: z.enum(['active', 'inactive', 'scheduled']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/announcements', sValidator('json', CreateAnnouncementBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/announcements/:announcementId',
    sValidator('param', z.object({ announcementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    sValidator('param', z.object({ announcementId: z.string() })),
    sValidator('json', AnnouncementJSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        environmentKey: z.string().exactOptional(),
        resourceKind: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', ApprovalRequestSettingsPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.enum(['key', 'name', 'updatedAt']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'flagsSummary',
                'segmentsSummary',
                'metricsSummary',
                'aiConfigsSummary',
                'resourceSummary',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator('json', ViewPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', z.object({ projectKey: z.string(), viewKey: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.enum(['key', 'name', 'updatedAt']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'allFlags',
                'allSegments',
                'allMetrics',
                'allAIConfigs',
                'allResources',
                'maintainer',
                'flagsSummary',
                'segmentsSummary',
                'metricsSummary',
                'aiConfigsSummary',
                'resourceSummary',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', z.object({ projectKey: z.string(), viewKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', z.object({ projectKey: z.string(), viewKey: z.string() })),
    sValidator('json', ViewPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        viewKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['linkedAt', 'name']).default('linkedAt').exactOptional(),
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['maintainer', 'resourceDetails'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        resourceType: z.enum(['flags', 'segments', 'aiConfigs']),
        resourceKey: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        environmentId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), flagKey: z.string(), environmentKey: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        _snapshot: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), flagKey: z.string(), environmentKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', StartEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        releaseId: z.uuid(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('metrics')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        flagKey: z.string(),
        environmentKey: z.string(),
        releaseId: z.uuid(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', StopEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', PostEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), releasePlanKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), releasePlanKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', PutEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), releasePlanKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', PutDefaultEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator('param', z.object({ projectKey: z.string().min(1) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator('param', z.object({ projectKey: z.string().min(1) })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', CreateFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator('param', z.object({ projectKey: z.string().min(1), planKey: z.string().min(1) })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator('param', z.object({ projectKey: z.string().min(1), planKey: z.string().min(1) })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', PutFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator('param', z.object({ projectKey: z.string().min(1), planKey: z.string().min(1) })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), segmentKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), segmentKey: z.string() }),
    ),
    sValidator('json', PostSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      z.object({
        projectKey: z.string(),
        environmentKey: z.string(),
        segmentKey: z.string(),
        id: z.string(),
      }),
    ),
    sValidator('json', PatchSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/ip-allowlist',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/ip-allowlist',
    sValidator('json', CreateIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist',
    sValidator('json', PatchIpAllowlistConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    sValidator('param', z.object({ projectKey: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
        sort: z.enum(['createdAt', '-createdAt', 'environmentKey']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['createdAt', '-createdAt']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', SdkKeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', SdkKeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), sdkKeyKey: z.string() }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ld-api-version': z.literal('beta') })),
    sValidator('json', SdkKeyViewsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator(
      'query',
      z.object({
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', z.object({ projectKey: z.string(), environmentKey: z.string() })),
    sValidator('json', CreateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }),
    ),
    sValidator('json', UpdateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    sValidator(
      'param',
      z.object({ projectKey: z.string(), environmentKey: z.string(), triggerID: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }).exactOptional(),
        environmentKey: z.string().meta({ description: 'The environment key' }).exactOptional(),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        groupBy: z.string().meta({ description: 'Options: `application`, `kind`' }).exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Property to group results by. Options: `maintainer`' })
          .exactOptional(),
        maintainerId: z
          .string()
          .meta({
            description: 'Comma-separated list of individual maintainers to filter results.',
          })
          .exactOptional(),
        maintainerTeamKey: z
          .string()
          .meta({ description: 'Comma-separated list of team maintainer keys to filter results.' })
          .exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }).exactOptional(),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        from: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Options: `application`, `stage`. Default: `stage`.' })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Options: `metrics`, `percentiles`.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        hasExperiments: z
          .stringbool()
          .meta({
            description:
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          })
          .exactOptional(),
        global: z
          .string()
          .meta({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ description: 'Property to group results by. Options: `impact`' })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        bucketType: z
          .string()
          .meta({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          })
          .exactOptional(),
        bucketMs: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          })
          .exactOptional(),
        expand: z.string().meta({ description: 'Options: `metrics`' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/deployment-events',
    sValidator('json', PostDeploymentEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          })
          .exactOptional(),
        from: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        kind: z.string().meta({ description: 'The deployment kind' }).exactOptional(),
        status: z.string().meta({ description: 'The deployment status' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator(
      'param',
      z.object({ deploymentID: z.string().meta({ description: 'The deployment ID' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator(
      'param',
      z.object({ deploymentID: z.string().meta({ description: 'The deployment ID' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
        query: z.string().meta({ description: 'Filter events by flag key' }).exactOptional(),
        impactSize: z
          .string()
          .meta({
            description:
              'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
          })
          .exactOptional(),
        hasExperiments: z
          .stringbool()
          .meta({
            description:
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          })
          .exactOptional(),
        global: z
          .string()
          .meta({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Expand properties in response. Options: `experiments`' })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        from: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is 7 days ago.' })
          .exactOptional(),
        to: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp in milliseconds. Default value is now.' })
          .exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/insights/group',
    sValidator('json', PostInsightGroupParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
          })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter list of insights groups by name.' })
          .exactOptional(),
        expand: z
          .string()
          .meta({ description: 'Options: `scores`, `environment`, `metadata`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      z.object({ insightGroupKey: z.string().meta({ description: 'The insight group key' }) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({ description: 'Options: `scores`, `environment`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      z.object({ insightGroupKey: z.string().meta({ description: 'The insight group key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      z.object({ insightGroupKey: z.string().meta({ description: 'The insight group key' }) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z.string().meta({ description: 'The environment key' }),
        applicationKey: z
          .string()
          .meta({ description: 'Comma separated list of application keys' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().meta({ description: 'The project key' }),
        environmentKey: z
          .string()
          .meta({
            description:
              "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
          })
          .exactOptional(),
        applicationKey: z
          .string()
          .meta({
            description:
              'Filter the results to pull requests deployed to a comma separated list of applications',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter list of pull requests by title or author' })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
          })
          .exactOptional(),
        sort: z
          .string()
          .meta({
            description:
              'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
          })
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
        before: z.string().meta({ description: 'Identifier used for pagination' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({ description: 'Expand properties in response. Options: `projects`' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/engineering-insights/repositories/projects',
    sValidator('json', InsightsRepositoryProjectMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/repositories/:repositoryKey/projects/:projectKey',
    sValidator(
      'param',
      z.object({
        repositoryKey: z.string().meta({ description: 'The repository key' }),
        projectKey: z.string().meta({ description: 'The project key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
