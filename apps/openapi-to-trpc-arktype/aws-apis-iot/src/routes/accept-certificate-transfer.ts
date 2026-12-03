import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const acceptCertificateTransferRouter = t.router({
  patchAcceptCertificateTransferCertificateId: t.procedure
    .input(
      type({
        certificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        'setAsActive?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
