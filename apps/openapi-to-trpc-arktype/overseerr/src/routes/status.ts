import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      type({
        'version?': 'string',
        'commitTag?': 'string',
        'updateAvailable?': 'boolean',
        'commitsBehind?': 'number',
        'restartRequired?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusAppdata: t.procedure
    .output(type({ 'appData?': 'boolean', 'appDataPath?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
