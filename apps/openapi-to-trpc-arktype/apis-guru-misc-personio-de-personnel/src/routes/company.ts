import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendancePeriodsResponseSchema,
  CreateTimeOffPeriodRequestSchema,
  CreateTimeOffPeriodResponseSchema,
  EmployeeResponseSchema,
  EmployeesResponseSchema,
  NewAttendancePeriodRequestSchema,
  NewAttendancePeriodResponseSchema,
  ResponseSchema,
  TimeOffTypeResourceSchema,
} from '../components'

const t = initTRPC.create()

export const companyRouter = t.router({
  getCompanyAttendances: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_from?': 'string',
        'updated_to?': 'string',
        'employees?': 'number.integer[]',
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AttendancePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendances: t.procedure
    .input(NewAttendancePeriodRequestSchema)
    .output(NewAttendancePeriodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'break?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Break in minutes',
        ),
        'comment?': type('string').describe('Optional comment'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Attendance date as YYYY-MM-DD'),
        'end_time?': type('string')
          .and(/^\d\d:\d\d$/)
          .describe('End time as HH:MM'),
        'start_time?': type('string')
          .and(/^\d\d:\d\d$/)
          .describe('Start time as HH:MM'),
      }),
    )
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployees: t.procedure.output(EmployeesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCompanyEmployees: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyEmployeesEmployeeId: t.procedure
    .input(type({ employee_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeIdProfilePictureWidth: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffTypes: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'offset?': 'number.integer >= 0' }))
    .output(type({ 'data?': type(TimeOffTypeResourceSchema).array(), 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffs: t.procedure
    .input(
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_from?': 'string',
        'updated_to?': 'string',
        'employees?': 'number.integer[]',
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyTimeOffs: t.procedure
    .input(CreateTimeOffPeriodRequestSchema)
    .output(type({ 'data?': CreateTimeOffPeriodResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AbsencePeriodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyTimeOffsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
