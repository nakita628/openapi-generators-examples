import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TasksTypesTaskListResponseBaseSchema, TypesTaskIdSchema } from '../components'

const t = initTRPC.create()

export const deleteByQueryRouter = t.router({
  postDeleteByQueryTaskIdRethrottle: t.procedure
    .input(type({ task_id: TypesTaskIdSchema, requests_per_second: 'number' }))
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
