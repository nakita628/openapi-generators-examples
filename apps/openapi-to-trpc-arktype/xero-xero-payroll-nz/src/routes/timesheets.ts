import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
} from '../components'

const t = initTRPC.create()

export const TimesheetsRouter = t.router({
  getTimesheets: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'filter?': 'string',
        'status?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'sort?': 'string',
      }),
    )
    .output(TimesheetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(TimesheetSchema)
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(type({ TimesheetID: 'string.uuid' }))
    .output(TimesheetObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetID: t.procedure
    .input(type({ TimesheetID: 'string.uuid' }))
    .output(TimesheetLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDLines: t.procedure
    .input(
      type({
        TimesheetID: 'string.uuid',
        'timesheetLineID?': type('string.uuid').describe(
          'The Xero identifier for a Timesheet Line',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        earningsRateID: type('string.uuid').describe(
          'The Xero identifier for the Earnings Rate that the Timesheet is for',
        ),
        'trackingItemID?': type('string.uuid').describe(
          'The Xero identifier for the Tracking Item that the Timesheet is for',
        ),
        numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
      }),
    )
    .output(TimesheetLineObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDApprove: t.procedure
    .input(type({ TimesheetID: 'string.uuid' }))
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDRevertToDraft: t.procedure
    .input(type({ TimesheetID: 'string.uuid' }))
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(
      type({
        TimesheetID: 'string.uuid',
        TimesheetLineID: 'string.uuid',
        'timesheetLineID?': type('string.uuid').describe(
          'The Xero identifier for a Timesheet Line',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
        earningsRateID: type('string.uuid').describe(
          'The Xero identifier for the Earnings Rate that the Timesheet is for',
        ),
        'trackingItemID?': type('string.uuid').describe(
          'The Xero identifier for the Tracking Item that the Timesheet is for',
        ),
        numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
      }),
    )
    .output(TimesheetLineObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' }))
    .output(TimesheetLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
