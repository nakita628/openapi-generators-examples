import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityNotificationAttributesRouter = t.router({
  getActionGetIdentityNotificationAttributes: t.procedure
    .input(
      type({
        Identities: type(IdentitySchema).array(),
        Action: "'GetIdentityNotificationAttributes'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityNotificationAttributes: t.procedure
    .input(type({ Action: "'GetIdentityNotificationAttributes'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
