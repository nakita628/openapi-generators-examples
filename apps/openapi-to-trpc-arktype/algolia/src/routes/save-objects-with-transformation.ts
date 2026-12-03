import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WatchResponseSchema } from '../components'

const t = initTRPC.create()

export const saveObjectsWithTransformationRouter = t.router({
  getSaveObjectsWithTransformation: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'waitForTasks?': 'boolean',
        'batchSize?': 'number.integer',
        'requestOptions?': type({}),
      }),
    )
    .output(type(WatchResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
