import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityMailFromDomainAttributesRouter = t.router({
  getActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(
      type({
        Identities: type(IdentitySchema).array(),
        Action: "'GetIdentityMailFromDomainAttributes'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityMailFromDomainAttributes: t.procedure
    .input(type({ Action: "'GetIdentityMailFromDomainAttributes'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
