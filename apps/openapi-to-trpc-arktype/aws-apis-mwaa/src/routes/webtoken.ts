import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateWebLoginTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const webtokenRouter = t.router({
  postWebtokenName: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
      }),
    )
    .output(CreateWebLoginTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
