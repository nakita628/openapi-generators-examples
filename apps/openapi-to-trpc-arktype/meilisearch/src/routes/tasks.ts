import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllTasksSchema,
  KindSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'from?': 'number.integer >= 0',
        'reverse?': 'boolean',
        'batchUids?': 'number.integer >= 0',
        'uids?': 'number.integer >= 0[]',
        'canceledBy?': 'number.integer >= 0[]',
        'types?': 'string[]',
        'statuses?': type(StatusSchema).array(),
        'indexUids?': 'string[]',
        'afterEnqueuedAt?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterFinishedAt?': 'string',
        'beforeFinishedAt?': 'string',
      }),
    )
    .output(AllTasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      type({
        'uids?': 'number.integer >= 0[]',
        'batchUids?': 'number.integer >= 0[]',
        'canceledBy?': 'number.integer >= 0[]',
        'types?': type(KindSchema).array(),
        'statuses?': type(StatusSchema).array(),
        'indexUids?': 'string[]',
        'afterEnqueuedAt?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterFinishedAt?': 'string',
        'beforeFinishedAt?': 'string',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      type({
        'uids?': 'number.integer >= 0[]',
        'batchUids?': 'number.integer >= 0[]',
        'canceledBy?': 'number.integer >= 0[]',
        'types?': type(KindSchema).array(),
        'statuses?': type(StatusSchema).array(),
        'indexUids?': 'string[]',
        'afterEnqueuedAt?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterFinishedAt?': 'string',
        'beforeFinishedAt?': 'string',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskUid: t.procedure
    .input(type({ taskUid: 'string' }))
    .output(TaskViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
