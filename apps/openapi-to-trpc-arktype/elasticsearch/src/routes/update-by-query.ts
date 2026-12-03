import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const updateByQueryRouter = t.router({
  postUpdateByQueryTaskIdRethrottle: t.procedure
    .input(type({ task_id: TypesIdSchema, requests_per_second: 'number' }))
    .output(
      type({
        nodes: type({ '[string]': GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
