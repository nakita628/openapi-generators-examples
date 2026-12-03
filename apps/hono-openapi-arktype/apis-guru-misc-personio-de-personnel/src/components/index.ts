import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AbsenceEntitlementSchema = type({
  label: 'string',
  value: type(
    type({
      'attributes?': type({ 'entitlement?': 'number', 'id?': 'number.integer', 'name?': 'string' }),
      'type?': "'TimeOffType'",
    }),
  ).array(),
}).configure({ ref: 'AbsenceEntitlement' })

export type AbsenceEntitlement = typeof AbsenceEntitlementSchema.infer

export const AbsencePeriodResponseSchema = type({}).configure({ ref: 'AbsencePeriodResponse' })

export type AbsencePeriodResponse = typeof AbsencePeriodResponseSchema.infer

export const ResponseSchema = type({ data: type({}), success: 'boolean' }).configure({
  ref: 'Response',
})

export type Response = typeof ResponseSchema.infer

export const AbsencePeriodsResponseSchema = type(ResponseSchema)
  .and(
    type({
      'data?': type({
        attributes: type(
          type({
            'certificate?': type({ 'status?': 'string' }),
            'created_at?': 'string',
            'days_count?': 'number',
            'employee?': type({
              'attributes?': type(
                type({
                  'email?': 'string',
                  'first_name?': 'string',
                  'id?': 'number.integer',
                  'last_name?': 'string',
                }),
              ).array(),
              'type?': 'string',
            }),
            'end_date?': 'string',
            'half_day_end?': 'number',
            'half_day_start?': 'number',
            'id?': 'number.integer',
            'start_date?': 'string',
            'status?': 'string',
            'time_off_type?': type({
              'attributes?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
              'type?': 'string',
            }),
          }),
        ).array(),
        type: 'string',
      }),
    }),
  )
  .configure({ ref: 'AbsencePeriodsResponse' })

export type AbsencePeriodsResponse = typeof AbsencePeriodsResponseSchema.infer

export const AttendancePeriodsResponseSchema = type(ResponseSchema)
  .and(
    type({
      'data?': type(
        type({
          attributes: type(
            type({
              break: 'number.integer',
              comment: 'string',
              date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              employee: 'number.integer',
              end_time: type('string').and(/^\d\d:\d\d$/),
              is_holiday: 'boolean',
              is_on_time_off: 'boolean',
              start_time: type('string').and(/^\d\d:\d\d$/),
            }),
          ).array(),
          id: 'number.integer',
          type: 'string',
        }),
      ).array(),
      'limit?': 'number.integer',
      'offset?': 'number.integer',
    }),
  )
  .configure({ ref: 'AttendancePeriodsResponse' })

export type AttendancePeriodsResponse = typeof AttendancePeriodsResponseSchema.infer

export const AttributeSchema = type({ label: 'string', value: type({}) }).configure({
  ref: 'Attribute',
})

export type Attribute = typeof AttributeSchema.infer

export const CostCentersSchema = AttributeSchema

export type CostCenters = typeof CostCentersSchema.infer

export const CreateTimeOffPeriodRequestSchema = type({
  'comment?': type('string').describe('Optional comment'),
  employee_id: type('number.integer').describe('Employee identifier'),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Absence end date as YYYY-MM-DD'),
  half_day_end: type('boolean').describe('Weather the end date is a half-day off'),
  half_day_start: type('boolean').describe('Weather the start date is a half-day off'),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Absence start date as YYYY-MM-DD'),
  time_off_type_id: type('number.integer').describe('Time-off type identifier'),
}).configure({ ref: 'CreateTimeOffPeriodRequest' })

export type CreateTimeOffPeriodRequest = typeof CreateTimeOffPeriodRequestSchema.infer

