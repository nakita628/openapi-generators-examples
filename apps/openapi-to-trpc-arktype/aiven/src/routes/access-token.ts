import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessTokenRouter = t.router({
  getAccessToken: t.procedure.output(AccessTokenListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccessToken: t.procedure
    .input(AccessTokenCreateRequestBodySchema)
    .output(AccessTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccessTokenTokenPrefix: t.procedure
    .input(
      type({
        token_prefix: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Name / description of an access token'),
      }),
    )
    .output(AccessTokenUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessTokenTokenPrefix: t.procedure
    .input(type({ token_prefix: 'string' }))
    .output(AccessTokenRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
