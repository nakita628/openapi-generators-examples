import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .output(
      type({
        configurations: type(
          ConfigurationSchema.describe('Resource object representing configuration'),
        )
          .array()
          .describe('Resource object representing configuration\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
