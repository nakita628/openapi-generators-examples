import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2IdpNameLogin: t.procedure
    .input(
      type({
        idp_name: type('string')
          .and(/[a-z0-9_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'returnUrl?': 'string | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2IdpNameLogin: t.procedure
    .input(
      type({
        idp_name: type('string')
          .and(/[a-z0-9_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'returnUrl?': 'string | null',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2IdpNameTokens: t.procedure
    .input(
      type({
        idp_name: type('string')
          .and(/[a-z0-9_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        state: 'string',
        'code?': 'string | null',
        'error?': 'string | null',
        'error_description?': 'string | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
