import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      type({
        'name_prefix?': 'string',
        'state?': TesStateSchema,
        'tag_key?': 'string[]',
        'tag_value?': 'string[]',
        'page_size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page_token?': 'string',
        'view?': "'MINIMAL' | 'BASIC' | 'FULL'",
      }),
    )
    .output(TesListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(TesTaskSchema)
    .output(TesCreateTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(type({ id: 'string', 'view?': "'MINIMAL' | 'BASIC' | 'FULL'" }))
    .output(TesTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(type({ id: 'string' }))
    .output(TesCancelTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
