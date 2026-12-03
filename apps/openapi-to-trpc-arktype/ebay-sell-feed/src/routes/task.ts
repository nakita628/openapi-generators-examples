import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateTaskRequestSchema, TaskCollectionSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const taskRouter = t.router({
  getTask: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
        'schedule_id?': 'string',
      }),
    )
    .output(TaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTask: t.procedure
    .input(CreateTaskRequestSchema.describe('description not needed'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskId: t.procedure
    .input(type({ task_id: 'string' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskIdDownloadInputFile: t.procedure.input(type({ task_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTaskTaskIdDownloadResultFile: t.procedure.input(type({ task_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTaskTaskIdUploadFile: t.procedure
    .input(type({ task_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
