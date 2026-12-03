import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEntityResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeEntityCatalogEntityIdRouter = t.router({
  getDescribeEntityCatalogEntityId: t.procedure
    .input(
      type({
        catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        entityId: type('string')
          .and(/^[\w\-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeEntityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
