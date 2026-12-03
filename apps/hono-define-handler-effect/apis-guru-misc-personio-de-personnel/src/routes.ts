import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AbsenceEntitlementSchema = Schema.Struct({
  label: Schema.String,
  value: Schema.Array(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Struct({
          entitlement: Schema.optionalKey(Schema.Number),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      type: Schema.optionalKey(Schema.Literal('TimeOffType')),
    }),
  ),
})

export type AbsenceEntitlement = Schema.Schema.Type<typeof AbsenceEntitlementSchema>

export const AbsencePeriodResponseSchema = Schema.Struct({})

export type AbsencePeriodResponse = Schema.Schema.Type<typeof AbsencePeriodResponseSchema>

export const ResponseSchema = Schema.Struct({ data: Schema.Struct({}), success: Schema.Boolean })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const AbsencePeriodsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        attributes: Schema.Array(
          Schema.Struct({
            certificate: Schema.optionalKey(
              Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
            ),
            created_at: Schema.optionalKey(Schema.String),
            days_count: Schema.optionalKey(Schema.Number),
            employee: Schema.optionalKey(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      email: Schema.optionalKey(Schema.String),
                      first_name: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      last_name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
            end_date: Schema.optionalKey(Schema.String),
            half_day_end: Schema.optionalKey(Schema.Number),
            half_day_start: Schema.optionalKey(Schema.Number),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            start_date: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            time_off_type: Schema.optionalKey(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
        type: Schema.String,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AbsencePeriodsResponse = Schema.Schema.Type<typeof AbsencePeriodsResponseSchema>

export const AttendancePeriodsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              break: Schema.Number.check(Schema.isInt()),
              comment: Schema.String,
              date: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              employee: Schema.Number.check(Schema.isInt()),
              end_time: Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)),
              is_holiday: Schema.Boolean,
              is_on_time_off: Schema.Boolean,
              start_time: Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)),
            }),
          ),
          id: Schema.Number.check(Schema.isInt()),
          type: Schema.String,
        }),
      ),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttendancePeriodsResponse = Schema.Schema.Type<typeof AttendancePeriodsResponseSchema>

export const AttributeSchema = Schema.Struct({ label: Schema.String, value: Schema.Struct({}) })

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const CostCentersSchema = AttributeSchema

export type CostCenters = Schema.Schema.Type<typeof CostCentersSchema>

export const CreateTimeOffPeriodRequestSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
  employee_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Employee identifier' }),
  end_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Absence end date as YYYY-MM-DD' }),
  half_day_end: Schema.Boolean.annotate({ description: 'Weather the end date is a half-day off' }),
  half_day_start: Schema.Boolean.annotate({
    description: 'Weather the start date is a half-day off',
  }),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Absence start date as YYYY-MM-DD' }),
  time_off_type_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time-off type identifier',
  }),
})

export type CreateTimeOffPeriodRequest = Schema.Schema.Type<typeof CreateTimeOffPeriodRequestSchema>

export const CreateTimeOffPeriodResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        attributes: Schema.optionalKey(
          Schema.Struct({
            certificate: Schema.optionalKey(
              Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
            ),
            created_at: Schema.optionalKey(Schema.String),
            days_count: Schema.optionalKey(Schema.Number),
            employee: Schema.optionalKey(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      email: Schema.optionalKey(Schema.String),
                      first_name: Schema.optionalKey(Schema.String),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      last_name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
            end_date: Schema.optionalKey(Schema.String),
            half_day_end: Schema.optionalKey(Schema.Number),
            half_day_start: Schema.optionalKey(Schema.Number),
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            start_date: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            time_off_type: Schema.optionalKey(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literal('TimeOffPeriod').annotate({
            description: 'Time-off period resource name',
          }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateTimeOffPeriodResponse = Schema.Schema.Type<
  typeof CreateTimeOffPeriodResponseSchema
>

export const DepartmentSchema = AttributeSchema

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const DetailedErrorResponseSchema = Schema.Struct({
  error: Schema.Struct({
    code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    detailed_message: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          break: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          comment: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          employee: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          end_time: Schema.optionalKey(Schema.String),
          error_msg: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          start_time: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    message: Schema.optionalKey(Schema.String),
  }),
  success: Schema.Boolean,
})

export type DetailedErrorResponse = Schema.Schema.Type<typeof DetailedErrorResponseSchema>

export const HolidayCalendarSchema = AttributeSchema

export type HolidayCalendar = Schema.Schema.Type<typeof HolidayCalendarSchema>

export const OfficeSchema = AttributeSchema

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const WorkScheduleSchema = AttributeSchema

export type WorkSchedule = Schema.Schema.Type<typeof WorkScheduleSchema>

type EmployeeType = {
  attributes: readonly {
    absence_entitlement?: Schema.Schema.Type<typeof AbsenceEntitlementSchema>
    contract_end_date?: Schema.Schema.Type<typeof AttributeSchema>
    cost_centers?: Schema.Schema.Type<typeof CostCentersSchema>
    created_at?: Schema.Schema.Type<typeof AttributeSchema>
    department?: Schema.Schema.Type<typeof DepartmentSchema>
    email?: Schema.Schema.Type<typeof AttributeSchema>
    employment_type?: Schema.Schema.Type<typeof AttributeSchema>
    first_name?: Schema.Schema.Type<typeof AttributeSchema>
    fix_salary?: Schema.Schema.Type<typeof AttributeSchema>
    gender?: Schema.Schema.Type<typeof AttributeSchema>
    hire_date?: Schema.Schema.Type<typeof AttributeSchema>
    holiday_calendar?: Schema.Schema.Type<typeof HolidayCalendarSchema>
    hourly_salary?: Schema.Schema.Type<typeof AttributeSchema>
    id?: Schema.Schema.Type<typeof AttributeSchema>
    last_name?: Schema.Schema.Type<typeof AttributeSchema>
    office?: Schema.Schema.Type<typeof OfficeSchema>
    position?: Schema.Schema.Type<typeof AttributeSchema>
    probation_period_end?: Schema.Schema.Type<typeof AttributeSchema>
    status?: Schema.Schema.Type<typeof AttributeSchema>
    supervisor?: Schema.Schema.Type<typeof SupervisorSchema>
    termination_date?: Schema.Schema.Type<typeof AttributeSchema>
    termination_reason?: Schema.Schema.Type<typeof AttributeSchema>
    termination_type?: Schema.Schema.Type<typeof AttributeSchema>
    vacation_day_balance?: Schema.Schema.Type<typeof AttributeSchema>
    weekly_working_hours?: Schema.Schema.Type<typeof AttributeSchema>
    work_schedule?: Schema.Schema.Type<typeof WorkScheduleSchema>
  }[]
  type: string
}

export const EmployeeSchema: Schema.Codec<EmployeeType, unknown> = Schema.Struct({
  attributes: Schema.Array(
    Schema.Struct({
      absence_entitlement: Schema.optionalKey(AbsenceEntitlementSchema),
      contract_end_date: Schema.optionalKey(AttributeSchema),
      cost_centers: Schema.optionalKey(CostCentersSchema),
      created_at: Schema.optionalKey(AttributeSchema),
      department: Schema.optionalKey(DepartmentSchema),
      email: Schema.optionalKey(AttributeSchema),
      employment_type: Schema.optionalKey(AttributeSchema),
      first_name: Schema.optionalKey(AttributeSchema),
      fix_salary: Schema.optionalKey(AttributeSchema),
      gender: Schema.optionalKey(AttributeSchema),
      hire_date: Schema.optionalKey(AttributeSchema),
      holiday_calendar: Schema.optionalKey(HolidayCalendarSchema),
      hourly_salary: Schema.optionalKey(AttributeSchema),
      id: Schema.optionalKey(AttributeSchema),
      last_name: Schema.optionalKey(AttributeSchema),
      office: Schema.optionalKey(OfficeSchema),
      position: Schema.optionalKey(AttributeSchema),
      probation_period_end: Schema.optionalKey(AttributeSchema),
      status: Schema.optionalKey(AttributeSchema),
      supervisor: Schema.optionalKey(Schema.suspend(() => SupervisorSchema)),
      termination_date: Schema.optionalKey(AttributeSchema),
      termination_reason: Schema.optionalKey(AttributeSchema),
      termination_type: Schema.optionalKey(AttributeSchema),
      vacation_day_balance: Schema.optionalKey(AttributeSchema),
      weekly_working_hours: Schema.optionalKey(AttributeSchema),
      work_schedule: Schema.optionalKey(WorkScheduleSchema),
    }),
  ),
  type: Schema.String,
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

type SupervisorType = Schema.Schema.Type<typeof AttributeSchema>

export const SupervisorSchema: Schema.Codec<SupervisorType, unknown> = AttributeSchema

export type Supervisor = Schema.Schema.Type<typeof SupervisorSchema>

export const EmployeeResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(EmployeeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmployeeResponse = Schema.Schema.Type<typeof EmployeeResponseSchema>

export const EmployeesResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(EmployeeSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmployeesResponse = Schema.Schema.Type<typeof EmployeesResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.Struct({
    code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    message: Schema.optionalKey(Schema.String),
  }),
  success: Schema.Boolean,
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const NewAttendancePeriodRequestSchema = Schema.Struct({
  attendances: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        break: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Break in minutes' }),
        comment: Schema.String.annotate({ description: 'Optional comment' }),
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Attendance date as YYYY-MM-DD' }),
        employee: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Employee identifier',
        }),
        end_time: Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
          description: 'End time as HH:MM',
        }),
        start_time: Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
          description: 'Start time as HH:MM',
        }),
      }),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type NewAttendancePeriodRequest = Schema.Schema.Type<typeof NewAttendancePeriodRequestSchema>

export const NewAttendancePeriodResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        message: Schema.optionalKey(Schema.String),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NewAttendancePeriodResponse = Schema.Schema.Type<
  typeof NewAttendancePeriodResponseSchema
>

export const TimeOffTypeResourceSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'identifier' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('TimeOffType').annotate({ description: 'Time-off type resource name' }),
  ),
})

export type TimeOffTypeResource = Schema.Schema.Type<typeof TimeOffTypeResourceSchema>

export const UpdateAttendancePeriodRequestSchema = Schema.Struct({
  break: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Break in minutes' }),
  ),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Optional comment' })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Attendance date as YYYY-MM-DD' }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
      description: 'End time as HH:MM',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
      description: 'Start time as HH:MM',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { break: 35, comment: null, date: '2019-03-17', end_time: '12:00', start_time: '9:00' },
  ],
})

