import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReplaceAllObjectsWithTransformationResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsWithTransformationRouter = t.router({
  getReplaceAllObjectsWithTransformation: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'batchSize?': 'number.integer',
        'scopes?': type(ScopeTypeSchema).array(),
      }),
    )
    .output(ReplaceAllObjectsWithTransformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
