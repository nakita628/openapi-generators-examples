import { t, type UnwrapSchema } from 'elysia'
import {
  AccountMembershipSchema,
  AccountTypeSchema,
  AuditLogSchema,
  EnvVarSchema,
  EnvVarValueSchema,
} from '../../components/schemas'

export const AccountsModel = {
  getEnvVarsParams: t.Object({ account_id: t.String() }),
  getEnvVarsQuery: t.Object({
    context_name: t.Optional(
      t.UnionEnum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'], {
        default: undefined,
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['builds', 'functions', 'runtime', 'post-processing'], { default: undefined }),
    ),
    site_id: t.Optional(t.String()),
  }),
  getEnvVarsResponse200: t.Array(EnvVarSchema),
  createEnvVarsParams: t.Object({ account_id: t.String() }),
  createEnvVarsQuery: t.Object({ site_id: t.Optional(t.String()) }),
  createEnvVarsBody: t.Array(
    t.Object({
      key: t.Optional(
        t.String({
          description:
            'The existing or new name of the key, if you wish to rename it (case-sensitive)',
        }),
      ),
      scopes: t.Optional(
        t.Array(
          t.UnionEnum(['builds', 'functions', 'runtime', 'post-processing'], {
            default: undefined,
          }),
          {
            description:
              'The scopes that this environment variable is set to (Pro plans and above)',
          },
        ),
      ),
      values: t.Optional(t.Array(EnvVarValueSchema)),
      is_secret: t.Optional(
        t.Boolean({
          description:
            "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
        }),
      ),
    }),
  ),
  createEnvVarsResponse201: t.Array(EnvVarSchema),
  getEnvVarParams: t.Object({ account_id: t.String(), key: t.String() }),
  getEnvVarQuery: t.Object({ site_id: t.Optional(t.String()) }),
  updateEnvVarParams: t.Object({ account_id: t.String(), key: t.String() }),
  updateEnvVarQuery: t.Object({ site_id: t.Optional(t.String()) }),
  updateEnvVarBody: t.Object({
    key: t.Optional(
      t.String({
        description:
          'The existing or new name of the key, if you wish to rename it (case-sensitive)',
      }),
    ),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(['builds', 'functions', 'runtime', 'post-processing'], { default: undefined }),
        {
          description: 'The scopes that this environment variable is set to (Pro plans and above)',
        },
      ),
    ),
    values: t.Optional(t.Array(EnvVarValueSchema)),
    is_secret: t.Optional(
      t.Boolean({
        description:
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
      }),
    ),
  }),
  deleteEnvVarParams: t.Object({ account_id: t.String(), key: t.String() }),
  deleteEnvVarQuery: t.Object({ site_id: t.Optional(t.String()) }),
  setEnvVarValueParams: t.Object({ account_id: t.String(), key: t.String() }),
  setEnvVarValueQuery: t.Object({ site_id: t.Optional(t.String()) }),
  setEnvVarValueBody: t.Object({
    context: t.Optional(
      t.UnionEnum(
        ['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production', 'branch'],
        {
          description:
            'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
          default: undefined,
        },
      ),
    ),
    context_parameter: t.Optional(
      t.String({
        description:
          'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
      }),
    ),
    value: t.Optional(t.String({ description: "The environment variable's unencrypted value" })),
  }),
  deleteEnvVarValueParams: t.Object({ account_id: t.String(), id: t.String(), key: t.String() }),
  deleteEnvVarValueQuery: t.Object({ site_id: t.Optional(t.String()) }),
  listAccountTypesForUserResponse200: t.Array(AccountTypeSchema),
  listAccountsForUserResponse200: t.Array(AccountMembershipSchema),
  getAccountParams: t.Object({ account_id: t.String() }),
  updateAccountParams: t.Object({ account_id: t.String() }),
  cancelAccountParams: t.Object({ account_id: t.String() }),
  listAccountAuditEventsParams: t.Object({ account_id: t.String() }),
  listAccountAuditEventsQuery: t.Object({
    query: t.Optional(t.String()),
    log_type: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  listAccountAuditEventsResponse200: t.Array(AuditLogSchema),
  getAccountAIGatewayTokenParams: t.Object({ account_id: t.String() }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
