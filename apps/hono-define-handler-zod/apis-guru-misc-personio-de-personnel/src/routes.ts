import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbsenceEntitlementSchema = z.object({
  label: z.string(),
  value: z.array(
    z.object({
      attributes: z
        .object({
          entitlement: z.number().exactOptional(),
          id: z.int().exactOptional(),
          name: z.string().exactOptional(),
        })
        .exactOptional(),
      type: z.literal('TimeOffType').exactOptional(),
    }),
  ),
})

export type AbsenceEntitlement = z.infer<typeof AbsenceEntitlementSchema>

export const AbsencePeriodResponseSchema = z.object({})

export type AbsencePeriodResponse = z.infer<typeof AbsencePeriodResponseSchema>

export const ResponseSchema = z.object({ data: z.object({}), success: z.boolean() })

export type Response = z.infer<typeof ResponseSchema>

export const AbsencePeriodsResponseSchema = z.intersection(
  ResponseSchema,
  z.object({
    data: z
      .object({
        attributes: z.array(
          z.object({
            certificate: z.object({ status: z.string().exactOptional() }).exactOptional(),
            created_at: z.string().exactOptional(),
            days_count: z.number().exactOptional(),
            employee: z
              .object({
                attributes: z
                  .array(
                    z.object({
                      email: z.string().exactOptional(),
                      first_name: z.string().exactOptional(),
                      id: z.int().exactOptional(),
                      last_name: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                type: z.string().exactOptional(),
              })
              .exactOptional(),
            end_date: z.string().exactOptional(),
            half_day_end: z.number().exactOptional(),
            half_day_start: z.number().exactOptional(),
            id: z.int().exactOptional(),
            start_date: z.string().exactOptional(),
            status: z.string().exactOptional(),
            time_off_type: z
              .object({
                attributes: z
                  .array(
                    z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }),
                  )
                  .exactOptional(),
                type: z.string().exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        type: z.string(),
      })
      .exactOptional(),
  }),
)

export type AbsencePeriodsResponse = z.infer<typeof AbsencePeriodsResponseSchema>

export const AttendancePeriodsResponseSchema = z.intersection(
  ResponseSchema,
  z.object({
    data: z
      .array(
        z.object({
          attributes: z.array(
            z.object({
              break: z.int(),
              comment: z.string(),
              date: z.iso.date(),
              employee: z.int(),
              end_time: z.string().regex(/^\d\d:\d\d$/),
              is_holiday: z.boolean(),
              is_on_time_off: z.boolean(),
              start_time: z.string().regex(/^\d\d:\d\d$/),
            }),
          ),
          id: z.int(),
          type: z.string(),
        }),
      )
      .exactOptional(),
    limit: z.int().exactOptional(),
    offset: z.int().exactOptional(),
  }),
)

export type AttendancePeriodsResponse = z.infer<typeof AttendancePeriodsResponseSchema>

export const AttributeSchema = z.object({ label: z.string(), value: z.object({}) })

export type Attribute = z.infer<typeof AttributeSchema>

export const CostCentersSchema = AttributeSchema

export type CostCenters = z.infer<typeof CostCentersSchema>

export const CreateTimeOffPeriodRequestSchema = z.object({
  comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
  employee_id: z.int().meta({ description: 'Employee identifier' }),
  end_date: z.iso.date().meta({ description: 'Absence end date as YYYY-MM-DD' }),
  half_day_end: z.boolean().meta({ description: 'Weather the end date is a half-day off' }),
  half_day_start: z.boolean().meta({ description: 'Weather the start date is a half-day off' }),
  start_date: z.iso.date().meta({ description: 'Absence start date as YYYY-MM-DD' }),
  time_off_type_id: z.int().meta({ description: 'Time-off type identifier' }),
})

export type CreateTimeOffPeriodRequest = z.infer<typeof CreateTimeOffPeriodRequestSchema>

export const CreateTimeOffPeriodResponseSchema = z.intersection(
  ResponseSchema,
  z.object({
    data: z
      .object({
        attributes: z
          .object({
            certificate: z.object({ status: z.string().exactOptional() }).exactOptional(),
            created_at: z.string().exactOptional(),
            days_count: z.number().exactOptional(),
            employee: z
              .object({
                attributes: z
                  .array(
                    z.object({
                      email: z.string().exactOptional(),
                      first_name: z.string().exactOptional(),
                      id: z.int().exactOptional(),
                      last_name: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                type: z.string().exactOptional(),
              })
              .exactOptional(),
            end_date: z.string().exactOptional(),
            half_day_end: z.number().exactOptional(),
            half_day_start: z.number().exactOptional(),
            id: z.int().exactOptional(),
            start_date: z.string().exactOptional(),
            status: z.string().exactOptional(),
            time_off_type: z
              .object({
                attributes: z
                  .array(
                    z.object({ id: z.int().exactOptional(), name: z.string().exactOptional() }),
                  )
                  .exactOptional(),
                type: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z
          .literal('TimeOffPeriod')
          .meta({ description: 'Time-off period resource name' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
)

export type CreateTimeOffPeriodResponse = z.infer<typeof CreateTimeOffPeriodResponseSchema>

export const DepartmentSchema = AttributeSchema

export type Department = z.infer<typeof DepartmentSchema>

export const DetailedErrorResponseSchema = z.object({
  error: z.object({
    code: z.int().exactOptional(),
    detailed_message: z
      .array(
        z.object({
          break: z.int().exactOptional(),
          comment: z.string().exactOptional(),
          date: z.string().exactOptional(),
          employee: z.int().exactOptional(),
          end_time: z.string().exactOptional(),
          error_msg: z.string().exactOptional(),
          id: z.int().exactOptional(),
          start_time: z.string().exactOptional(),
          success: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    message: z.string().exactOptional(),
  }),
  success: z.boolean(),
})

export type DetailedErrorResponse = z.infer<typeof DetailedErrorResponseSchema>

export const HolidayCalendarSchema = AttributeSchema

export type HolidayCalendar = z.infer<typeof HolidayCalendarSchema>

export const OfficeSchema = AttributeSchema

export type Office = z.infer<typeof OfficeSchema>

export const WorkScheduleSchema = AttributeSchema

export type WorkSchedule = z.infer<typeof WorkScheduleSchema>

type EmployeeType = {
  attributes: {
    absence_entitlement?: z.infer<typeof AbsenceEntitlementSchema>
    contract_end_date?: z.infer<typeof AttributeSchema>
    cost_centers?: z.infer<typeof CostCentersSchema>
    created_at?: z.infer<typeof AttributeSchema>
    department?: z.infer<typeof DepartmentSchema>
    email?: z.infer<typeof AttributeSchema>
    employment_type?: z.infer<typeof AttributeSchema>
    first_name?: z.infer<typeof AttributeSchema>
    fix_salary?: z.infer<typeof AttributeSchema>
    gender?: z.infer<typeof AttributeSchema>
    hire_date?: z.infer<typeof AttributeSchema>
    holiday_calendar?: z.infer<typeof HolidayCalendarSchema>
    hourly_salary?: z.infer<typeof AttributeSchema>
    id?: z.infer<typeof AttributeSchema>
    last_name?: z.infer<typeof AttributeSchema>
    office?: z.infer<typeof OfficeSchema>
    position?: z.infer<typeof AttributeSchema>
    probation_period_end?: z.infer<typeof AttributeSchema>
    status?: z.infer<typeof AttributeSchema>
    supervisor?: z.infer<typeof SupervisorSchema>
    termination_date?: z.infer<typeof AttributeSchema>
    termination_reason?: z.infer<typeof AttributeSchema>
    termination_type?: z.infer<typeof AttributeSchema>
    vacation_day_balance?: z.infer<typeof AttributeSchema>
    weekly_working_hours?: z.infer<typeof AttributeSchema>
    work_schedule?: z.infer<typeof WorkScheduleSchema>
  }[]
  type: string
}

export const EmployeeSchema: z.ZodType<EmployeeType> = z.object({
  attributes: z.array(
    z.object({
      absence_entitlement: AbsenceEntitlementSchema.exactOptional(),
      contract_end_date: AttributeSchema.exactOptional(),
      cost_centers: CostCentersSchema.exactOptional(),
      created_at: AttributeSchema.exactOptional(),
      department: DepartmentSchema.exactOptional(),
      email: AttributeSchema.exactOptional(),
      employment_type: AttributeSchema.exactOptional(),
      first_name: AttributeSchema.exactOptional(),
      fix_salary: AttributeSchema.exactOptional(),
      gender: AttributeSchema.exactOptional(),
      hire_date: AttributeSchema.exactOptional(),
      holiday_calendar: HolidayCalendarSchema.exactOptional(),
      hourly_salary: AttributeSchema.exactOptional(),
      id: AttributeSchema.exactOptional(),
      last_name: AttributeSchema.exactOptional(),
      office: OfficeSchema.exactOptional(),
      position: AttributeSchema.exactOptional(),
      probation_period_end: AttributeSchema.exactOptional(),
      status: AttributeSchema.exactOptional(),
      supervisor: z.lazy(() => SupervisorSchema).exactOptional(),
      termination_date: AttributeSchema.exactOptional(),
      termination_reason: AttributeSchema.exactOptional(),
      termination_type: AttributeSchema.exactOptional(),
      vacation_day_balance: AttributeSchema.exactOptional(),
      weekly_working_hours: AttributeSchema.exactOptional(),
      work_schedule: WorkScheduleSchema.exactOptional(),
    }),
  ),
  type: z.string(),
})

export type Employee = z.infer<typeof EmployeeSchema>

type SupervisorType = z.infer<typeof AttributeSchema>

export const SupervisorSchema: z.ZodType<SupervisorType> = AttributeSchema

export type Supervisor = z.infer<typeof SupervisorSchema>

export const EmployeeResponseSchema = z.intersection(
  ResponseSchema,
  z.object({ data: EmployeeSchema.exactOptional() }),
)

export type EmployeeResponse = z.infer<typeof EmployeeResponseSchema>

export const EmployeesResponseSchema = z.intersection(
  ResponseSchema,
  z.object({ data: z.array(EmployeeSchema).exactOptional() }),
)

export type EmployeesResponse = z.infer<typeof EmployeesResponseSchema>

export const ErrorResponseSchema = z.object({
  error: z.object({ code: z.int().exactOptional(), message: z.string().exactOptional() }),
  success: z.boolean(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const NewAttendancePeriodRequestSchema = z
  .object({
    attendances: z
      .array(
        z.object({
          break: z.int32().meta({ description: 'Break in minutes' }),
          comment: z.string().meta({ description: 'Optional comment' }),
          date: z.iso.date().meta({ description: 'Attendance date as YYYY-MM-DD' }),
          employee: z.int().meta({ description: 'Employee identifier' }),
          end_time: z
            .string()
            .regex(/^\d\d:\d\d$/)
            .meta({ description: 'End time as HH:MM' }),
          start_time: z
            .string()
            .regex(/^\d\d:\d\d$/)
            .meta({ description: 'Start time as HH:MM' }),
        }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type NewAttendancePeriodRequest = z.infer<typeof NewAttendancePeriodRequestSchema>

export const NewAttendancePeriodResponseSchema = z.intersection(
  ResponseSchema,
  z.object({
    data: z
      .object({ id: z.array(z.int()).exactOptional(), message: z.string().exactOptional() })
      .exactOptional(),
  }),
)

export type NewAttendancePeriodResponse = z.infer<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = z.object({
  attributes: z.object({ name: z.string().exactOptional() }).exactOptional(),
  id: z.int().meta({ description: 'identifier' }).exactOptional(),
  type: z
    .literal('TimeOffType')
    .meta({ description: 'Time-off type resource name' })
    .exactOptional(),
})

export type TimeOffTypeResource = z.infer<typeof TimeOffTypeResourceSchema>

export const UpdateAttendancePeriodRequestSchema = z
  .object({
    break: z.int32().meta({ description: 'Break in minutes' }).exactOptional(),
    comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
    date: z.iso.date().meta({ description: 'Attendance date as YYYY-MM-DD' }).exactOptional(),
    end_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .meta({ description: 'End time as HH:MM' })
      .exactOptional(),
    start_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .meta({ description: 'Start time as HH:MM' })
      .exactOptional(),
  })
  .meta({
    examples: [
      { break: 35, comment: null, date: '2019-03-17', end_time: '12:00', start_time: '9:00' },
    ],
  })

export type UpdateAttendancePeriodRequest = z.infer<typeof UpdateAttendancePeriodRequestSchema>

export const AuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getCompanyAttendancesHandler = defineHandler({
  query: z.object({
    start_date: z.iso.date(),
    end_date: z.iso.date(),
    updated_from: z.string().exactOptional(),
    updated_to: z.string().exactOptional(),
    employees: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(200)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: AttendancePeriodsResponseSchema,
})

export const postCompanyAttendancesHandler = defineHandler({
  json: NewAttendancePeriodRequestSchema,
  response: NewAttendancePeriodResponseSchema,
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ResponseSchema,
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: UpdateAttendancePeriodRequestSchema,
  response: ResponseSchema,
})

export const getCompanyEmployeesHandler = defineHandler({ response: EmployeesResponseSchema })

export const postCompanyEmployeesHandler = defineHandler({
  form: z.object({
    'employee[department]': z.string().meta({ description: 'Employee department' }).exactOptional(),
    'employee[email]': z.string().meta({ description: 'Employee email' }),
    'employee[first_name]': z.string().meta({ description: 'Employee first name' }),
    'employee[gender]': z
      .enum(['male', 'female', 'diverse'])
      .meta({ description: 'Employee gender' })
      .exactOptional(),
    'employee[hire_date]': z.iso.date().meta({ description: 'Employee hire date' }).exactOptional(),
    'employee[last_name]': z.string().meta({ description: 'Employee last name' }),
    'employee[position]': z.string().meta({ description: 'Employee position' }).exactOptional(),
    'employee[weekly_hours]': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Employee weekly working hours' })
      .exactOptional(),
  }),
  response: ResponseSchema,
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: EmployeeResponseSchema,
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: z.object({
    employee_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    width: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(200)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(TimeOffTypeResourceSchema).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: z.object({
    start_date: z.iso.date().exactOptional(),
    end_date: z.iso.date().exactOptional(),
    updated_from: z.string().exactOptional(),
    updated_to: z.string().exactOptional(),
    employees: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(200)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: AbsencePeriodsResponseSchema,
})

export const postCompanyTimeOffsHandler = defineHandler({
  json: CreateTimeOffPeriodRequestSchema,
  response: z.object({ data: CreateTimeOffPeriodResponseSchema.exactOptional() }),
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AbsencePeriodResponseSchema,
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ResponseSchema,
})
