import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCertificatesByCAResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesByCaRouter = t.router({
  getCertificatesByCaCaCertificateId: t.procedure
    .input(
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListCertificatesByCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
