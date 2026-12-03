import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchReplyUnitSchema, RequestDefinitionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postListenPathTykBatch: t.procedure
    .input(
      type({
        listen_path: 'string',
        'requests?': type(type(RequestDefinitionSchema).array()).or('null'),
        'suppress_parallel_execution?': 'boolean',
      }),
    )
    .output(type(BatchReplyUnitSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
