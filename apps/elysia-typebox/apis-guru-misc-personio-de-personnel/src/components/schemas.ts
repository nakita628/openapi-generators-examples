import { t } from 'elysia'

export const AbsenceEntitlementSchema = t.Object({
  label: t.String(),
  value: t.Array(
    t.Object({
      attributes: t.Optional(
        t.Object({
          entitlement: t.Optional(t.Number()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          name: t.Optional(t.String()),
        }),
      ),
      type: t.Optional(t.Literal('TimeOffType')),
    }),
  ),
})

export const AbsencePeriodResponseSchema = t.Object({})

export const ResponseSchema = t.Object(
  { data: t.Object({}), success: t.Boolean() },
  { title: 'Default response object' },
)

export const AbsencePeriodsResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          attributes: t.Array(
            t.Object({
              certificate: t.Optional(t.Object({ status: t.Optional(t.String()) })),
              created_at: t.Optional(t.String()),
              days_count: t.Optional(t.Number()),
              employee: t.Optional(
                t.Object({
                  attributes: t.Optional(
                    t.Array(
                      t.Object({
                        email: t.Optional(t.String()),
                        first_name: t.Optional(t.String()),
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        last_name: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  type: t.Optional(t.String()),
                }),
              ),
              end_date: t.Optional(t.String()),
              half_day_end: t.Optional(t.Number()),
              half_day_start: t.Optional(t.Number()),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              start_date: t.Optional(t.String()),
              status: t.Optional(t.String()),
              time_off_type: t.Optional(
                t.Object({
                  attributes: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        name: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  type: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          type: t.String(),
        }),
      ),
    }),
  ],
  { title: 'List All Absence Periods response' },
)

export const AttendancePeriodsResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      data: t.Optional(
        t.Array(
          t.Object({
            attributes: t.Array(
              t.Object({
                break: t.Integer({ maximum: 9007199254740991 }),
                comment: t.String(),
                date: t.Date(),
                employee: t.Integer({ maximum: 9007199254740991 }),
                end_time: t.String({ pattern: '^\\d\\d:\\d\\d$' }),
                is_holiday: t.Boolean(),
                is_on_time_off: t.Boolean(),
                start_time: t.String({ pattern: '^\\d\\d:\\d\\d$' }),
              }),
            ),
            id: t.Integer({ maximum: 9007199254740991 }),
            type: t.String(),
          }),
        ),
      ),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ],
  { title: 'List All Attenance Periods response' },
)

export const AttributeSchema = t.Object({ label: t.String(), value: t.Object({}) })

export const CostCentersSchema = AttributeSchema

export const CreateTimeOffPeriodRequestSchema = t.Object(
  {
    comment: t.Optional(t.String({ description: 'Optional comment' })),
    employee_id: t.Integer({ maximum: 9007199254740991, description: 'Employee identifier' }),
    end_date: t.Date({ description: 'Absence end date as YYYY-MM-DD' }),
    half_day_end: t.Boolean({ description: 'Weather the end date is a half-day off' }),
    half_day_start: t.Boolean({ description: 'Weather the start date is a half-day off' }),
    start_date: t.Date({ description: 'Absence start date as YYYY-MM-DD' }),
    time_off_type_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Time-off type identifier',
    }),
  },
  { title: 'Create time-off periods' },
)

export const CreateTimeOffPeriodResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          attributes: t.Optional(
            t.Object({
              certificate: t.Optional(t.Object({ status: t.Optional(t.String()) })),
              created_at: t.Optional(t.String()),
              days_count: t.Optional(t.Number()),
              employee: t.Optional(
                t.Object({
                  attributes: t.Optional(
                    t.Array(
                      t.Object({
                        email: t.Optional(t.String()),
                        first_name: t.Optional(t.String()),
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        last_name: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  type: t.Optional(t.String()),
                }),
              ),
              end_date: t.Optional(t.String()),
              half_day_end: t.Optional(t.Number()),
              half_day_start: t.Optional(t.Number()),
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              start_date: t.Optional(t.String()),
              status: t.Optional(t.String()),
              time_off_type: t.Optional(
                t.Object({
                  attributes: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        name: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  type: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          type: t.Optional(
            t.Literal('TimeOffPeriod', { description: 'Time-off period resource name' }),
          ),
        }),
      ),
    }),
  ],
  { title: 'Time period when an employee is not available.' },
)

export const DepartmentSchema = AttributeSchema

export const DetailedErrorResponseSchema = t.Object(
  {
    error: t.Object({
      code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      detailed_message: t.Optional(
        t.Array(
          t.Object({
            break: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            comment: t.Optional(t.String()),
            date: t.Optional(t.String()),
            employee: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            end_time: t.Optional(t.String()),
            error_msg: t.Optional(t.String()),
            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            start_time: t.Optional(t.String()),
            success: t.Optional(t.Boolean()),
          }),
        ),
      ),
      message: t.Optional(t.String()),
    }),
    success: t.Boolean(),
  },
  { title: 'Default error response' },
)

export const HolidayCalendarSchema = AttributeSchema

export const OfficeSchema = AttributeSchema

export const WorkScheduleSchema = AttributeSchema

export const EmployeeSchema = t.Recursive((Self) =>
  t.Object({
    attributes: t.Array(
      t.Object({
        absence_entitlement: t.Optional(AbsenceEntitlementSchema),
        contract_end_date: t.Optional(AttributeSchema),
        cost_centers: t.Optional(CostCentersSchema),
        created_at: t.Optional(AttributeSchema),
        department: t.Optional(DepartmentSchema),
        email: t.Optional(AttributeSchema),
        employment_type: t.Optional(AttributeSchema),
        first_name: t.Optional(AttributeSchema),
        fix_salary: t.Optional(AttributeSchema),
        gender: t.Optional(AttributeSchema),
        hire_date: t.Optional(AttributeSchema),
        holiday_calendar: t.Optional(HolidayCalendarSchema),
        hourly_salary: t.Optional(AttributeSchema),
        id: t.Optional(AttributeSchema),
        last_name: t.Optional(AttributeSchema),
        office: t.Optional(OfficeSchema),
        position: t.Optional(AttributeSchema),
        probation_period_end: t.Optional(AttributeSchema),
        status: t.Optional(AttributeSchema),
        supervisor: t.Optional(AttributeSchema),
        termination_date: t.Optional(AttributeSchema),
        termination_reason: t.Optional(AttributeSchema),
        termination_type: t.Optional(AttributeSchema),
        vacation_day_balance: t.Optional(AttributeSchema),
        weekly_working_hours: t.Optional(AttributeSchema),
        work_schedule: t.Optional(WorkScheduleSchema),
      }),
    ),
    type: t.String(),
  }),
)

export const SupervisorSchema = AttributeSchema

export const EmployeeResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ data: t.Optional(EmployeeSchema) })],
  { title: 'Employee' },
)

export const EmployeesResponseSchema = t.Intersect(
  [ResponseSchema, t.Object({ data: t.Optional(t.Array(EmployeeSchema)) })],
  { title: 'List of Employees' },
)

export const ErrorResponseSchema = t.Object(
  {
    error: t.Object({
      code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      message: t.Optional(t.String()),
    }),
    success: t.Boolean(),
  },
  { title: 'Default error response' },
)

export const NewAttendancePeriodRequestSchema = t.Object(
  {
    attendances: t.Optional(
      t.Array(
        t.Object({
          break: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Break in minutes',
          }),
          comment: t.String({ description: 'Optional comment' }),
          date: t.Date({ description: 'Attendance date as YYYY-MM-DD' }),
          employee: t.Integer({ maximum: 9007199254740991, description: 'Employee identifier' }),
          end_time: t.String({ pattern: '^\\d\\d:\\d\\d$', description: 'End time as HH:MM' }),
          start_time: t.String({ pattern: '^\\d\\d:\\d\\d$', description: 'Start time as HH:MM' }),
        }),
      ),
    ),
  },
  {
    example: {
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
    title: 'Create a New Attendance Period request',
  },
)

export const NewAttendancePeriodResponseSchema = t.Intersect([
  ResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object({
        id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        message: t.Optional(t.String()),
      }),
    ),
  }),
])

export const TimeOffTypeResourceSchema = t.Object(
  {
    attributes: t.Optional(t.Object({ name: t.Optional(t.String()) })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'identifier' })),
    type: t.Optional(t.Literal('TimeOffType', { description: 'Time-off type resource name' })),
  },
  { title: 'Type of time-off resource' },
)

export const UpdateAttendancePeriodRequestSchema = t.Object(
  {
    break: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Break in minutes',
      }),
    ),
    comment: t.Optional(t.String({ description: 'Optional comment' })),
    date: t.Optional(t.Date({ description: 'Attendance date as YYYY-MM-DD' })),
    end_time: t.Optional(
      t.String({ pattern: '^\\d\\d:\\d\\d$', description: 'End time as HH:MM' }),
    ),
    start_time: t.Optional(
      t.String({ pattern: '^\\d\\d:\\d\\d$', description: 'Start time as HH:MM' }),
    ),
  },
  {
    example: {
      break: 35,
      comment: null,
      date: '2019-03-17',
      end_time: '12:00',
      start_time: '9:00',
    },
    title: 'Update an existing attendance period',
  },
)
