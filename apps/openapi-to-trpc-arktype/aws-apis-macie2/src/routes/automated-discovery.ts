import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetAutomatedDiscoveryConfigurationResponseSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automatedDiscoveryRouter = t.router({
  getAutomatedDiscoveryConfiguration: t.procedure
    .output(GetAutomatedDiscoveryConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomatedDiscoveryConfiguration: t.procedure
    .input(
      type({
        status: type("'ENABLED' | 'DISABLED'").describe(
          'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
        ),
      }),
    )
    .output(UpdateAutomatedDiscoveryConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
