import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceDependencySchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      type({
        name: 'string',
        version: type('string').describe("The Connect server's version"),
        'dependencies?': type(ServiceDependencySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
