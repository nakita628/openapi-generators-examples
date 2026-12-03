import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/audit/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        username: z.string().exactOptional(),
        operation: z.string().exactOptional(),
        operations: z.string().exactOptional(),
        exclude_operations: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        action_kind: z.enum(['Create', 'Update', 'Delete', 'Execute']).exactOptional(),
        before_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        before_id_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        item_kind: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/trash/get/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/restore/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/trash/delete/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/empty',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/get/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/update/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    sValidator('json', EditWorkspaceUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/is_owner/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/users/delete/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/offboard_preview/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/offboard/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    sValidator('json', OffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/convert_to_group/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_as_superadmin',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_workspace_fork_branch',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_fork',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ background: z.stringbool().exactOptional() })),
    sValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/fork_creation_status/:creation_id',
    sValidator('param', z.object({ workspace: z.string(), creation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/attach_dev_workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        dev_workspace_id: z.string(),
        lock_prod_deploy: z.boolean().exactOptional(),
        lock_prod_forking: z.boolean().exactOptional(),
        dev_workspace_label: z
          .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
          .meta({
            description:
              "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/detach_dev_workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ dev_workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dev_workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whoami',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/token',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ job_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/repo_archive/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ ref: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/install_from_workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        source_workspace_id: z
          .string()
          .meta({ description: 'The ID of the workspace containing the installation to copy' }),
        installation_id: z
          .number()
          .meta({ description: 'The ID of the GitHub installation to copy' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/github_app/installation/:installation_id',
    sValidator(
      'param',
      z.object({ workspace: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/export/:installationId',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        installationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/import',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ jwt_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/gitlab/projects',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        base_url: z.string().meta({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
        token: z
          .string()
          .meta({
            description:
              'A project access token with the api scope, or a group token that reaches the project',
          }),
        search: z
          .string()
          .meta({ description: 'Narrow the list to projects matching this text' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/git_sync/credential/origin',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/credential',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        repo_url: z
          .string()
          .meta({
            description:
              'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
          }),
        token: z.string().meta({ description: 'The access token, as pasted' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/ghes_installation_callback',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The GitHub App installation ID from GHES' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/invite_user',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z.string(),
        is_admin: z.boolean(),
        operator: z
          .boolean()
          .meta({ description: 'Legacy role selector, true for the `operator` role.' })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
        parent_workspace_id: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/add_user',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z.string(),
        is_admin: z.boolean(),
        username: z.string().exactOptional(),
        operator: z
          .boolean()
          .meta({ description: 'Legacy role selector, true for the `operator` role.' })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_service_account',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        username: z.string(),
        is_admin: z
          .boolean()
          .meta({
            description:
              'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
          })
          .exactOptional(),
        operator: z
          .boolean()
          .meta({
            description:
              'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
          })
          .exactOptional(),
        add_to_deployers: z
          .boolean()
          .meta({
            description:
              'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/impersonate_service_account',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/exit_impersonation',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/delete_invite',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ email: z.string(), is_admin: z.boolean(), operator: z.boolean() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/archive',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/leave',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_workspace_name',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_name',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({ new_name: z.string().exactOptional() })
        .refine((val) => ['username'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_id',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({ new_id: z.string().exactOptional(), new_name: z.string().exactOptional() })
        .refine((val) => ['username'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_color',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ color: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whois/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/operator_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', OperatorSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/roles',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/role_overrides',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', RoleOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/compare/:target_workspace_id',
    sValidator('param', z.object({ workspace: z.string(), target_workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/seed_full_diff/:target_workspace_id',
    sValidator('param', z.object({ workspace: z.string(), target_workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id',
    sValidator('param', z.object({ workspace: z.string(), fork_workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_pending_invites',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_public_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_deploy_to',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/remote_deploy/target',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/target',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ target: RemoteDeployTargetSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/connect',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ token: z.string(), target: RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/disconnect',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/is_premium',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/billable_seats',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/premium_info',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ skip_subscription_fetch: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/threshold_alert',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/threshold_alert',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ threshold_alert_amount: z.number().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rebuild_dependency_map',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependents/:imported_path',
    sValidator('param', z.object({ workspace: z.string(), imported_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_imports/:importer_path',
    sValidator('param', z.object({ workspace: z.string(), importer_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_dependents_amounts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependency_map',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_slack_command',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ slack_command_script: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ slack_oauth_client_id: z.string(), slack_oauth_client_secret: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/slack_oauth_config',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_signing_secret',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ slack_signing_secret: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_teams_command',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ slack_command_script: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_ids',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ search: z.string().exactOptional(), next_link: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_channels',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ team_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_teams',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ team_id: z.string().exactOptional(), team_name: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_slack',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_slack_message_test_job',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_teams_message_test_job',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_auto_invite',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        operator: z.boolean().exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
        invite_all: z.boolean().exactOptional(),
        auto_add: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_instance_groups',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        groups: z.array(z.string()).exactOptional(),
        roles: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_webhook',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        webhook: z
          .string()
          .meta({ description: 'the URL to POST events to. Omitted or empty removes the webhook.' })
          .exactOptional(),
        events: z
          .array(WorkspaceWebhookEventTypeSchema)
          .nullable()
          .meta({
            description:
              'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_copilot_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', AIConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/settings_document',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ secrets: z.enum(['redacted', 'encrypted']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/settings_document',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        document: z
          .any()
          .meta({
            description:
              'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
          }),
        replace: z
          .boolean()
          .meta({
            description:
              'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
          })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Only compute the changes, without applying them.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_settings_state',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_info',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_error_handler',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', EditErrorHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_variable_expiration_handler',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', EditVariableExpirationHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_success_handler',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', EditSuccessHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_large_file_storage_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ large_file_storage: LargeFileStorageSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_dbt_warehouses',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ dbt_warehouses: DbtWarehousesSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/dbt/run_progress',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.array(
        z.object({
          asset_path: z.string(),
          status: z.string(),
          row_count: z.int().exactOptional(),
          error: z.string().exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse_exists/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ducklakes',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/data_metrics/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        table: z.string().exactOptional(),
        path_prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor_table: z.string().exactOptional(),
        cursor_kind: z.string().exactOptional(),
        cursor_name: z.string().exactOptional(),
        cursor_script: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatables',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator(
      'json',
      z.object({
        permissioned: z.boolean(),
        default_role: z
          .string()
          .meta({
            description:
              "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
          })
          .exactOptional(),
        roles: z.array(DatatableRoleTenantsSchema).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator(
      'query',
      z.object({
        kind: z.enum(['database', 'schema', 'table']),
        schema: z.string().exactOptional(),
        table: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/plan',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/apply',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_usable_roles/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_schemas',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/test_datatable_connection/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_tables',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        datatable_name: z.string().exactOptional(),
        role_for: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_datatable_table_schema',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        datatable_name: z.string(),
        schema_name: z.string(),
        table_name: z.string(),
        role: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_ducklake_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ settings: DucklakeSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_datatable_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        settings: DataTableSettingsSchema,
        renames: z
          .array(z.object({ from: z.string(), to: z.string() }))
          .meta({ description: 'data tables renamed in this save, so their migrations cascade' })
          .exactOptional(),
        deleted_datatables: z
          .array(z.string())
          .meta({
            description: 'data tables removed in this save, so their migrations are deleted',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator(
      'query',
      z.object({
        up_to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        schema: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator('query', z.object({ only: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_migrations',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_migrations_status/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator(
      'json',
      z.object({ name: z.string(), code_up: z.string(), code_down: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    sValidator(
      'json',
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
        code_up: z.string(),
        code_down: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    sValidator('param', z.object({ workspace: z.string(), datatable_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_pg_database',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        source: z
          .string()
          .meta({
            description:
              "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
          }),
        target_dbname: z.string().meta({ description: 'Name for the new database' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_datatable_databases',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ datatable_names: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_ducklake_namespaces',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/import_pg_database',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        source: z
          .string()
          .meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
        target: z
          .string()
          .meta({ description: "Target database: 'datatable://name' or '$res:path'" }),
        target_dbname_override: z
          .string()
          .meta({ description: 'Override the target database name' })
          .exactOptional(),
        fork_behavior: z.enum(['schema_only', 'schema_and_data', 'keep_original']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/export_pg_schema',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        source: z
          .string()
          .meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_datatable_full_schema',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        source: z.string().meta({ description: "Source datatable, e.g. 'datatable://main'" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_enabled',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_deploy_mode',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ branch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ git_sync_settings: WorkspaceGitSyncSettingsSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_repository',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to update' }),
        repository: GitRepositorySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_git_sync_repository',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to delete' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_deploy_ui_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ deploy_ui_settings: WorkspaceDeployUISettingsSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_default_app',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ default_app_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ add_admins_and_developers_to_forks: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_guest_jwt_key',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        public_key: z
          .string()
          .meta({ description: 'A PEM public key (RS or ES family).' })
          .exactOptional(),
        jwks_url: z
          .string()
          .meta({ description: 'A JWKS URL whose keys are fetched and refreshed.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/guest_usage',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_scripts',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/default_scripts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', WorkspaceDefaultScriptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_environment_variable',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
          }),
        value: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/encryption_key',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/encryption_key',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ new_key: z.string(), skip_reencrypt: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_app',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/usage',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/used_triggers',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_addable',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        per_page: z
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
    '/w/:workspace/users/list_usage',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usernames',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/username_to_email/:username',
    sValidator('param', z.object({ workspace: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oidc/token/:audience',
    sValidator('param', z.object({ workspace: z.string(), audience: z.string() })),
    sValidator(
      'query',
      z.object({
        expires_in: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ already_encrypted: z.stringbool().exactOptional() })),
    sValidator('json', CreateVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/encrypt',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/external_secret_prefixes',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete_bulk',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ paths: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ already_encrypted: z.stringbool().exactOptional() })),
    sValidator('json', EditVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        decrypt_secret: z.stringbool().exactOptional(),
        include_encrypted: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get_value/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ allow_cache: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list_contextual',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_secondary_storage_names',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ include_default: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/critical_alerts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/:id/acknowledge',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/acknowledge_all',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/mute',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        mute_critical_alerts: z
          .boolean()
          .meta({ description: 'Whether critical alerts should be muted.', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/protection_rules',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'Unique name for the protection rule',
            examples: ['Production Protection'],
          }),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/password_login_members',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    sValidator('param', z.object({ workspace: z.string(), rule_name: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
          })
          .exactOptional(),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    sValidator('param', z.object({ workspace: z.string(), rule_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/eligible_deployers',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/open',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        assignees: z
          .array(z.string())
          .meta({
            description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/cancel',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/close_merged',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/comment',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        body: z.string(),
        parent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        anchor_kind: z.string().nullable().exactOptional(),
        anchor_path: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/log_feature_usage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        events: z.array(
          z.object({
            feature: z.string(),
            kind: z.string(),
            key: z.string().exactOptional(),
            entity_id: z.string().exactOptional(),
            value: z.int().exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/cloud_quotas',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/prune_versions',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ resource_type: z.enum(['scripts', 'flows', 'apps', 'resources']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific_versions',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ kind: z.enum(['resource', 'variable']), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_ws_specific',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        item_kind: z.enum(['resource', 'variable']),
        path: z.string(),
        value: z.boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/public_app_rate_limit',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        public_app_execution_limit_per_minute: z
          .int()
          .meta({
            description:
              'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
            examples: [100],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_slack_callback',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/create_account',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        refresh_token: z
          .string()
          .meta({
            description:
              'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
          }),
        expires_in: z.int(),
        client: z.string(),
        grant_type: z.string().default('authorization_code').exactOptional(),
        cc_client_id: z
          .string()
          .meta({
            description:
              'OAuth client ID for resource-level credentials (client_credentials flow only)',
          })
          .exactOptional(),
        cc_client_secret: z
          .string()
          .meta({
            description:
              'OAuth client secret for resource-level credentials (client_credentials flow only)',
          })
          .exactOptional(),
        cc_instance: z
          .string()
          .meta({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
          })
          .exactOptional(),
        cc_token_url: z
          .string()
          .meta({
            description:
              'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
          })
          .exactOptional(),
        mcp_server_url: z
          .string()
          .meta({ description: 'MCP server URL for MCP OAuth token refresh' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description: 'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
          })
          .exactOptional(),
        variable: CreateVariableSchema.meta({
          description:
            "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
        }).exactOptional(),
        is_workspace_integration: z
          .boolean()
          .meta({
            description:
              "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
          })
          .exactOptional(),
        replace: z
          .boolean()
          .meta({
            description:
              'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_client_credentials/:client',
    sValidator('param', z.object({ workspace: z.string(), client: z.string() })),
    sValidator(
      'json',
      z.object({
        scopes: z.array(z.string()).exactOptional(),
        cc_client_id: z
          .string()
          .meta({
            description:
              "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
          })
          .exactOptional(),
        cc_client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
          })
          .exactOptional(),
        cc_instance: z
          .string()
          .meta({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
          })
          .exactOptional(),
        cc_token_url: z
          .string()
          .meta({
            description:
              'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/refresh_token/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_slack',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_teams',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        update_if_exists: z.stringbool().exactOptional(),
        skip_ci_tests: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', CreateResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete_bulk',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ paths: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ skip_ci_tests: z.stringbool().exactOptional() })),
    sValidator('json', EditResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update_value/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', z.object({ value: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/history/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/v/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/history/restore/v/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value_interpolated/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({ job_id: z.uuid().exactOptional(), allow_cache: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/git_commit_hash/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ git_ssh_identity: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_type_exclude: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_search',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_tools/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_call_tool/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        tool: z.string(),
        arguments: z.object({}).exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_names/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', ResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/file_resource_type_to_file_ext_map',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/type/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/listnames',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/resource_counts',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/hub/info',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/hub/pick/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/config',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/metadata/:package',
    sValidator('param', z.object({ workspace: z.string(), package: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/resolve/:package',
    sValidator('param', z.object({ workspace: z.string(), package: z.string() })),
    sValidator('query', z.object({ tag: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/filetree/:package/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), package: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/file/:package/:version/:filepath',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        package: z.string(),
        version: z.string(),
        filepath: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/tarball/:package/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), package: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/embeddings/query_resource_types',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        text: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_search',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        first_parent_hash: z.string().exactOptional(),
        last_parent_hash: z.string().exactOptional(),
        parent_hash: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        is_template: z.stringbool().exactOptional(),
        kinds: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        languages: z.string().exactOptional(),
        without_description: z.stringbool().exactOptional(),
        dedicated_worker: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        all_users: z.stringbool().exactOptional(),
        compare_to_workspace: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get/:kind/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
    ),
    sValidator('query', z.object({ username: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get_own/:kind/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/update/:kind/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .any()
          .nullable()
          .meta({
            description:
              'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
          })
          .exactOptional(),
        last_sync: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Server timestamp of the client's last known sync for this draft. Omit on first save.",
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({ description: 'Skip the conflict check and overwrite the server copy.' })
          .exactOptional(),
        legacy: z
          .boolean()
          .meta({
            description:
              "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/delete_for_user/:kind/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
    ),
    sValidator('query', z.object({ username: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/move/:kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        kind: z.enum(['script', 'flow', 'app', 'raw_app']),
        path: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        new_path: z.string(),
        summary: z
          .string()
          .meta({ description: "Also restate the draft's summary." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/transfer',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        target_workspace: z.string().exactOptional(),
        items: z.array(DraftItemRefSchema),
        remove_from_source: z.boolean().exactOptional(),
        replace_existing: z
          .boolean()
          .meta({
            description:
              "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/migrate_legacy/:kind/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['delete', 'assign_to_self'])
          .meta({ description: 'delete the legacy draft, or take ownership of it.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ skip_ci_tests: z.stringbool().exactOptional() })),
    sValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ skip_ci_tests: z.stringbool().exactOptional() })),
    sValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/toggle_workspace_error_handler/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', z.object({ muted: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workers/custom_tags',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewWorkspaceDependenciesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/archive/:language',
    sValidator('param', z.object({ workspace: z.string(), language: ScriptLangSchema })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/delete/:language',
    sValidator('param', z.object({ workspace: z.string(), language: ScriptLangSchema })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/get_latest/:language',
    sValidator('param', z.object({ workspace: z.string(), language: ScriptLangSchema })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ keep_captures: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/scripts/delete_bulk',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ paths: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_triggers_count/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_tokens/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/history/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/scripts/list_paths_from_workspace_runnable/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_latest_version/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/history_update/h/:hash/p/:path',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string(), path: z.string() })),
    sValidator('json', z.object({ deployment_msg: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_dedicated_with_deps',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/exists/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    sValidator(
      'query',
      z.object({
        with_starred_info: z.stringbool().exactOptional(),
        authed: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/h/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/deployment_status/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/ci_test_results/:kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        kind: z.enum(['script', 'flow', 'resource']),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/ci_test_results_batch',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/trigger_ci_tests_batch',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
        ignore_pending: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/check_schema_contracts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        language: ScriptLangSchema,
        content: z.string(),
        path: z
          .string()
          .meta({
            description:
              "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/store',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/diff',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        scripts: z
          .record(z.string(), z.string())
          .meta({ description: 'map of script path to SHA256 content hash' }),
        workspace_deps: z
          .array(
            z.object({
              path: z.string().meta({ description: 'CLI path (e.g. dependencies/package.json)' }),
              language: ScriptLangSchema,
              name: z
                .string()
                .meta({ description: 'named workspace dependency (null for default)' })
                .exactOptional(),
              hash: z.string().meta({ description: 'SHA256 content hash' }),
            }),
          )
          .meta({ description: 'workspace dependencies to diff' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/list_selected_job_groups',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(z.uuid())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/f/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    sValidator(
      'query',
      z.object({
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id',
    sValidator(
      'param',
      z.object({ workspace: z.string(), flow_job_id: z.string(), node_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/nested_approvals/:job_id',
    sValidator('param', z.object({ workspace: z.string(), job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id',
    sValidator('param', z.object({ workspace: z.string(), job_id: z.uuid(), step_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/approvals/waiting',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_view_token/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_public_view_token/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_search',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        order_by: z.enum(['updated', 'name']).exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        kinds: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        paths: z.string().exactOptional(),
        label: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_any_order: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/counts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        kinds: z.string().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        without_description: z.stringbool().exactOptional(),
        dedicated_worker: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/history/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/flows/get_latest_version/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    sValidator('query', z.object({ match_path_start: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_linking_agent/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/v/:version',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        version: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/history_update/v/:version',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        version: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('json', z.object({ deployment_msg: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/deployment_status/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_triggers_count/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_tokens/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/toggle_workspace_error_handler/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', z.object({ muted: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ skip_ci_tests: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z.intersection(
        OpenFlowWPathSchema,
        z.object({
          deployment_message: z.string().exactOptional(),
          skip_draft_deletion: z
            .boolean()
            .meta({
              description:
                'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ skip_ci_tests: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z.intersection(
        EditFlowSchema,
        z.object({
          deployment_message: z.string().exactOptional(),
          skip_draft_deletion: z
            .boolean()
            .meta({
              description:
                'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/archive/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', z.object({ archived: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flows/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ keep_captures: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        flow_path: z.string().exactOptional(),
        kind: z.enum(['test', 'deployed', 'all']).exactOptional(),
        mine: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/channels',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/available_channels',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/status',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        channel_id: z.string(),
        channel_name: z.string(),
        is_default: z
          .boolean()
          .meta({
            description: 'whether the agent answers bot mentions in the channel that name no agent',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/slack_agents/agent_channels/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ channel_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flow_conversations/update/:conversation_id',
    sValidator('param', z.object({ workspace: z.string(), conversation_id: z.uuid() })),
    sValidator('json', z.object({ title: z.string().meta({ description: "the chat's name" }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flow_conversations/delete/:conversation_id',
    sValidator('param', z.object({ workspace: z.string(), conversation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/:conversation_id/messages',
    sValidator('param', z.object({ workspace: z.string(), conversation_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after_seq: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/complete',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        system: z.string(),
        user: z.string(),
        model: AIProviderModelSchema.meta({
          description:
            "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        }).exactOptional(),
        max_tokens: z.int().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_search',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ query: z.string(), max_results: z.int().min(1).max(10).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_fetch',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().max(255),
        summary: z.string().max(1000).exactOptional(),
        scorers: z.array(ScorerSchema).max(20).exactOptional(),
        cases: z
          .array(NewEvalCaseSchema)
          .max(1000)
          .meta({
            description:
              'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z
          .string()
          .max(255)
          .meta({
            description:
              'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
          })
          .exactOptional(),
        summary: z
          .string()
          .max(1000)
          .meta({ description: 'Left out to keep the stored summary; sent as "" to clear it.' })
          .exactOptional(),
        scorers: z
          .array(ScorerSchema)
          .max(20)
          .meta({
            description:
              "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
          })
          .exactOptional(),
        cases: z
          .array(SaveEvalCaseSchema)
          .max(1000)
          .meta({
            description:
              'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/cases/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/ai_evals/subject_state',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/run_payload',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorer_defaults',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorers/recent',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ kind: z.enum(['script', 'agent']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/run',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ dataset: z.string(), subject: EvalSubjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/collect',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/list_all',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ subject_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/results/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ id: z.uuid(), baseline: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/path_autocomplete/list_paths',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/raw_apps/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/get',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/version',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/w/:workspace/shared_ui',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ files: z.record(z.string(), z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/usage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(365),
          )
          .exactOptional(),
        group_by: z.enum(['day', 'user', 'model']).exactOptional(),
        scope: z.enum(['workspace', 'self']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/usage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ events: z.array(AITokenUsageEventSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator(
      'json',
      z.object({
        args: z
          .any()
          .meta({ description: "the tool's arguments, as the model sent them" })
          .exactOptional(),
        context: z
          .looseObject({
            live_editors: z
              .array(
                z.object({
                  kind: z.string(),
                  storage_path: z.string(),
                  effective_path: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            cells: z
              .array(z.object({ kind: z.string(), storage_path: z.string(), value: z.any() }))
              .exactOptional(),
          })
          .meta({ description: 'browser-held state the tool reads' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/secret_request/open',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/sessions/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/pull',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        ids: z.array(z.string()).max(20),
        resume: AISessionBackupCursorSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/push',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        owner: z
          .string()
          .meta({
            description:
              "the email the push was prepared for; refused with a 409 when it is not the caller's",
          }),
        sessions: z.array(AISessionBackupPushSchema).exactOptional(),
        removed: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_artifacts/share',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        artifact_id: z.string().meta({ description: "the artifact's id in the author's session" }),
        name: z.string(),
        kind: z.enum(['md', 'html']),
        version: z.int().min(1),
        content: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/status',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ artifact_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/get/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_artifacts/delete/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/share',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        session_id: z.string().meta({ description: "the session's id in the author's browser" }),
        name: z.string(),
        is_public: z
          .boolean()
          .meta({
            description:
              'left as it is on an existing share when absent; a new share starts private',
          })
          .exactOptional(),
        message_count: z.int().min(0),
        snapshot: z.any(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/status',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/set_public/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('json', z.object({ is_public: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_u/shared_sessions/get/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/opened/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/delete/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_data/v/:secretWithExtension',
    sValidator('param', z.object({ workspace: z.string(), secretWithExtension: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_search',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string(),
        value: z.any(),
        summary: z.string(),
        policy: PolicySchema,
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'form',
      z.object({
        app: z
          .object({
            path: z.string(),
            value: z.any(),
            summary: z.string(),
            policy: z.object({
              triggerables: z.record(z.string(), z.object({})).exactOptional(),
              triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
              s3_inputs: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.object({})),
                )
                .exactOptional(),
              allowed_s3_keys: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      s3_path: z.string().exactOptional(),
                      resource: z.string().exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              execution_mode: z
                .enum(['viewer', 'publisher', 'guest', 'anonymous'])
                .meta({
                  description:
                    "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                })
                .exactOptional(),
              on_behalf_of: z
                .string()
                .meta({
                  description:
                    "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                })
                .exactOptional(),
              on_behalf_of_email: z
                .string()
                .meta({
                  description:
                    'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                })
                .exactOptional(),
              sandbox: z
                .stringbool()
                .meta({
                  description:
                    "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
                })
                .exactOptional(),
              frontend_sdk_scopes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description:
                    "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                })
                .exactOptional(),
            }),
            deployment_message: z.string().exactOptional(),
            custom_path: z.string().exactOptional(),
            preserve_on_behalf_of: z
              .stringbool()
              .meta({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
              })
              .exactOptional(),
            labels: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            skip_draft_deletion: z
              .stringbool()
              .meta({
                description:
                  'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        js: z.string().exactOptional(),
        css: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
        raw_app: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/preview_sdk_token',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().meta({ description: 'App being edited; may not be deployed yet.' }),
        scopes: z
          .array(z.string())
          .meta({
            description:
              "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/embed_token/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ sdk_consent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/lite/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/history/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/apps/get_latest_version/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/history_update/a/:id/v/:version',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', z.object({ deployment_msg: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/guest_entry/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_app/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/embed_token/:secret',
    sValidator('param', z.object({ workspace: z.string(), secret: z.string() })),
    sValidator('query', z.object({ sdk_consent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_resource/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of_latest_version/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/v/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        value: z.any().exactOptional(),
        policy: PolicySchema.exactOptional(),
        execution_mode: z
          .enum(['viewer', 'publisher', 'guest', 'anonymous'])
          .meta({
            description:
              "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
          })
          .exactOptional(),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
        allow_kind_change: z
          .boolean()
          .meta({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw_source',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string(),
        summary: z.string(),
        value: z
          .object({
            files: z.record(z.string(), z.string()),
            runnables: z.object({}).exactOptional(),
            data: z.object({}).exactOptional(),
          })
          .meta({
            description:
              "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
          }),
        policy: PolicySchema,
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw_source/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        value: z
          .object({
            files: z.record(z.string(), z.string()),
            runnables: z.object({}).exactOptional(),
            data: z.object({}).exactOptional(),
          })
          .meta({
            description:
              "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
          }),
        policy: PolicySchema.exactOptional(),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
        allow_kind_change: z
          .boolean()
          .meta({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'form',
      z.object({
        app: z
          .object({
            path: z.string().exactOptional(),
            summary: z.string().exactOptional(),
            value: z.any().exactOptional(),
            policy: z
              .object({
                triggerables: z.record(z.string(), z.object({})).exactOptional(),
                triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
                s3_inputs: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.object({})),
                  )
                  .exactOptional(),
                allowed_s3_keys: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        s3_path: z.string().exactOptional(),
                        resource: z.string().exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                execution_mode: z
                  .enum(['viewer', 'publisher', 'guest', 'anonymous'])
                  .meta({
                    description:
                      "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                  })
                  .exactOptional(),
                on_behalf_of: z
                  .string()
                  .meta({
                    description:
                      "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                  })
                  .exactOptional(),
                on_behalf_of_email: z
                  .string()
                  .meta({
                    description:
                      'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                  })
                  .exactOptional(),
                sandbox: z
                  .stringbool()
                  .meta({
                    description:
                      "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
                  })
                  .exactOptional(),
                frontend_sdk_scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({
                    description:
                      "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            deployment_message: z.string().exactOptional(),
            custom_path: z.string().exactOptional(),
            preserve_on_behalf_of: z
              .stringbool()
              .meta({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
              })
              .exactOptional(),
            labels: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            skip_draft_deletion: z
              .stringbool()
              .meta({
                description:
                  'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
              })
              .exactOptional(),
            allow_kind_change: z
              .stringbool()
              .meta({
                description:
                  'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        js: z.string().exactOptional(),
        css: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/custom_path_exists/:custom_path',
    sValidator('param', z.object({ workspace: z.string(), custom_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/sign_s3_objects',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        s3_objects: z.array(S3ObjectSchema),
        expiry_secs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/execute_component/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        component: z.string(),
        path: z.string().exactOptional(),
        version: z.int().exactOptional(),
        args: z.any(),
        raw_code: z
          .object({
            content: z.string(),
            language: z.string(),
            path: z.string().exactOptional(),
            lock: z.string().exactOptional(),
            cache_ttl: z.int().exactOptional(),
            tag: z.string().exactOptional(),
            modules: z
              .record(z.string(), ScriptModuleSchema)
              .nullable()
              .meta({
                description:
                  'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.int().exactOptional(),
        force_viewer_static_fields: z.object({}).exactOptional(),
        force_viewer_one_of_fields: z.object({}).exactOptional(),
        force_viewer_allow_user_resources: z.array(z.string()).exactOptional(),
        force_viewer_sensitive_inputs: z.array(z.string()).exactOptional(),
        force_viewer_delete_after_secs: z.int().exactOptional(),
        run_query_params: z
          .object({})
          .meta({ description: 'Runnable query parameters' })
          .exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
        viewer_data_access: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/upload_s3_file/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps_u/delete_s3_file',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ delete_token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_metadata/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_preview/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        read_bytes_length: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_parquet_preview/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_csv_preview/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_table_count/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/f/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/fv/:version',
    sValidator(
      'param',
      z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/batch_rerun_jobs',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        job_ids: z.array(z.string()),
        script_options_by_path: z.record(
          z.string(),
          z.object({
            input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
            use_latest_version: z.boolean().exactOptional(),
          }),
        ),
        flow_options_by_path: z.record(
          z.string(),
          z.object({
            input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
            use_latest_version: z.boolean().exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/restart/f/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        step_id: z
          .string()
          .meta({
            description:
              'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
          }),
        branch_or_iteration_n: z
          .int()
          .meta({
            description:
              'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
          })
          .exactOptional(),
        flow_version: z
          .int()
          .meta({
            description:
              'specific flow version to use for restart (optional, uses current version if not specified)',
          })
          .exactOptional(),
        failed_only: z
          .boolean()
          .meta({
            description:
              'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
          })
          .exactOptional(),
        from_failed_step: z
          .boolean()
          .meta({
            description:
              'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
          })
          .exactOptional(),
        nested_path: z
          .array(
            z.object({
              step_id: z.string().meta({ description: 'step id at this nesting level' }),
              branch_or_iteration_n: z
                .int()
                .meta({
                  description:
                    'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    sValidator(
      'query',
      z.object({
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
    ),
    sValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/preview',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', PreviewInlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/h/:hash',
    sValidator('param', z.object({ workspace: z.string(), hash: z.string() })),
    sValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint',
    sValidator(
      'param',
      z.object({ workspace: z.string(), job_id: z.string(), entrypoint: z.string() }),
    ),
    sValidator('json', WorkflowTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ raw_scripts: z.array(RawScriptForDependenciesSchema), entrypoint: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies_async',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ raw_scripts: z.array(RawScriptForDependenciesSchema), entrypoint: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_dependencies_async',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ path: z.string(), flow_value: FlowValueSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_test/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ job_id: z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.object({
        args: ScriptArgsSchema.exactOptional(),
        steps: z
          .record(
            z.string(),
            z.object({
              return_value: z
                .any()
                .meta({ description: 'the step is skipped and returns this value' })
                .exactOptional(),
              function: z
                .string()
                .meta({
                  description:
                    'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
          })
          .exactOptional(),
        caller_job_id: z
          .uuid()
          .meta({
            description:
              'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview_flow',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        job_id: z.uuid().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/agent/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        user_message: z.string().exactOptional(),
        user_attachments: z.array(z.any()).exactOptional(),
        previous_messages: z
          .array(z.any())
          .meta({
            description:
              "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview_flow',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dynamic_select',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', DynamicInputDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        worker: z.string().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        trigger_path: z.string().exactOptional(),
        trigger_kind: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        running: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/count',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ all_workspaces: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/oldest',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ all_workspaces: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count_jobs',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        completed_after_s_ago: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        success: z.stringbool().exactOptional(),
        tags: z.string().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list_filtered_uuids',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list_filtered_uuids',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        running: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        concurrency_key: z.string().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/run_now/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/cancel_selection',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        force_cancel: z.stringbool().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/get_otel_traces/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        job_ids: z
          .array(z.uuid())
          .meta({
            description:
              'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        job_ids: z
          .array(z.uuid())
          .meta({
            description:
              'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/export',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/jobs/completed/import',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(ExportableCompletedJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/export',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/jobs/queue/import',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(ExportableQueuedJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/delete',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(z.uuid()).meta({ description: 'Array of job IDs to delete' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/recent_runs',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        failed_ids_kind: z.enum(['script', 'flow', 'agent']).exactOptional(),
        failed_ids_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/hide',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/unhide',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
        excludes_entrypoint_override: z.stringbool().exactOptional(),
        broad_filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        no_logs: z.stringbool().exactOptional(),
        no_code: z.stringbool().exactOptional(),
        approval_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_root_job_id/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/worker_is_draining/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_logs/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('query', z.object({ remove_ansi_warnings: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs_structured/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_results/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        max_result_len: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        step: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_completed_logs_tail/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_args/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/get_started_at_by_ids',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        running: z.stringbool().exactOptional(),
        log_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stream_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        get_progress: z.stringbool().exactOptional(),
        no_logs: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate_sse/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        running: z.stringbool().exactOptional(),
        log_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stream_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        get_progress: z.stringbool().exactOptional(),
        only_result: z.stringbool().exactOptional(),
        no_logs: z.stringbool().exactOptional(),
        fast: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_log_file/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_debug_info/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        suspended_job: z.string().exactOptional(),
        resume_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        secret: z.string().exactOptional(),
        approver: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_shape/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('query', z.object({ json_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_maybe/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        get_started: z.stringbool().exactOptional(),
        wait_for_child: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_timing/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/dispatch_events/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/asset_dispatch_edges',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        path_start: z.string(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/delete/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/resolve',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        job_ids: z.array(z.uuid()).max(1000),
        note: z
          .string()
          .max(2000)
          .meta({
            description:
              "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
          })
          .exactOptional(),
        superseded_by: z
          .uuid()
          .meta({
            description:
              "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/unresolve',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ job_ids: z.array(z.uuid()).max(1000) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('json', z.object({ reason: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel_persistent/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', z.object({ reason: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/force_cancel/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('json', z.object({ reason: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/position/:scheduled_for',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        scheduled_for: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The scheduled for timestamp in milliseconds' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/scheduled_for/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_signature/:id/:resume_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/resume_urls/:id/:resume_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        approver: z.string().exactOptional(),
        flow_level: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/wac_approval_urls/:id/:step_key',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid(), step_key: z.string() })),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/slack_approval/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        approver: z.string().exactOptional(),
        message: z.string().exactOptional(),
        slack_resource_path: z.string(),
        channel_id: z.string(),
        flow_step_id: z.string(),
        default_args_json: z.string().exactOptional(),
        dynamic_enums_json: z.string().exactOptional(),
        resume_button_text: z.string().exactOptional(),
        cancel_button_text: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/teams_approval/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        approver: z.string().exactOptional(),
        message: z.string().exactOptional(),
        team_name: z.string(),
        channel_name: z.string(),
        flow_step_id: z.string(),
        default_args_json: z.string().exactOptional(),
        dynamic_enums_json: z.string().exactOptional(),
        resume_button_text: z.string().exactOptional(),
        cancel_button_text: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/flow/resume_suspended/:job_id',
    sValidator('param', z.object({ workspace: z.string(), job_id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        payload: z
          .any()
          .meta({
            description:
              "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
          })
          .exactOptional(),
        approval_token: z
          .string()
          .meta({ description: 'approval token for unauthenticated access' })
          .exactOptional(),
        approved: z
          .boolean()
          .default(true)
          .meta({ description: 'whether to approve (true) or cancel (false) the job' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/flow/approval_info/:job_id',
    sValidator('param', z.object({ workspace: z.string(), job_id: z.uuid() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ payload: z.string().exactOptional(), approver: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
      }),
    ),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid(), key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid(), key: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/resume/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
      }),
    ),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
      }),
    ),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
      }),
    ),
    sValidator('query', z.object({ approver: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setenabled/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        enabled: z.boolean(),
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/schedules/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        args: z.string().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list_with_jobs',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/schedules/setdefaulthandler',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        handler_type: z.enum(['error', 'recovery', 'success']),
        override_existing: z.boolean(),
        path: z.string().exactOptional(),
        extra_args: z.object({}).exactOptional(),
        number_of_occurence: z.int().exactOptional(),
        number_of_occurence_exact: z.boolean().exactOptional(),
        workspace_handler_muted: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/generate',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/download',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create_many',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.array(NewHttpTriggerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/http_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/route_exists',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        route_path: z.string(),
        http_method: HttpMethodSchema,
        trigger_path: z.string().exactOptional(),
        workspaced_route: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/websocket_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        url: z.string(),
        url_runnable_args: ScriptArgsSchema.exactOptional(),
        can_return_message: z.boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/kafka_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ connection: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/reset_offsets/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/commit_offsets/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        topic: z.string(),
        partition: z.int32(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/nats_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ connection: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/sqs_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ connection: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/workspace_apps',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/exists',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator('json', WorkspaceOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator('json', z.object({ scopes: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/connections',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        path: z
          .string()
          .nullable()
          .meta({ description: 'The connection to share, or null to stop sharing' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/delete',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator('json', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/create',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    ),
    sValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/get/:external_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/:service_name/delete/:external_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    ),
    sValidator('json', z.object({ enabled: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/list',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/exists/:external_id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/sync',
    sValidator('param', z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/nextcloud/events',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ connection_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/calendars',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ connection_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/files',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        connection_path: z.string().exactOptional(),
        q: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        shared_with_me: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/shared_drives',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ connection_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/github/repos',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ connection_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/mqtt_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ connection: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/amqp_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ connection: z.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ project_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ project_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', TestAzureConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/topics/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', AzureListTopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', AzureListSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/subscriptions/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', AzureDeleteSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/basic/topics/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/postgres/version/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create_template_script',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', TemplateScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get_template_script/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/slot/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/slot/create/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/slot/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/list/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/get/:publication/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
    ),
    sValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
    ),
    sValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    sValidator(
      'param',
      z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/test',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ database: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', NewEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/update/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('json', EditEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/email_triggers/delete/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/get/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator('query', z.object({ get_draft: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/exists/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/local_part_exists',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        local_part: z.string(),
        workspaced_local_part: z.boolean().exactOptional(),
        trigger_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/setmode/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'json',
      z.object({
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/groups/listnames',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ only_member_of: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ name: z.string(), summary: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/update/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator('json', z.object({ summary: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/groups/delete/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/get/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/adduser/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator('json', z.object({ username: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/removeuser/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator('json', z.object({ username: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups_history/get/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/triggers_history/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/folders/listnames',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        only_member_of: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string(),
        display_name: z.string().meta({ description: 'Defaults to the name.' }).exactOptional(),
        summary: z.string().exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
        default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
        labels: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/update/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator(
      'json',
      z.object({
        summary: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
        default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
        labels: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/folders/delete/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/get/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/exists/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/getusage/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/addowner/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator('json', z.object({ owner: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/removeowner/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator('json', z.object({ owner: z.string(), write: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders_history/get/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/access/get',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ principal: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/acls/get/:kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/add/:kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
        ]),
      }),
    ),
    sValidator('json', z.object({ owner: z.string(), write: z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/remove/:kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
        ]),
      }),
    ),
    sValidator('json', z.object({ owner: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/set_config',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        trigger_kind: CaptureTriggerKindSchema,
        path: z.string(),
        is_flow: z.boolean(),
        trigger_config: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/get_configs/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/list/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        trigger_kind: CaptureTriggerKindSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/capture/move/:runnable_kind/:path',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    ),
    sValidator('json', z.object({ new_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/capture/:id',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/star',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/unstar',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/history',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        args: z.string().exactOptional(),
        include_preview: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/:jobOrInputId/args',
    sValidator('param', z.object({ workspace: z.string(), jobOrInputId: z.string() })),
    sValidator(
      'query',
      z.object({
        input: z.stringbool().exactOptional(),
        allow_large: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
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
    '/w/:workspace/inputs/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
      }),
    ),
    sValidator('json', CreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/update',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', UpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/delete/:input',
    sValidator('param', z.object({ workspace: z.string(), input: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/duckdb_connection_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ s3_resource: S3ResourceSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/duckdb_connection_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ s3_resource_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/polars_connection_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ s3_resource: S3ResourceSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/polars_connection_settings',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ s3_resource_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/s3_resource_info',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ s3_resource_path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/v2/s3_proxy_bucket',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ storage: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/test_connection',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/storage_usage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ refresh: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        max_keys: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        marker: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        search: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files_paged',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        max_keys: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_metadata',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_preview',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_bytes_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_git_repo_files',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        max_keys: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        marker: z.string().exactOptional(),
        prefix: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' })
          .exactOptional(),
        storage: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_preview',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_bytes_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        storage: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_metadata',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        storage: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/check_s3_folder_exists',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ file_key: z.string(), marker_file: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_parquet_preview/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_table_count/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_csv_preview/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/job_helpers/delete_s3_file',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/move_s3_file',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        src_file_key: z.string(),
        dest_file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_s3_file',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_file',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_parquet_file_as_csv',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/get/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        timeseries_max_datapoints: z.int().exactOptional(),
        from_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        to_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/set_progress/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'json',
      z.object({ percent: z.int().exactOptional(), flow_job_id: z.uuid().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_metrics/get_progress/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/concurrency_groups/list_jobs',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        concurrency_key: z.string().exactOptional(),
        row_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        cursor_created_at: z.iso.datetime({ offset: true }).exactOptional(),
        cursor_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        asset_path: z.string().exactOptional(),
        usage_path: z.string().exactOptional(),
        asset_kinds: z.string().exactOptional(),
        path: z.string().exactOptional(),
        columns: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/assets/list_by_usages',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'json',
      z.object({ usages: z.array(z.object({ path: z.string(), kind: AssetUsageKindSchema })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list_favorites',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/graph',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/column_lineage',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({
        asset_path: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(1000),
        ),
        dbt_script_hash: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/macros',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/pipelines',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable_script/p/:path',
    sValidator('param', z.object({ workspace: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_graph/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_column_lineage/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        asset_path: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_progress/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_assets/:id',
    sValidator('param', z.object({ workspace: z.string(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions_in_range',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ path: z.string(), from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/asset_schemas',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/list',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/storage',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/volumes/create',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('json', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/volumes/delete/:name',
    sValidator('param', z.object({ workspace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/publish_draft',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishDraftBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishScriptBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/apps',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishRawAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps/:id/recording',
    sValidator('param', z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts/:ask_id/recording',
    sValidator(
      'param',
      z.object({ workspace: z.string(), ask_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows/:flow_id/recording',
    sValidator(
      'param',
      z.object({ workspace: z.string(), flow_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/pipeline_recording',
    sValidator('param', z.object({ workspace: z.string(), slug: HubProjectSlugSchema })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PipelineRecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resource_types',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishResourceTypeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resources',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishResourcesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/triggers',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishTriggersBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/migrations',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', PublishMigrationsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects/:slug/export',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/logo',
    sValidator('param', z.object({ workspace: z.string(), slug: HubProjectSlugSchema })),
    sValidator('query', z.object({ folder: z.string() })),
    sValidator('json', ProjectLogoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/submit',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ folder: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/withdraw',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ folder: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/discard_update',
    sValidator(
      'param',
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ folder: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/project',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ folder: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
