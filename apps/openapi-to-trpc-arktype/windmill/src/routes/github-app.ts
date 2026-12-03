import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GithubInstallationsSchema } from '../components'

const t = initTRPC.create()

export const githubAppRouter = t.router({
  getGithubAppConnectedRepositories: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(GithubInstallationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesConfig: t.procedure
    .output(
      type({
        base_url: 'string',
        app_slug: 'string',
        client_id: 'string',
        'app_owner?': 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesDiscover: t.procedure
    .output(
      type(
        type({
          installation_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          account_id: type('string').describe(
            "GitHub login of the installation's account (org or user)",
          ),
          assigned_workspaces: type(
            type({ workspace_id: 'string', provisioned_by_admin: 'boolean' }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubAppGhesAssign: t.procedure
    .input(
      type({
        workspace_id: 'string',
        installation_id: type('bigint | number.integer')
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
  deleteGithubAppGhesAssignWorkspaceIdInstallationId: t.procedure
    .input(
      type({
        workspace_id: 'string',
        installation_id: type('bigint | number.integer')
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
})
