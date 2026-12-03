import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  RenewTokenResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2ClientsClientIdAccessTokenRenew: t.procedure
    .input(
      type({
        client_id: 'string',
        'access_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token you want to renew.'),
      }),
    )
    .output(RenewTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Revoke: t.procedure
    .input(RevokeTokenRequestSchema)
    .output(RevokeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Token: t.procedure
    .input(ObtainTokenRequestSchema)
    .output(ObtainTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
