import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendancePeriodsResponseSchema,
  CreateTimeOffPeriodRequestSchema,
  CreateTimeOffPeriodResponseSchema,
  DetailedErrorResponseSchema,
  EmployeeResponseSchema,
  EmployeesResponseSchema,
  ErrorResponseSchema,
  NewAttendancePeriodRequestSchema,
  NewAttendancePeriodResponseSchema,
  ResponseSchema,
  TimeOffTypeResourceSchema,
  UpdateAttendancePeriodRequestSchema,
} from '../components'

export const companyHandler = new Hono()
  .get(
    '/company/attendances',
    describeRoute({
      description:
        'This endpoint is responsible for fetching attendance data for the company employees. It is possible to paginate results, filter by period, the date and/or time it was updated, and/or specific employees. The result will contain a list of attendance periods, structured as defined here.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          break: 50,
                          comment: 'I was productive as hell',
                          date: '2017-01-17',
                          employee: 325659,
                          end_time: '18:00',
                          is_holiday: false,
                          is_on_time_off: false,
                          start_time: '9:00',
                          updated_at: '2017-01-17T16:41:08+00:00',
                        },
                        id: 1234,
                        type: 'AttendancePeriod',
                      },
                      {
                        attributes: {
                          break: 60,
                          comment: UpdateAttendancePeriodRequestExampleCommentSchema,
                          date: '2017-01-18',
                          employee: 325660,
                          end_time: '18:30',
                          is_holiday: false,
                          is_on_time_off: true,
                          start_time: '9:30',
                          updated_at: '2017-01-18T16:41:08+01:00',
                        },
                        id: 1235,
                        type: 'AttendancePeriod',
                      },
                    ],
                    limit: 200,
                    offset: 0,
                    success: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AttendancePeriodsResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances',
    describeRoute({
      description:
        'This endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { data: { id: [1, 2], message: 'success' }, success: true } },
              },
              schema: resolver(Schema.toStandardSchemaV1(NewAttendancePeriodResponseSchema)),
            },
          },
          description: 'The attendance periods were created successfully',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: {
                      code: 400,
                      detailed_message: [
                        {
                          break: 60,
                          comment: '',
                          date: '2017-01-01',
                          employee: 1234,
                          end_time: '18:00',
                          error_msg: UpdateAttendancePeriodRequestExampleCommentSchema,
                          id: 1,
                          start_time: '09:00',
                          success: true,
                        },
                        {
                          break: 60,
                          comment: '',
                          date: '2017-01-01',
                          employee: 1234,
                          end_time: '18:00',
                          error_msg: 'Existing overlapping attendances periods',
                          id: UpdateAttendancePeriodRequestExampleCommentSchema,
                          start_time: '09:00',
                          success: false,
                        },
                      ],
                      message: 'Error when trying to insert Attendances periods rows',
                    },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(DetailedErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewAttendancePeriodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/:id',
    describeRoute({
      description:
        'This endpoint is responsible for deleting attendance data for the company employees.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { data: { message: 'The attendance period was deleted.' }, success: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: 'Success response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: { code: 404, message: 'The attendance period was not found.' },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found response',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/:id',
    describeRoute({
      description:
        'This endpoint is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { data: { message: 'The attendance period was updated.' }, success: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: 'Success response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: { code: 404, message: 'The attendance period was not found.' },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found response',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAttendancePeriodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees',
    describeRoute({
      description: 'List Employees',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          absence_entitlement: {
                            label: 'Absence entitlement',
                            value: [
                              {
                                attributes: { entitlement: 30, id: 12345, name: 'Paid Vacation' },
                                type: 'TimeOffType',
                              },
                              {
                                attributes: { entitlement: 0, id: 12346, name: 'Parental leave' },
                                type: 'TimeOffType',
                              },
                              {
                                attributes: { entitlement: 0, id: 12347, name: 'Sick days' },
                                type: 'TimeOffType',
                              },
                            ],
                          },
                          contract_end_date: {
                            label: 'Contract ends',
                            value: UpdateAttendancePeriodRequestExampleCommentSchema,
                          },
                          cost_centers: {
                            label: 'Cost center',
                            value: [
                              {
                                attributes: { id: 320, name: 'Cost Center One', percentage: 50 },
                                type: 'CostCenter',
                              },
                              {
                                attributes: { id: 321, name: 'Cost Center Two', percentage: 50 },
                                type: 'CostCenter',
                              },
                            ],
                          },
                          created_at: { label: 'created_at', value: '2016-10-20T16:15:55+0200' },
                          department: {
                            label: 'Department',
                            value: { attributes: { name: 'Marketing' }, type: 'Department' },
                          },
                          dynamic_21827: { label: 'IBAN', value: 'DE98 8989 9898 0000 8989 00' },
                          dynamic_24407: { label: 'Titel', value: 'Dr' },
                          email: { label: 'Email', value: 'andreas.anderson@demo.com' },
                          employment_type: { label: 'Employment type', value: 'internal' },
                          first_name: { label: 'First name', value: 'Andreas' },
                          fix_salary: { label: 'Fix salary', value: 4000 },
                          gender: { label: 'Gender', value: 'male' },
                          hire_date: { label: 'Hire date', value: '2012-02-01T00:00:00+0100' },
                          holiday_calendar: {
                            label: 'Holiday Calendar',
                            value: {
                              attributes: {
                                country: 'DE',
                                id: 931,
                                name: 'DE (Hamburg) Feiertage',
                                state: 'Hamburg',
                              },
                              type: 'HolidayCalendar',
                            },
                          },
                          hourly_salary: { label: 'Hourly salary', value: 0 },
                          id: { label: 'id', value: 83752 },
                          last_modified_at: {
                            label: 'Last modified',
                            value: '2016-10-22T16:15:55+0200',
                          },
                          last_name: { label: 'Last name', value: 'Anderson' },
                          last_working_day: {
                            label: 'Last working day',
                            value: '2017-02-28T00:00:00+0200',
                          },
                          office: {
                            label: 'Office',
                            value: { attributes: { name: 'Munich' }, type: 'Office' },
                          },
                          position: { label: 'Position', value: 'Online Marketing Specialist' },
                          probation_period_end: {
                            label: 'Probation period end',
                            value: '2012-07-31T00:00:00+0200',
                          },
                          profile_picture: {
                            label: 'Profile Picture',
                            value:
                              'http://api.dev.personio.de/v1/company/employees/2/profile-picture',
                          },
                          status: { label: 'Status', value: 'active' },
                          supervisor: {
                            label: 'Supervisor',
                            value: {
                              attributes: {
                                email: { label: 'Email', value: 'max.mustermann@example.org' },
                                first_name: { label: 'First name', value: 'Max' },
                                id: { label: 'id', value: 423506 },
                                last_name: { label: 'Last name', value: 'Mustermann' },
                              },
                              type: 'Employee',
                            },
                          },
                          termination_date: {
                            label: 'Termination date',
                            value: UpdateAttendancePeriodRequestExampleCommentSchema,
                          },
                          termination_reason: { label: 'Termination reason', value: '' },
                          termination_type: { label: 'Termination type', value: '' },
                          vacation_day_balance: { label: 'Vacation day balance', value: 28.5 },
                          weekly_working_hours: { label: 'Weekly hours', value: '40' },
                          work_schedule: {
                            label: 'Work Schedule',
                            value: {
                              attributes: {
                                friday: '06:00',
                                id: 123,
                                monday: '08:30',
                                name: 'Standard Hours',
                                saturday: '00:00',
                                sunday: '00:00',
                                thursday: '08:30',
                                tuesday: '08:30',
                                wednesday: '08:30',
                              },
                              type: 'WorkSchedule',
                            },
                          },
                        },
                        type: 'Employee',
                      },
                    ],
                    success: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(EmployeesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/employees',
    describeRoute({
      description:
        'Creates new employee. Status of the employee will be set to `active` if `hire_date` provided is in past. Otherwise status will be set to `onboarding`. This endpoint will respond with `id` of created employee in case of success.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { data: { id: 81723, message: 'success' }, success: true } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: 'Successful creation of a employee',
        },
      },
      summary: 'Create an employee',
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'employee[department]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee department' }),
          ),
          'employee[email]': Schema.String.annotate({ description: 'Employee email' }),
          'employee[first_name]': Schema.String.annotate({ description: 'Employee first name' }),
          'employee[gender]': Schema.optionalKey(
            Schema.Literals(['male', 'female', 'diverse']).annotate({
              description: 'Employee gender',
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id',
    describeRoute({
      description: 'Show employee by ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        absence_entitlement: {
                          label: 'Absence entitlement',
                          value: [
                            {
                              attributes: { entitlement: 30, id: 12345, name: 'Paid Vacation' },
                              type: 'TimeOffType',
                            },
                            {
                              attributes: { entitlement: 0, id: 12346, name: 'Parental leave' },
                              type: 'TimeOffType',
                            },
                            {
                              attributes: { entitlement: 0, id: 12347, name: 'Sick days' },
                              type: 'TimeOffType',
                            },
                          ],
                        },
                        contract_end_date: {
                          label: 'Contract ends',
                          value: UpdateAttendancePeriodRequestExampleCommentSchema,
                        },
                        cost_centers: {
                          label: 'Cost center',
                          value: [
                            {
                              attributes: { id: 320, name: 'Cost Center One', percentage: 50 },
                              type: 'CostCenter',
                            },
                            {
                              attributes: { id: 321, name: 'Cost Center Two', percentage: 50 },
                              type: 'CostCenter',
                            },
                          ],
                        },
                        created_at: { label: 'created_at', value: '2016-10-20T16:15:55+0200' },
                        department: {
                          label: 'Department',
                          value: { attributes: { name: 'Marketing' }, type: 'Department' },
                        },
                        dynamic_21827: { label: 'IBAN', value: 'DE98 8989 9898 0000 8989 00' },
                        dynamic_24407: { label: 'Titel', value: 'Dr' },
                        email: { label: 'Email', value: 'andreas.anderson@demo.com' },
                        employment_type: { label: 'Employment type', value: 'internal' },
                        first_name: { label: 'First name', value: 'Andreas' },
                        fix_salary: { label: 'Fix salary', value: 4000 },
                        gender: { label: 'Gender', value: 'male' },
                        hire_date: { label: 'Hire date', value: '2012-02-01T00:00:00+0100' },
                        holiday_calendar: {
                          label: 'Holiday Calendar',
                          value: {
                            attributes: {
                              country: 'DE',
                              id: 931,
                              name: 'DE (Hamburg) Feiertage',
                              state: 'Hamburg',
                            },
                            type: 'HolidayCalendar',
                          },
                        },
                        hourly_salary: { label: 'Hourly salary', value: 0 },
                        id: { label: 'id', value: 83752 },
                        last_modified_at: {
                          label: 'Last modified',
                          value: '2016-10-22T16:15:55+0200',
                        },
                        last_name: { label: 'Last name', value: 'Anderson' },
                        last_working_day: {
                          label: 'Last working day',
                          value: '2017-02-28T00:00:00+0200',
                        },
                        office: {
                          label: 'Office',
                          value: { attributes: { name: 'Munich' }, type: 'Office' },
                        },
                        position: { label: 'Position', value: 'Online Marketing Specialist' },
                        probation_period_end: {
                          label: 'Probation period end',
                          value: '2012-07-31T00:00:00+0200',
                        },
                        status: { label: 'Status', value: 'active' },
                        supervisor: {
                          label: 'Supervisor',
                          value: {
                            attributes: {
                              email: { label: 'Email', value: 'max.mustermann@example.org' },
                              first_name: { label: 'First name', value: 'Max' },
                              id: { label: 'id', value: 423506 },
                              last_name: { label: 'Last name', value: 'Mustermann' },
                            },
                            type: 'Employee',
                          },
                        },
                        termination_date: {
                          label: 'Termination date',
                          value: UpdateAttendancePeriodRequestExampleCommentSchema,
                        },
                        termination_reason: { label: 'Termination reason', value: '' },
                        termination_type: { label: 'Termination type', value: '' },
                        vacation_day_balance: { label: 'Vacation day balance', value: 28.5 },
                        weekly_working_hours: { label: 'Weekly hours', value: '40' },
                        work_schedule: {
                          label: 'Work Schedule',
                          value: {
                            attributes: {
                              friday: '06:00',
                              id: 123,
                              monday: '08:30',
                              name: 'Standard Hours',
                              saturday: '00:00',
                              sunday: '00:00',
                              thursday: '08:30',
                              tuesday: '08:30',
                              wednesday: '08:30',
                            },
                            type: 'WorkSchedule',
                          },
                        },
                      },
                      type: 'Employee',
                    },
                    success: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(EmployeeResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    describeRoute({
      description: 'Show employee profile picture',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'OK',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-off-types',
    describeRoute({
      description:
        "Provides a list of available time-off types, for example 'Paid vacation', 'Parental leave' or 'Home office'",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { attributes: { name: 'Paid vacation' }, id: 1234, type: 'TimeOffType' },
                      { attributes: { name: 'Home office' }, id: 1235, type: 'TimeOffType' },
                    ],
                    success: true,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(TimeOffTypeResourceSchema)),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs',
    describeRoute({
      description:
        'This endpoint is responsible for fetching absence data for the company employees. It is possible to paginate results, filter by period and/or specific employees. The result will contain a list of absence periods, structured as defined here.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          certificate: { status: 'not-required' },
                          created_at: '2017-01-17T10:32:18+0100',
                          days_count: 3,
                          employee: {
                            attributes: {
                              email: { label: 'Email', value: 'michael.miller@demo.com' },
                              first_name: { label: 'First name', value: 'Michael' },
                              id: { label: 'id', value: 4567 },
                              last_name: { label: 'Last name', value: 'Miller' },
                            },
                            type: 'Employee',
                          },
                          end_date: '2017-12-29T00:00:00+0100',
                          half_day_end: 0,
                          half_day_start: 0,
                          id: 12345,
                          start_date: '2017-12-27T00:00:00+0100',
                          status: 'approved',
                          time_off_type: {
                            attributes: { id: 54321, name: 'Vacation' },
                            type: 'TimeOffType',
                          },
                        },
                        type: 'TimeOffPeriod',
                      },
                    ],
                    success: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AbsencePeriodsResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/time-offs',
    describeRoute({
      description:
        'This endpoint is responsible for adding absence data for the company employees.',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        certificate: { status: 'not-required' },
                        created_at: '2017-01-17T10:32:18+0100',
                        days_count: 3,
                        employee: {
                          attributes: {
                            email: { label: 'Email', value: 'michael.miller@demo.com' },
                            first_name: { label: 'First name', value: 'Michael' },
                            id: { label: 'id', value: 4567 },
                            last_name: { label: 'Last name', value: 'Miller' },
                          },
                          type: 'Employee',
                        },
                        end_date: '2017-12-29T00:00:00+0100',
                        half_day_end: 0,
                        half_day_start: 0,
                        id: 12345,
                        start_date: '2017-12-27T00:00:00+0100',
                        status: 'approved',
                        time_off_type: {
                          attributes: { id: 54321, name: 'Vacation' },
                          type: 'TimeOffType',
                        },
                      },
                      type: 'TimeOffPeriod',
                    },
                    success: true,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CreateTimeOffPeriodResponseSchema) }),
                ),
              ),
            },
          },
          description: 'The absence period was created successfully',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: { code: 400, message: 'Error when trying to insert absence period' },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { error: { code: 0, message: 'Something went wrong' }, success: false },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Employee or Absence type not found',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: {
                      code: 0,
                      error_data: '{...}',
                      message: 'The given data failed to pass validation.',
                    },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateTimeOffPeriodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs/:id',
    describeRoute({
      description: 'Absence Period',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        certificate: { status: 'not-required' },
                        created_at: '2017-01-17T10:32:18+0100',
                        days_count: 3,
                        employee: {
                          attributes: {
                            email: { label: 'Email', value: 'michael.miller@demo.com' },
                            first_name: { label: 'First name', value: 'Michael' },
                            id: { label: 'id', value: 2367 },
                            last_name: { label: 'Last name', value: 'Miller' },
                          },
                          type: 'Employee',
                        },
                        end_date: '2017-12-29T00:00:00+0100',
                        half_day_end: 0,
                        half_day_start: 0,
                        id: 12345,
                        start_date: '2017-12-27T00:00:00+0100',
                        status: 'approved',
                        time_off_type: {
                          attributes: { id: 45678, name: 'Vacation' },
                          type: 'TimeOffType',
                        },
                      },
                      type: 'TimeOffPeriod',
                    },
                    success: true,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(AbsencePeriodResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/time-offs/:id',
    describeRoute({
      description:
        'This endpoint is responsible for deleting absence period data for the company employees.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { data: { message: 'The absence period was deleted.' }, success: true },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: 'Success response',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error: { code: 404, message: 'The absence period was not found.' },
                    success: false,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found response',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
