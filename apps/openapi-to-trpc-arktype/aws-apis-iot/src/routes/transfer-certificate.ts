import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransferCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const transferCertificateRouter = t.router({
  patchTransferCertificateCertificateIdTargetAwsAccount: t.procedure
    .input(
      type({
        certificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        targetAwsAccount: type('string')
          .and(/[0-9]+/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'transferMessage?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The transfer message.'),
      }),
    )
    .output(TransferCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
