import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const collectionsDocumentsRouter = t.router({
  postCollectionsDocuments: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
    .output(type({ 'data?': type(NavigationNodeSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
