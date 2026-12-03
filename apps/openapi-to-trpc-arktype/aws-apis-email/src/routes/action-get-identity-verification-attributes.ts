import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityVerificationAttributesRouter = t.router({
  getActionGetIdentityVerificationAttributes: t.procedure
    .input(
      type({
        Identities: type(IdentitySchema).array(),
        Action: "'GetIdentityVerificationAttributes'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityVerificationAttributes: t.procedure
    .input(type({ Action: "'GetIdentityVerificationAttributes'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
