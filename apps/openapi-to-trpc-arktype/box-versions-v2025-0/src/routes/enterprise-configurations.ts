import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnterpriseConfigurationSchema } from '../components'

const t = initTRPC.create()

export const enterpriseConfigurationsRouter = t.router({
  getEnterpriseConfigurationsEnterpriseId: t.procedure
    .input(type({ enterprise_id: 'string', categories: 'string[]' }))
    .output(EnterpriseConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
