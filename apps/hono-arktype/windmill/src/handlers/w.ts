import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DraftItemRefSchema,
  UserDraftItemKindSchema,
  FlowValueSchema,
  InputTransformSchema,
  EditErrorHandlerSchema,
  EditVariableExpirationHandlerSchema,
  EditSuccessHandlerSchema,
  EvalSubjectSchema,
  NewEvalCaseSchema,
  SaveEvalCaseSchema,
  ScorerSchema,
  AIProviderModelSchema,
  AIConfigSchema,
  AISessionBackupCursorSchema,
  AISessionBackupPushSchema,
  AITokenUsageEventSchema,
  NewWorkspaceDependenciesSchema,
  NewScriptSchema,
  ScriptArgsSchema,
  CreateInputSchema,
  UpdateInputSchema,
  RunnableTypeSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  EditWorkspaceUserSchema,
  OffboardRequestSchema,
  CreateVariableSchema,
  EditVariableSchema,
  RecentRunItemRefsSchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  PreviewSchema,
  PreviewInlineSchema,
  InlineScriptArgsSchema,
  WorkflowTaskSchema,
  CreateResourceSchema,
  EditResourceSchema,
  ResourceTypeSchema,
  EditResourceTypeSchema,
  NewScheduleSchema,
  EditScheduleSchema,
  JobTriggerKindSchema,
  TriggerModeSchema,
  GenerateOpenapiSpecSchema,
  HttpMethodSchema,
  NewHttpTriggerSchema,
  EditHttpTriggerSchema,
  NewWebsocketTriggerSchema,
  EditWebsocketTriggerSchema,
  NewMqttTriggerSchema,
  EditMqttTriggerSchema,
  NewAmqpTriggerSchema,
  EditAmqpTriggerSchema,
  GcpTriggerDataSchema,
  GetAllTopicSubscriptionSchema,
  DeleteGcpSubscriptionSchema,
  AzureDeleteSubscriptionSchema,
  AzureTriggerDataSchema,
  TestAzureConnectionSchema,
  AzureListTopicsSchema,
  AzureListSubscriptionsSchema,
  DatatableRoleTenantsSchema,
  AclChangeRequestSchema,
  NewSqsTriggerSchema,
  EditSqsTriggerSchema,
  SlotSchema,
  PublicationDataSchema,
  TemplateScriptSchema,
  NewPostgresTriggerSchema,
  EditPostgresTriggerSchema,
  NewKafkaTriggerSchema,
  EditKafkaTriggerSchema,
  NewNatsTriggerSchema,
  EditNatsTriggerSchema,
  NewEmailTriggerSchema,
  EditEmailTriggerSchema,
  FolderDefaultPermissionedAsSchema,
  WorkspaceWebhookEventTypeSchema,
  CreateWorkspaceForkSchema,
  OpenFlowWPathSchema,
  EditFlowSchema,
  FlowPreviewSchema,
  PolicySchema,
  DbtWarehousesSchema,
  LargeFileStorageSchema,
  DucklakeSettingsSchema,
  DataTableSettingsSchema,
  DynamicInputDataSchema,
  S3ResourceSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceDeployUISettingsSchema,
  RemoteDeployTargetSchema,
  WorkspaceDefaultScriptsSchema,
  GitRepositorySettingsSchema,
  RawScriptForDependenciesSchema,
  CaptureTriggerKindSchema,
  OperatorSettingsSchema,
  RoleOverridesSchema,
  S3ObjectSchema,
  AssetUsageKindSchema,
  ForkRoleMappingSchema,
  ProtectionRulesSchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  NativeServiceNameSchema,
  WorkspaceOAuthConfigSchema,
  NativeTriggerDataSchema,
  HubProjectSlugSchema,
  PublishDraftBodySchema,
  PublishScriptBodySchema,
  PublishFlowBodySchema,
  PublishAppBodySchema,
  PublishRawAppBodySchema,
  RecordingBodySchema,
  PipelineRecordingBodySchema,
  ProjectLogoBodySchema,
  PublishResourceTypeBodySchema,
  PublishResourcesBodySchema,
  PublishTriggersBodySchema,
  PublishMigrationsBodySchema,
} from '../components'

