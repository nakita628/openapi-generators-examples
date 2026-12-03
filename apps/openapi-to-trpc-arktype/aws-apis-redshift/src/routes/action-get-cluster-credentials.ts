import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetClusterCredentialsRouter = t.router({
  getActionGetClusterCredentials: t.procedure
    .input(
      type({
        DbUser: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DbName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DurationSeconds?': 'number.integer',
        'AutoCreate?': 'boolean',
        'DbGroups?': type(type(StringSchema).and('unknown')).array(),
        Action: "'GetClusterCredentials'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetClusterCredentials: t.procedure
    .input(type({ Action: "'GetClusterCredentials'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
