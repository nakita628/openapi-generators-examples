import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const saveObjectsRouter = t.router({
  getSaveObjects: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'waitForTasks?': 'boolean',
        'batchSize?': 'number.integer',
        'requestOptions?': type({}),
      }),
    )
    .output(type(BatchResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
