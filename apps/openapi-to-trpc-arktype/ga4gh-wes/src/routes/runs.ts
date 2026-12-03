import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RunIdSchema,
  RunListResponseSchema,
  RunLogSchema,
  RunStatusSchema,
  TaskListResponseSchema,
  TaskLogSchema,
} from '../components'

const t = initTRPC.create()

export const runsRouter = t.router({
  getRuns: t.procedure
    .input(
      type({
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_token?': 'string',
      }),
    )
    .output(RunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuns: t.procedure.output(RunIdSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunsRunId: t.procedure
    .input(type({ run_id: 'string' }))
    .output(RunLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdStatus: t.procedure
    .input(type({ run_id: 'string' }))
    .output(RunStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasks: t.procedure
    .input(
      type({
        run_id: 'string',
        'page_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_token?': 'string',
      }),
    )
    .output(TaskListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasksTaskId: t.procedure
    .input(type({ run_id: 'string', task_id: 'string' }))
    .output(TaskLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunsRunIdCancel: t.procedure
    .input(type({ run_id: 'string' }))
    .output(RunIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
