import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSecurityProfilesForTargetResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesForTargetSecurityProfileTargetArnRouter = t.router({
  getSecurityProfilesForTargetSecurityProfileTargetArn: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'recursive?': 'boolean',
        securityProfileTargetArn: 'string',
      }),
    )
    .output(ListSecurityProfilesForTargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
