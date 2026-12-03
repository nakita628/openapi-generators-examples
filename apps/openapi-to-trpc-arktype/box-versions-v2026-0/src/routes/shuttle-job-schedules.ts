import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobSchedulesSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleJobSchedulesRouter = t.router({
  getShuttleJobSchedules: t.procedure
    .input(
      type({
        job_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(ShuttleJobSchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobSchedules: t.procedure
    .input(ShuttleJobScheduleCreateRequestSchema)
    .output(ShuttleJobScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(type({ shuttle_job_schedule_id: 'string' }))
    .output(ShuttleJobScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(
      type({
        shuttle_job_schedule_id: 'string',
        'state?': type("'enabled' | 'paused'").describe('Whether the schedule is active.'),
        'run_mode?': type("'transfer' | 'simulation' | 'analysis'").describe(
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        ),
        'description?': type('string | null').describe(
          'An optional human-readable description of the schedule.',
        ),
        'trigger?': ShuttleJobScheduleTriggerSchema,
      }),
    )
    .output(ShuttleJobScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(type({ shuttle_job_schedule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
