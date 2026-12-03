import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(RelayAutoConfigPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The relay auto config id' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The relay auto config id' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The relay auto config id' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWithCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The Relay Proxy configuration ID' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiry: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of applications to return. Defaults to 10.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of versions to return. Defaults to 50.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          versionKey: Schema.String.annotate({ description: 'The application version key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.String.annotate({ description: 'The application key' }),
          versionKey: Schema.String.annotate({ description: 'The application version key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests',
    sValidator('json', Schema.toStandardSchemaV1(CreateApprovalRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval request ID' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval request ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApprovalRequestPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval request ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostApprovalRequestApplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The approval request ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostApprovalRequestReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
            }),
          ),
          after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text to search for. You can search for the full or partial name of the resource.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            }),
          ),
          spec: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A resource specifier that lets you filter audit log listings by resource',
            }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
            }),
          ),
          after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text to search for. You can search for the full or partial name of the resource.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
            }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
            }),
          ),
          rollup: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StatementPostListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog/counts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
            }),
          ),
          after: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
          }),
          buckets: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'Number of time buckets to divide the range into. Default 50, max 500.',
            }),
          ),
          member: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StatementPostListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the audit log entry' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/caller-identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/extinctions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific repository' }),
          ),
          branchName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
            }),
          ),
          projKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific project' }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withBranches: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data',
            }),
          ),
          withReferencesForDefaultBranch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            }),
          ),
          projKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
            }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories',
    sValidator('json', Schema.toStandardSchemaV1(RepositoryPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({
            description: 'The repository name to delete branches for.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo: Schema.String.annotate({ description: 'The repository name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The url-encoded branch name' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific project' }),
          ),
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The URL-encoded branch name' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutBranchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String.annotate({ description: 'The repository name' }),
          branch: Schema.String.annotate({ description: 'The URL-encoded branch name' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExtinctionListPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/code-refs/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/statistics/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flagKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter results to a specific flag key' }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description:
              'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompleteSetupPostBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projKey: Schema.String.annotate({ description: 'The project key' }),
          envKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description: 'The destination kind (snowflake-v2, redshift, clickhouse)',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WarehouseSetupScriptPostBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DestinationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The Data Export destination ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagLinkPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag link ID or Key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag link ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional environment filter' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter configurations by environment' }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter feature flags by tag' }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of feature flags to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
              }),
          ),
          summary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
              }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            }),
          ),
          compare: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
              }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeatureFlagBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter configurations by environment' }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoreConflicts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
              }),
          ),
          dryRun: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWithCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({
            description: 'The feature flag key. The key identifies the flag in your code.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagCopyConfigPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/dependent-flags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchFlagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchFlagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          id: Schema.String.annotate({ description: 'The flag trigger ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagTriggerInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/big-segment-store', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, either `redis` or `dynamodb`',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, either `redis` or `dynamodb`',
          }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, either `redis` or `dynamodb`',
          }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, either `redis` or `dynamodb`',
          }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/featureStore', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IntegrationDeliveryConfigurationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The configuration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/flag-import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagImportConfigurationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({
            description: 'The integration key, for example, `split`',
          }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          integrationId: Schema.String.annotate({ description: 'The integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({
            description:
              'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includePending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IntegrationConfigurationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'Integration configuration ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'The ID of the integration configuration to be deleted',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationConfigurationId: Schema.String.annotate({
            description: 'The ID of the integration configuration',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The subscription ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The subscription ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationKey: Schema.String.annotate({ description: 'The integration key' }),
          id: Schema.String.annotate({ description: 'The ID of the audit log subscription' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of members to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members',
    sValidator('json', Schema.toStandardSchemaV1(NewMemberFormListPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members',
    sValidator('json', Schema.toStandardSchemaV1(MembersPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The member ID' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/members/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The member ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The member ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members/:id/teams',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The member ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemberTeamsPostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MetricPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
            }),
          ),
          versionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The specific version ID of the metric' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricKey: Schema.String.annotate({ description: 'The metric key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/oauth/clients',
    sValidator('json', Schema.toStandardSchemaV1(OauthClientPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/oauth/clients/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clientId: Schema.String.annotate({ description: 'The client ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clientId: Schema.String.annotate({ description: 'The client ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clientId: Schema.String.annotate({ description: 'The client ID' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of projects to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects',
    sValidator('json', Schema.toStandardSchemaV1(ProjectPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key.' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          key: Schema.String.annotate({ description: 'The context kind key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpsertContextKindPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of environments to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvironmentPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiry: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          attributeName: Schema.String.annotate({ description: 'The attribute name' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            }),
          ),
          continuationToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          includeTotalCount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContextSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          contextKind: Schema.String.annotate({ description: 'The context kind' }),
          contextKey: Schema.String.annotate({ description: 'The context key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ValuePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({ description: 'The context kind' }),
          key: Schema.String.annotate({ description: 'The context key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            }),
          ),
          continuationToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
            }),
          ),
          includeTotalCount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          kind: Schema.String.annotate({
            description:
              'The context kind. Multi-contexts are not stored, so delete each single context.',
          }),
          key: Schema.String.annotate({ description: 'The context key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The maximum number of experiments to return. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          lifecycleState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExperimentPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExperimentPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          experimentKey: Schema.String.annotate({ description: 'The experiment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IterationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of feature flags to return. Defaults to -1, which returns all flags',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContextInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of holdouts to return in the response. Defaults to 20',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HoldoutPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutId: Schema.String.annotate({ description: 'The holdout experiment ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutKey: Schema.String.annotate({ description: 'The holdout experiment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          holdoutKey: Schema.String.annotate({ description: 'The holdout key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HoldoutPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContextInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RandomizationSettingsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The maximum number of experiments to return. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
          lifecycleState: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpsertFlagDefaultsPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateFlagConfigApprovalRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({
            description: 'The environment key for the target environment',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCopyFlagConfigApprovalRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The approval ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostApprovalRequestApplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The feature flag approval request ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostApprovalRequestReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          memberId: Schema.String.annotate({
            description:
              'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          memberId: Schema.String.annotate({
            description:
              'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoreConflicts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostFlagScheduledChangesInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The scheduled change id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The scheduled change id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          id: Schema.String.annotate({ description: 'The scheduled change ID' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoreConflicts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagScheduledChangesInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The maximum number of workflows to return. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The template key to apply as a starting point for the new workflow',
            }),
          ),
          dryRun: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to call the endpoint in dry-run mode' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomWorkflowInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          workflowId: Schema.String.annotate({ description: 'The workflow ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          workflowId: Schema.String.annotate({ description: 'The workflow id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The migration flag key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlagSempatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreatePipelineReleaseInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          flagKey: Schema.String.annotate({ description: 'The flag key' }),
          phaseId: Schema.String.annotate({ description: 'The phase ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePhaseStatusInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LayerPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          layerKey: Schema.String.annotate({ description: 'The layer key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LayerPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This parameter is reserved for future use and is not currently supported on this endpoint.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MetricGroupPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          metricGroupKey: Schema.String.annotate({ description: 'The metric group key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The maximum number of items to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String.annotate({ description: 'The project key' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateReleasePipelineInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateReleasePipelineInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The release pipeline key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          pipelineKey: Schema.String.annotate({ description: 'The pipeline key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The maximum number of items to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The maximum number of custom roles to return. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/roles',
    sValidator('json', Schema.toStandardSchemaV1(CustomRolePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key or ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customRoleKey: Schema.String.annotate({ description: 'The custom role key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWithCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of segments to return. Defaults to 20.' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SegmentBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchWithCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SegmentUserStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          contextKey: Schema.String.annotate({ description: 'The context key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          exportID: Schema.String.annotate({ description: 'The export ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'CSV file containing keys' }),
          ),
          mode: Schema.optionalKey(
            Schema.String.annotate({ description: 'Import mode. Use either `merge` or `replace`' }),
          ),
          waitOnApprovals: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Whether to wait for approvals before processing the import',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          importID: Schema.String.annotate({ description: 'The import ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SegmentUserStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSegmentExpiringTargetInputRepSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          segmentKey: Schema.String.annotate({ description: 'The segment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSegmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of teams to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of filters. Each filter is constructed as `field:value`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamPostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams',
    sValidator('json', Schema.toStandardSchemaV1(TeamsPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key.' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/teams/:teamKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams/:teamKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamPatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of maintainers to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'CSV file containing email addresses',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamKey: Schema.String.annotate({ description: 'The team key' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of roles to return in the response. Defaults to 20.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether the entire template object or just a summary should be returned',
              }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The substring in either the name or description of a template',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/templates',
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkflowTemplateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/templates/:templateKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateKey: Schema.String.annotate({ description: 'The template key' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          showAll: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
              }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of access tokens to return in the response. Defaults to 25.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens',
    sValidator('json', Schema.toStandardSchemaV1(AccessTokenPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/tokens/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens/:id/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the access token to update' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiry: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          eventKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            }),
          ),
          destinationKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.annotate({
            description: 'The type of event to retrieve. Must be either `received` or `published`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          eventKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
            }),
          ),
          eventKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          experimentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
            }),
          ),
          sdktype: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
            }),
          ),
          sdk: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, filters results to either anonymous or nonanonymous users.',
            }),
          ),
          groupby: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
            }),
          ),
          sdktype: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific environment ID.' }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific project ID.' }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific SDK name.' }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
            }),
          ),
          sdkAppId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter to a specific SDK application ID.' }),
          ),
          connectionType: Schema.optionalKey(
            Schema.String.annotate({
              description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          connectionType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
            }),
          ),
          relayVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
            }),
          ),
          sdkAppId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp. Defaults to the current time.',
            }),
          ),
          tz: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timezone to use for breaks between days when returning daily data.',
            }),
          ),
          sdk: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If included, this filters the returned series to only those that match this SDK name.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If included, this filters the returned series to only those that match this SDK version.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({
            description:
              'The source of streaming connections to describe. Must be either `client` or `server`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-contexts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          contextKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          sdkName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
            }),
          ),
          sdkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
            }),
          ),
          anonymous: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
            }),
          ),
          projectKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
            }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
            }),
          ),
          destinationKind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
            }),
          ),
          aggregationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
            }),
          ),
          granularity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Full-text search for users based on name, first name, last name, e-mail address, or key',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
            }),
          ),
          searchAfter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of elements to return per page' }),
          ),
          searchAfter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          featureFlagKey: Schema.String.annotate({ description: 'The feature flag key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ValuePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          userKey: Schema.String.annotate({ description: 'The user key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/versions', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/webhooks',
    sValidator('json', Schema.toStandardSchemaV1(WebhookPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the webhook' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the webhook to delete' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the webhook to update' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          pre: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          asOf: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          to: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          source: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('streaming'))),
          dimension: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('project'))),
          projectKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIConfigTargetingPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AIConfigPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIConfigPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIConfigVariationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          configKey: Schema.String,
          variationKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIConfigVariationPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ env: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          to: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          env: Schema.String,
          contextKind: Schema.optionalKey(Schema.String),
          contextKey: Schema.optionalKey(Schema.String),
          includeShadow: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, configKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          to: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          env: Schema.String,
          contextKind: Schema.optionalKey(Schema.String),
          contextKey: Schema.optionalKey(Schema.String),
          includeShadow: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RestrictedModelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RestrictedModelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restricted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ModelConfigPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, modelConfigKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, modelConfigKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, modelConfigKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ModelConfigPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, modelConfigKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AIToolPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, toolKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AIToolPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PromptSnippetPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromptSnippetPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, snippetKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AgentSkillPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentSkillPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, skillKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentGraphPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, graphKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, graphKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, graphKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentGraphPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AgentOptimizationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentOptimizationPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentOptimizationResultPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, optimizationKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          optimizationKey: Schema.String,
          resultId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentOptimizationResultPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/announcements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive', 'scheduled'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/announcements',
    sValidator('json', Schema.toStandardSchemaV1(CreateAnnouncementBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/announcements/:announcementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ announcementId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ announcementId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnouncementJSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentKey: Schema.optionalKey(Schema.String),
          resourceKind: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApprovalRequestSettingsPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Literals(['key', 'name', 'updatedAt'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'flagsSummary',
                    'segmentsSummary',
                    'metricsSummary',
                    'aiConfigsSummary',
                    'resourceSummary',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ViewPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, viewKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Literals(['key', 'name', 'updatedAt'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, viewKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, viewKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ViewLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          viewKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.Literals(['linkedAt', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('linkedAt')),
          ),
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['maintainer', 'resourceDetails']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          resourceType: Schema.Literals(['flags', 'segments', 'aiConfigs']),
          resourceKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          _snapshot: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartEnvironmentReleaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          releaseId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('metrics')).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          flagKey: Schema.String,
          environmentKey: Schema.String,
          releaseId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StopEnvironmentReleaseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostEnvironmentReleasePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutEnvironmentReleasePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          releasePlanKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutDefaultEnvironmentReleasePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateFlagReleasePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutFlagReleasePlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          planKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostSegmentScheduledChangeInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          segmentKey: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSegmentScheduledChangeInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/ip-allowlist',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/ip-allowlist',
    sValidator('json', Schema.toStandardSchemaV1(CreateIpAllowlistEntryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist',
    sValidator('json', Schema.toStandardSchemaV1(PatchIpAllowlistConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchIpAllowlistEntryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          expand: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['createdAt', '-createdAt', 'environmentKey'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Literals(['createdAt', '-createdAt'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdkKeyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdkKeyPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          sdkKeyKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'ld-api-version': Schema.Literal('beta') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SdkKeyViewsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceKind: AdaptiveTriggerResourceKindSchema,
          resourceKey: Schema.String,
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKey: Schema.String, environmentKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAdaptiveTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAdaptiveTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String,
          environmentKey: Schema.String,
          triggerID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The project key' }),
          ),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment key' }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `application`, `kind`' }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Property to group results by. Options: `maintainer`',
            }),
          ),
          maintainerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of individual maintainers to filter results.',
            }),
          ),
          maintainerTeamKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of team maintainer keys to filter results.',
            }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment key' }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Options: `application`, `stage`. Default: `stage`.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `metrics`, `percentiles`.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          hasExperiments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
              }),
          ),
          global: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Property to group results by. Options: `impact`',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          bucketType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
            }),
          ),
          bucketMs: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
            }),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ description: 'Options: `metrics`' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/deployment-events',
    sValidator('json', Schema.toStandardSchemaV1(PostDeploymentEventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            }),
          ),
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          kind: Schema.optionalKey(Schema.String.annotate({ description: 'The deployment kind' })),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'The deployment status' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploymentID: Schema.String.annotate({ description: 'The deployment ID' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `pullRequests`, `flagReferences`',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploymentID: Schema.String.annotate({ description: 'The deployment ID' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter events by flag key' }),
          ),
          impactSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
            }),
          ),
          hasExperiments: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
              }),
          ),
          global: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expand properties in response. Options: `experiments`',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of deployments to return. Default is 20. Maximum allowed is 100.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
            }),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'Unix timestamp in milliseconds. Default value is now.' }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/insights/group',
    sValidator('json', Schema.toStandardSchemaV1(PostInsightGroupParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter list of insights groups by name.' }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `scores`, `environment`, `metadata`' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({ description: 'Options: `scores`, `environment`' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightGroupKey: Schema.String.annotate({ description: 'The insight group key' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JSONPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.String.annotate({ description: 'The environment key' }),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comma separated list of application keys' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.String.annotate({ description: 'The project key' }),
          environmentKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
            }),
          ),
          applicationKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter the results to pull requests deployed to a comma separated list of applications',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter list of pull requests by title or author',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
          before: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier used for pagination' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expand properties in response. Options: `projects`',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/engineering-insights/repositories/projects',
    sValidator('json', Schema.toStandardSchemaV1(InsightsRepositoryProjectMappingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/repositories/:repositoryKey/projects/:projectKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repositoryKey: Schema.String.annotate({ description: 'The repository key' }),
          projectKey: Schema.String.annotate({ description: 'The project key' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
