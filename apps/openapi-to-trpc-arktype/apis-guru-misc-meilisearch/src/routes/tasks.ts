import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks0: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTasksCancel: t.procedure
    .input(
      type({
        'uids?': 'string',
        'indexUids?': 'string',
        'types?': 'string',
        'statuses?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterEnqueuedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeFinishedAt?': 'string',
        'afterFinishedAt?': 'string',
        'canceledBy?': 'string',
        'limit?': 'string',
        'from?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
