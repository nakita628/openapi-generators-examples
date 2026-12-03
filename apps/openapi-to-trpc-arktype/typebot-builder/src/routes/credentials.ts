import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsGoogleSheetsConsentUrl: t.procedure
    .input(
      type({
        'redirectUrl?': 'string',
        workspaceId: 'string',
        'typebotId?': 'string',
        'blockId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsGoogleSheetsCallback: t.procedure
    .input(type({ code: 'string', state: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
