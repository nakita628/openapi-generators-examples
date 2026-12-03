import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReplaceAllObjectsResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsRouter = t.router({
  getReplaceAllObjects: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'batchSize?': 'number.integer',
        'scopes?': type(ScopeTypeSchema).array(),
      }),
    )
    .output(ReplaceAllObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
