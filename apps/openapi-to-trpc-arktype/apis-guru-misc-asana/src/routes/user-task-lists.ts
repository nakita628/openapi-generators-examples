import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../components'

const t = initTRPC.create()

export const userTaskListsRouter = t.router({
  getUserTaskListsUserTaskListGid: t.procedure
    .input(
      type({ user_task_list_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': UserTaskListCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTaskListsUserTaskListGidTasks: t.procedure
    .input(
      type({
        'completed_since?': 'string',
        user_task_list_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(TaskCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
