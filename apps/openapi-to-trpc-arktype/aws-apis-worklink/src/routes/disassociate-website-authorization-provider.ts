import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisassociateWebsiteAuthorizationProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteAuthorizationProviderRouter = t.router({
  postDisassociateWebsiteAuthorizationProvider: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        AuthorizationProviderId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A unique identifier for the authorization provider.'),
      }),
    )
    .output(DisassociateWebsiteAuthorizationProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
