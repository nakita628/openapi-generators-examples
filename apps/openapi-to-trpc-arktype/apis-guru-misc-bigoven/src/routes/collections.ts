import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(type({ 'test?': 'string' }))
    .output(type(BigOvenModelAPI2CollectionInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
