import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/audit/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        before: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        username: Type.Optional(Type.String()),
        operation: Type.Optional(Type.String()),
        operations: Type.Optional(Type.String()),
        exclude_operations: Type.Optional(Type.String()),
        resource: Type.Optional(Type.String()),
        action_kind: Type.Optional(
          Type.Union([
            Type.Literal('Create'),
            Type.Literal('Update'),
            Type.Literal('Delete'),
            Type.Literal('Execute'),
          ]),
        ),
        before_id: Type.Optional(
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
        before_id_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        item_kind: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/trash/get/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/restore/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/trash/delete/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/empty',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/get/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/update/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    tbValidator('json', EditWorkspaceUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/is_owner/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/users/delete/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/offboard_preview/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/offboard/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    tbValidator('json', OffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/convert_to_group/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_as_superadmin',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_workspace_fork_branch',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_fork',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        background: Type.Optional(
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
    tbValidator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/fork_creation_status/:creation_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), creation_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/attach_dev_workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        dev_workspace_id: Type.String(),
        lock_prod_deploy: Type.Optional(Type.Boolean()),
        lock_prod_forking: Type.Optional(Type.Boolean()),
        dev_workspace_label: Type.Optional(
          Type.Union(
            [
              Type.Literal('dev'),
              Type.Literal('qa'),
              Type.Literal('test'),
              Type.Literal('uat'),
              Type.Literal('staging'),
              Type.Literal('demo'),
              Type.Literal('sandbox'),
              Type.Literal('preprod'),
            ],
            {
              description:
                "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/detach_dev_workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ dev_workspace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dev_workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whoami',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/token',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ job_token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/repo_archive/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('query', Type.Object({ ref: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/install_from_workspace',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source_workspace_id: Type.String({
          description: 'The ID of the workspace containing the installation to copy',
        }),
        installation_id: Type.Number({ description: 'The ID of the GitHub installation to copy' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/github_app/installation/:installation_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        installation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/export/:installationId',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        installationId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/import',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ jwt_token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/gitlab/projects',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        base_url: Type.String({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
        token: Type.String({
          description:
            'A project access token with the api scope, or a group token that reaches the project',
        }),
        search: Type.Optional(
          Type.String({ description: 'Narrow the list to projects matching this text' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/git_sync/credential/origin',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/credential',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        repo_url: Type.String({
          description:
            'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
        }),
        token: Type.String({ description: 'The access token, as pasted' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/ghes_installation_callback',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        installation_id: Type.Integer({ description: 'The GitHub App installation ID from GHES' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/invite_user',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        is_admin: Type.Boolean(),
        operator: Type.Optional(
          Type.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
        ),
        role: Type.Optional(
          Type.String({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          }),
        ),
        parent_workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/add_user',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.String(),
        is_admin: Type.Boolean(),
        username: Type.Optional(Type.String()),
        operator: Type.Optional(
          Type.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
        ),
        role: Type.Optional(
          Type.String({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_service_account',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String(),
        is_admin: Type.Optional(
          Type.Boolean({
            description:
              'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
          }),
        ),
        operator: Type.Optional(
          Type.Boolean({
            description:
              'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
          }),
        ),
        add_to_deployers: Type.Optional(
          Type.Boolean({
            description:
              'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/impersonate_service_account',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/exit_impersonation',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/delete_invite',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ email: Type.String(), is_admin: Type.Boolean(), operator: Type.Boolean() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/archive',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/leave',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_workspace_name',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_name',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ new_name: Type.Optional(Type.String()), username: Type.Unknown() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_id',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        new_id: Type.Optional(Type.String()),
        new_name: Type.Optional(Type.String()),
        username: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_color',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ color: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whois/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/operator_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', OperatorSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/roles',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/role_overrides',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', RoleOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/compare/:target_workspace_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), target_workspace_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/seed_full_diff/:target_workspace_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), target_workspace_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), fork_workspace_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_pending_invites',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_public_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_deploy_to',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/remote_deploy/target',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/target',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ target: Type.Optional(RemoteDeployTargetSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/connect',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ token: Type.String(), target: RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/disconnect',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/is_premium',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/billable_seats',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/premium_info',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_subscription_fetch: Type.Optional(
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
    '/w/:workspace/workspaces/threshold_alert',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/threshold_alert',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ threshold_alert_amount: Type.Optional(Type.Number()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rebuild_dependency_map',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependents/:imported_path',
    tbValidator('param', Type.Object({ workspace: Type.String(), imported_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_imports/:importer_path',
    tbValidator('param', Type.Object({ workspace: Type.String(), importer_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_dependents_amounts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependency_map',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_slack_command',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ slack_command_script: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/slack_oauth_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_oauth_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        slack_oauth_client_id: Type.String(),
        slack_oauth_client_secret: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/slack_oauth_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_signing_secret',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        slack_signing_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_teams_command',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ slack_command_script: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_ids',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        next_link: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_channels',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_teams',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        team_id: Type.Optional(Type.String()),
        team_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_slack',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        bot_token: Type.String({
          description: 'xoxb-... bot token obtained at api.slack.com/apps',
        }),
        team_id: Type.String(),
        team_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_slack_message_test_job',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        hub_script_path: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        test_msg: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_teams_message_test_job',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        hub_script_path: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        test_msg: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_auto_invite',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        operator: Type.Optional(Type.Boolean()),
        role: Type.Optional(
          Type.String({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          }),
        ),
        invite_all: Type.Optional(Type.Boolean()),
        auto_add: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_instance_groups',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        groups: Type.Optional(Type.Array(Type.String())),
        roles: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_webhook',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        webhook: Type.Optional(
          Type.String({
            description: 'the URL to POST events to. Omitted or empty removes the webhook.',
          }),
        ),
        events: Type.Optional(
          Type.Union([
            Type.Array(WorkspaceWebhookEventTypeSchema, {
              description:
                'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_copilot_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', AIConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/settings_document',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        secrets: Type.Optional(Type.Union([Type.Literal('redacted'), Type.Literal('encrypted')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/settings_document',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        document: Type.Any({
          description:
            'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
        }),
        replace: Type.Optional(
          Type.Boolean({
            description:
              'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
          }),
        ),
        dry_run: Type.Optional(
          Type.Boolean({ description: 'Only compute the changes, without applying them.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_settings_state',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_info',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_error_handler',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', EditErrorHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_variable_expiration_handler',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', EditVariableExpirationHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_success_handler',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', EditSuccessHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_large_file_storage_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ large_file_storage: Type.Optional(LargeFileStorageSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_dbt_warehouses',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ dbt_warehouses: Type.Optional(DbtWarehousesSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/dbt/run_progress',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          asset_path: Type.String(),
          status: Type.String(),
          row_count: Type.Optional(Type.Integer()),
          error: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse_exists/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ducklakes',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/data_metrics/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        table: Type.Optional(Type.String()),
        path_prefix: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
        cursor_table: Type.Optional(Type.String()),
        cursor_kind: Type.Optional(Type.String()),
        cursor_name: Type.Optional(Type.String()),
        cursor_script: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatables',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        permissioned: Type.Boolean(),
        default_role: Type.Optional(
          Type.String({
            description:
              "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
          }),
        ),
        roles: Type.Optional(Type.Array(DatatableRoleTenantsSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        kind: Type.Union([Type.Literal('database'), Type.Literal('schema'), Type.Literal('table')]),
        schema: Type.Optional(Type.String()),
        table: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/plan',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/apply',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_usable_roles/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_schemas',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/test_datatable_connection/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_tables',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        datatable_name: Type.Optional(Type.String()),
        role_for: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_datatable_table_schema',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        datatable_name: Type.String(),
        schema_name: Type.String(),
        table_name: Type.String(),
        role: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_ducklake_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ settings: DucklakeSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_datatable_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        settings: DataTableSettingsSchema,
        renames: Type.Optional(
          Type.Array(Type.Object({ from: Type.String(), to: Type.String() }), {
            description: 'data tables renamed in this save, so their migrations cascade',
          }),
        ),
        deleted_datatables: Type.Optional(
          Type.Array(Type.String(), {
            description: 'data tables removed in this save, so their migrations are deleted',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        up_to: Type.Optional(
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
        only: Type.Optional(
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
        schema: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        only: Type.Optional(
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
    '/w/:workspace/workspaces/list_datatable_migrations',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_migrations_status/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        code_up: Type.String(),
        code_down: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        datatable_name: Type.String(),
        timestamp: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        timestamp: Type.Integer(),
        name: Type.String(),
        code_up: Type.String(),
        code_down: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_pg_database',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({
          description:
            "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
        }),
        target_dbname: Type.String({ description: 'Name for the new database' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_datatable_databases',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ datatable_names: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_ducklake_namespaces',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/import_pg_database',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ description: "Source database: 'datatable://name' or '$res:path'" }),
        target: Type.String({ description: "Target database: 'datatable://name' or '$res:path'" }),
        target_dbname_override: Type.Optional(
          Type.String({ description: 'Override the target database name' }),
        ),
        fork_behavior: Type.Union([
          Type.Literal('schema_only'),
          Type.Literal('schema_and_data'),
          Type.Literal('keep_original'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/export_pg_schema',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ description: "Source database: 'datatable://name' or '$res:path'" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_datatable_full_schema',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        source: Type.String({ description: "Source datatable, e.g. 'datatable://main'" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_enabled',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_deploy_mode',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ branch: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ git_sync_settings: Type.Optional(WorkspaceGitSyncSettingsSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_repository',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        git_repo_resource_path: Type.String({
          description: 'The resource path of the git repository to update',
        }),
        repository: GitRepositorySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_git_sync_repository',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        git_repo_resource_path: Type.String({
          description: 'The resource path of the git repository to delete',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_deploy_ui_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ deploy_ui_settings: Type.Optional(WorkspaceDeployUISettingsSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_default_app',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ default_app_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ add_admins_and_developers_to_forks: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_guest_jwt_key',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        public_key: Type.Optional(
          Type.String({ description: 'A PEM public key (RS or ES family).' }),
        ),
        jwks_url: Type.Optional(
          Type.String({ description: 'A JWKS URL whose keys are fetched and refreshed.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/guest_usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_scripts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/default_scripts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', WorkspaceDefaultScriptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_environment_variable',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
        }),
        value: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/encryption_key',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/encryption_key',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ new_key: Type.String(), skip_reencrypt: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_app',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/used_triggers',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_addable',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
    '/w/:workspace/users/list_usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usernames',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/username_to_email/:username',
    tbValidator('param', Type.Object({ workspace: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oidc/token/:audience',
    tbValidator('param', Type.Object({ workspace: Type.String(), audience: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expires_in: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        already_encrypted: Type.Optional(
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
    tbValidator('json', CreateVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/encrypt',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/external_secret_prefixes',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete_bulk',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ paths: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        already_encrypted: Type.Optional(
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
    tbValidator('json', EditVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        decrypt_secret: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_encrypted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        get_draft: Type.Optional(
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
    '/w/:workspace/variables/get_value/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        allow_cache: Type.Optional(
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
    '/w/:workspace/variables/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path_start: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
        broad_filter: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/variables/list_contextual',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_secondary_storage_names',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_default: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/critical_alerts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        acknowledged: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/:id/acknowledge',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/acknowledge_all',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/mute',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mute_critical_alerts: Type.Optional(
          Type.Boolean({
            description: 'Whether critical alerts should be muted.',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/protection_rules',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'Unique name for the protection rule',
          examples: ['Production Protection'],
        }),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: Type.Optional(ForkRoleMappingSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/password_login_members',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), rule_name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
          }),
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: Type.Optional(ForkRoleMappingSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    tbValidator('param', Type.Object({ workspace: Type.String(), rule_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/eligible_deployers',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/open',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        assignees: Type.Array(Type.String(), {
          description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/cancel',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/close_merged',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/comment',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        body: Type.String(),
        parent_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        anchor_kind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        anchor_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/log_feature_usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        events: Type.Array(
          Type.Object({
            feature: Type.String(),
            kind: Type.String(),
            key: Type.Optional(Type.String()),
            entity_id: Type.Optional(Type.String()),
            value: Type.Optional(Type.Integer()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/cloud_quotas',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/prune_versions',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resource_type: Type.Union([
          Type.Literal('scripts'),
          Type.Literal('flows'),
          Type.Literal('apps'),
          Type.Literal('resources'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific_versions',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        kind: Type.Union([Type.Literal('resource'), Type.Literal('variable')]),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_ws_specific',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        item_kind: Type.Union([Type.Literal('resource'), Type.Literal('variable')]),
        path: Type.String(),
        value: Type.Boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/public_app_rate_limit',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        public_app_execution_limit_per_minute: Type.Optional(
          Type.Integer({
            description:
              'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
            examples: [100],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_slack_callback',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ code: Type.String(), state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/create_account',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        refresh_token: Type.String({
          description:
            'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
        }),
        expires_in: Type.Integer(),
        client: Type.String(),
        grant_type: Type.Optional(Type.String({ default: 'authorization_code' })),
        cc_client_id: Type.Optional(
          Type.String({
            description:
              'OAuth client ID for resource-level credentials (client_credentials flow only)',
          }),
        ),
        cc_client_secret: Type.Optional(
          Type.String({
            description:
              'OAuth client secret for resource-level credentials (client_credentials flow only)',
          }),
        ),
        cc_instance: Type.Optional(
          Type.String({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
          }),
        ),
        cc_token_url: Type.Optional(
          Type.String({
            description:
              'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
          }),
        ),
        mcp_server_url: Type.Optional(
          Type.String({ description: 'MCP server URL for MCP OAuth token refresh' }),
        ),
        scopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
          }),
        ),
        variable: Type.Optional(CreateVariableSchema),
        is_workspace_integration: Type.Optional(
          Type.Boolean({
            description:
              "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
          }),
        ),
        replace: Type.Optional(
          Type.Boolean({
            description:
              'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_client_credentials/:client',
    tbValidator('param', Type.Object({ workspace: Type.String(), client: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        scopes: Type.Optional(Type.Array(Type.String())),
        cc_client_id: Type.Optional(
          Type.String({
            description:
              "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
          }),
        ),
        cc_client_secret: Type.Optional(
          Type.String({
            description:
              "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
          }),
        ),
        cc_instance: Type.Optional(
          Type.String({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
          }),
        ),
        cc_token_url: Type.Optional(
          Type.String({
            description:
              'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/refresh_token/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_slack',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_teams',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        update_if_exists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skip_ci_tests: Type.Optional(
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
    tbValidator('json', CreateResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete_bulk',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ paths: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_ci_tests: Type.Optional(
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
    tbValidator('json', EditResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update_value/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', Type.Object({ value: Type.Optional(Type.Any()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/history/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/v/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/history/restore/v/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/resources/get_value_interpolated/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        allow_cache: Type.Optional(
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
    '/w/:workspace/resources/get_value/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/git_commit_hash/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('query', Type.Object({ git_ssh_identity: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        resource_type: Type.Optional(Type.String()),
        resource_type_exclude: Type.Optional(Type.String()),
        path_start: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
        broad_filter: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        starred_only: Type.Optional(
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
    '/w/:workspace/resources/list_search',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_tools/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_call_tool/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        tool: Type.String(),
        arguments: Type.Optional(Type.Object({})),
        read_only: Type.Optional(
          Type.Boolean({
            description:
              "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_names/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', ResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/file_resource_type_to_file_ext_map',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/type/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/listnames',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/resource_counts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/hub/info',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/hub/pick/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/metadata/:package',
    tbValidator('param', Type.Object({ workspace: Type.String(), package: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/resolve/:package',
    tbValidator('param', Type.Object({ workspace: Type.String(), package: Type.String() })),
    tbValidator('query', Type.Object({ tag: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/filetree/:package/:version',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), package: Type.String(), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/file/:package/:version/:filepath',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        package: Type.String(),
        version: Type.String(),
        filepath: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/tarball/:package/:version',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), package: Type.String(), version: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/embeddings/query_resource_types',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        text: Type.String(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_search',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        path_start: Type.Optional(Type.String()),
        path_exact: Type.Optional(Type.String()),
        first_parent_hash: Type.Optional(Type.String()),
        last_parent_hash: Type.Optional(Type.String()),
        parent_hash: Type.Optional(Type.String()),
        show_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_without_main: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_draft_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_template: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        kinds: Type.Optional(Type.String()),
        starred_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_deployment_msg: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        languages: Type.Optional(Type.String()),
        without_description: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dedicated_worker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        compare_to_workspace: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get/:kind/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), kind: UserDraftItemKindSchema, path: Type.String() }),
    ),
    tbValidator('query', Type.Object({ username: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get_own/:kind/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), kind: UserDraftItemKindSchema, path: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/update/:kind/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), kind: UserDraftItemKindSchema, path: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.Union([
            Type.Any({
              description:
                'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
            }),
            Type.Null(),
          ]),
        ),
        last_sync: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Server timestamp of the client's last known sync for this draft. Omit on first save.",
          }),
        ),
        force: Type.Optional(
          Type.Boolean({ description: 'Skip the conflict check and overwrite the server copy.' }),
        ),
        legacy: Type.Optional(
          Type.Boolean({
            description:
              "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
          }),
        ),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/delete_for_user/:kind/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), kind: UserDraftItemKindSchema, path: Type.String() }),
    ),
    tbValidator('query', Type.Object({ username: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/move/:kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        kind: Type.Union([
          Type.Literal('script'),
          Type.Literal('flow'),
          Type.Literal('app'),
          Type.Literal('raw_app'),
        ]),
        path: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        new_path: Type.String(),
        summary: Type.Optional(Type.String({ description: "Also restate the draft's summary." })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/transfer',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target_workspace: Type.Optional(Type.String()),
        items: Type.Array(DraftItemRefSchema),
        remove_from_source: Type.Optional(Type.Boolean()),
        replace_existing: Type.Optional(
          Type.Boolean({
            description:
              "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/migrate_legacy/:kind/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), kind: UserDraftItemKindSchema, path: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union([Type.Literal('delete'), Type.Literal('assign_to_self')], {
          description: 'delete the legacy draft, or take ownership of it.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_ci_tests: Type.Optional(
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
    tbValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_ci_tests: Type.Optional(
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
    tbValidator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/toggle_workspace_error_handler/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', Type.Object({ muted: Type.Optional(Type.Boolean()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workers/custom_tags',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewWorkspaceDependenciesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/archive/:language',
    tbValidator('param', Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/delete/:language',
    tbValidator('param', Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/get_latest/:language',
    tbValidator('param', Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        keep_captures: Type.Optional(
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
    '/w/:workspace/scripts/delete_bulk',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ paths: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        with_starred_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        get_draft: Type.Optional(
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
    '/w/:workspace/scripts/get_triggers_count/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_tokens/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/history/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/scripts/list_paths_from_workspace_runnable/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_latest_version/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/history_update/h/:hash/p/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), hash: Type.String(), path: Type.String() }),
    ),
    tbValidator('json', Type.Object({ deployment_msg: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_dedicated_with_deps',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/exists/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        with_starred_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        authed: Type.Optional(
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
    '/w/:workspace/scripts/raw/h/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/deployment_status/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/ci_test_results/:kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        kind: Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('resource')]),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/ci_test_results_batch',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        items: Type.Array(
          Type.Object({
            path: Type.String(),
            kind: Type.Union([
              Type.Literal('script'),
              Type.Literal('flow'),
              Type.Literal('resource'),
            ]),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/trigger_ci_tests_batch',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        items: Type.Array(
          Type.Object({
            path: Type.String(),
            kind: Type.Union([
              Type.Literal('script'),
              Type.Literal('flow'),
              Type.Literal('resource'),
            ]),
          }),
        ),
        ignore_pending: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/check_schema_contracts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        language: ScriptLangSchema,
        content: Type.String(),
        path: Type.Optional(
          Type.String({
            description:
              "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/store',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/diff',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        scripts: Type.Record(Type.String(), Type.String(), {
          description: 'map of script path to SHA256 content hash',
        }),
        workspace_deps: Type.Optional(
          Type.Array(
            Type.Object({
              path: Type.String({ description: 'CLI path (e.g. dependencies/package.json)' }),
              language: ScriptLangSchema,
              name: Type.Optional(
                Type.String({ description: 'named workspace dependency (null for default)' }),
              ),
              hash: Type.String({ description: 'SHA256 content hash' }),
            }),
            { description: 'workspace dependencies to diff' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/list_selected_job_groups',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(Type.String({ format: 'uuid' }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
        scheduled_in_secs: Type.Optional(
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
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        retry: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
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
    '/w/:workspace/jobs/run_wait_result/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/f/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    '/w/:workspace/jobs/run_and_stream/f/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    '/w/:workspace/jobs/run_and_stream/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        payload: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        queue_limit: Type.Optional(Type.String()),
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        poll_delay_ms: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), flow_job_id: Type.String(), node_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/nested_approvals/:job_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        job_id: Type.String({ format: 'uuid' }),
        step_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/approvals/waiting',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_view_token/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_public_view_token/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_search',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order_by: Type.Optional(Type.Union([Type.Literal('updated'), Type.Literal('name')])),
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        kinds: Type.Optional(Type.String()),
        show_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_without_main: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        paths: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        search_any_order: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        per_page: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/runnables/counts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        kinds: Type.Optional(Type.String()),
        include_without_main: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/flows/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        path_start: Type.Optional(Type.String()),
        path_exact: Type.Optional(Type.String()),
        show_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        starred_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_draft_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_deployment_msg: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        without_description: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dedicated_worker: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/history/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/flows/get_latest_version/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        match_path_start: Type.Optional(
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
    '/w/:workspace/flows/list_paths_linking_agent/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/v/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/history_update/v/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ deployment_msg: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        with_starred_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        get_draft: Type.Optional(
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
    '/w/:workspace/flows/deployment_status/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_triggers_count/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_tokens/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/toggle_workspace_error_handler/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', Type.Object({ muted: Type.Optional(Type.Boolean()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_ci_tests: Type.Optional(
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
    tbValidator(
      'json',
      Type.Intersect([
        OpenFlowWPathSchema,
        Type.Object({
          deployment_message: Type.Optional(Type.String()),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skip_ci_tests: Type.Optional(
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
    tbValidator(
      'json',
      Type.Intersect([
        EditFlowSchema,
        Type.Object({
          deployment_message: Type.Optional(Type.String()),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/archive/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', Type.Object({ archived: Type.Optional(Type.Boolean()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flows/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        keep_captures: Type.Optional(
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
    '/w/:workspace/flow_conversations/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        flow_path: Type.Optional(Type.String()),
        kind: Type.Optional(
          Type.Union([Type.Literal('test'), Type.Literal('deployed'), Type.Literal('all')]),
        ),
        mine: Type.Optional(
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
    '/w/:workspace/slack_agents/channels',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/available_channels',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/status',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/agent_channels/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/slack_agents/agent_channels/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        channel_id: Type.String(),
        channel_name: Type.String(),
        is_default: Type.Optional(
          Type.Boolean({
            description: 'whether the agent answers bot mentions in the channel that name no agent',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/slack_agents/agent_channels/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('query', Type.Object({ channel_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flow_conversations/update/:conversation_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Object({ title: Type.String({ description: "the chat's name" }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flow_conversations/delete/:conversation_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/:conversation_id/messages',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        after_seq: Type.Optional(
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
    '/w/:workspace/ai/complete',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        system: Type.String(),
        user: Type.String(),
        model: Type.Optional(AIProviderModelSchema),
        max_tokens: Type.Optional(Type.Integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_search',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        query: Type.String(),
        max_results: Type.Optional(Type.Integer({ minimum: 1, maximum: 10 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_fetch',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ url: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.String({ maxLength: 255 }),
        summary: Type.Optional(Type.String({ maxLength: 1000 })),
        scorers: Type.Optional(Type.Array(ScorerSchema, { maxItems: 20 })),
        cases: Type.Optional(
          Type.Array(NewEvalCaseSchema, {
            maxItems: 1000,
            description:
              'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
          }),
        ),
        summary: Type.Optional(
          Type.String({
            maxLength: 1000,
            description: 'Left out to keep the stored summary; sent as "" to clear it.',
          }),
        ),
        scorers: Type.Optional(
          Type.Array(ScorerSchema, {
            maxItems: 20,
            description:
              "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
          }),
        ),
        cases: Type.Optional(
          Type.Array(SaveEvalCaseSchema, {
            maxItems: 1000,
            description:
              'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/cases/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/ai_evals/subject_state',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/run_payload',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorer_defaults',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorers/recent',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        kind: Type.Optional(Type.Union([Type.Literal('script'), Type.Literal('agent')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/run',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ dataset: Type.String(), subject: EvalSubjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/collect',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/list_all',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ subject_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/results/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        baseline: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/path_autocomplete/list_paths',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force: Type.Optional(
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
    '/w/:workspace/raw_apps/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        path_start: Type.Optional(Type.String()),
        path_exact: Type.Optional(Type.String()),
        starred_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/shared_ui/get',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/version',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/w/:workspace/shared_ui',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ files: Type.Record(Type.String(), Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        days: Type.Optional(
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
              (value) => Number(value) <= 365,
              () => 'must be <= 365',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        group_by: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('user'), Type.Literal('model')]),
        ),
        scope: Type.Optional(Type.Union([Type.Literal('workspace'), Type.Literal('self')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ events: Type.Array(AITokenUsageEventSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        args: Type.Optional(
          Type.Any({ description: "the tool's arguments, as the model sent them" }),
        ),
        context: Type.Optional(
          Type.Object(
            {
              live_editors: Type.Optional(
                Type.Array(
                  Type.Object({
                    kind: Type.String(),
                    storage_path: Type.String(),
                    effective_path: Type.Optional(Type.String()),
                  }),
                ),
              ),
              cells: Type.Optional(
                Type.Array(
                  Type.Object({
                    kind: Type.String(),
                    storage_path: Type.String(),
                    value: Type.Any(),
                  }),
                ),
              ),
            },
            { description: 'browser-held state the tool reads' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/secret_request/open',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/sessions/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/pull',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Array(Type.String(), { maxItems: 20 }),
        resume: Type.Optional(AISessionBackupCursorSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/push',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        owner: Type.String({
          description:
            "the email the push was prepared for; refused with a 409 when it is not the caller's",
        }),
        sessions: Type.Optional(Type.Array(AISessionBackupPushSchema)),
        removed: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_artifacts/share',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        artifact_id: Type.String({ description: "the artifact's id in the author's session" }),
        name: Type.String(),
        kind: Type.Union([Type.Literal('md'), Type.Literal('html')]),
        version: Type.Integer({ minimum: 1 }),
        content: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/status',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ artifact_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/get/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_artifacts/delete/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/share',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        session_id: Type.String({ description: "the session's id in the author's browser" }),
        name: Type.String(),
        is_public: Type.Optional(
          Type.Boolean({
            description:
              'left as it is on an existing share when absent; a new share starts private',
          }),
        ),
        message_count: Type.Integer({ minimum: 0 }),
        snapshot: Type.Any(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/status',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/set_public/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Object({ is_public: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_u/shared_sessions/get/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/opened/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/delete/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_data/v/:secretWithExtension',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), secretWithExtension: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_search',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        path_start: Type.Optional(Type.String()),
        path_exact: Type.Optional(Type.String()),
        starred_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_draft_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        with_deployment_msg: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.String(),
        value: Type.Any(),
        summary: Type.String(),
        policy: PolicySchema,
        deployment_message: Type.Optional(Type.String()),
        custom_path: Type.Optional(Type.String()),
        preserve_on_behalf_of: Type.Optional(
          Type.Boolean({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        skip_draft_deletion: Type.Optional(
          Type.Boolean({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        app: Type.Optional(
          Type.Object({
            path: Type.String(),
            value: Type.Any(),
            summary: Type.String(),
            policy: Type.Object({
              triggerables: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
              triggerables_v2: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
              s3_inputs: Type.Optional(Type.Array(Type.Object({}))),
              allowed_s3_keys: Type.Optional(
                Type.Array(
                  Type.Object({
                    s3_path: Type.Optional(Type.String()),
                    resource: Type.Optional(Type.String()),
                  }),
                ),
              ),
              execution_mode: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('viewer'),
                    Type.Literal('publisher'),
                    Type.Literal('guest'),
                    Type.Literal('anonymous'),
                  ],
                  {
                    description:
                      "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                  },
                ),
              ),
              on_behalf_of: Type.Optional(
                Type.String({
                  description:
                    "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                }),
              ),
              on_behalf_of_email: Type.Optional(
                Type.String({
                  description:
                    'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                }),
              ),
              sandbox: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              frontend_sdk_scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                }),
              ),
            }),
            deployment_message: Type.Optional(Type.String()),
            custom_path: Type.Optional(Type.String()),
            preserve_on_behalf_of: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            labels: Type.Optional(Type.Array(Type.String())),
            skip_draft_deletion: Type.Optional(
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
        js: Type.Optional(Type.String()),
        css: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        with_starred_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        get_draft: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        raw_app: Type.Optional(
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
    '/w/:workspace/apps/preview_sdk_token',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.String({ description: 'App being edited; may not be deployed yet.' }),
        scopes: Type.Array(Type.String(), {
          description:
            "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/embed_token/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sdk_consent: Type.Optional(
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
    '/w/:workspace/apps/get/lite/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/history/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/apps/get_latest_version/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/history_update/a/:id/v/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({ deployment_msg: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/guest_entry/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_app/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/embed_token/:secret',
    tbValidator('param', Type.Object({ workspace: Type.String(), secret: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sdk_consent: Type.Optional(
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
    '/w/:workspace/apps_u/public_resource/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of_latest_version/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/v/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        value: Type.Optional(Type.Any()),
        policy: Type.Optional(PolicySchema),
        execution_mode: Type.Optional(
          Type.Union(
            [
              Type.Literal('viewer'),
              Type.Literal('publisher'),
              Type.Literal('guest'),
              Type.Literal('anonymous'),
            ],
            {
              description:
                "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
            },
          ),
        ),
        deployment_message: Type.Optional(Type.String()),
        custom_path: Type.Optional(Type.String()),
        preserve_on_behalf_of: Type.Optional(
          Type.Boolean({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        skip_draft_deletion: Type.Optional(
          Type.Boolean({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
        allow_kind_change: Type.Optional(
          Type.Boolean({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw_source',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.String(),
        summary: Type.String(),
        value: Type.Object(
          {
            files: Type.Record(Type.String(), Type.String()),
            runnables: Type.Optional(Type.Object({})),
            data: Type.Optional(Type.Object({})),
          },
          {
            description:
              "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
          },
        ),
        policy: PolicySchema,
        deployment_message: Type.Optional(Type.String()),
        custom_path: Type.Optional(Type.String()),
        preserve_on_behalf_of: Type.Optional(
          Type.Boolean({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        skip_draft_deletion: Type.Optional(
          Type.Boolean({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw_source/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        value: Type.Object(
          {
            files: Type.Record(Type.String(), Type.String()),
            runnables: Type.Optional(Type.Object({})),
            data: Type.Optional(Type.Object({})),
          },
          {
            description:
              "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
          },
        ),
        policy: Type.Optional(PolicySchema),
        deployment_message: Type.Optional(Type.String()),
        custom_path: Type.Optional(Type.String()),
        preserve_on_behalf_of: Type.Optional(
          Type.Boolean({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: Type.Optional(Type.Array(Type.String())),
        skip_draft_deletion: Type.Optional(
          Type.Boolean({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
        allow_kind_change: Type.Optional(
          Type.Boolean({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        app: Type.Optional(
          Type.Object({
            path: Type.Optional(Type.String()),
            summary: Type.Optional(Type.String()),
            value: Type.Optional(Type.Any()),
            policy: Type.Optional(
              Type.Object({
                triggerables: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                triggerables_v2: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                s3_inputs: Type.Optional(Type.Array(Type.Object({}))),
                allowed_s3_keys: Type.Optional(
                  Type.Array(
                    Type.Object({
                      s3_path: Type.Optional(Type.String()),
                      resource: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                execution_mode: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('viewer'),
                      Type.Literal('publisher'),
                      Type.Literal('guest'),
                      Type.Literal('anonymous'),
                    ],
                    {
                      description:
                        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                    },
                  ),
                ),
                on_behalf_of: Type.Optional(
                  Type.String({
                    description:
                      "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                  }),
                ),
                on_behalf_of_email: Type.Optional(
                  Type.String({
                    description:
                      'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                  }),
                ),
                sandbox: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                frontend_sdk_scopes: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                  }),
                ),
              }),
            ),
            deployment_message: Type.Optional(Type.String()),
            custom_path: Type.Optional(Type.String()),
            preserve_on_behalf_of: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            labels: Type.Optional(Type.Array(Type.String())),
            skip_draft_deletion: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            allow_kind_change: Type.Optional(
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
        js: Type.Optional(Type.String()),
        css: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/custom_path_exists/:custom_path',
    tbValidator('param', Type.Object({ workspace: Type.String(), custom_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/sign_s3_objects',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        s3_objects: Type.Array(S3ObjectSchema),
        expiry_secs: Type.Optional(
          Type.Integer({
            description:
              'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/execute_component/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        component: Type.String(),
        path: Type.Optional(Type.String()),
        version: Type.Optional(Type.Integer()),
        args: Type.Any(),
        raw_code: Type.Optional(
          Type.Object({
            content: Type.String(),
            language: Type.String(),
            path: Type.Optional(Type.String()),
            lock: Type.Optional(Type.String()),
            cache_ttl: Type.Optional(Type.Integer()),
            tag: Type.Optional(Type.String()),
            modules: Type.Optional(
              Type.Union([
                Type.Record(Type.String(), ScriptModuleSchema, {
                  description:
                    'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
        id: Type.Optional(Type.Integer()),
        force_viewer_static_fields: Type.Optional(Type.Object({})),
        force_viewer_one_of_fields: Type.Optional(Type.Object({})),
        force_viewer_allow_user_resources: Type.Optional(Type.Array(Type.String())),
        force_viewer_sensitive_inputs: Type.Optional(Type.Array(Type.String())),
        force_viewer_delete_after_secs: Type.Optional(Type.Integer()),
        run_query_params: Type.Optional(
          Type.Object({}, { description: 'Runnable query parameters' }),
        ),
        temp_script_refs: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description:
                'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
            }),
            Type.Null(),
          ]),
        ),
        on_behalf_of: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            }),
            Type.Null(),
          ]),
        ),
        viewer_data_access: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/upload_s3_file/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.Optional(Type.String()),
        file_extension: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        content_disposition: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps_u/delete_s3_file',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ delete_token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_metadata/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        storage: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_preview/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        file_size_in_bytes: Type.Optional(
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
        file_mime_type: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        read_bytes_from: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        read_bytes_length: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        storage: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_parquet_preview/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        offset: Type.Optional(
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
        sort_col: Type.Optional(Type.String()),
        sort_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_csv_preview/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        offset: Type.Optional(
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
        sort_col: Type.Optional(Type.String()),
        sort_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_table_count/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        storage: Type.Optional(Type.String()),
        sig: Type.Optional(Type.String()),
        exp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/f/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
        scheduled_in_secs: Type.Optional(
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
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/fv/:version',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
        scheduled_in_secs: Type.Optional(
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
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/batch_rerun_jobs',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        job_ids: Type.Array(Type.String()),
        script_options_by_path: Type.Record(
          Type.String(),
          Type.Object({
            input_transforms: Type.Optional(Type.Record(Type.String(), InputTransformSchema)),
            use_latest_version: Type.Optional(Type.Boolean()),
          }),
        ),
        flow_options_by_path: Type.Record(
          Type.String(),
          Type.Object({
            input_transforms: Type.Optional(Type.Record(Type.String(), InputTransformSchema)),
            use_latest_version: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/restart/f/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
        scheduled_in_secs: Type.Optional(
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
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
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
    tbValidator(
      'json',
      Type.Object({
        step_id: Type.String({
          description:
            'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
        }),
        branch_or_iteration_n: Type.Optional(
          Type.Integer({
            description:
              'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
          }),
        ),
        flow_version: Type.Optional(
          Type.Integer({
            description:
              'specific flow version to use for restart (optional, uses current version if not specified)',
          }),
        ),
        failed_only: Type.Optional(
          Type.Boolean({
            description:
              'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
          }),
        ),
        from_failed_step: Type.Optional(
          Type.Boolean({
            description:
              'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
          }),
        ),
        nested_path: Type.Optional(
          Type.Array(
            Type.Object({
              step_id: Type.String({ description: 'step id at this nesting level' }),
              branch_or_iteration_n: Type.Optional(
                Type.Integer({
                  description:
                    'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                }),
              ),
            }),
            {
              description:
                "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
        scheduled_in_secs: Type.Optional(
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
        skip_preprocessor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        tag: Type.Optional(Type.String()),
        cache_ttl: Type.Optional(Type.String()),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        retry: Type.Optional(Type.String()),
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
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
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        timeout: Type.Optional(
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
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/preview',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', PreviewInlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/h/:hash',
    tbValidator('param', Type.Object({ workspace: Type.String(), hash: Type.String() })),
    tbValidator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), job_id: Type.String(), entrypoint: Type.String() }),
    ),
    tbValidator('json', WorkflowTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        raw_scripts: Type.Array(RawScriptForDependenciesSchema),
        entrypoint: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies_async',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        raw_scripts: Type.Array(RawScriptForDependenciesSchema),
        entrypoint: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_dependencies_async',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ path: Type.String(), flow_value: FlowValueSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_test/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('query', Type.Object({ job_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    tbValidator(
      'json',
      Type.Object({
        args: Type.Optional(ScriptArgsSchema),
        steps: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Object({
              return_value: Type.Optional(
                Type.Any({ description: 'the step is skipped and returns this value' }),
              ),
              function: Type.Optional(
                Type.String({
                  description:
                    'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                }),
              ),
            }),
            {
              description:
                'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
            },
          ),
        ),
        caller_job_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview_flow',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_header: Type.Optional(Type.String()),
        invisible_to_owner: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_id: Type.Optional(Type.String({ format: 'uuid' })),
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/agent/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator(
      'json',
      Type.Object({
        user_message: Type.Optional(Type.String()),
        user_attachments: Type.Optional(Type.Array(Type.Any())),
        previous_messages: Type.Optional(
          Type.Array(Type.Any(), {
            description:
              "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview_flow',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        memory_id: Type.Optional(Type.String()),
        take_over: Type.Optional(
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
    tbValidator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dynamic_select',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', DynamicInputDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        worker: Type.Optional(Type.String()),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        trigger_path: Type.Optional(Type.String()),
        trigger_kind: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_for_before_now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_kinds: Type.Optional(Type.String()),
        suspended: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        args: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        allow_wildcards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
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
    '/w/:workspace/jobs/queue/count',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all_workspaces: Type.Optional(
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
    '/w/:workspace/jobs/oldest',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all_workspaces: Type.Optional(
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
    '/w/:workspace/jobs/completed/count',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count_jobs',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        completed_after_s_ago: Type.Optional(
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
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tags: Type.Optional(Type.String()),
        all_workspaces: Type.Optional(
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
    '/w/:workspace/jobs/list_filtered_uuids',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        worker: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before: Type.Optional(Type.String({ format: 'date-time' })),
        created_after: Type.Optional(Type.String({ format: 'date-time' })),
        completed_before: Type.Optional(Type.String({ format: 'date-time' })),
        completed_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
        created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_for_before_now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_kinds: Type.Optional(Type.String()),
        suspended: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        args: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        is_skipped: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_flow_step: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        has_null_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('success'),
            Type.Literal('failure'),
            Type.Literal('canceled'),
            Type.Literal('skipped'),
          ]),
        ),
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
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
    '/w/:workspace/jobs/queue/list_filtered_uuids',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_for_before_now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_kinds: Type.Optional(Type.String()),
        suspended: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        args: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        allow_wildcards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        concurrency_key: Type.Optional(Type.String()),
        has_null_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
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
    '/w/:workspace/jobs/queue/run_now/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/cancel_selection',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        force_cancel: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        all_workspaces: Type.Optional(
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
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/get_otel_traces/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        job_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        job_ids: Type.Optional(
          Type.Array(Type.String({ format: 'uuid' }), {
            description:
              'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        created_by: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        worker: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('success'),
            Type.Literal('failure'),
            Type.Literal('canceled'),
            Type.Literal('skipped'),
          ]),
        ),
        job_kinds: Type.Optional(Type.String()),
        args: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        allow_wildcards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag: Type.Optional(Type.String()),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        is_skipped: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_flow_step: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        has_null_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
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
    '/w/:workspace/jobs/completed/export',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/jobs/completed/import',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(ExportableCompletedJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/export',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/jobs/queue/import',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(ExportableQueuedJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/delete',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Array(Type.String({ format: 'uuid' }), { description: 'Array of job IDs to delete' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/recent_runs',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        failed_ids_kind: Type.Optional(
          Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('agent')]),
        ),
        failed_ids_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/hide',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/unhide',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        created_by: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        worker: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before: Type.Optional(Type.String({ format: 'date-time' })),
        created_after: Type.Optional(Type.String({ format: 'date-time' })),
        completed_before: Type.Optional(Type.String({ format: 'date-time' })),
        completed_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
        created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_for_before_now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        job_kinds: Type.Optional(Type.String()),
        suspended: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        args: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        allow_wildcards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        per_page: Type.Optional(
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
        trigger_kind: Type.Optional(Type.String()),
        is_skipped: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_flow_step: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        has_null_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('success'),
            Type.Literal('failure'),
            Type.Literal('canceled'),
            Type.Literal('skipped'),
          ]),
        ),
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludes_entrypoint_override: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        broad_filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        no_logs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        no_code: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        approval_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_root_job_id/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/worker_is_draining/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_logs/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        remove_ansi_warnings: Type.Optional(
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
    '/w/:workspace/jobs_u/get_flow_all_logs/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs_structured/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_results/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_result_len: Type.Optional(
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
        step: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_completed_logs_tail/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_args/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/get_started_at_by_ids',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        log_offset: Type.Optional(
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
        stream_offset: Type.Optional(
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
        get_progress: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        no_logs: Type.Optional(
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
    '/w/:workspace/jobs_u/getupdate_sse/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        log_offset: Type.Optional(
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
        stream_offset: Type.Optional(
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
        get_progress: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        only_result: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        no_logs: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fast: Type.Optional(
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
    '/w/:workspace/jobs_u/get_log_file/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_debug_info/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        suspended_job: Type.Optional(Type.String()),
        resume_id: Type.Optional(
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
        secret: Type.Optional(Type.String()),
        approver: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_shape/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('query', Type.Object({ json_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_maybe/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        get_started: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        wait_for_child: Type.Optional(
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
    '/w/:workspace/jobs_u/completed/get_timing/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/dispatch_events/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/asset_dispatch_edges',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path_start: Type.String(),
        created_after: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/delete/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/resolve',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        job_ids: Type.Array(Type.String({ format: 'uuid' }), { maxItems: 1000 }),
        note: Type.Optional(
          Type.String({
            maxLength: 2000,
            description:
              "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
          }),
        ),
        superseded_by: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/unresolve',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ job_ids: Type.Array(Type.String({ format: 'uuid' }), { maxItems: 1000 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Object({ reason: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel_persistent/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', Type.Object({ reason: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/force_cancel/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Object({ reason: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/position/:scheduled_for',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        scheduled_for: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/scheduled_for/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_signature/:id/:resume_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/resume_urls/:id/:resume_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        approver: Type.Optional(Type.String()),
        flow_level: Type.Optional(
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
    '/w/:workspace/jobs/wac_approval_urls/:id/:step_key',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        step_key: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/slack_approval/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        approver: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        slack_resource_path: Type.String(),
        channel_id: Type.String(),
        flow_step_id: Type.String(),
        default_args_json: Type.Optional(Type.String()),
        dynamic_enums_json: Type.Optional(Type.String()),
        resume_button_text: Type.Optional(Type.String()),
        cancel_button_text: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/teams_approval/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        approver: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        team_name: Type.String(),
        channel_name: Type.String(),
        flow_step_id: Type.String(),
        default_args_json: Type.Optional(Type.String()),
        dynamic_enums_json: Type.Optional(Type.String()),
        resume_button_text: Type.Optional(Type.String()),
        cancel_button_text: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/flow/resume_suspended/:job_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        payload: Type.Optional(
          Type.Any({
            description:
              "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
          }),
        ),
        approval_token: Type.Optional(
          Type.String({ description: 'approval token for unauthenticated access' }),
        ),
        approved: Type.Optional(
          Type.Boolean({
            description: 'whether to approve (true) or cancel (false) the job',
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/flow/approval_info/:job_id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        payload: Type.Optional(Type.String()),
        approver: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        key: Type.String(),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/resume/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Type.String({ format: 'uuid' }),
        resume_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ approver: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setenabled/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Boolean(),
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/schedules/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/schedules/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        args: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        broad_filter: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/schedules/list_with_jobs',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/schedules/setdefaulthandler',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        handler_type: Type.Union([
          Type.Literal('error'),
          Type.Literal('recovery'),
          Type.Literal('success'),
        ]),
        override_existing: Type.Boolean(),
        path: Type.Optional(Type.String()),
        extra_args: Type.Optional(Type.Object({})),
        number_of_occurence: Type.Optional(Type.Integer()),
        number_of_occurence_exact: Type.Optional(Type.Boolean()),
        workspace_handler_muted: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/generate',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/download',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create_many',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Array(NewHttpTriggerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/http_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/http_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/http_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/route_exists',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        route_path: Type.String(),
        http_method: HttpMethodSchema,
        trigger_path: Type.Optional(Type.String()),
        workspaced_route: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/websocket_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/websocket_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/websocket_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        url: Type.String(),
        url_runnable_args: Type.Optional(ScriptArgsSchema),
        can_return_message: Type.Boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/kafka_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/kafka_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/kafka_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ connection: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/reset_offsets/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/commit_offsets/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ topic: Type.String(), partition: Type.Integer(), offset: Type.Integer() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/nats_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/nats_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/nats_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ connection: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/sqs_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/sqs_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/sqs_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ connection: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/workspace_apps',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/exists',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator('json', WorkspaceOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator('json', Type.Object({ scopes: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/connections',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(
          Type.Union([
            Type.String({ description: 'The connection to share, or null to stop sharing' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/delete',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator('json', Type.Object({ code: Type.String(), state: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/create',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        service_name: NativeServiceNameSchema,
        external_id: Type.String(),
      }),
    ),
    tbValidator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/get/:external_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        service_name: NativeServiceNameSchema,
        external_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/:service_name/delete/:external_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        service_name: NativeServiceNameSchema,
        external_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        service_name: NativeServiceNameSchema,
        external_id: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ enabled: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/list',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/native_triggers/:service_name/exists/:external_id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        service_name: NativeServiceNameSchema,
        external_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/sync',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/nextcloud/events',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ connection_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/calendars',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ connection_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/files',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        connection_path: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        parent_id: Type.Optional(Type.String()),
        page_token: Type.Optional(Type.String()),
        shared_with_me: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/shared_drives',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ connection_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/github/repos',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ connection_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/mqtt_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/mqtt_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/mqtt_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ connection: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/amqp_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/amqp_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/amqp_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        amqp_resource_path: Type.String({
          description: 'Path to the AMQP resource containing broker connection configuration',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/gcp_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/gcp_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ connection: Type.Object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('query', Type.Object({ project_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ project_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/azure_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/azure_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', TestAzureConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/topics/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', AzureListTopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', AzureListSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/subscriptions/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', AzureDeleteSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/basic/topics/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/postgres/version/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create_template_script',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', TemplateScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get_template_script/:id',
    tbValidator('param', Type.Object({ workspace: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/slot/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/slot/create/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/slot/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/list/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/get/:publication/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
    ),
    tbValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
    ),
    tbValidator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/postgres_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/postgres_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/test',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ database: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', NewEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/update/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator('json', EditEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/email_triggers/delete/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/get/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        get_draft: Type.Optional(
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
    '/w/:workspace/email_triggers/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        path: Type.Optional(Type.String()),
        is_flow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path_start: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        include_draft_only: Type.Optional(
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
    '/w/:workspace/email_triggers/exists/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/local_part_exists',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        local_part: Type.String(),
        workspaced_local_part: Type.Optional(Type.Boolean()),
        trigger_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/setmode/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mode: TriggerModeSchema,
        force: Type.Optional(
          Type.Boolean({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/groups/listnames',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        only_member_of: Type.Optional(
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
    '/w/:workspace/groups/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ name: Type.String(), summary: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/update/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator('json', Type.Object({ summary: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/groups/delete/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/get/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/adduser/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator('json', Type.Object({ username: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/removeuser/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator('json', Type.Object({ username: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups_history/get/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/triggers_history/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        trigger_kind: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/folders/listnames',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        only_member_of: Type.Optional(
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
    '/w/:workspace/folders/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        display_name: Type.Optional(Type.String({ description: 'Defaults to the name.' })),
        summary: Type.Optional(Type.String()),
        owners: Type.Optional(Type.Array(Type.String())),
        extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
        default_permissioned_as: Type.Optional(FolderDefaultPermissionedAsSchema),
        labels: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/update/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        summary: Type.Optional(Type.String()),
        display_name: Type.Optional(Type.String()),
        owners: Type.Optional(Type.Array(Type.String())),
        extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
        default_permissioned_as: Type.Optional(FolderDefaultPermissionedAsSchema),
        labels: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/folders/delete/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/get/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/exists/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/getusage/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/addowner/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator('json', Type.Object({ owner: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/removeowner/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ owner: Type.String(), write: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders_history/get/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/access/get',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ principal: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/acls/get/:kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        path: Type.String(),
        kind: Type.Union([
          Type.Literal('script'),
          Type.Literal('group_'),
          Type.Literal('resource'),
          Type.Literal('schedule'),
          Type.Literal('variable'),
          Type.Literal('flow'),
          Type.Literal('folder'),
          Type.Literal('app'),
          Type.Literal('raw_app'),
          Type.Literal('http_trigger'),
          Type.Literal('websocket_trigger'),
          Type.Literal('kafka_trigger'),
          Type.Literal('nats_trigger'),
          Type.Literal('postgres_trigger'),
          Type.Literal('mqtt_trigger'),
          Type.Literal('amqp_trigger'),
          Type.Literal('gcp_trigger'),
          Type.Literal('azure_trigger'),
          Type.Literal('sqs_trigger'),
          Type.Literal('email_trigger'),
          Type.Literal('volume'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/add/:kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        path: Type.String(),
        kind: Type.Union([
          Type.Literal('script'),
          Type.Literal('group_'),
          Type.Literal('resource'),
          Type.Literal('schedule'),
          Type.Literal('variable'),
          Type.Literal('flow'),
          Type.Literal('folder'),
          Type.Literal('app'),
          Type.Literal('raw_app'),
          Type.Literal('http_trigger'),
          Type.Literal('websocket_trigger'),
          Type.Literal('kafka_trigger'),
          Type.Literal('nats_trigger'),
          Type.Literal('postgres_trigger'),
          Type.Literal('mqtt_trigger'),
          Type.Literal('amqp_trigger'),
          Type.Literal('gcp_trigger'),
          Type.Literal('azure_trigger'),
          Type.Literal('sqs_trigger'),
          Type.Literal('email_trigger'),
          Type.Literal('volume'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ owner: Type.String(), write: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/remove/:kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        path: Type.String(),
        kind: Type.Union([
          Type.Literal('script'),
          Type.Literal('group_'),
          Type.Literal('resource'),
          Type.Literal('schedule'),
          Type.Literal('variable'),
          Type.Literal('flow'),
          Type.Literal('folder'),
          Type.Literal('app'),
          Type.Literal('raw_app'),
          Type.Literal('http_trigger'),
          Type.Literal('websocket_trigger'),
          Type.Literal('kafka_trigger'),
          Type.Literal('nats_trigger'),
          Type.Literal('postgres_trigger'),
          Type.Literal('mqtt_trigger'),
          Type.Literal('amqp_trigger'),
          Type.Literal('gcp_trigger'),
          Type.Literal('azure_trigger'),
          Type.Literal('sqs_trigger'),
          Type.Literal('email_trigger'),
          Type.Literal('volume'),
        ]),
      }),
    ),
    tbValidator('json', Type.Object({ owner: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/set_config',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        trigger_kind: CaptureTriggerKindSchema,
        path: Type.String(),
        is_flow: Type.Boolean(),
        trigger_config: Type.Optional(Type.Object({})),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/get_configs/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/list/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        trigger_kind: Type.Optional(CaptureTriggerKindSchema),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/capture/move/:runnable_kind/:path',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
        path: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ new_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/capture/:id',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/star',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(Type.String()),
        favorite_kind: Type.Optional(
          Type.Union([
            Type.Literal('flow'),
            Type.Literal('app'),
            Type.Literal('script'),
            Type.Literal('raw_app'),
            Type.Literal('asset'),
            Type.Literal('agent'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/unstar',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        path: Type.Optional(Type.String()),
        favorite_kind: Type.Optional(
          Type.Union([
            Type.Literal('flow'),
            Type.Literal('app'),
            Type.Literal('script'),
            Type.Literal('raw_app'),
            Type.Literal('asset'),
            Type.Literal('agent'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/history',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runnable_id: Type.Optional(Type.String()),
        runnable_type: Type.Optional(RunnableTypeSchema),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        args: Type.Optional(Type.String()),
        include_preview: Type.Optional(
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
    '/w/:workspace/inputs/:jobOrInputId/args',
    tbValidator('param', Type.Object({ workspace: Type.String(), jobOrInputId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        input: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        allow_large: Type.Optional(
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
    '/w/:workspace/inputs/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runnable_id: Type.Optional(Type.String()),
        runnable_type: Type.Optional(RunnableTypeSchema),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
    '/w/:workspace/inputs/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runnable_id: Type.Optional(Type.String()),
        runnable_type: Type.Optional(RunnableTypeSchema),
      }),
    ),
    tbValidator('json', CreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/update',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', UpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/delete/:input',
    tbValidator('param', Type.Object({ workspace: Type.String(), input: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/duckdb_connection_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ s3_resource: Type.Optional(S3ResourceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/duckdb_connection_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/polars_connection_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ s3_resource: Type.Optional(S3ResourceSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/polars_connection_settings',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/s3_resource_info',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/v2/s3_proxy_bucket',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ storage: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/test_connection',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/storage_usage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(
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
    '/w/:workspace/job_helpers/list_stored_files',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        max_keys: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        marker: Type.Optional(Type.String()),
        prefix: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files_paged',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prefix: Type.Optional(Type.String()),
        max_keys: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        page_token: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_metadata',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_preview',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        file_size_in_bytes: Type.Optional(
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
        file_mime_type: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        read_bytes_from: Type.Optional(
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
        read_bytes_length: Type.Optional(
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
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_git_repo_files',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        max_keys: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        marker: Type.Optional(Type.String()),
        prefix: Type.Optional(
          Type.String({
            description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
          }),
        ),
        storage: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_preview',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String({
          description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        }),
        file_size_in_bytes: Type.Optional(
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
        file_mime_type: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        read_bytes_from: Type.Optional(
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
        read_bytes_length: Type.Optional(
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
        storage: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_metadata',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String({
          description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        }),
        storage: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/check_s3_folder_exists',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ file_key: Type.String(), marker_file: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_parquet_preview/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        sort_col: Type.Optional(Type.String()),
        sort_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_table_count/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_csv_preview/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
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
        sort_col: Type.Optional(Type.String()),
        sort_desc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_col: Type.Optional(Type.String()),
        search_term: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        csv_separator: Type.Optional(Type.String()),
        csv_has_header: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/job_helpers/delete_s3_file',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/move_s3_file',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        src_file_key: Type.String(),
        dest_file_key: Type.String(),
        storage: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_s3_file',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.Optional(Type.String()),
        file_extension: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        content_disposition: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.Optional(Type.String()),
        file_extension: Type.Optional(Type.String()),
        s3_resource_path: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        content_disposition: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_file',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        s3_resource_path: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String()),
        storage: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_parquet_file_as_csv',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        file_key: Type.String(),
        s3_resource_path: Type.Optional(Type.String()),
        resource_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/get/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        timeseries_max_datapoints: Type.Optional(Type.Integer()),
        from_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        to_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/set_progress/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        percent: Type.Optional(Type.Integer()),
        flow_job_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_metrics/get_progress/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/concurrency_groups/list_jobs',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        concurrency_key: Type.Optional(Type.String()),
        row_limit: Type.Optional(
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
        created_by: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        parent_job: Type.Optional(Type.String({ format: 'uuid' })),
        script_path_exact: Type.Optional(Type.String()),
        script_path_start: Type.Optional(Type.String()),
        schedule_path: Type.Optional(Type.String()),
        script_hash: Type.Optional(Type.String()),
        started_before: Type.Optional(Type.String({ format: 'date-time' })),
        started_after: Type.Optional(Type.String({ format: 'date-time' })),
        running: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_for_before_now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        completed_before: Type.Optional(Type.String({ format: 'date-time' })),
        completed_after: Type.Optional(Type.String({ format: 'date-time' })),
        created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
        created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
        job_kinds: Type.Optional(Type.String()),
        args: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        result: Type.Optional(Type.String()),
        allow_wildcards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        trigger_kind: Type.Optional(Type.String()),
        is_skipped: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_flow_step: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        has_null_parent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('success'),
            Type.Literal('failure'),
            Type.Literal('canceled'),
            Type.Literal('skipped'),
          ]),
        ),
        all_workspaces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_not_schedule: Type.Optional(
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
    '/w/:workspace/assets/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
        cursor_created_at: Type.Optional(Type.String({ format: 'date-time' })),
        cursor_id: Type.Optional(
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
        asset_path: Type.Optional(Type.String()),
        usage_path: Type.Optional(Type.String()),
        asset_kinds: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        columns: Type.Optional(Type.String()),
        broad_filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/assets/list_by_usages',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        usages: Type.Array(Type.Object({ path: Type.String(), kind: AssetUsageKindSchema })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list_favorites',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/graph',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        asset_kinds: Type.Optional(Type.String()),
        folder: Type.Optional(Type.String()),
        dbt_script_hash: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/column_lineage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        asset_path: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }),
        dbt_script_hash: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/macros',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/pipelines',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable_script/p/:path',
    tbValidator('param', Type.Object({ workspace: Type.String(), path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_graph/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        asset_kinds: Type.Optional(Type.String()),
        folder: Type.Optional(Type.String()),
        dbt_script_hash: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_column_lineage/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ asset_path: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_progress/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_assets/:id',
    tbValidator(
      'param',
      Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions_in_range',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        from: Type.String({ format: 'date' }),
        to: Type.String({ format: 'date' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/asset_schemas',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/list',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/storage',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/volumes/create',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/volumes/delete/:name',
    tbValidator('param', Type.Object({ workspace: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/publish_draft',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishDraftBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishScriptBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/apps',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishRawAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps/:id/recording',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts/:ask_id/recording',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        ask_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows/:flow_id/recording',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        flow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/pipeline_recording',
    tbValidator('param', Type.Object({ workspace: Type.String(), slug: HubProjectSlugSchema })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PipelineRecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resource_types',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishResourceTypeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resources',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishResourcesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/triggers',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishTriggersBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/migrations',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', PublishMigrationsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects/:slug/export',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        slug: Type.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        folder: Type.Optional(Type.String()),
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/w/:workspace/hub/projects/:slug/logo',
    tbValidator('param', Type.Object({ workspace: Type.String(), slug: HubProjectSlugSchema })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    tbValidator('json', ProjectLogoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/submit',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        slug: Type.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/withdraw',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        slug: Type.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/discard_update',
    tbValidator(
      'param',
      Type.Object({
        workspace: Type.String(),
        slug: Type.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
      }),
    ),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/project',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator('query', Type.Object({ folder: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
