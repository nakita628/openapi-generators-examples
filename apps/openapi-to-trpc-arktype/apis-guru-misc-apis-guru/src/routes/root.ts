import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getProviderJson: t.procedure
    .input(
      type({
        provider: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(APIsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderServicesJson: t.procedure
    .input(
      type({
        provider: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(
      type({
        'data?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
