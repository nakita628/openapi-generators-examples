import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotScheduleRouter = t.router({
  getActionCreateSnapshotSchedule: t.procedure
    .input(
      type({
        'ScheduleDefinitions?': type(type(StringSchema).and('unknown')).array(),
        'ScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduleDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'NextInvocations?': 'number.integer',
        Action: "'CreateSnapshotSchedule'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotSchedule: t.procedure
    .input(type({ Action: "'CreateSnapshotSchedule'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
