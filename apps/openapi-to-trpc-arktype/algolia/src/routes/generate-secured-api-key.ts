import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecuredApiKeyRestrictionsSchema } from '../components'

const t = initTRPC.create()

export const generateSecuredApiKeyRouter = t.router({
  getGenerateSecuredApiKey: t.procedure
    .input(type({ parentApiKey: 'string', restrictions: SecuredApiKeyRestrictionsSchema }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
