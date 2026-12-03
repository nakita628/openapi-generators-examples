import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisassociateWebsiteCertificateAuthorityResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteCertificateAuthorityRouter = t.router({
  postDisassociateWebsiteCertificateAuthority: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        WebsiteCaId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A unique identifier for the CA.'),
      }),
    )
    .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
