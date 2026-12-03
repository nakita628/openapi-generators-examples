import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteObjectsRouter = t.router({
  postDeleteObjects: t.procedure
    .input(
      type({
        indexName: 'string',
        objectIDs: 'string[]',
        'waitForTasks?': 'boolean',
        'batchSize?': 'number.integer',
        'requestOptions?': type({}),
      }),
    )
    .output(type(BatchResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
