import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCACertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const cacertificatesRouter = t.router({
  getCacertificates: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'isAscendingOrder?': 'boolean',
        'templateName?': type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(ListCACertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
