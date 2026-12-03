import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TasksTypesGroupBySchema,
  TasksTypesTaskInfoSchema,
  TasksTypesTaskListResponseBaseSchema,
  TypesDurationSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesNodeIdsSchema,
  TypesTaskIdSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksCancel: t.procedure
    .input(
      type({
        'actions?': 'string | string[]',
        'nodes?': 'string[]',
        'parent_task_id?': 'string',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      type({
        task_id: TypesTaskIdSchema,
        'actions?': 'string | string[]',
        'nodes?': 'string[]',
        'parent_task_id?': 'string',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      type({
        task_id: TypesIdSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(
      type({
        completed: 'boolean',
        task: TasksTypesTaskInfoSchema,
        'response?': type({}),
        'error?': TypesErrorCauseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      type({
        'actions?': 'string | string[]',
        'detailed?': 'boolean',
        'group_by?': TasksTypesGroupBySchema,
        'nodes?': TypesNodeIdsSchema,
        'parent_task_id?': TypesIdSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
