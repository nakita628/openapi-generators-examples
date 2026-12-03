import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunsResponseSchema,
  BadgeSchema,
  CreateHookOptionSchema,
  CreateUserOptionSchema,
  CronSchema,
  EmailSchema,
  HookSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PackageSchema,
  PublicKeySchema,
  RepositorySchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminActionsJobs: t.procedure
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
  getAdminActionsRunners: t.procedure
    .input(type({ 'disabled?': 'boolean' }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminActionsRunnersRegistrationToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string' }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminActionsRunnersRunnerId: t.procedure
    .input(type({ runner_id: 'string', disabled: 'boolean' }))
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsRuns: t.procedure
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
  getAdminActionsVariables: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(ActionVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminActionsVariablesVariablename: t.procedure
    .input(type({ variablename: 'string' }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminActionsVariablesVariablename: t.procedure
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
  postAdminActionsVariablesVariablename: t.procedure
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
  deleteAdminActionsVariablesVariablename: t.procedure
    .input(type({ variablename: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCron: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(CronSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCronTask: t.procedure.input(type({ task: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminEmails: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(EmailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminEmailsSearch: t.procedure
    .input(type({ 'q?': 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(EmailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooks: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'type?': "'system' | 'default' | 'all'",
      }),
    )
    .output(type(HookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminHooks: t.procedure
    .input(CreateHookOptionSchema)
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminHooksId: t.procedure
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
  deleteAdminHooksId: t.procedure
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
  patchAdminHooksId: t.procedure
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
  getAdminOrgs: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminPackages: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'type?': type.enumerated(
          'alpine',
          'arch',
          'cargo',
          'chef',
          'composer',
          'conan',
          'conda',
          'container',
          'cran',
          'debian',
          'generic',
          'go',
          'helm',
          'maven',
          'npm',
          'nuget',
          'pub',
          'pypi',
          'rpm',
          'rubygems',
          'swift',
          'terraform',
          'terraform-module',
          'vagrant',
        ),
        'q?': 'string',
      }),
    )
    .output(type(PackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      type({
        'source_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'login_name?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'sort?': 'string',
        'order?': 'string',
        'q?': 'string',
        'visibility?': 'string',
        'is_active?': 'boolean',
        'is_admin?': 'boolean',
        'is_restricted?': 'boolean',
        'is_2fa_enabled?': 'boolean',
        'is_prohibit_login?': 'boolean',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(CreateUserOptionSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsername: t.procedure
    .input(type({ username: 'string', 'purge?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminUsersUsername: t.procedure
    .input(
      type({
        username: 'string',
        'active?': type('boolean').describe('Whether the user account is active'),
        'admin?': type('boolean').describe('Whether the user has administrator privileges'),
        'allow_create_organization?': type('boolean').describe(
          'Whether the user can create organizations',
        ),
        'allow_git_hook?': type('boolean').describe('Whether the user can use Git hooks'),
        'allow_import_local?': type('boolean').describe(
          'Whether the user can import local repositories',
        ),
        'description?': type('string').describe("The user's personal description or bio"),
        'email?': type('string.email').describe('The email address of the user'),
        'full_name?': type('string').describe('The full display name of the user'),
        'location?': type('string').describe("The user's location or address"),
        'login_name?': type('string').describe(
          'identifier of the user, provided by the external authenticator (if configured)',
        ),
        'max_repo_creation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of repositories the user can create'),
        'must_change_password?': type('boolean').describe(
          'Whether the user must change password on next login',
        ),
        'password?': type('string').describe('The plain text password for the user'),
        'prohibit_login?': type('boolean').describe(
          'Whether the user is prohibited from logging in',
        ),
        'restricted?': type('boolean').describe(
          'Whether the user has restricted access privileges',
        ),
        source_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The authentication source ID to associate with the user'),
        'type?': UserTypeStringSchema.describe('The user type'),
        'visibility?': VisibilityStringSchema.describe(
          'User visibility level: public, limited, or private',
        ),
        'website?': type('string').describe("The user's personal website URL"),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUsernameBadges: t.procedure
    .input(type({ username: 'string' }))
    .output(type(BadgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameBadges: t.procedure
    .input(type({ username: 'string', 'badge_slugs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameBadges: t.procedure
    .input(type({ username: 'string', 'badge_slugs?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameKeys: t.procedure
    .input(
      type({
        username: 'string',
        key: type('string').describe('An armored SSH key to add'),
        'read_only?': type('boolean').describe(
          'Describe if the key has only read access or read/write',
        ),
        title: type('string').describe('Title of the key to add'),
      }),
    )
    .output(PublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUsernameKeysId: t.procedure
    .input(
      type({
        username: 'string',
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
  postAdminUsersUsernameOrgs: t.procedure
    .input(
      type({
        username: 'string',
        'description?': type('string').describe('The description of the organization'),
        'email?': type('string').describe('The email address of the organization'),
        'full_name?': type('string').describe('The full display name of the organization'),
        'location?': type('string').describe('The location of the organization'),
        'repo_admin_change_team_access?': type('boolean').describe(
          'Whether repository administrators can change team access',
        ),
        'visibility?': VisibilityStringSchema.describe(
          'possible values are `public` (default), `limited` or `private`',
        ),
        'website?': type('string').describe('The website URL of the organization'),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameRename: t.procedure
    .input(
      type({
        username: 'string',
        new_username: type('string').describe(
          'New username for this user. This name cannot be in use yet by any other user.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersUsernameRepos: t.procedure
    .input(
      type({
        username: 'string',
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
})