export const wHandler = new Hono()
  .get(
    '/w/:workspace/audit/get/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/audit/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'username?': 'string',
        'operation?': 'string',
        'operations?': 'string',
        'exclude_operations?': 'string',
        'resource?': 'string',
        'action_kind?': "'Create' | 'Update' | 'Delete' | 'Execute'",
        'before_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before_id_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'job_id?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'item_kind?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/get/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/restore/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/trash/delete/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/w/:workspace/trash/empty', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/users/get/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/update/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    sValidator('json', EditWorkspaceUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/is_owner/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/users/delete/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/offboard_preview/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/offboard/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    sValidator('json', OffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/convert_to_group/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_as_superadmin',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_workspace_fork_branch',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_fork',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/fork_creation_status/:creation_id',
    sValidator('param', type({ workspace: 'string', creation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/attach_dev_workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        dev_workspace_id: 'string',
        'lock_prod_deploy?': 'boolean',
        'lock_prod_forking?': 'boolean',
        'dev_workspace_label?': type(
          "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
        ).describe(
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/detach_dev_workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ dev_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dev_workspace',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/users/whoami', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/w/:workspace/github_app/token',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ job_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/repo_archive/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ 'ref?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/install_from_workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        source_workspace_id: type('string').describe(
          'The ID of the workspace containing the installation to copy',
        ),
        installation_id: type('number').describe('The ID of the GitHub installation to copy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/github_app/installation/:installation_id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        installation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/export/:installationId',
    sValidator(
      'param',
      type({
        workspace: 'string',
        installationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/import',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ jwt_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/gitlab/projects',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        base_url: type('string').describe('The GitLab instance, e.g. https://gitlab.com'),
        token: type('string').describe(
          'A project access token with the api scope, or a group token that reaches the project',
        ),
        'search?': type('string').describe('Narrow the list to projects matching this text'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/git_sync/credential/origin',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/credential',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        repo_url: type('string').describe(
          'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
        ),
        token: type('string').describe('The access token, as pasted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/ghes_installation_callback',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        installation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The GitHub App installation ID from GHES'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/invite_user',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        email: 'string',
        is_admin: 'boolean',
        'operator?': type('boolean').describe(
          'Legacy role selector, true for the `operator` role.',
        ),
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
        'parent_workspace_id?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/add_user',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        email: 'string',
        is_admin: 'boolean',
        'username?': 'string',
        'operator?': type('boolean').describe(
          'Legacy role selector, true for the `operator` role.',
        ),
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_service_account',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        username: 'string',
        'is_admin?': type('boolean').describe(
          'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
        ),
        'operator?': type('boolean').describe(
          'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
        ),
        'add_to_deployers?': type('boolean').describe(
          'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/impersonate_service_account',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/exit_impersonation',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/delete_invite',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ email: 'string', is_admin: 'boolean', operator: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/archive',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/leave',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_workspace_name',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_name',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'new_name?': 'string', username: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_id',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'new_id?': 'string', 'new_name?': 'string', username: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_color',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'color?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whois/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/operator_settings',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', OperatorSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/roles',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/role_overrides',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', RoleOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/compare/:target_workspace_id',
    sValidator('param', type({ workspace: 'string', target_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/seed_full_diff/:target_workspace_id',
    sValidator('param', type({ workspace: 'string', target_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id',
    sValidator('param', type({ workspace: 'string', fork_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_pending_invites',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_public_settings',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_settings',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_deploy_to',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/remote_deploy/target',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/target',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'target?': RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/connect',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ token: 'string', target: RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/disconnect',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/is_premium',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/billable_seats',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/premium_info',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'skip_subscription_fetch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/threshold_alert',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/threshold_alert',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'threshold_alert_amount?': 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rebuild_dependency_map',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependents/:imported_path',
    sValidator('param', type({ workspace: 'string', imported_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_imports/:importer_path',
    sValidator('param', type({ workspace: 'string', importer_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_dependents_amounts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependency_map',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_slack_command',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'slack_command_script?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ slack_oauth_client_id: 'string', slack_oauth_client_secret: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_signing_secret',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'slack_signing_secret?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_teams_command',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'slack_command_script?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_ids',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'search?': 'string', 'next_link?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_channels',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_teams',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'team_id?': 'string', 'team_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_slack',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_slack_message_test_job',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ 'hub_script_path?': 'string', 'channel?': 'string', 'test_msg?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_teams_message_test_job',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ 'hub_script_path?': 'string', 'channel?': 'string', 'test_msg?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_auto_invite',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'operator?': 'boolean',
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
        'invite_all?': 'boolean',
        'auto_add?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_instance_groups',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'groups?': 'string[]', 'roles?': type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_webhook',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'webhook?': type('string').describe(
          'the URL to POST events to. Omitted or empty removes the webhook.',
        ),
        'events?': type(type(WorkspaceWebhookEventTypeSchema).array())
          .or('null')
          .describe(
            'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_copilot_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', AIConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/settings_document',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'secrets?': "'redacted' | 'encrypted'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/settings_document',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        document: type('unknown').describe(
          'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
        ),
        'replace?': type('boolean').describe(
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
        ),
        'dry_run?': type('boolean').describe('Only compute the changes, without applying them.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_settings_state',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_info',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_error_handler',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', EditErrorHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_variable_expiration_handler',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', EditVariableExpirationHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_success_handler',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', EditSuccessHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_large_file_storage_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'large_file_storage?': LargeFileStorageSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_dbt_warehouses',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'dbt_warehouses?': DbtWarehousesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/dbt/run_progress',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type(
        type({
          asset_path: 'string',
          status: 'string',
          'row_count?': 'number.integer',
          'error?': 'string',
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse_exists/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ducklakes',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/data_metrics/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'table?': 'string',
        'path_prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor_table?': 'string',
        'cursor_kind?': 'string',
        'cursor_name?': 'string',
        'cursor_script?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatables',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator(
      'json',
      type({
        permissioned: 'boolean',
        'default_role?': type('string').describe(
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
        ),
        'roles?': type(DatatableRoleTenantsSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator(
      'query',
      type({ kind: "'database' | 'schema' | 'table'", 'schema?': 'string', 'table?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/plan',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/apply',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_usable_roles/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_schemas',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/test_datatable_connection/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_tables',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({ 'datatable_name?': 'string', 'role_for?': 'string', 'role?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_datatable_table_schema',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        datatable_name: 'string',
        schema_name: 'string',
        table_name: 'string',
        'role?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_ducklake_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ settings: DucklakeSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_datatable_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        settings: DataTableSettingsSchema,
        'renames?': type(type({ from: 'string', to: 'string' }))
          .array()
          .describe('data tables renamed in this save, so their migrations cascade'),
        'deleted_datatables?': type('string[]').describe(
          'data tables removed in this save, so their migrations are deleted',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator(
      'query',
      type({
        'up_to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'schema?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator(
      'query',
      type({
        'only?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_migrations',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_migrations_status/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator('json', type({ name: 'string', code_up: 'string', 'code_down?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    sValidator(
      'param',
      type({
        workspace: 'string',
        datatable_name: 'string',
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    sValidator(
      'json',
      type({
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: 'string',
        code_up: 'string',
        'code_down?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    sValidator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_pg_database',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        source: type('string').describe(
          "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
        ),
        target_dbname: type('string').describe('Name for the new database'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_datatable_databases',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ datatable_names: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_ducklake_namespaces',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/import_pg_database',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
        target: type('string').describe("Target database: 'datatable://name' or '$res:path'"),
        'target_dbname_override?': type('string').describe('Override the target database name'),
        fork_behavior: "'schema_only' | 'schema_and_data' | 'keep_original'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/export_pg_schema',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_datatable_full_schema',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ source: type('string').describe("Source datatable, e.g. 'datatable://main'") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_enabled',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_deploy_mode',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'git_sync_settings?': WorkspaceGitSyncSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_repository',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to update',
        ),
        repository: GitRepositorySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_git_sync_repository',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to delete',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_deploy_ui_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'deploy_ui_settings?': WorkspaceDeployUISettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_default_app',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 'default_app_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ add_admins_and_developers_to_forks: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_guest_jwt_key',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'public_key?': type('string').describe('A PEM public key (RS or ES family).'),
        'jwks_url?': type('string').describe('A JWKS URL whose keys are fetched and refreshed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/guest_usage',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_scripts',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/default_scripts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', WorkspaceDefaultScriptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_environment_variable',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
        ),
        'value?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/encryption_key',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/encryption_key',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ new_key: 'string', 'skip_reencrypt?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_app',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/usage',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/used_triggers',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/users/list', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/users/list_addable',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usage',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usernames',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/username_to_email/:username',
    sValidator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oidc/token/:audience',
    sValidator('param', type({ workspace: 'string', audience: 'string' })),
    sValidator(
      'query',
      type({
        'expires_in?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'already_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/encrypt',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/external_secret_prefixes',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete_bulk',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'already_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', EditVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'decrypt_secret?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get_value/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'allow_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list_contextual',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_secondary_storage_names',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/critical_alerts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page number to retrieve (minimum value is 1)'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100')
          .describe('Number of alerts per page (maximum is 100)'),
        'acknowledged?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/:id/acknowledge',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/acknowledge_all',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/mute',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'mute_critical_alerts?': type('boolean').describe(
          'Whether critical alerts should be muted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/protection_rules',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Unique name for the protection rule'),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/password_login_members',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    sValidator('param', type({ workspace: 'string', rule_name: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    sValidator('param', type({ workspace: 'string', rule_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/eligible_deployers',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/open',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        assignees: type('string[]').describe(
          'Usernames in the parent workspace. Must be admin or wm_deployers.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/cancel',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/close_merged',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/comment',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        body: 'string',
        'parent_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'anchor_kind?': 'string | null',
        'anchor_path?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/log_feature_usage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        events: type(
          type({
            feature: 'string',
            kind: 'string',
            'key?': 'string',
            'entity_id?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/cloud_quotas',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/prune_versions',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ resource_type: "'scripts' | 'flows' | 'apps' | 'resources'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific_versions',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ kind: "'resource' | 'variable'", path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_ws_specific',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ item_kind: "'resource' | 'variable'", path: 'string', value: 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/public_app_rate_limit',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'public_app_execution_limit_per_minute?': type('number.integer').describe(
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_slack_callback',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/create_account',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        refresh_token: type('string').describe(
          'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
        ),
        expires_in: 'number.integer',
        client: 'string',
        'grant_type?': 'string',
        'cc_client_id?': type('string').describe(
          'OAuth client ID for resource-level credentials (client_credentials flow only)',
        ),
        'cc_client_secret?': type('string').describe(
          'OAuth client secret for resource-level credentials (client_credentials flow only)',
        ),
        'cc_instance?': type('string').describe(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
        ),
        'cc_token_url?': type('string').describe(
          'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
        ),
        'mcp_server_url?': type('string').describe('MCP server URL for MCP OAuth token refresh'),
        'scopes?': type('string[]').describe(
          'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
        ),
        'variable?': CreateVariableSchema.describe(
          "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
        ),
        'is_workspace_integration?': type('boolean').describe(
          "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
        ),
        'replace?': type('boolean').describe(
          'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_client_credentials/:client',
    sValidator('param', type({ workspace: 'string', client: 'string' })),
    sValidator(
      'json',
      type({
        'scopes?': 'string[]',
        'cc_client_id?': type('string').describe(
          "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
        'cc_client_secret?': type('string').describe(
          "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
        'cc_instance?': type('string').describe(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
        ),
        'cc_token_url?': type('string').describe(
          'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/refresh_token/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_slack',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_teams',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'update_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete_bulk',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', EditResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update_value/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', type({ 'value?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/history/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/v/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/history/restore/v/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value_interpolated/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'job_id?': 'string.uuid',
        'allow_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/git_commit_hash/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ 'git_ssh_identity?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resource_type?': 'string',
        'resource_type_exclude?': 'string',
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_search',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_tools/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_call_tool/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        tool: 'string',
        'arguments?': type({}),
        'read_only?': type('boolean').describe(
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_names/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', ResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/file_resource_type_to_file_ext_map',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/type/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/listnames',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/resource_counts',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/hub/info',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/hub/pick/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/config',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/metadata/:package',
    sValidator('param', type({ workspace: 'string', package: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/resolve/:package',
    sValidator('param', type({ workspace: 'string', package: 'string' })),
    sValidator('query', type({ 'tag?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/filetree/:package/:version',
    sValidator('param', type({ workspace: 'string', package: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/file/:package/:version/:filepath',
    sValidator(
      'param',
      type({ workspace: 'string', package: 'string', version: 'string', filepath: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/tarball/:package/:version',
    sValidator('param', type({ workspace: 'string', package: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/embeddings/query_resource_types',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        text: 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_search',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'first_parent_hash?': 'string',
        'last_parent_hash?': 'string',
        'parent_hash?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'is_template?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kinds?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languages?': 'string',
        'without_description?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dedicated_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'all_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'compare_to_workspace?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    sValidator('query', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get_own/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/update/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'value?': type('unknown | null').describe(
          'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
        ),
        'last_sync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Server timestamp of the client's last known sync for this draft. Omit on first save.",
        ),
        'force?': type('boolean').describe(
          'Skip the conflict check and overwrite the server copy.',
        ),
        'legacy?': type('boolean').describe(
          "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/delete_for_user/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    sValidator('query', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/move/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: "'script' | 'flow' | 'app' | 'raw_app'", path: 'string' }),
    ),
    sValidator(
      'json',
      type({
        new_path: 'string',
        'summary?': type('string').describe("Also restate the draft's summary."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/transfer',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'target_workspace?': 'string',
        items: type(DraftItemRefSchema).array(),
        'remove_from_source?': 'boolean',
        'replace_existing?': type('boolean').describe(
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/migrate_legacy/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    sValidator(
      'json',
      type({
        action: type("'delete' | 'assign_to_self'").describe(
          'delete the legacy draft, or take ownership of it.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/toggle_workspace_error_handler/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', type({ 'muted?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workers/custom_tags',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewWorkspaceDependenciesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/archive/:language',
    sValidator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    sValidator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/delete/:language',
    sValidator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    sValidator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/get_latest/:language',
    sValidator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    sValidator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'keep_captures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/scripts/delete_bulk',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_triggers_count/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_tokens/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/history/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths_from_workspace_runnable/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_latest_version/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/history_update/h/:hash/p/:path',
    sValidator('param', type({ workspace: 'string', hash: 'string', path: 'string' })),
    sValidator('json', type({ 'deployment_msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_dedicated_with_deps',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/exists/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    sValidator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/h/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/deployment_status/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/ci_test_results/:kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', kind: "'script' | 'flow' | 'resource'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/ci_test_results_batch',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/trigger_ci_tests_batch',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
        'ignore_pending?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/check_schema_contracts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        language: ScriptLangSchema,
        content: 'string',
        'path?': type('string').describe(
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/store',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/diff',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        scripts: type({ '[string]': 'string' }).describe(
          'map of script path to SHA256 content hash',
        ),
        'workspace_deps?': type(
          type({
            path: type('string').describe('CLI path (e.g. dependencies/package.json)'),
            language: ScriptLangSchema,
            'name?': type('string').describe('named workspace dependency (null for default)'),
            hash: type('string').describe('SHA256 content hash'),
          }),
        )
          .array()
          .describe('workspace dependencies to diff'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/list_selected_job_groups',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string.uuid[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/f/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    sValidator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id',
    sValidator('param', type({ workspace: 'string', flow_job_id: 'string', node_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/nested_approvals/:job_id',
    sValidator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id',
    sValidator('param', type({ workspace: 'string', job_id: 'string.uuid', step_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/approvals/waiting',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_view_token/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_public_view_token/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_search',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'order_by?': "'updated' | 'name'",
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kinds?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'path_start?': 'string',
        'paths?': 'string',
        'label?': 'string',
        'search?': 'string',
        'search_any_order?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/counts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'kinds?': 'string',
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'without_description?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dedicated_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/history/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_latest_version/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'match_path_start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_linking_agent/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/v/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/history_update/v/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('json', type({ deployment_msg: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/deployment_status/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_triggers_count/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_tokens/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/toggle_workspace_error_handler/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', type({ 'muted?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type(OpenFlowWPathSchema).and(
        type({
          'deployment_message?': 'string',
          'skip_draft_deletion?': type('boolean').describe(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type(EditFlowSchema).and(
        type({
          'deployment_message?': 'string',
          'skip_draft_deletion?': type('boolean').describe(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/archive/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', type({ 'archived?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flows/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'keep_captures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'flow_path?': 'string',
        'kind?': "'test' | 'deployed' | 'all'",
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/channels',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/available_channels',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/status',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        channel_id: 'string',
        channel_name: 'string',
        'is_default?': type('boolean').describe(
          'whether the agent answers bot mentions in the channel that name no agent',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ channel_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flow_conversations/update/:conversation_id',
    sValidator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    sValidator('json', type({ title: type('string').describe("the chat's name") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flow_conversations/delete/:conversation_id',
    sValidator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/:conversation_id/messages',
    sValidator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after_seq?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/complete',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        system: 'string',
        user: 'string',
        'model?': AIProviderModelSchema.describe(
          "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        ),
        'max_tokens?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_search',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ query: 'string', 'max_results?': 'number.integer >= 1 & number.integer <= 10' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_fetch',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        path: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'summary?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'scorers?': type(type(ScorerSchema).array()).and(type('unknown[] <= 20')),
        'cases?': type(type(NewEvalCaseSchema).array())
          .and(type('unknown[] <= 1000'))
          .describe(
            'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
          ),
        'summary?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Left out to keep the stored summary; sent as "" to clear it.'),
        'scorers?': type(type(ScorerSchema).array())
          .and(type('unknown[] <= 20'))
          .describe(
            "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
          ),
        'cases?': type(type(SaveEvalCaseSchema).array())
          .and(type('unknown[] <= 1000'))
          .describe(
            'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/cases/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/subject_state',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/run_payload',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ job_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorer_defaults',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorers/recent',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'kind?': "'script' | 'agent'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/run',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ dataset: 'string', subject: EvalSubjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/collect',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/list_all',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'subject_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/results/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ id: 'string.uuid', 'baseline?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/path_autocomplete/list_paths',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/raw_apps/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/shared_ui/get', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/shared_ui/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/version',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/w/:workspace/shared_ui',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ files: type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/usage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 365'),
        'group_by?': "'day' | 'user' | 'model'",
        'scope?': "'workspace' | 'self'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/usage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ events: type(AITokenUsageEventSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator(
      'json',
      type({
        'args?': type('unknown').describe("the tool's arguments, as the model sent them"),
        'context?': type({
          'live_editors?': type(
            type({ kind: 'string', storage_path: 'string', 'effective_path?': 'string' }),
          ).array(),
          'cells?': type(
            type({ kind: 'string', storage_path: 'string', value: 'unknown' }),
          ).array(),
          '+': 'delete',
        }).describe('browser-held state the tool reads'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/secret_request/open',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/sessions/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/pull',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        ids: type('string[]').and(type('unknown[] <= 20')),
        'resume?': AISessionBackupCursorSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/push',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        owner: type('string').describe(
          "the email the push was prepared for; refused with a 409 when it is not the caller's",
        ),
        'sessions?': type(AISessionBackupPushSchema).array(),
        'removed?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_artifacts/share',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        artifact_id: type('string').describe("the artifact's id in the author's session"),
        name: 'string',
        kind: "'md' | 'html'",
        version: 'number.integer >= 1',
        content: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/status',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ artifact_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/get/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_artifacts/delete/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/share',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        session_id: type('string').describe("the session's id in the author's browser"),
        name: 'string',
        'is_public?': type('boolean').describe(
          'left as it is on an existing share when absent; a new share starts private',
        ),
        message_count: 'number.integer >= 0',
        snapshot: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/status',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/set_public/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('json', type({ is_public: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_u/shared_sessions/get/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/opened/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/delete/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_data/v/:secretWithExtension',
    sValidator('param', type({ workspace: 'string', secretWithExtension: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_search',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        path: 'string',
        value: 'unknown',
        summary: 'string',
        policy: PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'form',
      type({
        'app?': type({
          path: 'string',
          value: 'unknown',
          summary: 'string',
          policy: type({
            'triggerables?': type({ '[string]': type({}) }),
            'triggerables_v2?': type({ '[string]': type({}) }),
            's3_inputs?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            ),
            'allowed_s3_keys?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({ 's3_path?': 'string', 'resource?': 'string' })).array(),
            ),
            'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
              "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
            ),
            'on_behalf_of?': type('string').describe(
              "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
            ),
            'on_behalf_of_email?': type('string').describe(
              'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
            ),
            'sandbox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              ),
            'frontend_sdk_scopes?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              ),
          }),
          'deployment_message?': 'string',
          'custom_path?': 'string',
          'preserve_on_behalf_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          'labels?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'skip_draft_deletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
        }),
        'js?': 'string',
        'css?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'raw_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/preview_sdk_token',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        path: type('string').describe('App being edited; may not be deployed yet.'),
        scopes: type('string[]').describe(
          "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/embed_token/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/lite/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/history/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_latest_version/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/history_update/a/:id/v/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({ 'deployment_msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/guest_entry/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_app/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/embed_token/:secret',
    sValidator('param', type({ workspace: 'string', secret: 'string' })),
    sValidator(
      'query',
      type({
        'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_resource/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of_latest_version/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/v/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        'path?': 'string',
        'summary?': 'string',
        'value?': 'unknown',
        'policy?': PolicySchema,
        'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
          "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
        ),
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
        'allow_kind_change?': type('boolean').describe(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw_source',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        path: 'string',
        summary: 'string',
        value: type({
          files: type({ '[string]': 'string' }),
          'runnables?': type({}),
          'data?': type({}),
        }).describe(
          "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
        ),
        policy: PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw_source/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        'path?': 'string',
        'summary?': 'string',
        value: type({
          files: type({ '[string]': 'string' }),
          'runnables?': type({}),
          'data?': type({}),
        }).describe(
          "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
        ),
        'policy?': PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
        'allow_kind_change?': type('boolean').describe(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'form',
      type({
        'app?': type({
          'path?': 'string',
          'summary?': 'string',
          'value?': 'unknown',
          'policy?': type({
            'triggerables?': type({ '[string]': type({}) }),
            'triggerables_v2?': type({ '[string]': type({}) }),
            's3_inputs?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            ),
            'allowed_s3_keys?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({ 's3_path?': 'string', 'resource?': 'string' })).array(),
            ),
            'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
              "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
            ),
            'on_behalf_of?': type('string').describe(
              "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
            ),
            'on_behalf_of_email?': type('string').describe(
              'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
            ),
            'sandbox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              ),
            'frontend_sdk_scopes?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              ),
          }),
          'deployment_message?': 'string',
          'custom_path?': 'string',
          'preserve_on_behalf_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          'labels?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'skip_draft_deletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          'allow_kind_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            ),
        }),
        'js?': 'string',
        'css?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/custom_path_exists/:custom_path',
    sValidator('param', type({ workspace: 'string', custom_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/sign_s3_objects',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        s3_objects: type(S3ObjectSchema).array(),
        'expiry_secs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/execute_component/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        component: 'string',
        'path?': 'string',
        'version?': 'number.integer',
        args: 'unknown',
        'raw_code?': type({
          content: 'string',
          language: 'string',
          'path?': 'string',
          'lock?': 'string',
          'cache_ttl?': 'number.integer',
          'tag?': 'string',
          'modules?': type(type({ '[string]': ScriptModuleSchema }))
            .or('null')
            .describe(
              'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
            ),
        }),
        'id?': 'number.integer',
        'force_viewer_static_fields?': type({}),
        'force_viewer_one_of_fields?': type({}),
        'force_viewer_allow_user_resources?': 'string[]',
        'force_viewer_sensitive_inputs?': 'string[]',
        'force_viewer_delete_after_secs?': 'number.integer',
        'run_query_params?': type({}).describe('Runnable query parameters'),
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        'viewer_data_access?': type('boolean | null').describe(
          "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/upload_s3_file/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps_u/delete_s3_file',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ delete_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_metadata/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 'sig?': 'string', 'exp?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_preview/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        read_bytes_from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        read_bytes_length: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_parquet_preview/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_csv_preview/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_table_count/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 'sig?': 'string', 'exp?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/f/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/fv/:version',
    sValidator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/batch_rerun_jobs',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        job_ids: 'string[]',
        script_options_by_path: type({
          '[string]': type({
            'input_transforms?': type({ '[string]': InputTransformSchema }),
            'use_latest_version?': 'boolean',
          }),
        }),
        flow_options_by_path: type({
          '[string]': type({
            'input_transforms?': type({ '[string]': InputTransformSchema }),
            'use_latest_version?': 'boolean',
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/restart/f/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'json',
      type({
        step_id: type('string').describe(
          'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
        ),
        'branch_or_iteration_n?': type('number.integer').describe(
          'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
        ),
        'flow_version?': type('number.integer').describe(
          'specific flow version to use for restart (optional, uses current version if not specified)',
        ),
        'failed_only?': type('boolean').describe(
          'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
        ),
        'from_failed_step?': type('boolean').describe(
          'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
        ),
        'nested_path?': type(
          type({
            step_id: type('string').describe('step id at this nesting level'),
            'branch_or_iteration_n?': type('number.integer').describe(
              'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
            ),
          }),
        )
          .array()
          .describe(
            "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    sValidator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': 'string.uuid',
      }),
    ),
    sValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/preview',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', PreviewInlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/h/:hash',
    sValidator('param', type({ workspace: 'string', hash: 'string' })),
    sValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint',
    sValidator('param', type({ workspace: 'string', job_id: 'string', entrypoint: 'string' })),
    sValidator('json', WorkflowTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ raw_scripts: type(RawScriptForDependenciesSchema).array(), entrypoint: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies_async',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ raw_scripts: type(RawScriptForDependenciesSchema).array(), entrypoint: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_dependencies_async',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ path: 'string', flow_value: FlowValueSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_test/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ 'job_id?': 'string.uuid' })),
    sValidator(
      'json',
      type({
        'args?': ScriptArgsSchema,
        'steps?': type({
          '[string]': type({
            'return_value?': type('unknown').describe('the step is skipped and returns this value'),
            'function?': type('string').describe(
              'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
            ),
          }),
        }).describe(
          'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
        ),
        'caller_job_id?': type('string.uuid').describe(
          'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview_flow',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_id?': 'string.uuid',
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/agent/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'user_message?': 'string',
        'user_attachments?': 'unknown[]',
        'previous_messages?': type('unknown[]').describe(
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview_flow',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dynamic_select',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', DynamicInputDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'parent_job?': 'string.uuid',
        'worker?': 'string',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'trigger_path?': 'string',
        'trigger_kind?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/count',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/oldest',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count_jobs',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'completed_after_s_ago?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': 'string',
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list_filtered_uuids',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list_filtered_uuids',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'concurrency_key?': 'string',
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/run_now/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/cancel_selection',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'force_cancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/get_otel_traces/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    sValidator(
      'param',
      type({ workspace: 'string', trigger_kind: JobTriggerKindSchema, trigger_path: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    sValidator(
      'param',
      type({ workspace: 'string', trigger_kind: JobTriggerKindSchema, trigger_path: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'job_kinds?': 'string',
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/export',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/import',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type(ExportableCompletedJobSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/export',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/import',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type(ExportableQueuedJobSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/delete',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string.uuid[]').describe('Array of job IDs to delete')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/recent_runs',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'folder?': 'string',
        'failed_ids_kind?': "'script' | 'flow' | 'agent'",
        'failed_ids_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/hide',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/unhide',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludes_entrypoint_override?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'broad_filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_code?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'approval_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_root_job_id/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/worker_is_draining/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_logs/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'remove_ansi_warnings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs_structured/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_results/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'max_result_len?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'step?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_completed_logs_tail/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_args/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/get_started_at_by_ids',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stream_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'get_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate_sse/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stream_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'get_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_log_file/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_debug_info/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'suspended_job?': 'string',
        'resume_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'secret?': 'string',
        'approver?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_shape/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('query', type({ 'json_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_maybe/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'get_started?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'wait_for_child?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_timing/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/dispatch_events/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/asset_dispatch_edges',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        path_start: 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/delete/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/resolve',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        job_ids: type('string.uuid[]').and(type('unknown[] <= 1000')),
        'note?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
          ),
        'superseded_by?': type('string.uuid').describe(
          "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/unresolve',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ job_ids: type('string.uuid[]').and(type('unknown[] <= 1000')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel_persistent/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/force_cancel/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/position/:scheduled_for',
    sValidator(
      'param',
      type({
        workspace: 'string',
        scheduled_for: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The scheduled for timestamp in milliseconds'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/scheduled_for/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_signature/:id/:resume_id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/resume_urls/:id/:resume_id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'approver?': 'string',
        'flow_level?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/wac_approval_urls/:id/:step_key',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid', step_key: 'string' })),
    sValidator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/slack_approval/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'approver?': 'string',
        'message?': 'string',
        slack_resource_path: 'string',
        channel_id: 'string',
        flow_step_id: 'string',
        'default_args_json?': 'string',
        'dynamic_enums_json?': 'string',
        'resume_button_text?': 'string',
        'cancel_button_text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/teams_approval/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'approver?': 'string',
        'message?': 'string',
        team_name: 'string',
        channel_name: 'string',
        flow_step_id: 'string',
        'default_args_json?': 'string',
        'dynamic_enums_json?': 'string',
        'resume_button_text?': 'string',
        'cancel_button_text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/flow/resume_suspended/:job_id',
    sValidator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'payload?': type('unknown').describe(
          "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
        ),
        'approval_token?': type('string').describe('approval token for unauthenticated access'),
        'approved?': type('boolean').describe(
          'whether to approve (true) or cancel (false) the job',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/flow/approval_info/:job_id',
    sValidator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    sValidator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    sValidator('query', type({ 'payload?': 'string', 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    sValidator('query', type({ 'approver?': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid', key: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/resume/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    sValidator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    sValidator('query', type({ 'approver?': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    sValidator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setenabled/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        enabled: 'boolean',
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/schedules/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'args?': 'string',
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'schedule_path?': 'string',
        'description?': 'string',
        'summary?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list_with_jobs',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setdefaulthandler',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        handler_type: "'error' | 'recovery' | 'success'",
        override_existing: 'boolean',
        'path?': 'string',
        'extra_args?': type({}),
        'number_of_occurence?': 'number.integer',
        'number_of_occurence_exact?': 'boolean',
        'workspace_handler_muted?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/generate',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/download',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create_many',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type(NewHttpTriggerSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/http_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/route_exists',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        route_path: 'string',
        http_method: HttpMethodSchema,
        'trigger_path?': 'string',
        'workspaced_route?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/websocket_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        url: 'string',
        'url_runnable_args?': ScriptArgsSchema,
        can_return_message: 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/kafka_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/reset_offsets/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/commit_offsets/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        topic: 'string',
        partition: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        offset: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/nats_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/sqs_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/list',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/workspace_apps',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/exists',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator('json', WorkspaceOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator('json', type({ 'scopes?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/connections',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator(
      'json',
      type({
        'path?': type('string | null').describe('The connection to share, or null to stop sharing'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/delete',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/create',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    sValidator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    sValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/get/:external_id',
    sValidator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/:service_name/delete/:external_id',
    sValidator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    sValidator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    sValidator('json', type({ enabled: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/list',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/exists/:external_id',
    sValidator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/sync',
    sValidator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/nextcloud/events',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/calendars',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/files',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'connection_path?': 'string',
        'q?': 'string',
        'parent_id?': 'string',
        'page_token?': 'string',
        'shared_with_me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/shared_drives',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/github/repos',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/mqtt_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/amqp_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        amqp_resource_path: type('string').describe(
          'Path to the AMQP resource containing broker connection configuration',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('query', type({ 'project_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'project_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', TestAzureConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/topics/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', AzureListTopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', AzureListSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/subscriptions/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', AzureDeleteSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/basic/topics/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/postgres/version/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create_template_script',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', TemplateScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get_template_script/:id',
    sValidator('param', type({ workspace: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/slot/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/slot/create/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/slot/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/list/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/get/:publication/:path',
    sValidator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    sValidator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    sValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    sValidator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    sValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    sValidator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/test',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ database: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', NewEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/update/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator('json', EditEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/email_triggers/delete/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/get/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/exists/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/local_part_exists',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        local_part: 'string',
        'workspaced_local_part?': 'boolean',
        'trigger_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/setmode/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/listnames',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'only_member_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ name: 'string', 'summary?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/update/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator('json', type({ 'summary?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/groups/delete/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/get/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/adduser/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator('json', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/removeuser/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator('json', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups_history/get/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/triggers_history/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/listnames',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'only_member_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        name: 'string',
        'display_name?': type('string').describe('Defaults to the name.'),
        'summary?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/update/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator(
      'json',
      type({
        'summary?': 'string',
        'display_name?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/folders/delete/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/get/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/exists/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/getusage/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/addowner/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator('json', type({ owner: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/removeowner/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator('json', type({ owner: 'string', 'write?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders_history/get/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/access/get',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ principal: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/acls/get/:kind/:path',
    sValidator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/add/:kind/:path',
    sValidator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    sValidator('json', type({ owner: 'string', 'write?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/remove/:kind/:path',
    sValidator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    sValidator('json', type({ owner: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/set_config',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        trigger_kind: CaptureTriggerKindSchema,
        path: 'string',
        is_flow: 'boolean',
        'trigger_config?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    sValidator(
      'param',
      type({
        workspace: 'string',
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: "'script' | 'flow'",
        path: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/get_configs/:runnable_kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/list/:runnable_kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'trigger_kind?': CaptureTriggerKindSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/move/:runnable_kind/:path',
    sValidator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    sValidator('json', type({ 'new_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/capture/:id',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/star',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/unstar',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/history',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'args?': 'string',
        'include_preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/:jobOrInputId/args',
    sValidator('param', type({ workspace: 'string', jobOrInputId: 'string' })),
    sValidator(
      'query',
      type({
        'input?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_large?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'runnable_id?': 'string', 'runnable_type?': RunnableTypeSchema })),
    sValidator('json', CreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/update',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', UpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/delete/:input',
    sValidator('param', type({ workspace: 'string', input: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/duckdb_connection_settings',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 's3_resource?': S3ResourceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/duckdb_connection_settings',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/polars_connection_settings',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 's3_resource?': S3ResourceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/polars_connection_settings',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/s3_resource_info',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/v2/s3_proxy_bucket',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'storage?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/test_connection',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'storage?': 'string', 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/storage_usage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        max_keys: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marker?': 'string',
        'prefix?': 'string',
        'search?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files_paged',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'max_keys?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_metadata',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 's3_resource_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_preview',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'read_bytes_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_bytes_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_git_repo_files',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        max_keys: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marker?': 'string',
        'prefix?': type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_preview',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'read_bytes_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_bytes_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_metadata',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/check_s3_folder_exists',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ file_key: 'string', 'marker_file?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_parquet_preview/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_table_count/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_csv_preview/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/job_helpers/delete_s3_file',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 's3_resource_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/move_s3_file',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        src_file_key: 'string',
        dest_file_key: 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_s3_file',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_file',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        file_key: 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_parquet_file_as_csv',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({ file_key: 'string', 's3_resource_path?': 'string', 'resource_type?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/get/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'timeseries_max_datapoints?': 'number.integer',
        'from_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/set_progress/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator('json', type({ 'percent?': 'number.integer', 'flow_job_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_metrics/get_progress/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/concurrency_groups/list_jobs',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'concurrency_key?': 'string',
        'row_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_by?': 'string',
        'label?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_kinds?': 'string',
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'cursor_created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'asset_path?': 'string',
        'usage_path?': 'string',
        'asset_kinds?': 'string',
        'path?': 'string',
        'columns?': 'string',
        'broad_filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/assets/list_by_usages',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'json',
      type({ usages: type(type({ path: 'string', kind: AssetUsageKindSchema })).array() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list_favorites',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/graph',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({ 'asset_kinds?': 'string', 'folder?': 'string', 'dbt_script_hash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/column_lineage',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        asset_path: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 1000')),
        ),
        'dbt_script_hash?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/assets/macros', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/assets/pipelines',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable_script/p/:path',
    sValidator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_graph/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({ 'asset_kinds?': 'string', 'folder?': 'string', 'dbt_script_hash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_column_lineage/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        asset_path: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 1000')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_progress/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_assets/:id',
    sValidator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions_in_range',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        path: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/asset_schemas',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/volumes/list', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/volumes/storage',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/volumes/create',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/volumes/delete/:name',
    sValidator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/publish_draft',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishDraftBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishScriptBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/apps',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishRawAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps/:id/recording',
    sValidator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts/:ask_id/recording',
    sValidator(
      'param',
      type({
        workspace: 'string',
        ask_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows/:flow_id/recording',
    sValidator(
      'param',
      type({
        workspace: 'string',
        flow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/pipeline_recording',
    sValidator('param', type({ workspace: 'string', slug: HubProjectSlugSchema })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PipelineRecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resource_types',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishResourceTypeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resources',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishResourcesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/triggers',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishTriggersBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/migrations',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', PublishMigrationsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects/:slug/export',
    sValidator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'folder?': 'string',
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/logo',
    sValidator('param', type({ workspace: 'string', slug: HubProjectSlugSchema })),
    sValidator('query', type({ folder: 'string' })),
    sValidator('json', ProjectLogoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/submit',
    sValidator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/withdraw',
    sValidator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/discard_update',
    sValidator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/w/:workspace/hub/projects', sValidator('param', type({ workspace: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/w/:workspace/hub/project',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
