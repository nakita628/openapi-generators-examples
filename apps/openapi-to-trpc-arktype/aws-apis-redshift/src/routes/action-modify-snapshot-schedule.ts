import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotScheduleRouter = t.router({
  getActionModifySnapshotSchedule: t.procedure
    .input(
      type({
        ScheduleIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ScheduleDefinitions: type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifySnapshotSchedule'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotSchedule: t.procedure
    .input(type({ Action: "'ModifySnapshotSchedule'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
