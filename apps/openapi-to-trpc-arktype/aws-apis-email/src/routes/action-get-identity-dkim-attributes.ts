import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityDkimAttributesRouter = t.router({
  getActionGetIdentityDkimAttributes: t.procedure
    .input(
      type({
        Identities: type(IdentitySchema).array(),
        Action: "'GetIdentityDkimAttributes'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityDkimAttributes: t.procedure
    .input(type({ Action: "'GetIdentityDkimAttributes'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
