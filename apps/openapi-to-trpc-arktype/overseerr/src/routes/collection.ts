import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionSchema } from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionCollectionId: t.procedure
    .input(type({ collectionId: 'number', 'language?': 'string' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
