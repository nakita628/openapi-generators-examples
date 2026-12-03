import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ id: type('string').describe('The relay auto config id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator('param', type({ id: type('string').describe('The relay auto config id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator('param', type({ id: type('string').describe('The relay auto config id') })),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    sValidator('param', type({ id: type('string').describe('The Relay Proxy configuration ID') })),
    sValidator(
      'query',
      type({
        'expiry?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications',
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of applications to return. Defaults to 10.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey',
    sValidator('param', type({ applicationKey: type('string').describe('The application key') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey',
    sValidator('param', type({ applicationKey: type('string').describe('The application key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    sValidator('param', type({ applicationKey: type('string').describe('The application key') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    sValidator('param', type({ applicationKey: type('string').describe('The application key') })),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of versions to return. Defaults to 50.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      type({
        applicationKey: type('string').describe('The application key'),
        versionKey: type('string').describe('The application version key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      type({
        applicationKey: type('string').describe('The application key'),
        versionKey: type('string').describe('The application version key'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests',
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of approvals to return. Defaults to 20. Maximum limit is 200.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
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
    sValidator('param', type({ id: type('string').describe('The approval request ID') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/approval-requests/:id',
    sValidator('param', type({ id: type('string').describe('The approval request ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/:id',
    sValidator('param', type({ id: type('string').describe('The approval ID') })),
    sValidator('json', ApprovalRequestPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    sValidator('param', type({ id: type('string').describe('The approval request ID') })),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    sValidator('param', type({ id: type('string').describe('The approval request ID') })),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog',
    sValidator(
      'query',
      type({
        'before?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
          ),
        'after?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
          ),
        'q?': type('string').describe(
          'Text to search for. You can search for the full or partial name of the resource.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          ),
        'spec?': type('string').describe(
          'A resource specifier that lets you filter audit log listings by resource',
        ),
        'member?': type('string').describe(
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog',
    sValidator(
      'query',
      type({
        'before?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
          ),
        'after?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
          ),
        'q?': type('string').describe(
          'Text to search for. You can search for the full or partial name of the resource.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
          ),
        'member?': type('string').describe(
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
        ),
        'rollup?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
          ),
      }),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog/counts',
    sValidator(
      'query',
      type({
        'before?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
          ),
        after: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          ),
        'buckets?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of time buckets to divide the range into. Default 50, max 500.'),
        'member?': type('string').describe(
          'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
        ),
        'token?': type('string').describe(
          'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
        ),
      }),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the audit log entry') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/caller-identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/extinctions',
    sValidator(
      'query',
      type({
        'repoName?': type('string').describe('Filter results to a specific repository'),
        'branchName?': type('string').describe(
          'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
        ),
        'projKey?': type('string').describe('Filter results to a specific project'),
        'flagKey?': type('string').describe('Filter results to a specific flag key'),
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
          ),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories',
    sValidator(
      'query',
      type({
        'withBranches?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data',
        ),
        'withReferencesForDefaultBranch?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
        ),
        'projKey?': type('string').describe(
          'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
        ),
        'flagKey?': type('string').describe(
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/code-refs/repositories', sValidator('json', RepositoryPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/repositories/:repo',
    sValidator('param', type({ repo: type('string').describe('The repository name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    sValidator('param', type({ repo: type('string').describe('The repository name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    sValidator('param', type({ repo: type('string').describe('The repository name') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    sValidator(
      'param',
      type({ repo: type('string').describe('The repository name to delete branches for.') }),
    ),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    sValidator('param', type({ repo: type('string').describe('The repository name') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The url-encoded branch name'),
      }),
    ),
    sValidator(
      'query',
      type({
        'projKey?': type('string').describe('Filter results to a specific project'),
        'flagKey?': type('string').describe('Filter results to a specific flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The URL-encoded branch name'),
      }),
    ),
    sValidator('json', PutBranchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    sValidator(
      'param',
      type({
        repo: type('string').describe('The repository name'),
        branch: type('string').describe('The URL-encoded branch name'),
      }),
    ),
    sValidator('json', ExtinctionListPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/code-refs/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/statistics/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({ 'flagKey?': type('string').describe('Filter results to a specific flag key') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/destinations', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/destinations/generate-warehouse-destination-key-pair', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    sValidator(
      'param',
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    sValidator(
      'param',
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    sValidator(
      'param',
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
        ),
      }),
    ),
    sValidator('json', CompleteSetupPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    sValidator(
      'param',
      type({
        projKey: type('string').describe('The project key'),
        envKey: type('string').describe('The environment key'),
        kind: type('string').describe('The destination kind (snowflake-v2, redshift, clickhouse)'),
      }),
    ),
    sValidator('json', WarehouseSetupScriptPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', DestinationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The Data Export destination ID'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', FlagLinkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag link ID or Key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag link ID'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('query', type({ 'env?': type('string').describe('Optional environment filter') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'env?': type('string').describe('Filter configurations by environment'),
        'tag?': type('string').describe('Filter feature flags by tag'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of feature flags to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
          ),
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
        ),
        'compare?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
          ),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'clone?': type('string').describe(
          'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
        ),
      }),
    ),
    sValidator('json', FeatureFlagBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'env?': type('string').describe('Filter configurations by environment'),
        'expand?': type('string').describe(
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
          ),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
          ),
      }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe(
          'The feature flag key. The key identifies the flag in your code.',
        ),
      }),
    ),
    sValidator('json', FlagCopyConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', TriggerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The flag trigger ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        id: type('string').describe('The flag trigger ID'),
      }),
    ),
    sValidator('json', FlagTriggerInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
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
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
      }),
    ),
    sValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe(
          'The integration key, either `redis` or `dynamodb`',
        ),
        integrationId: type('string').describe('The integration ID'),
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
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
      }),
    ),
    sValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The configuration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/flag-import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
      }),
    ),
    sValidator('json', FlagImportConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key, for example, `split`'),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        integrationKey: type('string').describe('The integration key'),
        integrationId: type('string').describe('The integration ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      type({
        integrationKey: type('string').describe(
          'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'includePending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator('param', type({ integrationKey: type('string').describe('The integration key') })),
    sValidator('json', IntegrationConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      type({ integrationConfigurationId: type('string').describe('Integration configuration ID') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      type({
        integrationConfigurationId: type('string').describe(
          'The ID of the integration configuration to be deleted',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      type({
        integrationConfigurationId: type('string').describe(
          'The ID of the integration configuration',
        ),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    sValidator('param', type({ integrationKey: type('string').describe('The integration key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    sValidator('param', type({ integrationKey: type('string').describe('The integration key') })),
    sValidator('json', SubscriptionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The subscription ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The subscription ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      type({
        integrationKey: type('string').describe('The integration key'),
        id: type('string').describe('The ID of the audit log subscription'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of members to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/members', sValidator('json', NewMemberFormListPostSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/members', sValidator('json', MembersPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/members/:id',
    sValidator('param', type({ id: type('string').describe('The member ID') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/members/:id',
    sValidator('param', type({ id: type('string').describe('The member ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members/:id',
    sValidator('param', type({ id: type('string').describe('The member ID') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members/:id/teams',
    sValidator('param', type({ id: type('string').describe('The member ID') })),
    sValidator('json', MemberTeamsPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'sort?': type('string').describe(
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
        ),
        'filter?': type('string').describe(
          "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/metrics/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', MetricPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
        ),
        'versionId?': type('string').describe('The specific version ID of the metric'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricKey: type('string').describe('The metric key'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/oauth/clients', sValidator('json', OauthClientPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', type({ clientId: type('string').describe('The client ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', type({ clientId: type('string').describe('The client ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', type({ clientId: type('string').describe('The client ID') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of projects to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/projects', sValidator('json', ProjectPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key.') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/context-kinds/:key',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        key: type('string').describe('The context kind key'),
      }),
    ),
    sValidator('json', UpsertContextKindPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of environments to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', EnvironmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expiry?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        attributeName: type('string').describe('The attribute name'),
      }),
    ),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
          ),
      }),
    ),
    sValidator('json', ContextSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        contextKind: type('string').describe('The context kind'),
        contextKey: type('string').describe('The context key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe('The context kind'),
        key: type('string').describe('The context key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'continuationToken?': type('string').describe(
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
        ),
        'sort?': type('string').describe(
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
        ),
        'includeTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        kind: type('string').describe(
          'The context kind. Multi-contexts are not stored, so delete each single context.',
        ),
        key: type('string').describe('The context key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of experiments to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'lifecycleState?': type('string').describe(
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', ExperimentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      }),
    ),
    sValidator('json', ExperimentPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        experimentKey: type('string').describe('The experiment key'),
      }),
    ),
    sValidator('json', IterationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of feature flags to return. Defaults to -1, which returns all flags',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
        ),
      }),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of holdouts to return in the response. Defaults to 20'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', HoldoutPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutId: type('string').describe('The holdout experiment ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout experiment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        holdoutKey: type('string').describe('The holdout key'),
      }),
    ),
    sValidator('json', HoldoutPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', RandomizationSettingsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of experiments to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
        'lifecycleState?': type('string').describe(
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', UpsertFlagDefaultsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', CreateFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key for the target environment'),
      }),
    ),
    sValidator('json', CreateCopyFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The approval ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      }),
    ),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The feature flag approval request ID'),
      }),
    ),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        memberId: type('string').describe(
          'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        memberId: type('string').describe(
          'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
          ),
      }),
    ),
    sValidator('json', PostFlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        id: type('string').describe('The scheduled change ID'),
      }),
    ),
    sValidator(
      'query',
      type({
        'ignoreConflicts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
          ),
      }),
    ),
    sValidator('json', FlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'status?': type('string').describe(
          'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
        ),
        'sort?': type('string').describe(
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of workflows to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'templateKey?': type('string').describe(
          'The template key to apply as a starting point for the new workflow',
        ),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to call the endpoint in dry-run mode'),
      }),
    ),
    sValidator('json', CustomWorkflowInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        workflowId: type('string').describe('The workflow ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        featureFlagKey: type('string').describe('The feature flag key'),
        environmentKey: type('string').describe('The environment key'),
        workflowId: type('string').describe('The workflow id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The migration flag key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', FlagSempatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
      }),
    ),
    sValidator('json', CreatePipelineReleaseInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        flagKey: type('string').describe('The flag key'),
        phaseId: type('string').describe('The phase ID'),
      }),
    ),
    sValidator('json', UpdatePhaseStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/layers',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', LayerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        layerKey: type('string').describe('The layer key'),
      }),
    ),
    sValidator('json', LayerPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
        ),
        'expand?': type('string').describe(
          'This parameter is reserved for future use and is not currently supported on this endpoint.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', MetricGroupPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        metricGroupKey: type('string').describe('The metric group key'),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of items to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator('param', type({ projectKey: type('string').describe('The project key') })),
    sValidator('json', CreateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
      }),
    ),
    sValidator('json', UpdateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The release pipeline key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        pipelineKey: type('string').describe('The pipeline key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'filter?': type('string').describe(
          'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of items to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/public-ip-list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The maximum number of custom roles to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/roles', sValidator('json', CustomRolePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      type({ customRoleKey: type('string').describe('The custom role key or ID') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    sValidator('param', type({ customRoleKey: type('string').describe('The custom role key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    sValidator('param', type({ customRoleKey: type('string').describe('The custom role key') })),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of segments to return. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
        ),
        'filter?': type('string').describe(
          "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator('json', SegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
          ),
      }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        contextKey: type('string').describe('The context key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        exportID: type('string').describe('The export ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator(
      'form',
      type({
        'file?': type('File').describe('CSV file containing keys'),
        'mode?': type('string').describe('Import mode. Use either `merge` or `replace`'),
        'waitOnApprovals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to wait for approvals before processing the import'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        importID: type('string').describe('The import ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
        userKey: type('string').describe('The user key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator('json', PatchSegmentExpiringTargetInputRepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        segmentKey: type('string').describe('The segment key'),
      }),
    ),
    sValidator('json', PatchSegmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of teams to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
          ),
        'filter?': type('string').describe(
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
        ),
        'sort?': type('string').describe(
          'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
        ),
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams',
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
      }),
    ),
    sValidator('json', TeamPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/teams', sValidator('json', TeamsPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/teams/:teamKey',
    sValidator('param', type({ teamKey: type('string').describe('The team key.') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/teams/:teamKey',
    sValidator('param', type({ teamKey: type('string').describe('The team key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams/:teamKey',
    sValidator('param', type({ teamKey: type('string').describe('The team key') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
        ),
      }),
    ),
    sValidator('json', TeamPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    sValidator('param', type({ teamKey: type('string').describe('The team key') })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of maintainers to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    sValidator('param', type({ teamKey: type('string').describe('The team key') })),
    sValidator(
      'form',
      type({ 'file?': type('File').describe('CSV file containing email addresses') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    sValidator('param', type({ teamKey: type('string').describe('The team key') })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of roles to return in the response. Defaults to 20.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/templates',
    sValidator(
      'query',
      type({
        'summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the entire template object or just a summary should be returned'),
        'search?': type('string').describe(
          'The substring in either the name or description of a template',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/templates', sValidator('json', CreateWorkflowTemplateInputSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/templates/:templateKey',
    sValidator('param', type({ templateKey: type('string').describe('The template key') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens',
    sValidator(
      'query',
      type({
        'showAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of access tokens to return in the response. Defaults to 25.'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/tokens', sValidator('json', AccessTokenPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tokens/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the access token') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      type({ id: type('string').describe('The ID of the access token to update') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      type({ id: type('string').describe('The ID of the access token to update') }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens/:id/reset',
    sValidator(
      'param',
      type({ id: type('string').describe('The ID of the access token to update') }),
    ),
    sValidator(
      'query',
      type({
        'expiry?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/ai-runs',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkVersion?': type('string').describe(
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-contexts',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-mau',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'eventKind?': type('string').describe(
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
        ),
        'destinationKind?': type('string').describe(
          'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
        ),
        'groupBy?': type('string').describe(
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/events/:type',
    sValidator(
      'param',
      type({
        type: type('string').describe(
          'The type of event to retrieve. Must be either `received` or `published`.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-events',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'eventKey?': type('string').describe(
          'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
        ),
        'eventKind?': type('string').describe(
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-keys',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'experimentId?': type('string').describe(
          'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'project?': type('string').describe(
          'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
        ),
        'environment?': type('string').describe(
          'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
        ),
        'sdktype?': type('string').describe(
          'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
        ),
        'sdk?': type('string').describe(
          'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
        ),
        'anonymous?': type('string').describe(
          'If specified, filters results to either anonymous or nonanonymous users.',
        ),
        'groupby?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
        ),
        'aggregationType?': type('string').describe(
          'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
        ),
        'contextKind?': type('string').describe(
          'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/bycategory',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/sdks',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
        ),
        'to?': type('string').describe(
          'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
        ),
        'sdktype?': type('string').describe(
          'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/errors',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/logs',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/metrics',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/sessions',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/traces',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/sdk-versions/all',
    sValidator(
      'query',
      type({
        'environmentId?': type('string').describe('Filter to a specific environment ID.'),
        'projectId?': type('string').describe('Filter to a specific project ID.'),
        'sdkName?': type('string').describe('Filter to a specific SDK name.'),
        'sdkType?': type('string').describe(
          "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
        ),
        'sdkAppId?': type('string').describe('Filter to a specific SDK application ID.'),
        'connectionType?': type('string').describe(
          "Filter to a specific connection type (for example, 'direct', 'proxy').",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/usage/sdk-versions/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/usage/serverside-contexts',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/service-connections',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'connectionType?': type('string').describe(
          'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
        ),
        'relayVersion?': type('string').describe(
          'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkVersion?': type('string').describe(
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
        ),
        'sdkType?': type('string').describe(
          'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
        ),
        'sdkAppId?': type('string').describe(
          'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source',
    sValidator(
      'param',
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/bysdkversion',
    sValidator(
      'param',
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp. Defaults to the current time.',
        ),
        'tz?': type('string').describe(
          'The timezone to use for breaks between days when returning daily data.',
        ),
        'sdk?': type('string').describe(
          'If included, this filters the returned series to only those that match this SDK name.',
        ),
        'version?': type('string').describe(
          'If included, this filters the returned series to only those that match this SDK version.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/sdkversions',
    sValidator(
      'param',
      type({
        source: type('string').describe(
          'The source of streaming connections to describe. Must be either `client` or `server`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-contexts',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'contextKind?': type('string').describe(
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-mau',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'sdkName?': type('string').describe(
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
        ),
        'sdkType?': type('string').describe(
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
        ),
        'anonymous?': type('string').describe(
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
        ),
        'groupBy?': type('string').describe(
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/vega-ai',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/warehouse-export',
    sValidator(
      'query',
      type({
        'from?': type('string').describe(
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
        ),
        'to?': type('string').describe(
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
        ),
        'projectKey?': type('string').describe(
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
        ),
        'environmentKey?': type('string').describe(
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
        ),
        'destinationKind?': type('string').describe(
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
        ),
        'destination?': type('string').describe(
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
        ),
        'groupBy?': type('string').describe(
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
        ),
        'aggregationType?': type('string').describe(
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
        ),
        'granularity?': type('string').describe(
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user-search/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'q?': type('string').describe(
          'Full-text search for users based on name, first name, last name, e-mail address, or key',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
          ),
        'searchAfter?': type('string').describe(
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
        ),
        'filter?': type('string').describe(
          'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of elements to return per page'),
        'searchAfter?': type('string').describe(
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        userKey: type('string').describe('The user key'),
        featureFlagKey: type('string').describe('The feature flag key'),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').describe('The project key'),
        userKey: type('string').describe('The user key'),
        environmentKey: type('string').describe('The environment key'),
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
    sValidator('param', type({ id: type('string').describe('The ID of the webhook') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/webhooks/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the webhook to delete') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/webhooks/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the webhook to update') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      type({
        'kind?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'pre?': 'string',
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asOf?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    sValidator(
      'query',
      type({
        from: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        to: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'source?': 'string',
        'dimension?': 'string',
        'projectKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    sValidator('json', AIConfigTargetingPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', AIConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    sValidator('json', AIConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    sValidator('json', AIConfigVariationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      type({ projectKey: 'string', configKey: 'string', variationKey: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      type({ projectKey: 'string', configKey: 'string', variationKey: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      type({ projectKey: 'string', configKey: 'string', variationKey: 'string' }),
    ),
    sValidator('json', AIConfigVariationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('query', type({ env: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    sValidator(
      'query',
      type({
        from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        to: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        env: 'string',
        'contextKind?': 'string',
        'contextKey?': 'string',
        'includeShadow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    sValidator('param', type({ projectKey: 'string', configKey: 'string' })),
    sValidator(
      'query',
      type({
        from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        to: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        env: 'string',
        'contextKind?': 'string',
        'contextKey?': 'string',
        'includeShadow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': 'string',
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', ModelConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', type({ projectKey: 'string', modelConfigKey: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', type({ projectKey: 'string', modelConfigKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', type({ projectKey: 'string', modelConfigKey: 'string' })),
    sValidator('json', ModelConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    sValidator('param', type({ projectKey: 'string', modelConfigKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', AIToolPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    sValidator('param', type({ projectKey: 'string', toolKey: 'string' })),
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    sValidator('param', type({ projectKey: 'string', toolKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', type({ projectKey: 'string', toolKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', type({ projectKey: 'string', toolKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', type({ projectKey: 'string', toolKey: 'string' })),
    sValidator('json', AIToolPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', PromptSnippetPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', type({ projectKey: 'string', snippetKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', type({ projectKey: 'string', snippetKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', type({ projectKey: 'string', snippetKey: 'string' })),
    sValidator('json', PromptSnippetPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    sValidator('param', type({ projectKey: 'string', snippetKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    sValidator('param', type({ projectKey: 'string', snippetKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', AgentSkillPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', type({ projectKey: 'string', skillKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', type({ projectKey: 'string', skillKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', type({ projectKey: 'string', skillKey: 'string' })),
    sValidator('json', AgentSkillPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    sValidator('param', type({ projectKey: 'string', skillKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    sValidator('param', type({ projectKey: 'string', skillKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', AgentGraphPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', type({ projectKey: 'string', graphKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', type({ projectKey: 'string', graphKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', type({ projectKey: 'string', graphKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', AgentGraphPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', AgentOptimizationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    sValidator('json', AgentOptimizationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    sValidator('json', AgentOptimizationResultPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    sValidator('param', type({ projectKey: 'string', optimizationKey: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    sValidator(
      'param',
      type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    sValidator(
      'param',
      type({ projectKey: 'string', optimizationKey: 'string', runId: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    sValidator(
      'param',
      type({ projectKey: 'string', optimizationKey: 'string', resultId: 'string.uuid' }),
    ),
    sValidator('json', AgentOptimizationResultPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/announcements',
    sValidator(
      'query',
      type({
        'status?': "'active' | 'inactive' | 'scheduled'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/announcements', sValidator('json', CreateAnnouncementBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/announcements/:announcementId',
    sValidator('param', type({ announcementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    sValidator('param', type({ announcementId: 'string' })),
    sValidator('json', AnnouncementJSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({ 'environmentKey?': 'string', 'resourceKind?': 'string', 'expand?': 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', ApprovalRequestSettingsPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'sort?': "'key' | 'name' | 'updatedAt'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator('json', ViewPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', type({ projectKey: 'string', viewKey: 'string' })),
    sValidator(
      'query',
      type({
        'sort?': "'key' | 'name' | 'updatedAt'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'allFlags' | 'allSegments' | 'allMetrics' | 'allAIConfigs' | 'allResources' | 'maintainer' | 'flagsSummary' | 'segmentsSummary' | 'metricsSummary' | 'aiConfigsSummary' | 'resourceSummary'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', type({ projectKey: 'string', viewKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', type({ projectKey: 'string', viewKey: 'string' })),
    sValidator('json', ViewPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        viewKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'linkedAt' | 'name'",
        'query?': 'string',
        'filter?': 'string',
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'maintainer' | 'resourceDetails'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        resourceType: "'flags' | 'segments' | 'aiConfigs'",
        resourceKey: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'environmentId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      type({ projectKey: 'string', flagKey: 'string', environmentKey: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        '_snapshot?': 'string',
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      type({ projectKey: 'string', flagKey: 'string', environmentKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', StartEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'metrics'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    sValidator(
      'param',
      type({
        projectKey: 'string',
        flagKey: 'string',
        environmentKey: 'string',
        releaseId: 'string.uuid',
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', StopEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', PostEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', releasePlanKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', releasePlanKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', PutEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', releasePlanKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', PutDefaultEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator(
      'param',
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator(
      'param',
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', CreateFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', PutFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      type({
        projectKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        planKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string' }),
    ),
    sValidator('json', PostSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string', id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string', id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', segmentKey: 'string', id: 'string' }),
    ),
    sValidator('json', PatchSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/ip-allowlist',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    sValidator('param', type({ projectKey: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand?': 'string',
        'sort?': "'createdAt' | '-createdAt' | 'environmentKey'",
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'createdAt' | '-createdAt'",
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', SdkKeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', SdkKeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', sdkKeyKey: 'string' }),
    ),
    sValidator('query', type({ 'expand?': 'string' })),
    sValidator('header', type({ 'ld-api-version': "'beta'" })),
    sValidator('json', SdkKeyViewsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator(
      'query',
      type({
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', type({ projectKey: 'string', environmentKey: 'string' })),
    sValidator('json', CreateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }),
    ),
    sValidator('json', UpdateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    sValidator(
      'param',
      type({ projectKey: 'string', environmentKey: 'string', triggerID: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    sValidator(
      'query',
      type({
        'projectKey?': type('string').describe('The project key'),
        'environmentKey?': type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'groupBy?': type('string').describe('Options: `application`, `kind`'),
        'expand?': type('string').describe('Options: `metrics`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'groupBy?': type('string').describe('Property to group results by. Options: `maintainer`'),
        'maintainerId?': type('string').describe(
          'Comma-separated list of individual maintainers to filter results.',
        ),
        'maintainerTeamKey?': type('string').describe(
          'Comma-separated list of team maintainer keys to filter results.',
        ),
        'expand?': type('string').describe('Options: `metrics`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        'environmentKey?': type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'groupBy?': type('string').describe('Options: `application`, `stage`. Default: `stage`.'),
        'expand?': type('string').describe('Options: `metrics`, `percentiles`.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'hasExperiments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          ),
        'global?': type('string').describe(
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
        ),
        'groupBy?': type('string').describe('Property to group results by. Options: `impact`'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucketType?': type('string').describe(
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
        ),
        'bucketMs?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
          ),
        'expand?': type('string').describe('Options: `metrics`'),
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
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
        'expand?': type('string').describe(
          'Expand properties in response. Options: `pullRequests`, `flagReferences`',
        ),
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
        'kind?': type('string').describe('The deployment kind'),
        'status?': type('string').describe('The deployment status'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator('param', type({ deploymentID: type('string').describe('The deployment ID') })),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'Expand properties in response. Options: `pullRequests`, `flagReferences`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator('param', type({ deploymentID: type('string').describe('The deployment ID') })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
        'query?': type('string').describe('Filter events by flag key'),
        'impactSize?': type('string').describe(
          'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
        ),
        'hasExperiments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
          ),
        'global?': type('string').describe(
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
        ),
        'expand?': type('string').describe('Expand properties in response. Options: `experiments`'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of deployments to return. Default is 20. Maximum allowed is 100.'),
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is 7 days ago.'),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds. Default value is now.'),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
          ),
        'sort?': type('string').describe(
          'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
        ),
        'query?': type('string').describe('Filter list of insights groups by name.'),
        'expand?': type('string').describe('Options: `scores`, `environment`, `metadata`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      type({ insightGroupKey: type('string').describe('The insight group key') }),
    ),
    sValidator(
      'query',
      type({ 'expand?': type('string').describe('Options: `scores`, `environment`') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      type({ insightGroupKey: type('string').describe('The insight group key') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      type({ insightGroupKey: type('string').describe('The insight group key') }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        environmentKey: type('string').describe('The environment key'),
        'applicationKey?': type('string').describe('Comma separated list of application keys'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    sValidator(
      'query',
      type({
        projectKey: type('string').describe('The project key'),
        'environmentKey?': type('string').describe(
          "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
        ),
        'applicationKey?': type('string').describe(
          'Filter the results to pull requests deployed to a comma separated list of applications',
        ),
        'status?': type('string').describe(
          'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
        ),
        'query?': type('string').describe('Filter list of pull requests by title or author'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
          ),
        'expand?': type('string').describe(
          'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
        ),
        'sort?': type('string').describe(
          'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
        ),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type('string').describe('Identifier used for pagination'),
        'before?': type('string').describe('Identifier used for pagination'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    sValidator(
      'query',
      type({
        'expand?': type('string').describe('Expand properties in response. Options: `projects`'),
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
      type({
        repositoryKey: type('string').describe('The repository key'),
        projectKey: type('string').describe('The project key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
