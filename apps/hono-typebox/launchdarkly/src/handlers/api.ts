import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', RelayAutoConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/relay-auto-configs/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The relay auto config id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/relay-auto-configs/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The relay auto config id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/relay-auto-configs/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The relay auto config id' }) }),
    ),
    tbValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/relay-auto-configs/:id/reset',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The Relay Proxy configuration ID' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expiry: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey',
    tbValidator(
      'param',
      Type.Object({ applicationKey: Type.String({ description: 'The application key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey',
    tbValidator(
      'param',
      Type.Object({ applicationKey: Type.String({ description: 'The application key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey',
    tbValidator(
      'param',
      Type.Object({ applicationKey: Type.String({ description: 'The application key' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/applications/:applicationKey/versions',
    tbValidator(
      'param',
      Type.Object({ applicationKey: Type.String({ description: 'The application key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    tbValidator(
      'param',
      Type.Object({
        applicationKey: Type.String({ description: 'The application key' }),
        versionKey: Type.String({ description: 'The application version key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/applications/:applicationKey/versions/:versionKey',
    tbValidator(
      'param',
      Type.Object({
        applicationKey: Type.String({ description: 'The application key' }),
        versionKey: Type.String({ description: 'The application version key' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests',
    tbValidator('json', CreateApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The approval request ID' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/approval-requests/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The approval request ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The approval ID' }) })),
    tbValidator('json', ApprovalRequestPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/apply',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The approval request ID' }) }),
    ),
    tbValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/approval-requests/:id/reviews',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The approval request ID' }) }),
    ),
    tbValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog',
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        q: Type.Optional(
          Type.String({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        spec: Type.Optional(
          Type.String({
            description: 'A resource specifier that lets you filter audit log listings by resource',
          }),
        ),
        member: Type.Optional(
          Type.String({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          }),
        ),
        token: Type.Optional(
          Type.String({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog',
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        q: Type.Optional(
          Type.String({
            description:
              'Text to search for. You can search for the full or partial name of the resource.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        member: Type.Optional(
          Type.String({
            description:
              'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
          }),
        ),
        token: Type.Optional(
          Type.String({
            description:
              'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
          }),
        ),
        rollup: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/auditlog/counts',
    tbValidator(
      'query',
      Type.Object({
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        buckets: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        member: Type.Optional(
          Type.String({
            description:
              'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
          }),
        ),
        token: Type.Optional(
          Type.String({
            description:
              'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
          }),
        ),
      }),
    ),
    tbValidator('json', StatementPostListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/auditlog/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the audit log entry' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/caller-identity', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/extinctions',
    tbValidator(
      'query',
      Type.Object({
        repoName: Type.Optional(
          Type.String({ description: 'Filter results to a specific repository' }),
        ),
        branchName: Type.Optional(
          Type.String({
            description:
              'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
          }),
        ),
        projKey: Type.Optional(
          Type.String({ description: 'Filter results to a specific project' }),
        ),
        flagKey: Type.Optional(
          Type.String({ description: 'Filter results to a specific flag key' }),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories',
    tbValidator(
      'query',
      Type.Object({
        withBranches: Type.Optional(
          Type.String({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data',
          }),
        ),
        withReferencesForDefaultBranch: Type.Optional(
          Type.String({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          }),
        ),
        projKey: Type.Optional(
          Type.String({
            description:
              'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
          }),
        ),
        flagKey: Type.Optional(
          Type.String({
            description:
              'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/code-refs/repositories', tbValidator('json', RepositoryPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/repositories/:repo',
    tbValidator(
      'param',
      Type.Object({ repo: Type.String({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/code-refs/repositories/:repo',
    tbValidator(
      'param',
      Type.Object({ repo: Type.String({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/code-refs/repositories/:repo',
    tbValidator(
      'param',
      Type.Object({ repo: Type.String({ description: 'The repository name' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branch-delete-tasks',
    tbValidator(
      'param',
      Type.Object({
        repo: Type.String({ description: 'The repository name to delete branches for.' }),
      }),
    ),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches',
    tbValidator(
      'param',
      Type.Object({ repo: Type.String({ description: 'The repository name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({
        repo: Type.String({ description: 'The repository name' }),
        branch: Type.String({ description: 'The url-encoded branch name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projKey: Type.Optional(
          Type.String({ description: 'Filter results to a specific project' }),
        ),
        flagKey: Type.Optional(
          Type.String({ description: 'Filter results to a specific flag key' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/code-refs/repositories/:repo/branches/:branch',
    tbValidator(
      'param',
      Type.Object({
        repo: Type.String({ description: 'The repository name' }),
        branch: Type.String({ description: 'The URL-encoded branch name' }),
      }),
    ),
    tbValidator('json', PutBranchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/code-refs/repositories/:repo/branches/:branch/extinction-events',
    tbValidator(
      'param',
      Type.Object({
        repo: Type.String({ description: 'The repository name' }),
        branch: Type.String({ description: 'The URL-encoded branch name' }),
      }),
    ),
    tbValidator('json', ExtinctionListPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/code-refs/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/code-refs/statistics/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        flagKey: Type.Optional(
          Type.String({ description: 'Filter results to a specific flag key' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/destinations', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/destinations/generate-warehouse-destination-key-pair', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-trust-policy',
    tbValidator(
      'param',
      Type.Object({
        projKey: Type.String({ description: 'The project key' }),
        envKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/generate-warehouse-destination-key-pair',
    tbValidator(
      'param',
      Type.Object({
        projKey: Type.String({ description: 'The project key' }),
        envKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/complete-setup',
    tbValidator(
      'param',
      Type.Object({
        projKey: Type.String({ description: 'The project key' }),
        envKey: Type.String({ description: 'The environment key' }),
        kind: Type.String({
          description:
            'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
        }),
      }),
    ),
    tbValidator('json', CompleteSetupPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/projects/:projKey/environments/:envKey/kinds/:kind/setup',
    tbValidator(
      'param',
      Type.Object({
        projKey: Type.String({ description: 'The project key' }),
        envKey: Type.String({ description: 'The environment key' }),
        kind: Type.String({
          description: 'The destination kind (snowflake-v2, redshift, clickhouse)',
        }),
      }),
    ),
    tbValidator('json', WarehouseSetupScriptPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/destinations/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', DestinationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The Data Export destination ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The Data Export destination ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/destinations/:projectKey/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The Data Export destination ID' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', FlagLinkPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        id: Type.String({ description: 'The flag link ID or Key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flag-links/projects/:projectKey/flags/:featureFlagKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        id: Type.String({ description: 'The flag link ID' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-status/:projectKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        env: Type.Optional(Type.String({ description: 'Optional environment filter' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flag-statuses/:projectKey/:environmentKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        env: Type.Optional(Type.String({ description: 'Filter configurations by environment' })),
        tag: Type.Optional(Type.String({ description: 'Filter feature flags by tag' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          }),
        ),
        compare: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clone: Type.Optional(
          Type.String({
            description:
              'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
          }),
        ),
      }),
    ),
    tbValidator('json', FeatureFlagBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:environmentKey/:featureFlagKey/dependent-flags',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        env: Type.Optional(Type.String({ description: 'Filter configurations by environment' })),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({
          description: 'The feature flag key. The key identifies the flag in your code.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({
          description: 'The feature flag key. The key identifies the flag in your code.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ignoreConflicts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/copy',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({
          description: 'The feature flag key. The key identifies the flag in your code.',
        }),
      }),
    ),
    tbValidator('json', FlagCopyConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/dependent-flags',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', PatchFlagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', TriggerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The flag trigger ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        id: Type.String({ description: 'The flag trigger ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:featureFlagKey/triggers/:environmentKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        id: Type.String({ description: 'The flag trigger ID' }),
      }),
    ),
    tbValidator('json', FlagTriggerInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/flags/:projectKey/:flagKey/release',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/flags/:projectKey/:flagKey/release',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/flags/:projectKey/:flagKey/release',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The flag key' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/big-segment-store', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({
          description: 'The integration key, either `redis` or `dynamodb`',
        }),
      }),
    ),
    tbValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({
          description: 'The integration key, either `redis` or `dynamodb`',
        }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({
          description: 'The integration key, either `redis` or `dynamodb`',
        }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/big-segment-store/:projectKey/:environmentKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({
          description: 'The integration key, either `redis` or `dynamodb`',
        }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/featureStore', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
      }),
    ),
    tbValidator('json', IntegrationDeliveryConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The configuration ID' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/featureStore/:projectKey/:environmentKey/:integrationKey/:id/validate',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/integration-capabilities/flag-import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
      }),
    ),
    tbValidator('json', FlagImportConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        integrationKey: Type.String({ description: 'The integration key, for example, `split`' }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-capabilities/flag-import/:projectKey/:integrationKey/:integrationId/trigger',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        integrationKey: Type.String({ description: 'The integration key' }),
        integrationId: Type.String({ description: 'The integration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/keys/:integrationKey',
    tbValidator(
      'param',
      Type.Object({
        integrationKey: Type.String({
          description:
            'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includePending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integration-configurations/keys/:integrationKey',
    tbValidator(
      'param',
      Type.Object({ integrationKey: Type.String({ description: 'The integration key' }) }),
    ),
    tbValidator('json', IntegrationConfigurationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String({ description: 'Integration configuration ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String({
          description: 'The ID of the integration configuration to be deleted',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integration-configurations/:integrationConfigurationId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String({
          description: 'The ID of the integration configuration',
        }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey',
    tbValidator(
      'param',
      Type.Object({ integrationKey: Type.String({ description: 'The integration key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/integrations/:integrationKey',
    tbValidator(
      'param',
      Type.Object({ integrationKey: Type.String({ description: 'The integration key' }) }),
    ),
    tbValidator('json', SubscriptionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/integrations/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The subscription ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/integrations/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The subscription ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/integrations/:integrationKey/:id',
    tbValidator(
      'param',
      Type.Object({
        integrationKey: Type.String({ description: 'The integration key' }),
        id: Type.String({ description: 'The ID of the audit log subscription' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/members',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/members', tbValidator('json', NewMemberFormListPostSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/v2/members', tbValidator('json', MembersPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The member ID' }) })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The member ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The member ID' }) })),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/members/:id/teams',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'The member ID' }) })),
    tbValidator('json', MemberTeamsPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/metrics/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', MetricPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/metrics/:projectKey/:metricKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricKey: Type.String({ description: 'The metric key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
          }),
        ),
        versionId: Type.Optional(
          Type.String({ description: 'The specific version ID of the metric' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/metrics/:projectKey/:metricKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricKey: Type.String({ description: 'The metric key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/metrics/:projectKey/:metricKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricKey: Type.String({ description: 'The metric key' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/oauth/clients', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/oauth/clients', tbValidator('json', OauthClientPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/oauth/clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String({ description: 'The client ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/oauth/clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String({ description: 'The client ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/oauth/clients/:clientId',
    tbValidator('param', Type.Object({ clientId: Type.String({ description: 'The client ID' }) })),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/projects', tbValidator('json', ProjectPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/projects/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/context-kinds',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/context-kinds/:key',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        key: Type.String({ description: 'The context kind key' }),
      }),
    ),
    tbValidator('json', UpsertContextKindPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', EnvironmentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/apiKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expiry: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/context-attributes/:attributeName',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        attributeName: Type.String({ description: 'The attribute name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/search',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuationToken: Type.Optional(
          Type.String({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          }),
        ),
        includeTotalCount: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', ContextSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:contextKind/:contextKey/flags/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        contextKind: Type.String({ description: 'The context kind' }),
        contextKey: Type.String({ description: 'The context key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        kind: Type.String({ description: 'The context kind' }),
        key: Type.String({ description: 'The context key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuationToken: Type.Optional(
          Type.String({
            description:
              'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
          }),
        ),
        includeTotalCount: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/contexts/:kind/:key',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        kind: Type.String({
          description:
            'The context kind. Multi-contexts are not stored, so delete each single context.',
        }),
        key: Type.String({ description: 'The context key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          }),
        ),
        lifecycleState: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', ExperimentPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        experimentKey: Type.String({ description: 'The experiment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        experimentKey: Type.String({ description: 'The experiment key' }),
      }),
    ),
    tbValidator('json', ExperimentPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/experiments/:experimentKey/iterations',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        experimentKey: Type.String({ description: 'The experiment key' }),
      }),
    ),
    tbValidator('json', IterationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/flags/evaluate',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    tbValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/followers',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', HoldoutPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/id/:holdoutId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        holdoutId: Type.String({ description: 'The holdout experiment ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        holdoutKey: Type.String({ description: 'The holdout experiment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/holdouts/:holdoutKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        holdoutKey: Type.String({ description: 'The holdout key' }),
      }),
    ),
    tbValidator('json', HoldoutPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/mobileKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/segments/evaluate',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', ContextInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experimentation-settings',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/experimentation-settings',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', RandomizationSettingsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/experiments',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          }),
        ),
        lifecycleState: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-defaults',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-defaults',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', UpsertFlagDefaultsPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flag-defaults',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', CreateFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests-flag-copy',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({
          description: 'The environment key for the target environment',
        }),
      }),
    ),
    tbValidator('json', CreateCopyFlagConfigApprovalRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The feature flag approval request ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The feature flag approval request ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The approval ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/apply',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The feature flag approval request ID' }),
      }),
    ),
    tbValidator('json', PostApprovalRequestApplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/approval-requests/:id/reviews',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The feature flag approval request ID' }),
      }),
    ),
    tbValidator('json', PostApprovalRequestReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        memberId: Type.String({
          description:
            'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/followers/:memberId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        memberId: Type.String({
          description:
            'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ignoreConflicts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PostFlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The scheduled change id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The scheduled change id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        id: Type.String({ description: 'The scheduled change ID' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ignoreConflicts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', FlagScheduledChangesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.String({
            description:
              'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        templateKey: Type.Optional(
          Type.String({
            description: 'The template key to apply as a starting point for the new workflow',
          }),
        ),
        dryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', CustomWorkflowInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        workflowId: Type.String({ description: 'The workflow ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flags/:featureFlagKey/environments/:environmentKey/workflows/:workflowId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        workflowId: Type.String({ description: 'The workflow id' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/migration-safety-issues',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The migration flag key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', FlagSempatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The flag key' }),
      }),
    ),
    tbValidator('json', CreatePipelineReleaseInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/release/phases/:phaseId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        flagKey: Type.String({ description: 'The flag key' }),
        phaseId: Type.String({ description: 'The phase ID' }),
      }),
    ),
    tbValidator('json', UpdatePhaseStatusInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/layers',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/layers',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', LayerPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/layers/:layerKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        layerKey: Type.String({ description: 'The layer key' }),
      }),
    ),
    tbValidator('json', LayerPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'This parameter is reserved for future use and is not currently supported on this endpoint.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/metric-groups',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', MetricGroupPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricGroupKey: Type.String({ description: 'The metric group key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricGroupKey: Type.String({ description: 'The metric group key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/metric-groups/:metricGroupKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        metricGroupKey: Type.String({ description: 'The metric group key' }),
      }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/release-pipelines',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String({ description: 'The project key' }) }),
    ),
    tbValidator('json', CreateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        pipelineKey: Type.String({ description: 'The release pipeline key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        pipelineKey: Type.String({ description: 'The release pipeline key' }),
      }),
    ),
    tbValidator('json', UpdateReleasePipelineInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        pipelineKey: Type.String({ description: 'The release pipeline key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/release-pipelines/:pipelineKey/releases',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        pipelineKey: Type.String({ description: 'The pipeline key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.String({
            description:
              'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/public-ip-list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/roles', tbValidator('json', CustomRolePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/roles/:customRoleKey',
    tbValidator(
      'param',
      Type.Object({ customRoleKey: Type.String({ description: 'The custom role key or ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/roles/:customRoleKey',
    tbValidator(
      'param',
      Type.Object({ customRoleKey: Type.String({ description: 'The custom role key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/roles/:customRoleKey',
    tbValidator(
      'param',
      Type.Object({ customRoleKey: Type.String({ description: 'The custom role key' }) }),
    ),
    tbValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', SegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PatchWithCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/contexts/:contextKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
        contextKey: Type.String({ description: 'The context key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/exports/:exportID',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
        exportID: Type.String({ description: 'The export ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(Type.String({ description: 'CSV file containing keys' })),
        mode: Type.Optional(
          Type.String({ description: 'Import mode. Use either `merge` or `replace`' }),
        ),
        waitOnApprovals: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/imports/:importID',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
        importID: Type.String({ description: 'The import ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator('json', SegmentUserStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/users/:userKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
        userKey: Type.String({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator('json', PatchSegmentExpiringTargetInputRepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:segmentKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        segmentKey: Type.String({ description: 'The segment key' }),
      }),
    ),
    tbValidator('json', PatchSegmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of filters. Each filter is constructed as `field:value`.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
          }),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    tbValidator('json', TeamPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/teams', tbValidator('json', TeamsPatchInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/teams/:teamKey',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key.' }) })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/teams/:teamKey',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/teams/:teamKey',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key' }) })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
          }),
        ),
      }),
    ),
    tbValidator('json', TeamPatchInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/maintainers',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/teams/:teamKey/members',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key' }) })),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(Type.String({ description: 'CSV file containing email addresses' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/teams/:teamKey/roles',
    tbValidator('param', Type.Object({ teamKey: Type.String({ description: 'The team key' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/templates',
    tbValidator(
      'query',
      Type.Object({
        summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(
          Type.String({
            description: 'The substring in either the name or description of a template',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/templates', tbValidator('json', CreateWorkflowTemplateInputSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/templates/:templateKey',
    tbValidator(
      'param',
      Type.Object({ templateKey: Type.String({ description: 'The template key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tokens',
    tbValidator(
      'query',
      Type.Object({
        showAll: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/tokens', tbValidator('json', AccessTokenPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/tokens/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the access token' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/tokens/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the access token to update' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/tokens/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the access token to update' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/tokens/:id/reset',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the access token to update' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expiry: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/ai-runs',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        sdkVersion: Type.Optional(
          Type.String({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          }),
        ),
        sdkType: Type.Optional(
          Type.String({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-contexts',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        contextKind: Type.Optional(
          Type.String({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/clientside-mau',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        eventKind: Type.Optional(
          Type.String({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          }),
        ),
        destinationKind: Type.Optional(
          Type.String({
            description:
              'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/evaluations/:projectKey/:environmentKey/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
        tz: Type.Optional(
          Type.String({
            description: 'The timezone to use for breaks between days when returning daily data.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/events/:type',
    tbValidator(
      'param',
      Type.Object({
        type: Type.String({
          description: 'The type of event to retrieve. Must be either `received` or `published`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-events',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        eventKey: Type.Optional(
          Type.String({
            description:
              'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
          }),
        ),
        eventKind: Type.Optional(
          Type.String({
            description:
              'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/experimentation-keys',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        experimentId: Type.Optional(
          Type.String({
            description:
              'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
        project: Type.Optional(
          Type.String({
            description:
              'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
          }),
        ),
        environment: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
          }),
        ),
        sdktype: Type.Optional(
          Type.String({
            description:
              'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
          }),
        ),
        sdk: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description: 'If specified, filters results to either anonymous or nonanonymous users.',
          }),
        ),
        groupby: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
          }),
        ),
        contextKind: Type.Optional(
          Type.String({
            description:
              'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/bycategory',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/mau/sdks',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
          }),
        ),
        sdktype: Type.Optional(
          Type.String({
            description:
              'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/errors',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/logs',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/metrics',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/sessions',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/observability/traces',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/sdk-versions/all',
    tbValidator(
      'query',
      Type.Object({
        environmentId: Type.Optional(
          Type.String({ description: 'Filter to a specific environment ID.' }),
        ),
        projectId: Type.Optional(Type.String({ description: 'Filter to a specific project ID.' })),
        sdkName: Type.Optional(Type.String({ description: 'Filter to a specific SDK name.' })),
        sdkType: Type.Optional(
          Type.String({
            description:
              "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
          }),
        ),
        sdkAppId: Type.Optional(
          Type.String({ description: 'Filter to a specific SDK application ID.' }),
        ),
        connectionType: Type.Optional(
          Type.String({
            description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/usage/sdk-versions/details', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/usage/serverside-contexts',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        contextKind: Type.Optional(
          Type.String({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/service-connections',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        connectionType: Type.Optional(
          Type.String({
            description:
              'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
          }),
        ),
        relayVersion: Type.Optional(
          Type.String({
            description:
              'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        sdkVersion: Type.Optional(
          Type.String({
            description:
              'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
          }),
        ),
        sdkType: Type.Optional(
          Type.String({
            description:
              'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
          }),
        ),
        sdkAppId: Type.Optional(
          Type.String({
            description:
              'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source',
    tbValidator(
      'param',
      Type.Object({
        source: Type.String({
          description:
            'The source of streaming connections to describe. Must be either `client` or `server`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
        tz: Type.Optional(
          Type.String({
            description: 'The timezone to use for breaks between days when returning daily data.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/bysdkversion',
    tbValidator(
      'param',
      Type.Object({
        source: Type.String({
          description:
            'The source of streaming connections to describe. Must be either `client` or `server`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp. Defaults to the current time.',
          }),
        ),
        tz: Type.Optional(
          Type.String({
            description: 'The timezone to use for breaks between days when returning daily data.',
          }),
        ),
        sdk: Type.Optional(
          Type.String({
            description:
              'If included, this filters the returned series to only those that match this SDK name.',
          }),
        ),
        version: Type.Optional(
          Type.String({
            description:
              'If included, this filters the returned series to only those that match this SDK version.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/streams/:source/sdkversions',
    tbValidator(
      'param',
      Type.Object({
        source: Type.String({
          description:
            'The source of streaming connections to describe. Must be either `client` or `server`.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-contexts',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        contextKind: Type.Optional(
          Type.String({
            description:
              'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        sdkType: Type.Optional(
          Type.String({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/total-mau',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        sdkName: Type.Optional(
          Type.String({
            description:
              'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
          }),
        ),
        sdkType: Type.Optional(
          Type.String({
            description:
              'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
          }),
        ),
        anonymous: Type.Optional(
          Type.String({
            description:
              'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/vega-ai',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/warehouse-export',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
          }),
        ),
        to: Type.Optional(
          Type.String({
            description:
              'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
          }),
        ),
        projectKey: Type.Optional(
          Type.String({
            description:
              'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
          }),
        ),
        environmentKey: Type.Optional(
          Type.String({
            description:
              'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
          }),
        ),
        destinationKind: Type.Optional(
          Type.String({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
          }),
        ),
        destination: Type.Optional(
          Type.String({
            description:
              'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({
            description:
              "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
          }),
        ),
        aggregationType: Type.Optional(
          Type.String({
            description:
              'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
          }),
        ),
        granularity: Type.Optional(
          Type.String({
            description:
              'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/user-search/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(
          Type.String({
            description:
              'Full-text search for users based on name, first name, last name, e-mail address, or key',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        searchAfter: Type.Optional(
          Type.String({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        searchAfter: Type.Optional(
          Type.String({
            description:
              'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        userKey: Type.String({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        userKey: Type.String({ description: 'The user key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        userKey: Type.String({ description: 'The user key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/users/:projectKey/:environmentKey/:userKey/flags/:featureFlagKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        userKey: Type.String({ description: 'The user key' }),
        featureFlagKey: Type.String({ description: 'The feature flag key' }),
      }),
    ),
    tbValidator('json', ValuePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        userKey: Type.String({ description: 'The user key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:projectKey/:userKey/expiring-user-targets/:environmentKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        userKey: Type.String({ description: 'The user key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
      }),
    ),
    tbValidator('json', PatchUsersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/versions', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/webhooks', tbValidator('json', WebhookPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the webhook' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the webhook to delete' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the webhook to update' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    tbValidator(
      'query',
      Type.Object({
        kind: Type.Optional(Type.Array(Type.String())),
        pre: Type.Optional(Type.String()),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        asOf: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/usage/data-export-events/projects/ranking',
    tbValidator(
      'query',
      Type.Object({
        from: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        source: Type.Optional(Type.String({ default: 'streaming' })),
        dimension: Type.Optional(Type.String({ default: 'project' })),
        projectKey: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/targeting',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    tbValidator('json', AIConfigTargetingPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', AIConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    tbValidator('json', AIConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    tbValidator('json', AIConfigVariationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        configKey: Type.String(),
        variationKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        configKey: Type.String(),
        variationKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/variations/:variationKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        configKey: Type.String(),
        variationKey: Type.String(),
      }),
    ),
    tbValidator('json', AIConfigVariationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/quick-stats',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('query', Type.Object({ env: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        env: Type.String(),
        contextKind: Type.Optional(Type.String()),
        contextKey: Type.Optional(Type.String()),
        includeShadow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/:configKey/metrics-by-variation',
    tbValidator('param', Type.Object({ projectKey: Type.String(), configKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        to: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        env: Type.String(),
        contextKind: Type.Optional(Type.String()),
        contextKey: Type.Optional(Type.String()),
        includeShadow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/restricted',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', RestrictedModelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        restricted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/model-configs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', ModelConfigPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), modelConfigKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), modelConfigKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), modelConfigKey: Type.String() })),
    tbValidator('json', ModelConfigPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/model-configs/:modelConfigKey/versions',
    tbValidator('param', Type.Object({ projectKey: Type.String(), modelConfigKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-tools',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', AIToolPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/versions',
    tbValidator('param', Type.Object({ projectKey: Type.String(), toolKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey/references',
    tbValidator('param', Type.Object({ projectKey: Type.String(), toolKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), toolKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), toolKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-tools/:toolKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), toolKey: Type.String() })),
    tbValidator('json', AIToolPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', PromptSnippetPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), snippetKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), snippetKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), snippetKey: Type.String() })),
    tbValidator('json', PromptSnippetPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/references',
    tbValidator('param', Type.Object({ projectKey: Type.String(), snippetKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/prompt-snippets/:snippetKey/versions',
    tbValidator('param', Type.Object({ projectKey: Type.String(), snippetKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/ai-configs/skills',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', AgentSkillPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), skillKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), skillKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), skillKey: Type.String() })),
    tbValidator('json', AgentSkillPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/references',
    tbValidator('param', Type.Object({ projectKey: Type.String(), skillKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/ai-configs/skills/:skillKey/versions',
    tbValidator('param', Type.Object({ projectKey: Type.String(), skillKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-graphs',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', AgentGraphPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), graphKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), graphKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-graphs/:graphKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), graphKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', AgentGraphPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', AgentOptimizationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    tbValidator('json', AgentOptimizationPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    tbValidator('json', AgentOptimizationResultPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/all-results',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs',
    tbValidator(
      'param',
      Type.Object({ projectKey: Type.String(), optimizationKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        optimizationKey: Type.String(),
        runId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/runs/:runId/results',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        optimizationKey: Type.String(),
        runId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/agent-optimizations/:optimizationKey/results/:resultId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        optimizationKey: Type.String(),
        resultId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', AgentOptimizationResultPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/announcements',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('scheduled')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/announcements', tbValidator('json', CreateAnnouncementBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/announcements/:announcementId',
    tbValidator('param', Type.Object({ announcementId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/announcements/:announcementId',
    tbValidator('param', Type.Object({ announcementId: Type.String() })),
    tbValidator('json', AnnouncementJSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environmentKey: Type.Optional(Type.String()),
        resourceKind: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/approval-requests/projects/:projectKey/settings',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', ApprovalRequestSettingsPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('key'), Type.Literal('name'), Type.Literal('updatedAt')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('flagsSummary'),
              Type.Literal('segmentsSummary'),
              Type.Literal('metricsSummary'),
              Type.Literal('aiConfigsSummary'),
              Type.Literal('resourceSummary'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator('json', ViewPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), viewKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('key'), Type.Literal('name'), Type.Literal('updatedAt')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        expand: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allFlags'),
              Type.Literal('allSegments'),
              Type.Literal('allMetrics'),
              Type.Literal('allAIConfigs'),
              Type.Literal('allResources'),
              Type.Literal('maintainer'),
              Type.Literal('flagsSummary'),
              Type.Literal('segmentsSummary'),
              Type.Literal('metricsSummary'),
              Type.Literal('aiConfigsSummary'),
              Type.Literal('resourceSummary'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), viewKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/views/:viewKey',
    tbValidator('param', Type.Object({ projectKey: Type.String(), viewKey: Type.String() })),
    tbValidator('json', ViewPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        viewKey: Type.String(),
        resourceType: Type.Union([
          Type.Literal('flags'),
          Type.Literal('segments'),
          Type.Literal('aiConfigs'),
        ]),
      }),
    ),
    tbValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/views/:viewKey/link/:resourceType',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        viewKey: Type.String(),
        resourceType: Type.Union([
          Type.Literal('flags'),
          Type.Literal('segments'),
          Type.Literal('aiConfigs'),
        ]),
      }),
    ),
    tbValidator('json', ViewLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/views/:viewKey/linked/:resourceType',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        viewKey: Type.String(),
        resourceType: Type.Union([
          Type.Literal('flags'),
          Type.Literal('segments'),
          Type.Literal('aiConfigs'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('linkedAt'), Type.Literal('name')], { default: 'linkedAt' }),
        ),
        query: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('maintainer'), Type.Literal('resourceDetails')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/view-associations/:resourceType/:resourceKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        resourceType: Type.Union([
          Type.Literal('flags'),
          Type.Literal('segments'),
          Type.Literal('aiConfigs'),
        ]),
        resourceKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environmentId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        flagKey: Type.String(),
        environmentKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        _snapshot: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        flagKey: Type.String(),
        environmentKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', StartEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        flagKey: Type.String(),
        environmentKey: Type.String(),
        releaseId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(Type.Literal('metrics'), { uniqueItems: true })),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flags/:flagKey/environments/:environmentKey/releases/:releaseId/stop',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        flagKey: Type.String(),
        environmentKey: Type.String(),
        releaseId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', StopEnvironmentReleaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', PostEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        releasePlanKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        releasePlanKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', PutEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/release-plans/:releasePlanKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        releasePlanKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', PutDefaultEnvironmentReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/default-release-plan',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans',
    tbValidator('param', Type.Object({ projectKey: Type.String({ minLength: 1 }) })),
    tbValidator(
      'query',
      Type.Object({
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/flag-release-plans',
    tbValidator('param', Type.Object({ projectKey: Type.String({ minLength: 1 }) })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', CreateFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ minLength: 1 }),
        planKey: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ minLength: 1 }),
        planKey: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', PutFlagReleasePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/flag-release-plans/:planKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String({ minLength: 1 }),
        planKey: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        segmentKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        segmentKey: Type.String(),
      }),
    ),
    tbValidator('json', PostSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        segmentKey: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        segmentKey: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/segments/:projectKey/:environmentKey/:segmentKey/scheduled-changes/:id',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        segmentKey: Type.String(),
        id: Type.String(),
      }),
    ),
    tbValidator('json', PatchSegmentScheduledChangeInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/account/ip-allowlist',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/account/ip-allowlist',
    tbValidator('json', CreateIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist',
    tbValidator('json', PatchIpAllowlistConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/account/ip-allowlist/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/account/ip-allowlist/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchIpAllowlistEntryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/sdk-keys',
    tbValidator('param', Type.Object({ projectKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('createdAt'),
            Type.Literal('-createdAt'),
            Type.Literal('environmentKey'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('createdAt'), Type.Literal('-createdAt')])),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', SdkKeyPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        sdkKeyKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        sdkKeyKey: Type.String(),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        sdkKeyKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', SdkKeyPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/projects/:projectKey/environments/:environmentKey/sdk-keys/:sdkKeyKey/views',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        sdkKeyKey: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'ld-api-version': Type.Literal('beta') })),
    tbValidator('json', SdkKeyViewsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        resourceKind: AdaptiveTriggerResourceKindSchema,
        resourceKey: Type.String(),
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers',
    tbValidator('param', Type.Object({ projectKey: Type.String(), environmentKey: Type.String() })),
    tbValidator('json', CreateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        triggerID: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        triggerID: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        triggerID: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdateAdaptiveTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/enable',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        triggerID: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/projects/:projectKey/environments/:environmentKey/adaptive-triggers/:triggerID/disable',
    tbValidator(
      'param',
      Type.Object({
        projectKey: Type.String(),
        environmentKey: Type.String(),
        triggerID: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/deployments/frequency',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.Optional(Type.String({ description: 'The project key' })),
        environmentKey: Type.Optional(Type.String({ description: 'The environment key' })),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        bucketType: Type.Optional(
          Type.String({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          }),
        ),
        bucketMs: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupBy: Type.Optional(Type.String({ description: 'Options: `application`, `kind`' })),
        expand: Type.Optional(Type.String({ description: 'Options: `metrics`' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/stale',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        groupBy: Type.Optional(
          Type.String({ description: 'Property to group results by. Options: `maintainer`' }),
        ),
        maintainerId: Type.Optional(
          Type.String({
            description: 'Comma-separated list of individual maintainers to filter results.',
          }),
        ),
        maintainerTeamKey: Type.Optional(
          Type.String({
            description: 'Comma-separated list of team maintainer keys to filter results.',
          }),
        ),
        expand: Type.Optional(Type.String({ description: 'Options: `metrics`' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/flags/status',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/lead-time',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.Optional(Type.String({ description: 'The environment key' })),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bucketType: Type.Optional(
          Type.String({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          }),
        ),
        bucketMs: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupBy: Type.Optional(
          Type.String({ description: 'Options: `application`, `stage`. Default: `stage`.' }),
        ),
        expand: Type.Optional(Type.String({ description: 'Options: `metrics`, `percentiles`.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/charts/releases/frequency',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        hasExperiments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        global: Type.Optional(
          Type.String({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          }),
        ),
        groupBy: Type.Optional(
          Type.String({ description: 'Property to group results by. Options: `impact`' }),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        bucketType: Type.Optional(
          Type.String({
            description:
              'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
          }),
        ),
        bucketMs: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String({ description: 'Options: `metrics`' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/deployment-events',
    tbValidator('json', PostDeploymentEventInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.String({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          }),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
        before: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
        kind: Type.Optional(Type.String({ description: 'The deployment kind' })),
        status: Type.Optional(Type.String({ description: 'The deployment status' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    tbValidator(
      'param',
      Type.Object({ deploymentID: Type.String({ description: 'The deployment ID' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/deployments/:deploymentID',
    tbValidator(
      'param',
      Type.Object({ deploymentID: Type.String({ description: 'The deployment ID' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/flag-events',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
        query: Type.Optional(Type.String({ description: 'Filter events by flag key' })),
        impactSize: Type.Optional(
          Type.String({
            description:
              'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
          }),
        ),
        hasExperiments: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        global: Type.Optional(
          Type.String({
            description:
              'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
          }),
        ),
        expand: Type.Optional(
          Type.String({ description: 'Expand properties in response. Options: `experiments`' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
        before: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/engineering-insights/insights/group',
    tbValidator('json', PostInsightGroupParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
          }),
        ),
        query: Type.Optional(
          Type.String({ description: 'Filter list of insights groups by name.' }),
        ),
        expand: Type.Optional(
          Type.String({ description: 'Options: `scores`, `environment`, `metadata`' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    tbValidator(
      'param',
      Type.Object({ insightGroupKey: Type.String({ description: 'The insight group key' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String({ description: 'Options: `scores`, `environment`' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    tbValidator(
      'param',
      Type.Object({ insightGroupKey: Type.String({ description: 'The insight group key' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/engineering-insights/insights/groups/:insightGroupKey',
    tbValidator(
      'param',
      Type.Object({ insightGroupKey: Type.String({ description: 'The insight group key' }) }),
    ),
    tbValidator('json', JSONPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/insights/scores',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.String({ description: 'The environment key' }),
        applicationKey: Type.Optional(
          Type.String({ description: 'Comma separated list of application keys' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/pull-requests',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.String({ description: 'The project key' }),
        environmentKey: Type.Optional(
          Type.String({
            description:
              "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
          }),
        ),
        applicationKey: Type.Optional(
          Type.String({
            description:
              'Filter the results to pull requests deployed to a comma separated list of applications',
          }),
        ),
        status: Type.Optional(
          Type.String({
            description:
              'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
          }),
        ),
        query: Type.Optional(
          Type.String({ description: 'Filter list of pull requests by title or author' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(
          Type.String({
            description:
              'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
          }),
        ),
        sort: Type.Optional(
          Type.String({
            description:
              'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
          }),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
        before: Type.Optional(Type.String({ description: 'Identifier used for pagination' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/engineering-insights/repositories',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({ description: 'Expand properties in response. Options: `projects`' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/engineering-insights/repositories/projects',
    tbValidator('json', InsightsRepositoryProjectMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/engineering-insights/repositories/:repositoryKey/projects/:projectKey',
    tbValidator(
      'param',
      Type.Object({
        repositoryKey: Type.String({ description: 'The repository key' }),
        projectKey: Type.String({ description: 'The project key' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
