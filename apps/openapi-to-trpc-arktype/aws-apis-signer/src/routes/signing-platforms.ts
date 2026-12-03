import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

const t = initTRPC.create()

export const signingPlatformsRouter = t.router({
  getSigningPlatformsPlatformId: t.procedure
    .input(type({ platformId: 'string' }))
    .output(GetSigningPlatformResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningPlatforms: t.procedure
    .input(
      type({
        'category?': 'string',
        'partner?': 'string',
        'target?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'nextToken?': 'string',
      }),
    )
    .output(ListSigningPlatformsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
