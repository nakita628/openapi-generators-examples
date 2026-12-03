import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsUpdateRouter = t.router({
  postStarsUpdate: t.procedure
    .input(type({ id: 'string.uuid', index: 'string' }))
    .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
