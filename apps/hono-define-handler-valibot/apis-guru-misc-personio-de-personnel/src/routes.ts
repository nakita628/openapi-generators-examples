import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AbsenceEntitlementSchema = v.object({
  label: v.string(),
  value: v.array(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            entitlement: v.number(),
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
          }),
        ),
        type: v.literal('TimeOffType'),
      }),
    ),
  ),
})

export type AbsenceEntitlement = v.InferOutput<typeof AbsenceEntitlementSchema>

export const AbsencePeriodResponseSchema = v.object({})

export type AbsencePeriodResponse = v.InferOutput<typeof AbsencePeriodResponseSchema>

export const ResponseSchema = v.object({ data: v.object({}), success: v.boolean() })

export type Response = v.InferOutput<typeof ResponseSchema>

export const AbsencePeriodsResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.object({
        attributes: v.array(
          v.partial(
            v.object({
              certificate: v.partial(v.object({ status: v.string() })),
              created_at: v.string(),
              days_count: v.number(),
              employee: v.partial(
                v.object({
                  attributes: v.array(
                    v.partial(
                      v.object({
                        email: v.string(),
                        first_name: v.string(),
                        id: v.pipe(v.number(), v.integer()),
                        last_name: v.string(),
                      }),
                    ),
                  ),
                  type: v.string(),
                }),
              ),
              end_date: v.string(),
              half_day_end: v.number(),
              half_day_start: v.number(),
              id: v.pipe(v.number(), v.integer()),
              start_date: v.string(),
              status: v.string(),
              time_off_type: v.partial(
                v.object({
                  attributes: v.array(
                    v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
                  ),
                  type: v.string(),
                }),
              ),
            }),
          ),
        ),
        type: v.string(),
      }),
    }),
  ),
])

export type AbsencePeriodsResponse = v.InferOutput<typeof AbsencePeriodsResponseSchema>

export const AttendancePeriodsResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.array(
        v.object({
          attributes: v.array(
            v.object({
              break: v.pipe(v.number(), v.integer()),
              comment: v.string(),
              date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              employee: v.pipe(v.number(), v.integer()),
              end_time: v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
              is_holiday: v.boolean(),
              is_on_time_off: v.boolean(),
              start_time: v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
            }),
          ),
          id: v.pipe(v.number(), v.integer()),
          type: v.string(),
        }),
      ),
      limit: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
    }),
  ),
])

export type AttendancePeriodsResponse = v.InferOutput<typeof AttendancePeriodsResponseSchema>

export const AttributeSchema = v.object({ label: v.string(), value: v.object({}) })

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const CostCentersSchema = AttributeSchema

export type CostCenters = v.InferOutput<typeof CostCentersSchema>

export const CreateTimeOffPeriodRequestSchema = v.object({
  comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
  employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Employee identifier')),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence end date as YYYY-MM-DD'),
  ),
  half_day_end: v.pipe(v.boolean(), v.description('Weather the end date is a half-day off')),
  half_day_start: v.pipe(v.boolean(), v.description('Weather the start date is a half-day off')),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence start date as YYYY-MM-DD'),
  ),
  time_off_type_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time-off type identifier'),
  ),
})

export type CreateTimeOffPeriodRequest = v.InferOutput<typeof CreateTimeOffPeriodRequestSchema>

export const CreateTimeOffPeriodResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          attributes: v.partial(
            v.object({
              certificate: v.partial(v.object({ status: v.string() })),
              created_at: v.string(),
              days_count: v.number(),
              employee: v.partial(
                v.object({
                  attributes: v.array(
                    v.partial(
                      v.object({
                        email: v.string(),
                        first_name: v.string(),
                        id: v.pipe(v.number(), v.integer()),
                        last_name: v.string(),
                      }),
                    ),
                  ),
                  type: v.string(),
                }),
              ),
              end_date: v.string(),
              half_day_end: v.number(),
              half_day_start: v.number(),
              id: v.pipe(v.number(), v.integer()),
              start_date: v.string(),
              status: v.string(),
              time_off_type: v.partial(
                v.object({
                  attributes: v.array(
                    v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
                  ),
                  type: v.string(),
                }),
              ),
            }),
          ),
          type: v.pipe(v.literal('TimeOffPeriod'), v.description('Time-off period resource name')),
        }),
      ),
    }),
  ),
])

export type CreateTimeOffPeriodResponse = v.InferOutput<typeof CreateTimeOffPeriodResponseSchema>

export const DepartmentSchema = AttributeSchema

export type Department = v.InferOutput<typeof DepartmentSchema>

