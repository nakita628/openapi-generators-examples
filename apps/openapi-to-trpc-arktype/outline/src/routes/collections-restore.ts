import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsRestoreRouter = t.router({
  postCollectionsRestore: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
