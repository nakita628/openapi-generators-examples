import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOfficeHoursScheduleRequestSchema,
  OfficeHoursExceptionListSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursScheduleListSchema,
  OfficeHoursScheduleSchema,
  OfficeHoursTimeIntervalSchema,
} from '../components'

const t = initTRPC.create()

export const officeHoursSchedulesRouter = t.router({
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(type({ office_hours_schedule_id: 'string', id: 'string' }))
    .output(OfficeHoursExceptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      type({
        office_hours_schedule_id: 'string',
        id: 'string',
        'exception_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
        ),
        'exception_type?': type("'closed' | 'custom_hours'").describe('The type of exception.'),
        'name?': type('string').describe('An optional name for the exception.'),
        'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
          .or('null')
          .describe(
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
          ),
        'recurring_annually?': type('boolean').describe(
          'Whether the exception repeats every year on the same date.',
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(type({ office_hours_schedule_id: 'string', id: 'string' }))
    .output(type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(type({ office_hours_schedule_id: 'string' }))
    .output(OfficeHoursExceptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(
      type({
        office_hours_schedule_id: 'string',
        exception_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
        ),
        exception_type: type("'closed' | 'custom_hours'").describe('The type of exception.'),
        'name?': type('string').describe('An optional name for the exception.'),
        'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
          .or('null')
          .describe(
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
          ),
        'recurring_annually?': type('boolean').describe(
          'Whether the exception repeats every year on the same date.',
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesId: t.procedure
    .input(type({ id: 'string' }))
    .output(OfficeHoursScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe(
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
        ),
        'time_zone_name?': type('string').describe(
          "The IANA time zone the schedule's hours are evaluated in.",
        ),
        'time_intervals?': type(OfficeHoursTimeIntervalSchema)
          .array()
          .describe(
            "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
          ),
      }),
    )
    .output(OfficeHoursScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedules: t.procedure.output(OfficeHoursScheduleListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOfficeHoursSchedules: t.procedure
    .input(CreateOfficeHoursScheduleRequestSchema)
    .output(OfficeHoursScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