export const DetailedErrorResponseSchema = v.object({
  error: v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer()),
      detailed_message: v.array(
        v.partial(
          v.object({
            break: v.pipe(v.number(), v.integer()),
            comment: v.string(),
            date: v.string(),
            employee: v.pipe(v.number(), v.integer()),
            end_time: v.string(),
            error_msg: v.string(),
            id: v.pipe(v.number(), v.integer()),
            start_time: v.string(),
            success: v.boolean(),
          }),
        ),
      ),
      message: v.string(),
    }),
  ),
  success: v.boolean(),
})

export type DetailedErrorResponse = v.InferOutput<typeof DetailedErrorResponseSchema>

export const HolidayCalendarSchema = AttributeSchema

export type HolidayCalendar = v.InferOutput<typeof HolidayCalendarSchema>

export const OfficeSchema = AttributeSchema

export type Office = v.InferOutput<typeof OfficeSchema>

export const WorkScheduleSchema = AttributeSchema

export type WorkSchedule = v.InferOutput<typeof WorkScheduleSchema>

type EmployeeType = {
  attributes: {
    absence_entitlement?: v.InferOutput<typeof AbsenceEntitlementSchema> | undefined
    contract_end_date?: v.InferOutput<typeof AttributeSchema> | undefined
    cost_centers?: v.InferOutput<typeof CostCentersSchema> | undefined
    created_at?: v.InferOutput<typeof AttributeSchema> | undefined
    department?: v.InferOutput<typeof DepartmentSchema> | undefined
    email?: v.InferOutput<typeof AttributeSchema> | undefined
    employment_type?: v.InferOutput<typeof AttributeSchema> | undefined
    first_name?: v.InferOutput<typeof AttributeSchema> | undefined
    fix_salary?: v.InferOutput<typeof AttributeSchema> | undefined
    gender?: v.InferOutput<typeof AttributeSchema> | undefined
    hire_date?: v.InferOutput<typeof AttributeSchema> | undefined
    holiday_calendar?: v.InferOutput<typeof HolidayCalendarSchema> | undefined
    hourly_salary?: v.InferOutput<typeof AttributeSchema> | undefined
    id?: v.InferOutput<typeof AttributeSchema> | undefined
    last_name?: v.InferOutput<typeof AttributeSchema> | undefined
    office?: v.InferOutput<typeof OfficeSchema> | undefined
    position?: v.InferOutput<typeof AttributeSchema> | undefined
    probation_period_end?: v.InferOutput<typeof AttributeSchema> | undefined
    status?: v.InferOutput<typeof AttributeSchema> | undefined
    supervisor?: v.InferOutput<typeof SupervisorSchema> | undefined
    termination_date?: v.InferOutput<typeof AttributeSchema> | undefined
    termination_reason?: v.InferOutput<typeof AttributeSchema> | undefined
    termination_type?: v.InferOutput<typeof AttributeSchema> | undefined
    vacation_day_balance?: v.InferOutput<typeof AttributeSchema> | undefined
    weekly_working_hours?: v.InferOutput<typeof AttributeSchema> | undefined
    work_schedule?: v.InferOutput<typeof WorkScheduleSchema> | undefined
  }[]
  type: string
}

export const EmployeeSchema: v.GenericSchema<EmployeeType> = v.object({
  attributes: v.array(
    v.partial(
      v.object({
        absence_entitlement: AbsenceEntitlementSchema,
        contract_end_date: AttributeSchema,
        cost_centers: CostCentersSchema,
        created_at: AttributeSchema,
        department: DepartmentSchema,
        email: AttributeSchema,
        employment_type: AttributeSchema,
        first_name: AttributeSchema,
        fix_salary: AttributeSchema,
        gender: AttributeSchema,
        hire_date: AttributeSchema,
        holiday_calendar: HolidayCalendarSchema,
        hourly_salary: AttributeSchema,
        id: AttributeSchema,
        last_name: AttributeSchema,
        office: OfficeSchema,
        position: AttributeSchema,
        probation_period_end: AttributeSchema,
        status: AttributeSchema,
        supervisor: v.lazy(() => SupervisorSchema),
        termination_date: AttributeSchema,
        termination_reason: AttributeSchema,
        termination_type: AttributeSchema,
        vacation_day_balance: AttributeSchema,
        weekly_working_hours: AttributeSchema,
        work_schedule: WorkScheduleSchema,
      }),
    ),
  ),
  type: v.string(),
})

export type Employee = v.InferOutput<typeof EmployeeSchema>

type SupervisorType = v.InferOutput<typeof AttributeSchema>

export const SupervisorSchema: v.GenericSchema<SupervisorType> = AttributeSchema

