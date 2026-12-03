import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

const t = initTRPC.create()

export const appsURouter = t.router({
  getAppsUGuestEntryByCustomPathCustomPath: t.procedure
    .input(type({ custom_path: 'string' }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUPublicAppByCustomPathCustomPath: t.procedure
    .input(type({ custom_path: 'string' }))
    .output(type(AppWithLastVersionSchema).and(type({ 'workspace_id?': 'string' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUEmbedTokenByCustomPathCustomPath: t.procedure
    .input(type({ custom_path: 'string', 'sdk_consent?': 'boolean' }))
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
