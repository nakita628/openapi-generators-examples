import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EcSchema } from '../components'

const t = initTRPC.create()

export const ecRouter = t.router({
  getEc: t.procedure
    .input(
      type({
        password: 'string',
        'outputFormat?': 'string',
        'penalty?': 'number',
        'reqId?': 'string',
      }),
    )
    .output(EcSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