export type Supervisor = v.InferOutput<typeof SupervisorSchema>

export const EmployeeResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(v.object({ data: EmployeeSchema })),
])

export type EmployeeResponse = v.InferOutput<typeof EmployeeResponseSchema>

export const EmployeesResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(v.object({ data: v.array(EmployeeSchema) })),
])

export type EmployeesResponse = v.InferOutput<typeof EmployeesResponseSchema>

export const ErrorResponseSchema = v.object({
  error: v.partial(v.object({ code: v.pipe(v.number(), v.integer()), message: v.string() })),
  success: v.boolean(),
})

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const NewAttendancePeriodRequestSchema = v.pipe(
  v.partial(
    v.object({
      attendances: v.array(
        v.object({
          break: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Break in minutes'),
          ),
          comment: v.pipe(v.string(), v.description('Optional comment')),
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Attendance date as YYYY-MM-DD'),
          ),
          employee: v.pipe(v.pipe(v.number(), v.integer()), v.description('Employee identifier')),
          end_time: v.pipe(
            v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
            v.description('End time as HH:MM'),
          ),
          start_time: v.pipe(
            v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
            v.description('Start time as HH:MM'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type NewAttendancePeriodRequest = v.InferOutput<typeof NewAttendancePeriodRequestSchema>

export const NewAttendancePeriodResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.partial(
        v.object({ id: v.array(v.pipe(v.number(), v.integer())), message: v.string() }),
      ),
    }),
  ),
])

export type NewAttendancePeriodResponse = v.InferOutput<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = v.partial(
  v.object({
    attributes: v.partial(v.object({ name: v.string() })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('identifier')),
    type: v.pipe(v.literal('TimeOffType'), v.description('Time-off type resource name')),
  }),
)

export type TimeOffTypeResource = v.InferOutput<typeof TimeOffTypeResourceSchema>

export const UpdateAttendancePeriodRequestSchema = v.pipe(
  v.partial(
    v.object({
      break: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Break in minutes'),
      ),
      comment: v.pipe(v.string(), v.description('Optional comment')),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Attendance date as YYYY-MM-DD'),
      ),
      end_time: v.pipe(
        v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
        v.description('End time as HH:MM'),
      ),
      start_time: v.pipe(
        v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
        v.description('Start time as HH:MM'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { break: 35, comment: null, date: '2019-03-17', end_time: '12:00', start_time: '9:00' },
    ],
  }),
)

export type UpdateAttendancePeriodRequest = v.InferOutput<
  typeof UpdateAttendancePeriodRequestSchema
>

export const AuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getCompanyAttendancesHandler = defineHandler({
  query: v.object({
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    updated_from: v.optional(v.string()),
    updated_to: v.optional(v.string()),
    employees: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: AttendancePeriodsResponseSchema,
})

export const postCompanyAttendancesHandler = defineHandler({
  json: NewAttendancePeriodRequestSchema,
  response: NewAttendancePeriodResponseSchema,
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ResponseSchema,
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: UpdateAttendancePeriodRequestSchema,
  response: ResponseSchema,
})

export const getCompanyEmployeesHandler = defineHandler({ response: EmployeesResponseSchema })

export const postCompanyEmployeesHandler = defineHandler({
  form: v.object({
    'employee[department]': v.optional(v.pipe(v.string(), v.description('Employee department'))),
    'employee[email]': v.pipe(v.string(), v.description('Employee email')),
    'employee[first_name]': v.pipe(v.string(), v.description('Employee first name')),
    'employee[gender]': v.optional(
      v.pipe(v.picklist(['male', 'female', 'diverse']), v.description('Employee gender')),
    ),
    'employee[hire_date]': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Employee hire date'),
      ),
    ),
    'employee[last_name]': v.pipe(v.string(), v.description('Employee last name')),
    'employee[position]': v.optional(v.pipe(v.string(), v.description('Employee position'))),
    'employee[weekly_hours]': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Employee weekly working hours'),
      ),
    ),
  }),
  response: ResponseSchema,
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: EmployeeResponseSchema,
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.partial(v.object({ data: v.array(TimeOffTypeResourceSchema), success: v.boolean() })),
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    updated_from: v.optional(v.string()),
    updated_to: v.optional(v.string()),
    employees: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: AbsencePeriodsResponseSchema,
})

export const postCompanyTimeOffsHandler = defineHandler({
  json: CreateTimeOffPeriodRequestSchema,
  response: v.partial(v.object({ data: CreateTimeOffPeriodResponseSchema })),
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AbsencePeriodResponseSchema,
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ResponseSchema,
})
