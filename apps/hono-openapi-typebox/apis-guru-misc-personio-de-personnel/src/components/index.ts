import { Type, type Static } from 'typebox'

export const AbsenceEntitlementSchema = Type.Object(
  {
    label: Type.String(),
    value: Type.Array(
      Type.Object({
        attributes: Type.Optional(
          Type.Object({
            entitlement: Type.Optional(Type.Number()),
            id: Type.Optional(Type.Integer()),
            name: Type.Optional(Type.String()),
          }),
        ),
        type: Type.Optional(Type.Literal('TimeOffType')),
      }),
    ),
  },
  { ref: 'AbsenceEntitlement' },
)

export type AbsenceEntitlement = Static<typeof AbsenceEntitlementSchema>

export const AbsencePeriodResponseSchema = Type.Object({}, { ref: 'AbsencePeriodResponse' })

export type AbsencePeriodResponse = Static<typeof AbsencePeriodResponseSchema>

export const ResponseSchema = Type.Object(
  { data: Type.Object({}), success: Type.Boolean() },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const AbsencePeriodsResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          attributes: Type.Array(
            Type.Object({
              certificate: Type.Optional(Type.Object({ status: Type.Optional(Type.String()) })),
              created_at: Type.Optional(Type.String()),
              days_count: Type.Optional(Type.Number()),
              employee: Type.Optional(
                Type.Object({
                  attributes: Type.Optional(
                    Type.Array(
                      Type.Object({
                        email: Type.Optional(Type.String()),
                        first_name: Type.Optional(Type.String()),
                        id: Type.Optional(Type.Integer()),
                        last_name: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  type: Type.Optional(Type.String()),
                }),
              ),
              end_date: Type.Optional(Type.String()),
              half_day_end: Type.Optional(Type.Number()),
              half_day_start: Type.Optional(Type.Number()),
              id: Type.Optional(Type.Integer()),
              start_date: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
              time_off_type: Type.Optional(
                Type.Object({
                  attributes: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  type: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          type: Type.String(),
        }),
      ),
    }),
  ],
  { ref: 'AbsencePeriodsResponse' },
)

export type AbsencePeriodsResponse = Static<typeof AbsencePeriodsResponseSchema>

export const AttendancePeriodsResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            attributes: Type.Array(
              Type.Object({
                break: Type.Integer(),
                comment: Type.String(),
                date: Type.String({ format: 'date' }),
                employee: Type.Integer(),
                end_time: Type.String({ pattern: '^\\d\\d:\\d\\d$' }),
                is_holiday: Type.Boolean(),
                is_on_time_off: Type.Boolean(),
                start_time: Type.String({ pattern: '^\\d\\d:\\d\\d$' }),
              }),
            ),
            id: Type.Integer(),
            type: Type.String(),
          }),
        ),
      ),
      limit: Type.Optional(Type.Integer()),
      offset: Type.Optional(Type.Integer()),
    }),
  ],
  { ref: 'AttendancePeriodsResponse' },
)

export type AttendancePeriodsResponse = Static<typeof AttendancePeriodsResponseSchema>

export const AttributeSchema = Type.Object(
  { label: Type.String(), value: Type.Object({}) },
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const CostCentersSchema = AttributeSchema

export type CostCenters = Static<typeof CostCentersSchema>

export const CreateTimeOffPeriodRequestSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ description: 'Optional comment' })),
    employee_id: Type.Integer({ description: 'Employee identifier' }),
    end_date: Type.String({ format: 'date', description: 'Absence end date as YYYY-MM-DD' }),
    half_day_end: Type.Boolean({ description: 'Weather the end date is a half-day off' }),
    half_day_start: Type.Boolean({ description: 'Weather the start date is a half-day off' }),
    start_date: Type.String({ format: 'date', description: 'Absence start date as YYYY-MM-DD' }),
    time_off_type_id: Type.Integer({ description: 'Time-off type identifier' }),
  },
  { ref: 'CreateTimeOffPeriodRequest' },
)

export type CreateTimeOffPeriodRequest = Static<typeof CreateTimeOffPeriodRequestSchema>

export const CreateTimeOffPeriodResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          attributes: Type.Optional(
            Type.Object({
              certificate: Type.Optional(Type.Object({ status: Type.Optional(Type.String()) })),
              created_at: Type.Optional(Type.String()),
              days_count: Type.Optional(Type.Number()),
              employee: Type.Optional(
                Type.Object({
                  attributes: Type.Optional(
                    Type.Array(
                      Type.Object({
                        email: Type.Optional(Type.String()),
                        first_name: Type.Optional(Type.String()),
                        id: Type.Optional(Type.Integer()),
                        last_name: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  type: Type.Optional(Type.String()),
                }),
              ),
              end_date: Type.Optional(Type.String()),
              half_day_end: Type.Optional(Type.Number()),
              half_day_start: Type.Optional(Type.Number()),
              id: Type.Optional(Type.Integer()),
              start_date: Type.Optional(Type.String()),
              status: Type.Optional(Type.String()),
              time_off_type: Type.Optional(
                Type.Object({
                  attributes: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  type: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          type: Type.Optional(
            Type.Literal('TimeOffPeriod', { description: 'Time-off period resource name' }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'CreateTimeOffPeriodResponse' },
)

export type CreateTimeOffPeriodResponse = Static<typeof CreateTimeOffPeriodResponseSchema>

export const DepartmentSchema = AttributeSchema

export type Department = Static<typeof DepartmentSchema>

export const DetailedErrorResponseSchema = Type.Object(
  {
    error: Type.Object({
      code: Type.Optional(Type.Integer()),
      detailed_message: Type.Optional(
        Type.Array(
          Type.Object({
            break: Type.Optional(Type.Integer()),
            comment: Type.Optional(Type.String()),
            date: Type.Optional(Type.String()),
            employee: Type.Optional(Type.Integer()),
            end_time: Type.Optional(Type.String()),
            error_msg: Type.Optional(Type.String()),
            id: Type.Optional(Type.Integer()),
            start_time: Type.Optional(Type.String()),
            success: Type.Optional(Type.Boolean()),
          }),
        ),
      ),
      message: Type.Optional(Type.String()),
    }),
    success: Type.Boolean(),
  },
  { ref: 'DetailedErrorResponse' },
)

export type DetailedErrorResponse = Static<typeof DetailedErrorResponseSchema>

export const HolidayCalendarSchema = AttributeSchema

export type HolidayCalendar = Static<typeof HolidayCalendarSchema>

export const OfficeSchema = AttributeSchema

export type Office = Static<typeof OfficeSchema>

export const WorkScheduleSchema = AttributeSchema

export type WorkSchedule = Static<typeof WorkScheduleSchema>

export const EmployeeSchema = Type.Cyclic(
  {
    SupervisorSchema: AttributeSchema,
    EmployeeSchema: Type.Object({
      attributes: Type.Array(
        Type.Object({
          absence_entitlement: Type.Optional(AbsenceEntitlementSchema),
          contract_end_date: Type.Optional(AttributeSchema),
          cost_centers: Type.Optional(CostCentersSchema),
          created_at: Type.Optional(AttributeSchema),
          department: Type.Optional(DepartmentSchema),
          email: Type.Optional(AttributeSchema),
          employment_type: Type.Optional(AttributeSchema),
          first_name: Type.Optional(AttributeSchema),
          fix_salary: Type.Optional(AttributeSchema),
          gender: Type.Optional(AttributeSchema),
          hire_date: Type.Optional(AttributeSchema),
          holiday_calendar: Type.Optional(HolidayCalendarSchema),
          hourly_salary: Type.Optional(AttributeSchema),
          id: Type.Optional(AttributeSchema),
          last_name: Type.Optional(AttributeSchema),
          office: Type.Optional(OfficeSchema),
          position: Type.Optional(AttributeSchema),
          probation_period_end: Type.Optional(AttributeSchema),
          status: Type.Optional(AttributeSchema),
          supervisor: Type.Optional(Type.Ref('SupervisorSchema')),
          termination_date: Type.Optional(AttributeSchema),
          termination_reason: Type.Optional(AttributeSchema),
          termination_type: Type.Optional(AttributeSchema),
          vacation_day_balance: Type.Optional(AttributeSchema),
          weekly_working_hours: Type.Optional(AttributeSchema),
          work_schedule: Type.Optional(WorkScheduleSchema),
        }),
      ),
      type: Type.String(),
    }),
  },
  'EmployeeSchema',
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const SupervisorSchema = Type.Cyclic(
  {
    EmployeeSchema: Type.Object({
      attributes: Type.Array(
        Type.Object({
          absence_entitlement: Type.Optional(AbsenceEntitlementSchema),
          contract_end_date: Type.Optional(AttributeSchema),
          cost_centers: Type.Optional(CostCentersSchema),
          created_at: Type.Optional(AttributeSchema),
          department: Type.Optional(DepartmentSchema),
          email: Type.Optional(AttributeSchema),
          employment_type: Type.Optional(AttributeSchema),
          first_name: Type.Optional(AttributeSchema),
          fix_salary: Type.Optional(AttributeSchema),
          gender: Type.Optional(AttributeSchema),
          hire_date: Type.Optional(AttributeSchema),
          holiday_calendar: Type.Optional(HolidayCalendarSchema),
          hourly_salary: Type.Optional(AttributeSchema),
          id: Type.Optional(AttributeSchema),
          last_name: Type.Optional(AttributeSchema),
          office: Type.Optional(OfficeSchema),
          position: Type.Optional(AttributeSchema),
          probation_period_end: Type.Optional(AttributeSchema),
          status: Type.Optional(AttributeSchema),
          supervisor: Type.Optional(Type.Ref('SupervisorSchema')),
          termination_date: Type.Optional(AttributeSchema),
          termination_reason: Type.Optional(AttributeSchema),
          termination_type: Type.Optional(AttributeSchema),
          vacation_day_balance: Type.Optional(AttributeSchema),
          weekly_working_hours: Type.Optional(AttributeSchema),
          work_schedule: Type.Optional(WorkScheduleSchema),
        }),
      ),
      type: Type.String(),
    }),
    SupervisorSchema: AttributeSchema,
  },
  'SupervisorSchema',
  { ref: 'Supervisor' },
)

export type Supervisor = Static<typeof SupervisorSchema>

export const EmployeeResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ data: Type.Optional(EmployeeSchema) })],
  { ref: 'EmployeeResponse' },
)

export type EmployeeResponse = Static<typeof EmployeeResponseSchema>

export const EmployeesResponseSchema = Type.Intersect(
  [ResponseSchema, Type.Object({ data: Type.Optional(Type.Array(EmployeeSchema)) })],
  { ref: 'EmployeesResponse' },
)

export type EmployeesResponse = Static<typeof EmployeesResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Object({
      code: Type.Optional(Type.Integer()),
      message: Type.Optional(Type.String()),
    }),
    success: Type.Boolean(),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const NewAttendancePeriodRequestSchema = Type.Object(
  {
    attendances: Type.Optional(
      Type.Array(
        Type.Object({
          break: Type.Integer({ description: 'Break in minutes' }),
          comment: Type.String({ description: 'Optional comment' }),
          date: Type.String({ format: 'date', description: 'Attendance date as YYYY-MM-DD' }),
          employee: Type.Integer({ description: 'Employee identifier' }),
          end_time: Type.String({ pattern: '^\\d\\d:\\d\\d$', description: 'End time as HH:MM' }),
          start_time: Type.String({
            pattern: '^\\d\\d:\\d\\d$',
            description: 'Start time as HH:MM',
          }),
        }),
      ),
    ),
  },
  {
    ref: 'NewAttendancePeriodRequest',
    examples: [
      {
        attendances: [
          {
            break: 120,
            comment: { $ref: '#/components/schemas/UpdateAttendancePeriodRequest/example/comment' },
            date: '2017-01-18',
            employee: 1234,
            end_time: '18:00',
            start_time: '08:00',
          },
          {
            break: 35,
            comment: 'I was productive as hell',
            date: '2017-01-17',
            employee: 1235,
            end_time: '12:00',
            start_time: '09:00',
          },
        ],
      },
    ],
  },
)

export type NewAttendancePeriodRequest = Static<typeof NewAttendancePeriodRequestSchema>

export const NewAttendancePeriodResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          id: Type.Optional(Type.Array(Type.Integer())),
          message: Type.Optional(Type.String()),
        }),
      ),
    }),
  ],
  { ref: 'NewAttendancePeriodResponse' },
)

