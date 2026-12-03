import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateProjectOptionSchema,
  CreateRepoOptionSchema,
  DeleteEmailOptionSchema,
  EmailSchema,
  GPGKeySchema,
  HookSchema,
  IssueSchema,
  OAuth2ApplicationSchema,
  OrganizationSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  RepositorySchema,
  StateTypeSchema,
  StopWatchSchema,
  TeamSchema,
  TrackedTimeSchema,
  UpdateUserAvatarOptionSchema,
  UserSchema,
  UserSettingsOptionsSchema,
  UserSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserActionsJobs: t.procedure
    .input(
      type({
        'status?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'sort?': 'string',
        'order?': 'string',
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsRunners: t.procedure
    .input(type({ 'disabled?': 'boolean' }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string' }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string', disabled: 'boolean' }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsRuns: t.procedure
    .input(
      type({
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
  putUserActionsSecretsSecretname: t.procedure
    .input(
      type({
        secretname: 'string',
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsSecretsSecretname: t.procedure
    .input(type({ secretname: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsVariables: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(ActionVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserActionsVariablesVariablename: t.procedure
    .input(type({ variablename: 'string' }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserActionsVariablesVariablename: t.procedure
    .input(
      type({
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
  postUserActionsVariablesVariablename: t.procedure
    .input(
      type({
        variablename: 'string',
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserActionsVariablesVariablename: t.procedure
    .input(type({ variablename: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApplicationsOauth2: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(OAuth2ApplicationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApplicationsOauth2: t.procedure
    .input(CreateOAuth2ApplicationOptionsSchema)
    .output(OAuth2ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApplicationsOauth2Id: t.procedure
    .input(
      type({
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
    .output(OAuth2ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserApplicationsOauth2Id: t.procedure
    .input(
      type({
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
  patchUserApplicationsOauth2Id: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'confidential_client?': type('boolean').describe('Whether the client is confidential'),
        'name?': type('string').describe('The name of the OAuth2 application'),
        'redirect_uris?': type('string[]').describe('The list of allowed redirect URIs'),
        'skip_secondary_authorization?': type('boolean').describe(
          'Whether to skip secondary authorization',
        ),
      }),
    )
    .output(OAuth2ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAvatar: t.procedure.input(UpdateUserAvatarOptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserBlocks: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserBlocksUsername: t.procedure.input(type({ username: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserBlocksUsername: t.procedure
    .input(type({ username: 'string', 'note?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserBlocksUsername: t.procedure.input(type({ username: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.output(type(EmailSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserEmails: t.procedure
    .input(CreateEmailOptionSchema)
    .output(type(EmailSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEmails: t.procedure.input(DeleteEmailOptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserFollowers: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowing: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowingUsername: t.procedure.input(type({ username: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserFollowingUsername: t.procedure.input(type({ username: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserFollowingUsername: t.procedure.input(type({ username: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserGpgKeyToken: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserGpgKeyVerify: t.procedure.output(GPGKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserGpgKeys: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(GPGKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGpgKeys: t.procedure
    .input(CreateGPGKeyOptionSchema)
    .output(GPGKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGpgKeysId: t.procedure
    .input(
      type({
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
    .output(GPGKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserGpgKeysId: t.procedure
    .input(
      type({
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
  getUserHooks: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(HookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHooks: t.procedure
    .input(CreateHookOptionSchema)
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHooksId: t.procedure
    .input(
      type({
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
  deleteUserHooksId: t.procedure
    .input(
      type({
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
  patchUserHooksId: t.procedure
    .input(
      type({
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
  getUserKeys: t.procedure
    .input(
      type({ 'fingerprint?': 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }),
    )
    .output(type(PublicKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserKeys: t.procedure
    .input(CreateKeyOptionSchema)
    .output(PublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserKeysId: t.procedure
    .input(
      type({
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
    .output(PublicKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserKeysId: t.procedure
    .input(
      type({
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
  getUserOrgs: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjects: t.procedure
    .input(
      type({
        'state?': "'open' | 'closed' | 'all'",
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(ProjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProjects: t.procedure
    .input(CreateProjectOptionSchema)
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProjectsId: t.procedure
    .input(
      type({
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
  deleteUserProjectsId: t.procedure
    .input(
      type({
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
  patchUserProjectsId: t.procedure
    .input(
      type({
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
  getUserProjectsIdColumns: t.procedure
    .input(
      type({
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
  postUserProjectsIdColumns: t.procedure
    .input(
      type({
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
  postUserProjectsIdColumnsMove: t.procedure
    .input(
      type({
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
  getUserProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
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
  deleteUserProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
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
  patchUserProjectsIdColumnsColumnId: t.procedure
    .input(
      type({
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
  postUserProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      type({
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
  getUserProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      type({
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
  postUserProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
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
  deleteUserProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      type({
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
  postUserProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      type({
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
  getUserProjectsIdWorkflows: t.procedure
    .input(
      type({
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
  postUserProjectsIdWorkflows: t.procedure
    .input(
      type({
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
  getUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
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
  deleteUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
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
  patchUserProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      type({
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
  getUserRepos: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRepos: t.procedure
    .input(CreateRepoOptionSchema)
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettings: t.procedure.output(UserSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserSettings: t.procedure
    .input(UserSettingsOptionsSchema)
    .output(UserSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStarred: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStarredOwnerRepo: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserStarredOwnerRepo: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserStarredOwnerRepo: t.procedure
    .input(type({ owner: 'string', repo: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserStopwatches: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(StopWatchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSubscriptions: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTeams: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTimes: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TrackedTimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
