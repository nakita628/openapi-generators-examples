import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendanceCreateRequestSchema,
  AttendancePeriodsResponseSchema,
  DeletedAbsenceResponseSchema,
  DeletedAttendanceResponseSchema,
  DocumentCategoriesResponseSchema,
  DocumentUploadSuccessResponseSchema,
  EmployeeAbsenceBalanceSchema,
  EmployeeCreatedResponseSchema,
  EmployeeResponseSchema,
  EmployeeUpdatedResponseSchema,
  EmployeesResponseSchema,
  HourlyAbsencePeriodResponseSchema,
  HourlyAbsencePeriodsResponseSchema,
  NewAttendancePeriodResponseSchema,
  ProjectSchema,
  PublicListColumnsResponseSchema,
  PublicListReportsResponseSchema,
  PublicReportResponseSchema,
  TimeOffTypeResourceSchema,
  UpdatedAttendanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const companyRouter = t.router({
  getCompanyEmployees: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
        'email?': 'string',
        'attributes[]?': 'string[]',
        'updated_since?': 'string',
      }),
    )
    .output(EmployeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyEmployees: t.procedure
    .input(
      type({
        'employee?': type({
          email: type('string').describe(
            'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
          ),
          first_name: 'string',
          last_name: 'string',
          'preferred_name?': 'string',
          'gender?': 'string',
          'position?': 'string',
          'subcompany?': type('string').describe(
            'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'department?': type('string').describe(
            'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'office?': type('string').describe(
            'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'hire_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
            .and(/^\d{4}-\d{2}-\d{2}$/)
            .describe(
              'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
            ),
          'weekly_working_hours?': 'number',
          'status?': type('string').describe(
            'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
          ),
          'supervisor_id?': type('number').describe(
            'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
          ),
          'custom_attributes?': type({
            'dynamic_{{ field uid }}?': type('string').describe(
              'Dynamic field, represented by unique id.',
            ),
          }),
        }),
      }),
    )
    .output(EmployeeCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeId: t.procedure
    .input(type({ employee_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyEmployeesEmployeeId: t.procedure
    .input(
      type({
        employee_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'employee?': type({
          'first_name?': 'string',
          'last_name?': 'string',
          'preferred_name?': 'string',
          'gender?': 'string',
          'position?': 'string',
          'subcompany?': type('string').describe(
            'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'department?': type('string').describe(
            'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'office?': type('string').describe(
            'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          ),
          'hire_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
            .and(/^\d{4}-\d{2}-\d{2}$/)
            .describe(
              'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
            ),
          'weekly_working_hours?': 'number',
          'status?': type('string').describe('Status of the employee.'),
          'supervisor_id?': type('number').describe(
            "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
          ),
          'custom_attributes?': type({
            'dynamic_{{ field uid }}?': type('string').describe(
              'Dynamic field, represented by unique id.',
            ),
          }),
        }),
      }),
    )
    .output(EmployeeUpdatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeIdAbsencesBalance: t.procedure
    .input(type({ employee_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EmployeeAbsenceBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesCustomAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyEmployeesAttributes: t.procedure.query(() => {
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
        'includePending?': 'boolean',
        'employees[]?': 'number.integer[]',
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AttendancePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendances: t.procedure
    .input(AttendanceCreateRequestSchema)
    .output(NewAttendancePeriodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'skip_approval?': 'boolean',
      }),
    )
    .output(DeletedAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_time?': type('string')
          .and(/^\d\d:\d\d$/)
          .describe('Format: hh:mm'),
        'end_time?': type(type('string').and(/^\d\d:\d\d$/))
          .or('null')
          .describe('Format: hh:mm'),
        'break?': 'number.integer >= 0',
        'comment?': 'string | null',
        'project_id?': 'number.integer | null',
        'skip_approval?': type('boolean').describe(
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
        ),
      }),
    )
    .output(UpdatedAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAttendancesProjects: t.procedure
    .output(type({ 'success?': 'boolean', 'data?': type(ProjectSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendancesProjects: t.procedure
    .input(type({ name: 'string', 'active?': 'boolean' }))
    .output(type({ 'success?': 'boolean', 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesProjectsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesProjectsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'active?': type('boolean').describe('Marks the availability of the project'),
      }),
    )
    .output(type({ 'success?': 'boolean', 'data?': ProjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffTypes: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1', 'offset?': 'number.integer >= 0' }))
    .output(type({ 'success?': 'boolean', 'data?': type(TimeOffTypeResourceSchema).array() }))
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
        'updated_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'employees[]?': 'number.integer[]',
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyTimeOffs: t.procedure
    .output(type({ 'data?': AbsencePeriodResponseSchema }))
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
    .output(DeletedAbsenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAbsencePeriods: t.procedure
    .input(
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'employees[]?': 'number.integer[]',
        'absence_types[]?': 'string[]',
        'absence_periods[]?': 'string[]',
        'limit?': 'number.integer >= 1',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(HourlyAbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAbsencePeriods: t.procedure
    .output(type({ 'data?': HourlyAbsencePeriodResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAbsencePeriodsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DeletedAbsenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyDocumentCategories: t.procedure.output(DocumentCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCompanyDocuments: t.procedure.output(DocumentUploadSuccessResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyCustomReportsReports: t.procedure
    .input(type({ 'report_ids?': 'string[]', 'status?': 'string' }))
    .output(PublicListReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsReportsReportId: t.procedure
    .input(
      type({
        report_id: 'string',
        'locale?': 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(PublicReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsColumns: t.procedure
    .input(type({ 'columns?': 'string[]', 'locale?': 'string', 'report_id?': 'string' }))
    .output(PublicListColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
