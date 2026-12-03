import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const partialUpdateObjectsRouter = t.router({
  postPartialUpdateObjects: t.procedure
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
    .output(type(BatchResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