export const CreateTimeOffPeriodResponseSchema = type(ResponseSchema)
  .and(
    type({
      'data?': type({
        'attributes?': type({
          'certificate?': type({ 'status?': 'string' }),
          'created_at?': 'string',
          'days_count?': 'number',
          'employee?': type({
            'attributes?': type(
              type({
                'email?': 'string',
                'first_name?': 'string',
                'id?': 'number.integer',
                'last_name?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
          'end_date?': 'string',
          'half_day_end?': 'number',
          'half_day_start?': 'number',
          'id?': 'number.integer',
          'start_date?': 'string',
          'status?': 'string',
          'time_off_type?': type({
            'attributes?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
            'type?': 'string',
          }),
        }),
        'type?': type("'TimeOffPeriod'").describe('Time-off period resource name'),
      }),
    }),
  )
  .configure({ ref: 'CreateTimeOffPeriodResponse' })

export type CreateTimeOffPeriodResponse = typeof CreateTimeOffPeriodResponseSchema.infer

export const DepartmentSchema = AttributeSchema

export type Department = typeof DepartmentSchema.infer

export const DetailedErrorResponseSchema = type({
  error: type({
    'code?': 'number.integer',
    'detailed_message?': type(
      type({
        'break?': 'number.integer',
        'comment?': 'string',
        'date?': 'string',
        'employee?': 'number.integer',
        'end_time?': 'string',
        'error_msg?': 'string',
        'id?': 'number.integer',
        'start_time?': 'string',
        'success?': 'boolean',
      }),
    ).array(),
    'message?': 'string',
  }),
  success: 'boolean',
}).configure({ ref: 'DetailedErrorResponse' })

export type DetailedErrorResponse = typeof DetailedErrorResponseSchema.infer

export const HolidayCalendarSchema = AttributeSchema

export type HolidayCalendar = typeof HolidayCalendarSchema.infer

export const OfficeSchema = AttributeSchema

export type Office = typeof OfficeSchema.infer

export const WorkScheduleSchema = AttributeSchema

export type WorkSchedule = typeof WorkScheduleSchema.infer

export const EmployeeSchema = scope({
  AbsenceEntitlementSchema: AbsenceEntitlementSchema,
  AttributeSchema: AttributeSchema,
  CostCentersSchema: CostCentersSchema,
  DepartmentSchema: DepartmentSchema,
  HolidayCalendarSchema: HolidayCalendarSchema,
  OfficeSchema: OfficeSchema,
  WorkScheduleSchema: WorkScheduleSchema,
  SupervisorSchema: 'AttributeSchema',
  EmployeeSchema: {
    attributes: [
      {
        'absence_entitlement?': 'AbsenceEntitlementSchema',
        'contract_end_date?': 'AttributeSchema',
        'cost_centers?': 'CostCentersSchema',
        'created_at?': 'AttributeSchema',
        'department?': 'DepartmentSchema',
        'email?': 'AttributeSchema',
        'employment_type?': 'AttributeSchema',
        'first_name?': 'AttributeSchema',
        'fix_salary?': 'AttributeSchema',
        'gender?': 'AttributeSchema',
        'hire_date?': 'AttributeSchema',
        'holiday_calendar?': 'HolidayCalendarSchema',
        'hourly_salary?': 'AttributeSchema',
        'id?': 'AttributeSchema',
        'last_name?': 'AttributeSchema',
        'office?': 'OfficeSchema',
        'position?': 'AttributeSchema',
        'probation_period_end?': 'AttributeSchema',
        'status?': 'AttributeSchema',
        'supervisor?': 'SupervisorSchema',
        'termination_date?': 'AttributeSchema',
        'termination_reason?': 'AttributeSchema',
        'termination_type?': 'AttributeSchema',
        'vacation_day_balance?': 'AttributeSchema',
        'weekly_working_hours?': 'AttributeSchema',
        'work_schedule?': 'WorkScheduleSchema',
      },
      '[]',
    ],
    type: 'string',
  },
})
  .export()
  .EmployeeSchema.configure({ ref: 'Employee' })

export type Employee = typeof EmployeeSchema.infer

export const SupervisorSchema = scope({
  AbsenceEntitlementSchema: AbsenceEntitlementSchema,
  AttributeSchema: AttributeSchema,
  CostCentersSchema: CostCentersSchema,
  DepartmentSchema: DepartmentSchema,
  HolidayCalendarSchema: HolidayCalendarSchema,
  OfficeSchema: OfficeSchema,
  WorkScheduleSchema: WorkScheduleSchema,
  SupervisorSchema: 'AttributeSchema',
  EmployeeSchema: {
    attributes: [
      {
        'absence_entitlement?': 'AbsenceEntitlementSchema',
        'contract_end_date?': 'AttributeSchema',
        'cost_centers?': 'CostCentersSchema',
        'created_at?': 'AttributeSchema',
        'department?': 'DepartmentSchema',
        'email?': 'AttributeSchema',
        'employment_type?': 'AttributeSchema',
        'first_name?': 'AttributeSchema',
        'fix_salary?': 'AttributeSchema',
        'gender?': 'AttributeSchema',
        'hire_date?': 'AttributeSchema',
        'holiday_calendar?': 'HolidayCalendarSchema',
        'hourly_salary?': 'AttributeSchema',
        'id?': 'AttributeSchema',
        'last_name?': 'AttributeSchema',
        'office?': 'OfficeSchema',
        'position?': 'AttributeSchema',
        'probation_period_end?': 'AttributeSchema',
        'status?': 'AttributeSchema',
        'supervisor?': 'SupervisorSchema',
        'termination_date?': 'AttributeSchema',
        'termination_reason?': 'AttributeSchema',
        'termination_type?': 'AttributeSchema',
        'vacation_day_balance?': 'AttributeSchema',
        'weekly_working_hours?': 'AttributeSchema',
        'work_schedule?': 'WorkScheduleSchema',
      },
      '[]',
    ],
    type: 'string',
  },
})
  .export()
  .SupervisorSchema.configure({ ref: 'Supervisor' })

export type Supervisor = typeof SupervisorSchema.infer

export const EmployeeResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': EmployeeSchema }))
  .configure({ ref: 'EmployeeResponse' })

export type EmployeeResponse = typeof EmployeeResponseSchema.infer

export const EmployeesResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type(EmployeeSchema).array() }))
  .configure({ ref: 'EmployeesResponse' })

export type EmployeesResponse = typeof EmployeesResponseSchema.infer

export const ErrorResponseSchema = type({
  error: type({ 'code?': 'number.integer', 'message?': 'string' }),
  success: 'boolean',
}).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const NewAttendancePeriodRequestSchema = type({
  'attendances?': type(
    type({
      break: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Break in minutes',
      ),
      comment: type('string').describe('Optional comment'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Attendance date as YYYY-MM-DD'),
      employee: type('number.integer').describe('Employee identifier'),
      end_time: type('string')
        .and(/^\d\d:\d\d$/)
        .describe('End time as HH:MM'),
      start_time: type('string')
        .and(/^\d\d:\d\d$/)
        .describe('Start time as HH:MM'),
    }),
  ).array(),
}).configure({ ref: 'NewAttendancePeriodRequest' })

export type NewAttendancePeriodRequest = typeof NewAttendancePeriodRequestSchema.infer

export const NewAttendancePeriodResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ 'id?': 'number.integer[]', 'message?': 'string' }) }))
  .configure({ ref: 'NewAttendancePeriodResponse' })

export type NewAttendancePeriodResponse = typeof NewAttendancePeriodResponseSchema.infer

export const TimeOffTypeResourceSchema = type({
  'attributes?': type({ 'name?': 'string' }),
  'id?': type('number.integer').describe('identifier'),
  'type?': type("'TimeOffType'").describe('Time-off type resource name'),
}).configure({ ref: 'TimeOffTypeResource' })

export type TimeOffTypeResource = typeof TimeOffTypeResourceSchema.infer

export const UpdateAttendancePeriodRequestSchema = type({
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
}).configure({ ref: 'UpdateAttendancePeriodRequest' })

export type UpdateAttendancePeriodRequest = typeof UpdateAttendancePeriodRequestSchema.infer

export const AuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