export type NewAttendancePeriodResponse = Static<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
    id: Type.Optional(Type.Integer({ description: 'identifier' })),
    type: Type.Optional(
      Type.Literal('TimeOffType', { description: 'Time-off type resource name' }),
    ),
  },
  { ref: 'TimeOffTypeResource' },
)

export type TimeOffTypeResource = Static<typeof TimeOffTypeResourceSchema>

export const UpdateAttendancePeriodRequestSchema = Type.Object(
  {
    break: Type.Optional(Type.Integer({ description: 'Break in minutes' })),
    comment: Type.Optional(Type.String({ description: 'Optional comment' })),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'Attendance date as YYYY-MM-DD' }),
    ),
    end_time: Type.Optional(
      Type.String({ pattern: '^\\d\\d:\\d\\d$', description: 'End time as HH:MM' }),
    ),
    start_time: Type.Optional(
      Type.String({ pattern: '^\\d\\d:\\d\\d$', description: 'Start time as HH:MM' }),
    ),
  },
  {
    ref: 'UpdateAttendancePeriodRequest',
    examples: [
      { break: 35, comment: null, date: '2019-03-17', end_time: '12:00', start_time: '9:00' },
    ],
  },
)

export type UpdateAttendancePeriodRequest = Static<typeof UpdateAttendancePeriodRequestSchema>

export const AuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
