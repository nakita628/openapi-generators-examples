import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetSecurityTokenServicePreferencesRouter = t.router({
  getActionSetSecurityTokenServicePreferences: t.procedure
    .input(
      type({
        GlobalEndpointTokenVersion: "'v1Token' | 'v2Token'",
        Action: "'SetSecurityTokenServicePreferences'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSecurityTokenServicePreferences: t.procedure
    .input(type({ Action: "'SetSecurityTokenServicePreferences'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
