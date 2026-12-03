import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountMembershipSchema,
  AccountSetupSchema,
  AccountTypeSchema,
  AiGatewayTokenSchema,
  AuditLogSchema,
  EnvVarSchema,
  EnvVarValueSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdEnv: t.procedure
    .input(
      type({
        account_id: 'string',
        'context_name?':
          "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
        'scope?': "'builds' | 'functions' | 'runtime' | 'post-processing'",
        'site_id?': 'string',
      }),
    )
    .output(type(EnvVarSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdEnv: t.procedure
    .input(
      type({
        account_id: 'string',
        'site_id?': 'string',
        body: type(
          type({
            'key?': type('string').describe(
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
            ),
            'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
              .array()
              .describe(
                'The scopes that this environment variable is set to (Pro plans and above)',
              ),
            'values?': type(EnvVarValueSchema).array(),
            'is_secret?': type('boolean').describe(
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
            ),
          }),
        ).array(),
      }),
    )
    .output(type(EnvVarSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdEnvKey: t.procedure
    .input(type({ account_id: 'string', key: 'string', 'site_id?': 'string' }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountIdEnvKey: t.procedure
    .input(
      type({
        account_id: 'string',
        key: 'string',
        'site_id?': 'string',
        'scopes?': type("'builds' | 'functions' | 'runtime' | 'post-processing'")
          .array()
          .describe('The scopes that this environment variable is set to (Pro plans and above)'),
        'values?': type(EnvVarValueSchema).array(),
        'is_secret?': type('boolean').describe(
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
        ),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKey: t.procedure
    .input(type({ account_id: 'string', key: 'string', 'site_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountIdEnvKey: t.procedure
    .input(
      type({
        account_id: 'string',
        key: 'string',
        'site_id?': 'string',
        'context?': type(
          "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production' | 'branch'",
        ).describe(
          'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
        ),
        'context_parameter?': type('string').describe(
          'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
        ),
        'value?': type('string').describe("The environment variable's unencrypted value"),
      }),
    )
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountIdEnvKeyValueId: t.procedure
    .input(type({ account_id: 'string', id: 'string', key: 'string', 'site_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsTypes: t.procedure.output(type(AccountTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccounts: t.procedure.output(type(AccountMembershipSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccounts: t.procedure
    .input(AccountSetupSchema)
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AccountMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      type({
        account_id: 'string',
        'name?': 'string',
        'slug?': 'string',
        'type_id?': 'string',
        'extra_seats_block?': 'number.integer',
        'billing_name?': 'string',
        'billing_email?': 'string',
        'billing_details?': 'string',
      }),
    )
    .output(AccountMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure.input(type({ account_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountIdAudit: t.procedure
    .input(
      type({
        account_id: 'string',
        'query?': 'string',
        'log_type?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(AuditLogSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdAiGatewayToken: t.procedure
    .input(type({ account_id: 'string' }))
    .output(AiGatewayTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
