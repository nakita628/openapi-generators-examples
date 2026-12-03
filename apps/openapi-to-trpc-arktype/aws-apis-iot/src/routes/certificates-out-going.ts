import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOutgoingCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesOutGoingRouter = t.router({
  getCertificatesOutGoing: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListOutgoingCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
