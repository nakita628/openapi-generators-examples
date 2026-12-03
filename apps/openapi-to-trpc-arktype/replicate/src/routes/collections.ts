import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SchemasCollectionResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.output(SchemasPaginatedCollectionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionSlug: t.procedure
    .input(type({ collection_slug: 'string' }))
    .output(SchemasCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
