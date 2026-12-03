import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WatchResponseSchema } from '../components'

const t = initTRPC.create()

export const partialUpdateObjectsWithTransformationRouter = t.router({
  postPartialUpdateObjectsWithTransformation: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'createIfNotExists?': 'boolean',
        'waitForTasks?': 'boolean',
        'batchSize?': 'number.integer',
        'requestOptions?': type({}),
      }),
    )
    .output(type(WatchResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
