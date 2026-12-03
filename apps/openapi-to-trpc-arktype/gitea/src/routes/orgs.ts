import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  ActivitySchema,
  CreateHookOptionConfigSchema,
  CreateOrgOptionSchema,
  HookSchema,
  IssueSchema,
  LabelSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  SecretSchema,
  StateTypeSchema,
  TeamSchema,
  TeamVisibilitySchema,
  UserSchema,
  VisibilityStringSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(CreateOrgOptionSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrg: t.procedure
    .input(type({ org: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrg: t.procedure.input(type({ org: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrg: t.procedure
    .input(
      type({
        org: 'string',
        'description?': type('string').describe('The description of the organization'),
        'email?': type('string').describe(
          'The email address of the organization; use empty string to clear',
        ),
        'full_name?': type('string').describe('The full display name of the organization'),
        'location?': type('string').describe('The location of the organization'),
        'repo_admin_change_team_access?': type('boolean').describe(
          'Whether repository administrators can change team access',
        ),
        'visibility?': VisibilityStringSchema.describe(
          'possible values are `public`, `limited` or `private`',
        ),
        'website?': type('string').describe('The website URL of the organization'),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsJobs: t.procedure
    .input(
      type({
        org: 'string',
        'status?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunners: t.procedure
    .input(type({ org: 'string', 'disabled?': 'boolean' }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsRunnersRegistrationToken: t.procedure
    .input(type({ org: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(type({ org: 'string', runner_id: 'string' }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(type({ org: 'string', runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgActionsRunnersRunnerId: t.procedure
    .input(type({ org: 'string', runner_id: 'string', disabled: 'boolean' }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsRuns: t.procedure
    .input(
      type({
        org: 'string',
        'event?': 'string',
        'branch?': 'string',
        'status?': 'string',
        'actor?': 'string',
        'head_sha?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsSecrets: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(SecretSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsSecretsSecretname: t.procedure
    .input(
      type({
        org: 'string',
        secretname: 'string',
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsSecretsSecretname: t.procedure
    .input(type({ org: 'string', secretname: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariables: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(ActionVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActionsVariablesVariablename: t.procedure
    .input(type({ org: 'string', variablename: 'string' }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      type({
        org: 'string',
        variablename: 'string',
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgActionsVariablesVariablename: t.procedure
    .input(
      type({
        org: 'string',
        variablename: 'string',
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgActionsVariablesVariablename: t.procedure
    .input(type({ org: 'string', variablename: 'string' }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgActivitiesFeeds: t.procedure
    .input(
      type({
        org: 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgAvatar: t.procedure
    .input(
      type({ org: 'string', 'image?': type('string').describe('image must be base64 encoded') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgAvatar: t.procedure.input(type({ org: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgBlocks: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgBlocksUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgBlocksUsername: t.procedure
    .input(type({ org: 'string', username: 'string', 'note?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgBlocksUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooks: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(HookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgHooks: t.procedure
    .input(
      type({
        org: 'string',
        'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook',
        ),
        config: CreateHookOptionConfigSchema,
        'events?': type('string[]').describe('List of events that will trigger this webhook'),
        'name?': type('string').describe('Optional human-readable name for the webhook'),
        type: type(
          "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
        ).describe('The type of the webhook to create'),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgHooksId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgHooksId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgHooksId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabels: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(LabelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgLabels: t.procedure
    .input(
      type({
        org: 'string',
        color: 'string',
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': 'boolean',
        'is_archived?': 'boolean',
        name: type('string').describe('Name is the display name for the new label'),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgLabelsId: t.procedure
    .input(type({ org: 'string', id: 'string' }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgLabelsId: t.procedure.input(type({ org: 'string', id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrgLabelsId: t.procedure
    .input(
      type({
        org: 'string',
        id: 'string',
        'color?': 'string',
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': 'boolean',
        'is_archived?': 'boolean',
        'name?': type('string').describe('Name is the new display name for the label'),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembers: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgMembersUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgMembersUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjects: t.procedure
    .input(
      type({
        org: 'string',
        'state?': "'open' | 'closed' | 'all'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjects: t.procedure
    .input(
      type({
        org: 'string',
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': 'string',
        'template_type?': type('string').describe(
          'Template type: "none", "basic_kanban" or "bug_triage"',
        ),
        title: 'string',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': 'string',
        'state?': StateTypeSchema,
        'title?': 'string',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumns: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectColumnSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumns: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        title: 'string',
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsMove: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Every column ID of the project, in the desired left-to-right order'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Position of the column within the project, between -128 and 127'),
        'title?': 'string',
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(IssueSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Target column to move the issue into'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectWorkflowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgProjectsIdWorkflows: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean').describe('defaults to true'),
        event: 'string',
        'filters?': ProjectWorkflowFiltersSchema,
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
        org: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': 'boolean',
        'filters?': ProjectWorkflowFiltersSchema,
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembers: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgPublicMembersUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgsOrgPublicMembersUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgPublicMembersUsername: t.procedure
    .input(type({ org: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRename: t.procedure
    .input(
      type({
        org: 'string',
        new_name: type('string').describe(
          'New username for this org. This name cannot be in use yet by any other user.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgRepos: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgRepos: t.procedure
    .input(
      type({
        org: 'string',
        'auto_init?': type('boolean').describe(
          'Whether the repository should be auto-initialized?',
        ),
        'default_branch?': type('string').describe(
          'DefaultBranch of the repository (used when initializes and in template)',
        ),
        'description?': type('string').describe('Description of the repository to create'),
        'gitignores?': type('string').describe('Gitignores to use'),
        'issue_labels?': type('string').describe('Label-Set to use'),
        'license?': type('string').describe('License to use'),
        name: type('string').describe('Name of the repository to create'),
        'object_format_name?': ObjectFormatNameSchema.describe(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'readme?': type('string').describe('Readme of the repository to create'),
        'template?': type('boolean').describe('Whether the repository is template'),
        'trust_model?': type(
          "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
        ).describe('TrustModel of the repository'),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgRepos: t.procedure.input(type({ org: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsOrgTeams: t.procedure
    .input(type({ org: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgTeams: t.procedure
    .input(
      type({
        org: 'string',
        'can_create_org_repo?': type('boolean').describe(
          'Whether the team can create repositories in the organization',
        ),
        'description?': type('string').describe('The description of the team'),
        'includes_all_repositories?': type('boolean').describe(
          'Whether the team has access to all repositories in the organization',
        ),
        name: 'string',
        'permission?': RepoWritePermissionSchema.describe(
          'All units have this permission (read/write/admin)',
        ),
        'units?': type('string[]').describe(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        'units_map?': type({ '[string]': 'string' }),
        'visibility?': TeamVisibilitySchema.describe(
          'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgTeamsSearch: t.procedure
    .input(
      type({
        org: 'string',
        'q?': 'string',
        'include_desc?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type({ 'data?': type(TeamSchema).array(), 'ok?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
