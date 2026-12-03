import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The relay auto config id')) }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The Relay Proxy configuration ID')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiry: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of applications to return. Defaults to 10.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    sValidator(
      'param',
      v.object({ applicationKey: v.pipe(v.string(), v.description('The application key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of versions to return. Defaults to 50.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        versionKey: v.pipe(v.string(), v.description('The application version key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      v.object({
        applicationKey: v.pipe(v.string(), v.description('The application key')),
        versionKey: v.pipe(v.string(), v.description('The application version key')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
            ),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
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
      v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/approval-requests/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The approval ID')) })),
    sValidator('json', ApprovalRequestPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }),
    ),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The approval request ID')) }),
    ),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog',
    sValidator(
      'query',
      v.partial(
        v.object({
          before: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
            ),
          ),
          after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description(
              'Text to search for. You can search for the full or partial name of the resource.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            ),
          ),
          spec: v.pipe(
            v.string(),
            v.description(
              'A resource specifier that lets you filter audit log listings by resource',
            ),
          ),
          member: v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog',
    sValidator(
      'query',
      v.partial(
        v.object({
          before: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
            ),
          ),
          after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description(
              'Text to search for. You can search for the full or partial name of the resource.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            ),
          ),
          member: v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
          rollup: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
            ),
          ),
        }),
      ),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog/counts',
    sValidator(
      'query',
      v.object({
        before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
            ),
          ),
        ),
        after: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          ),
        ),
        buckets: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of time buckets to divide the range into. Default 50, max 500.'),
          ),
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
            ),
          ),
        ),
      }),
    ),
    sValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the audit log entry')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/caller-identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/extinctions',
    sValidator(
      'query',
      v.partial(
        v.object({
          repoName: v.pipe(v.string(), v.description('Filter results to a specific repository')),
          branchName: v.pipe(
            v.string(),
            v.description(
              'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
            ),
          ),
          projKey: v.pipe(v.string(), v.description('Filter results to a specific project')),
          flagKey: v.pipe(v.string(), v.description('Filter results to a specific flag key')),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
            ),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories',
    sValidator(
      'query',
      v.partial(
        v.object({
          withBranches: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data',
            ),
          ),
          withReferencesForDefaultBranch: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            ),
          ),
          projKey: v.pipe(
            v.string(),
            v.description(
              'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
            ),
          ),
          flagKey: v.pipe(
            v.string(),
            v.description(
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/code-refs/repositories', sValidator('json', RepositoryPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    sValidator(
      'param',
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name to delete branches for.')),
      }),
    ),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    sValidator(
      'param',
      v.object({ repo: v.pipe(v.string(), v.description('The repository name')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The url-encoded branch name')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          projKey: v.pipe(v.string(), v.description('Filter results to a specific project')),
          flagKey: v.pipe(v.string(), v.description('Filter results to a specific flag key')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The URL-encoded branch name')),
      }),
    ),
    sValidator('json', PutBranchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    sValidator(
      'param',
      v.object({
        repo: v.pipe(v.string(), v.description('The repository name')),
        branch: v.pipe(v.string(), v.description('The URL-encoded branch name')),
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
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          flagKey: v.pipe(v.string(), v.description('Filter results to a specific flag key')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/destinations', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/destinations/generate-warehouse-destination-key-pair', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    sValidator(
      'param',
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    sValidator(
      'param',
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    sValidator(
      'param',
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description(
            'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          ),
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
      v.object({
        projKey: v.pipe(v.string(), v.description('The project key')),
        envKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description('The destination kind (snowflake-v2, redshift, clickhouse)'),
        ),
      }),
    ),
    sValidator('json', WarehouseSetupScriptPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', DestinationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The Data Export destination ID')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', FlagLinkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag link ID or Key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag link ID')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ env: v.pipe(v.string(), v.description('Optional environment filter')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          env: v.pipe(v.string(), v.description('Filter configurations by environment')),
          tag: v.pipe(v.string(), v.description('Filter feature flags by tag')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of feature flags to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          archived: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
            ),
          ),
          summary: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            ),
          ),
          compare: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clone: v.pipe(
            v.string(),
            v.description(
              'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', FeatureFlagBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          env: v.pipe(v.string(), v.description('Filter configurations by environment')),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          ignoreConflicts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
            ),
          ),
          dryRun: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(
          v.string(),
          v.description('The feature flag key. The key identifies the flag in your code.'),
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
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', TriggerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        id: v.pipe(v.string(), v.description('The flag trigger ID')),
      }),
    ),
    sValidator('json', FlagTriggerInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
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
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, either `redis` or `dynamodb`'),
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
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, either `redis` or `dynamodb`'),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, either `redis` or `dynamodb`'),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, either `redis` or `dynamodb`'),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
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
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
      }),
    ),
    sValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The configuration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/flag-import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
      }),
    ),
    sValidator('json', FlagImportConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(
          v.string(),
          v.description('The integration key, for example, `split`'),
        ),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        integrationId: v.pipe(v.string(), v.description('The integration ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      v.object({
        integrationKey: v.pipe(
          v.string(),
          v.description(
            'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          includePending: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      v.object({ integrationKey: v.pipe(v.string(), v.description('The integration key')) }),
    ),
    sValidator('json', IntegrationConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('Integration configuration ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('The ID of the integration configuration to be deleted'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      v.object({
        integrationConfigurationId: v.pipe(
          v.string(),
          v.description('The ID of the integration configuration'),
        ),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      v.object({ integrationKey: v.pipe(v.string(), v.description('The integration key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      v.object({ integrationKey: v.pipe(v.string(), v.description('The integration key')) }),
    ),
    sValidator('json', SubscriptionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The subscription ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The subscription ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      v.object({
        integrationKey: v.pipe(v.string(), v.description('The integration key')),
        id: v.pipe(v.string(), v.description('The ID of the audit log subscription')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of members to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/members', sValidator('json', NewMemberFormListPostSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/members', sValidator('json', MembersPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/members/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The member ID')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/members/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The member ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The member ID')) })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members/:id/teams',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('The member ID')) })),
    sValidator('json', MemberTeamsPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
            ),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/metrics/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', MetricPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
            ),
          ),
          versionId: v.pipe(v.string(), v.description('The specific version ID of the metric')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricKey: v.pipe(v.string(), v.description('The metric key')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/oauth/clients', sValidator('json', OauthClientPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    sValidator('param', v.object({ clientId: v.pipe(v.string(), v.description('The client ID')) })),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of projects to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/projects', sValidator('json', ProjectPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key.')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/context-kinds/:key',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        key: v.pipe(v.string(), v.description('The context kind key')),
      }),
    ),
    sValidator('json', UpsertContextKindPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of environments to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', EnvironmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiry: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        attributeName: v.pipe(v.string(), v.description('The attribute name')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
          continuationToken: v.pipe(
            v.string(),
            v.description(
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
          includeTotalCount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ContextSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        contextKind: v.pipe(v.string(), v.description('The context kind')),
        contextKey: v.pipe(v.string(), v.description('The context key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(v.string(), v.description('The context kind')),
        key: v.pipe(v.string(), v.description('The context key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
          continuationToken: v.pipe(
            v.string(),
            v.description(
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            ),
          ),
          includeTotalCount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        kind: v.pipe(
          v.string(),
          v.description(
            'The context kind. Multi-contexts are not stored, so delete each single context.',
          ),
        ),
        key: v.pipe(v.string(), v.description('The context key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of experiments to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
          lifecycleState: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', ExperimentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        experimentKey: v.pipe(v.string(), v.description('The experiment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        experimentKey: v.pipe(v.string(), v.description('The experiment key')),
      }),
    ),
    sValidator('json', ExperimentPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        experimentKey: v.pipe(v.string(), v.description('The experiment key')),
      }),
    ),
    sValidator('json', IterationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of feature flags to return. Defaults to -1, which returns all flags',
            ),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of holdouts to return in the response. Defaults to 20'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', HoldoutPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutId: v.pipe(v.string(), v.description('The holdout experiment ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutKey: v.pipe(v.string(), v.description('The holdout experiment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        holdoutKey: v.pipe(v.string(), v.description('The holdout key')),
      }),
    ),
    sValidator('json', HoldoutPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', RandomizationSettingsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of experiments to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
          lifecycleState: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', UpsertFlagDefaultsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', CreateFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(
          v.string(),
          v.description('The environment key for the target environment'),
        ),
      }),
    ),
    sValidator('json', CreateCopyFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The approval ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    ),
    sValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The feature flag approval request ID')),
      }),
    ),
    sValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        memberId: v.pipe(
          v.string(),
          v.description(
            'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        memberId: v.pipe(
          v.string(),
          v.description(
            'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          ignoreConflicts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', PostFlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        id: v.pipe(v.string(), v.description('The scheduled change ID')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          ignoreConflicts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', FlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.string(),
            v.description(
              'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of workflows to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          templateKey: v.pipe(
            v.string(),
            v.description('The template key to apply as a starting point for the new workflow'),
          ),
          dryRun: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to call the endpoint in dry-run mode'),
          ),
        }),
      ),
    ),
    sValidator('json', CustomWorkflowInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        workflowId: v.pipe(v.string(), v.description('The workflow ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        workflowId: v.pipe(v.string(), v.description('The workflow id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The migration flag key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', FlagSempatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
      }),
    ),
    sValidator('json', CreatePipelineReleaseInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        flagKey: v.pipe(v.string(), v.description('The flag key')),
        phaseId: v.pipe(v.string(), v.description('The phase ID')),
      }),
    ),
    sValidator('json', UpdatePhaseStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/layers',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', LayerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        layerKey: v.pipe(v.string(), v.description('The layer key')),
      }),
    ),
    sValidator('json', LayerPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'This parameter is reserved for future use and is not currently supported on this endpoint.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
            ),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', MetricGroupPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        metricGroupKey: v.pipe(v.string(), v.description('The metric group key')),
      }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of items to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator(
      'param',
      v.object({ projectKey: v.pipe(v.string(), v.description('The project key')) }),
    ),
    sValidator('json', CreateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
      }),
    ),
    sValidator('json', UpdateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The release pipeline key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        pipelineKey: v.pipe(v.string(), v.description('The pipeline key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.string(),
            v.description(
              'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of items to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/public-ip-list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The maximum number of custom roles to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/roles', sValidator('json', CustomRolePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key or ID')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      v.object({ customRoleKey: v.pipe(v.string(), v.description('The custom role key')) }),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of segments to return. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator('json', SegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          dryRun: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        contextKey: v.pipe(v.string(), v.description('The context key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        exportID: v.pipe(v.string(), v.description('The export ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(v.file(), v.description('CSV file containing keys')),
          mode: v.pipe(v.string(), v.description('Import mode. Use either `merge` or `replace`')),
          waitOnApprovals: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to wait for approvals before processing the import'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        importID: v.pipe(v.string(), v.description('The import ID')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator('json', PatchSegmentExpiringTargetInputRepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        segmentKey: v.pipe(v.string(), v.description('The segment key')),
      }),
    ),
    sValidator('json', PatchSegmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of teams to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
            ),
          ),
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TeamPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/teams', sValidator('json', TeamsPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/teams/:teamKey',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key.')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/teams/:teamKey',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams/:teamKey',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TeamPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of maintainers to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) })),
    sValidator(
      'form',
      v.partial(
        v.object({ file: v.pipe(v.file(), v.description('CSV file containing email addresses')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    sValidator('param', v.object({ teamKey: v.pipe(v.string(), v.description('The team key')) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of roles to return in the response. Defaults to 20.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/templates',
    sValidator(
      'query',
      v.partial(
        v.object({
          summary: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the entire template object or just a summary should be returned',
            ),
          ),
          search: v.pipe(
            v.string(),
            v.description('The substring in either the name or description of a template'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/templates', sValidator('json', CreateWorkflowTemplateInputSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/templates/:templateKey',
    sValidator(
      'param',
      v.object({ templateKey: v.pipe(v.string(), v.description('The template key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          showAll: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of access tokens to return in the response. Defaults to 25.'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/tokens', sValidator('json', AccessTokenPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the access token')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens/:id/reset',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the access token to update')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expiry: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/ai-runs',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description(
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-contexts',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-mau',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          eventKind: v.pipe(
            v.string(),
            v.description(
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            ),
          ),
          destinationKind: v.pipe(
            v.string(),
            v.description(
              'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
          tz: v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/events/:type',
    sValidator(
      'param',
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of event to retrieve. Must be either `received` or `published`.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-events',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          eventKey: v.pipe(
            v.string(),
            v.description(
              'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
            ),
          ),
          eventKind: v.pipe(
            v.string(),
            v.description(
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-keys',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          experimentId: v.pipe(
            v.string(),
            v.description(
              'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
          project: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
            ),
          ),
          environment: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
            ),
          ),
          sdktype: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
            ),
          ),
          sdk: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'If specified, filters results to either anonymous or nonanonymous users.',
            ),
          ),
          groupby: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/bycategory',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/sdks',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
            ),
          ),
          sdktype: v.pipe(
            v.string(),
            v.description(
              'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/errors',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/metrics',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/sessions',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/traces',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/sdk-versions/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          environmentId: v.pipe(v.string(), v.description('Filter to a specific environment ID.')),
          projectId: v.pipe(v.string(), v.description('Filter to a specific project ID.')),
          sdkName: v.pipe(v.string(), v.description('Filter to a specific SDK name.')),
          sdkType: v.pipe(
            v.string(),
            v.description(
              "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
            ),
          ),
          sdkAppId: v.pipe(v.string(), v.description('Filter to a specific SDK application ID.')),
          connectionType: v.pipe(
            v.string(),
            v.description("Filter to a specific connection type (for example, 'direct', 'proxy')."),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/usage/sdk-versions/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/usage/serverside-contexts',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/service-connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          connectionType: v.pipe(
            v.string(),
            v.description(
              'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
            ),
          ),
          relayVersion: v.pipe(
            v.string(),
            v.description(
              'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description(
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
            ),
          ),
          sdkAppId: v.pipe(
            v.string(),
            v.description(
              'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source',
    sValidator(
      'param',
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
          tz: v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/bysdkversion',
    sValidator(
      'param',
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp. Defaults to the current time.',
            ),
          ),
          tz: v.pipe(
            v.string(),
            v.description('The timezone to use for breaks between days when returning daily data.'),
          ),
          sdk: v.pipe(
            v.string(),
            v.description(
              'If included, this filters the returned series to only those that match this SDK name.',
            ),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'If included, this filters the returned series to only those that match this SDK version.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/sdkversions',
    sValidator(
      'param',
      v.object({
        source: v.pipe(
          v.string(),
          v.description(
            'The source of streaming connections to describe. Must be either `client` or `server`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-contexts',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          contextKind: v.pipe(
            v.string(),
            v.description(
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-mau',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          sdkName: v.pipe(
            v.string(),
            v.description(
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            ),
          ),
          sdkType: v.pipe(
            v.string(),
            v.description(
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            ),
          ),
          anonymous: v.pipe(
            v.string(),
            v.description(
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/vega-ai',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/warehouse-export',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description(
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            ),
          ),
          projectKey: v.pipe(
            v.string(),
            v.description(
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            ),
          ),
          environmentKey: v.pipe(
            v.string(),
            v.description(
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            ),
          ),
          destinationKind: v.pipe(
            v.string(),
            v.description(
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
            ),
          ),
          destination: v.pipe(
            v.string(),
            v.description(
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
            ),
          ),
          groupBy: v.pipe(
            v.string(),
            v.description(
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
            ),
          ),
          aggregationType: v.pipe(
            v.string(),
            v.description(
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            ),
          ),
          granularity: v.pipe(
            v.string(),
            v.description(
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user-search/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.pipe(
            v.string(),
            v.description(
              'Full-text search for users based on name, first name, last name, e-mail address, or key',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            ),
          ),
          searchAfter: v.pipe(
            v.string(),
            v.description(
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            ),
          ),
          filter: v.pipe(
            v.string(),
            v.description(
              'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of elements to return per page'),
          ),
          searchAfter: v.pipe(
            v.string(),
            v.description(
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        featureFlagKey: v.pipe(v.string(), v.description('The feature flag key')),
      }),
    ),
    sValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        userKey: v.pipe(v.string(), v.description('The user key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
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
      v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook to delete')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the webhook to update')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      v.partial(
        v.object({
          kind: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          pre: v.string(),
          archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          asOf: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        to: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        source: v.optional(v.string(), 'streaming'),
        dimension: v.optional(v.string(), 'project'),
        projectKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    sValidator('json', AIConfigTargetingPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', AIConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    sValidator('json', AIConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    sValidator('json', AIConfigVariationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), configKey: v.string(), variationKey: v.string() }),
    ),
    sValidator('json', AIConfigVariationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('query', v.object({ env: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        to: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        env: v.string(),
        contextKind: v.optional(v.string()),
        contextKey: v.optional(v.string()),
        includeShadow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    sValidator('param', v.object({ projectKey: v.string(), configKey: v.string() })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        to: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        env: v.string(),
        contextKind: v.optional(v.string()),
        contextKey: v.optional(v.string()),
        includeShadow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          restricted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort: v.string(),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', ModelConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', v.object({ projectKey: v.string(), modelConfigKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', v.object({ projectKey: v.string(), modelConfigKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator('param', v.object({ projectKey: v.string(), modelConfigKey: v.string() })),
    sValidator('json', ModelConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    sValidator('param', v.object({ projectKey: v.string(), modelConfigKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', AIToolPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    sValidator('param', v.object({ projectKey: v.string(), toolKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    sValidator('param', v.object({ projectKey: v.string(), toolKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', v.object({ projectKey: v.string(), toolKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', v.object({ projectKey: v.string(), toolKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator('param', v.object({ projectKey: v.string(), toolKey: v.string() })),
    sValidator('json', AIToolPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', PromptSnippetPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', v.object({ projectKey: v.string(), snippetKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', v.object({ projectKey: v.string(), snippetKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator('param', v.object({ projectKey: v.string(), snippetKey: v.string() })),
    sValidator('json', PromptSnippetPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    sValidator('param', v.object({ projectKey: v.string(), snippetKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    sValidator('param', v.object({ projectKey: v.string(), snippetKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', AgentSkillPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', v.object({ projectKey: v.string(), skillKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', v.object({ projectKey: v.string(), skillKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator('param', v.object({ projectKey: v.string(), skillKey: v.string() })),
    sValidator('json', AgentSkillPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    sValidator('param', v.object({ projectKey: v.string(), skillKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    sValidator('param', v.object({ projectKey: v.string(), skillKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', AgentGraphPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', v.object({ projectKey: v.string(), graphKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', v.object({ projectKey: v.string(), graphKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator('param', v.object({ projectKey: v.string(), graphKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', AgentGraphPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', AgentOptimizationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    sValidator('json', AgentOptimizationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    sValidator('json', AgentOptimizationResultPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    sValidator('param', v.object({ projectKey: v.string(), optimizationKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        runId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        runId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        optimizationKey: v.string(),
        resultId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', AgentOptimizationResultPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/announcements',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.picklist(['active', 'inactive', 'scheduled']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/announcements', sValidator('json', CreateAnnouncementBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/announcements/:announcementId',
    sValidator('param', v.object({ announcementId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    sValidator('param', v.object({ announcementId: v.string() })),
    sValidator('json', AnnouncementJSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environmentKey: v.string(), resourceKind: v.string(), expand: v.string() }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', ApprovalRequestSettingsPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['key', 'name', 'updatedAt']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'flagsSummary',
                'segmentsSummary',
                'metricsSummary',
                'aiConfigsSummary',
                'resourceSummary',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator('json', ViewPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', v.object({ projectKey: v.string(), viewKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.picklist(['key', 'name', 'updatedAt']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filter: v.string(),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', v.object({ projectKey: v.string(), viewKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator('param', v.object({ projectKey: v.string(), viewKey: v.string() })),
    sValidator('json', ViewPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        viewKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.picklist(['linkedAt', 'name']), 'linkedAt'),
        query: v.optional(v.string()),
        filter: v.optional(v.string()),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['maintainer', 'resourceDetails'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        resourceType: v.picklist(['flags', 'segments', 'aiConfigs']),
        resourceKey: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environmentId: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), flagKey: v.string(), environmentKey: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        filter: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        _snapshot: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), flagKey: v.string(), environmentKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', StartEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        releaseId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('metrics')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        flagKey: v.string(),
        environmentKey: v.string(),
        releaseId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', StopEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', PostEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', PutEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), releasePlanKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', PutDefaultEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator('param', v.object({ projectKey: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator('param', v.object({ projectKey: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', CreateFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', PutFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      v.object({
        projectKey: v.pipe(v.string(), v.minCodePoints(1)),
        planKey: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), segmentKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), segmentKey: v.string() }),
    ),
    sValidator('json', PostSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        segmentKey: v.string(),
        id: v.string(),
      }),
    ),
    sValidator('json', PatchSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/ip-allowlist',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    sValidator('param', v.object({ projectKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          expand: v.string(),
          sort: v.picklist(['createdAt', '-createdAt', 'environmentKey']),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.picklist(['createdAt', '-createdAt']),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', SdkKeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', SdkKeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    sValidator(
      'param',
      v.object({ projectKey: v.string(), environmentKey: v.string(), sdkKeyKey: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('header', v.object({ 'ld-api-version': v.literal('beta') })),
    sValidator('json', SdkKeyViewsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator(
      'query',
      v.object({
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator('param', v.object({ projectKey: v.string(), environmentKey: v.string() })),
    sValidator('json', CreateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UpdateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    sValidator(
      'param',
      v.object({
        projectKey: v.string(),
        environmentKey: v.string(),
        triggerID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectKey: v.pipe(v.string(), v.description('The project key')),
          environmentKey: v.pipe(v.string(), v.description('The environment key')),
          applicationKey: v.pipe(
            v.string(),
            v.description('Comma separated list of application keys'),
          ),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          bucketType: v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
          bucketMs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
          groupBy: v.pipe(v.string(), v.description('Options: `application`, `kind`')),
          expand: v.pipe(v.string(), v.description('Options: `metrics`')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Property to group results by. Options: `maintainer`')),
        ),
        maintainerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of individual maintainers to filter results.'),
          ),
        ),
        maintainerTeamKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of team maintainer keys to filter results.'),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.optional(v.pipe(v.string(), v.description('The environment key'))),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        bucketType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
        ),
        bucketMs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Options: `application`, `stage`. Default: `stage`.')),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`, `percentiles`.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        hasExperiments: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            ),
          ),
        ),
        global: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            ),
          ),
        ),
        groupBy: v.optional(
          v.pipe(v.string(), v.description('Property to group results by. Options: `impact`')),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        bucketType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            ),
          ),
        ),
        bucketMs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            ),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.description('Options: `metrics`'))),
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
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        kind: v.optional(v.pipe(v.string(), v.description('The deployment kind'))),
        status: v.optional(v.pipe(v.string(), v.description('The deployment status'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator(
      'param',
      v.object({ deploymentID: v.pipe(v.string(), v.description('The deployment ID')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator(
      'param',
      v.object({ deploymentID: v.pipe(v.string(), v.description('The deployment ID')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Filter events by flag key'))),
        impactSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
            ),
          ),
        ),
        hasExperiments: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
            ),
          ),
        ),
        global: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description('Expand properties in response. Options: `experiments`'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is 7 days ago.'),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix timestamp in milliseconds. Default value is now.'),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
            ),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            ),
          ),
          sort: v.pipe(
            v.string(),
            v.description(
              'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
            ),
          ),
          query: v.pipe(v.string(), v.description('Filter list of insights groups by name.')),
          expand: v.pipe(v.string(), v.description('Options: `scores`, `environment`, `metadata`')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ expand: v.pipe(v.string(), v.description('Options: `scores`, `environment`')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      v.object({ insightGroupKey: v.pipe(v.string(), v.description('The insight group key')) }),
    ),
    sValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.pipe(v.string(), v.description('The environment key')),
        applicationKey: v.optional(
          v.pipe(v.string(), v.description('Comma separated list of application keys')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    sValidator(
      'query',
      v.object({
        projectKey: v.pipe(v.string(), v.description('The project key')),
        environmentKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
            ),
          ),
        ),
        applicationKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter the results to pull requests deployed to a comma separated list of applications',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('Filter list of pull requests by title or author')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
            ),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
        before: v.optional(v.pipe(v.string(), v.description('Identifier used for pagination'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description('Expand properties in response. Options: `projects`'),
          ),
        }),
      ),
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
      v.object({
        repositoryKey: v.pipe(v.string(), v.description('The repository key')),
        projectKey: v.pipe(v.string(), v.description('The project key')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
