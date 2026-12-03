import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      type({
        'isHidden?': type('boolean | null').describe(
          'Optional filter tasks that are hidden, or not.',
        ),
        'isEnabled?': type('boolean | null').describe(
          'Optional filter tasks that are enabled, or not.',
        ),
      }),
    )
    .output(type(TaskInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(type({ taskId: type('string').describe('Task Id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(type({ taskId: type('string').describe('Task Id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(type({ taskId: type('string').describe('Task Id.') }))
    .output(TaskInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(
      type({
        taskId: type('string').describe('Task Id.'),
        body: type(TaskTriggerInfoSchema).array().describe('Triggers.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
