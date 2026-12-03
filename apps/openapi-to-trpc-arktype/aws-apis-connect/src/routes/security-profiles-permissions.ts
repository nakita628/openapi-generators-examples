import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesPermissionsRouter = t.router({
  getSecurityProfilesPermissionsInstanceIdSecurityProfileId: t.procedure
    .input(
      type({
        SecurityProfileId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSecurityProfilePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
