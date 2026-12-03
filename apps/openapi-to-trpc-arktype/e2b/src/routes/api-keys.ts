import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreatedTeamAPIKeySchema, NewTeamAPIKeySchema, TeamAPIKeySchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure.output(type(TeamAPIKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeys: t.procedure
    .input(NewTeamAPIKeySchema)
    .output(CreatedTeamAPIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure.input(type({ apiKeyID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyID: t.procedure
    .input(type({ apiKeyID: 'string', name: type('string').describe('New name for the API key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