export type UpdateAttendancePeriodRequest = Schema.Schema.Type<
  typeof UpdateAttendancePeriodRequestSchema
>

export const AuthSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getCompanyAttendancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      updated_from: Schema.optionalKey(Schema.String),
      updated_to: Schema.optionalKey(Schema.String),
      employees: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttendancePeriodsResponseSchema),
})

export const postCompanyAttendancesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewAttendancePeriodRequestSchema),
  response: Schema.toStandardSchemaV1(NewAttendancePeriodResponseSchema),
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAttendancePeriodRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getCompanyEmployeesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmployeesResponseSchema),
})

export const postCompanyEmployeesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'employee[department]': Schema.optionalKey(
        Schema.String.annotate({ description: 'Employee department' }),
      ),
      'employee[email]': Schema.String.annotate({ description: 'Employee email' }),
      'employee[first_name]': Schema.String.annotate({ description: 'Employee first name' }),
      'employee[gender]': Schema.optionalKey(
        Schema.Literals(['male', 'female', 'diverse']).annotate({ description: 'Employee gender' }),
      ),
      'employee[hire_date]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Employee hire date' }),
      ),
      'employee[last_name]': Schema.String.annotate({ description: 'Employee last name' }),
      'employee[position]': Schema.optionalKey(
        Schema.String.annotate({ description: 'Employee position' }),
      ),
      'employee[weekly_hours]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Employee weekly working hours' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeResponseSchema),
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TimeOffTypeResourceSchema)),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_from: Schema.optionalKey(Schema.String),
      updated_to: Schema.optionalKey(Schema.String),
      employees: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AbsencePeriodsResponseSchema),
})

export const postCompanyTimeOffsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTimeOffPeriodRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CreateTimeOffPeriodResponseSchema) }),
  ),
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AbsencePeriodResponseSchema),
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})
