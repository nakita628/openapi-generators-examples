import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthGrants: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListOAuthGrantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthGrantsOauthGrantId: t.procedure
    .input(type({ oauth_grant_id: 'string' }))
    .output(RevokeOAuthGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
