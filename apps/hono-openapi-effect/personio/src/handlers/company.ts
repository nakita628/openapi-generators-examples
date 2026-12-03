import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DocumentUploadFailedWithBadDocumentCategoryResponseSchema,
  DocumentUploadFailedWithUnsupportedFileTypeResponseSchema,
  DocumentUploadSuccessResponseSchema,
  DocumentCategoriesResponseSchema,
  DeletedAbsenceResponseSchema,
  DeletedAttendanceResponseSchema,
  UpdatedAttendanceResponseSchema,
  ErrorResponseSchema,
  ErrorCreateAbsenceResponseSchema,
  ErrorAbsenceResponseSchema,
  ErrorInsertingAbsenceResponseSchema,
  AttendanceCreateUpdate400ErrorResponseSchema,
  AttendanceDelete400ErrorResponseSchema,
  Attendance404ErrorResponseSchema,
  Employee404ErrorResponseSchema,
  EmployeeCreatedResponseSchema,
  EmployeeCreationErrorResponseSchema,
  EmployeeUpdatedResponseSchema,
  EmployeeUpdateErrorResponseSchema,
  EmployeesResponseSchema,
  EmployeeResponseSchema,
  EmployeeAbsenceBalanceSchema,
  ProjectSchema,
  AttendanceCreateRequestSchema,
  AttendanceUpdateRequestSchema,
  AttendancePeriodsResponseSchema,
  NewAttendancePeriodResponseSchema,
  TimeOffTypeResourceSchema,
  AbsencePeriodsResponseSchema,
  HourlyAbsencePeriodsResponseSchema,
  AbsencePeriodResponseSchema,
  HourlyAbsencePeriodResponseSchema,
  PublicListReportsResponseSchema,
  PublicReportResponseSchema,
  PublicListColumnsResponseSchema,
  PublicAPIExceptionSchema,
  _401UnauthorizedResponseResponse,
  _403ForbiddenResponseResponse,
} from '../components'

export const companyHandler = new Hono()
  .get(
    '/company/employees',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description: 'List Company Employees',
      summary: 'List Employees',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeesResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    metadata: { total_elements: 2, current_page: 0, total_pages: 3 },
                    offset: 0,
                    limit: 20,
                    data: [
                      {
                        type: 'Employee',
                        attributes: {
                          id: { label: 'ID', value: 1, type: 'integer', universal_id: 'id' },
                          first_name: {
                            label: 'First name',
                            value: 'Alexander',
                            type: 'standard',
                            universal_id: 'first_name',
                          },
                          last_name: {
                            label: 'Last name',
                            value: 'Bergmann',
                            type: 'standard',
                            universal_id: 'last_name',
                          },
                          preferred_name: {
                            label: 'Name (preferred)',
                            value: 'Alexander Bergmann',
                            type: 'standard',
                            universal_id: 'preferred_name',
                          },
                          email: {
                            label: 'Email',
                            value: 'alexander.bergmann@demo.email',
                            type: 'standard',
                            universal_id: 'email',
                          },
                          gender: {
                            label: 'Gender',
                            value: 'male',
                            type: 'standard',
                            universal_id: 'gender',
                          },
                          status: {
                            label: 'Status',
                            value: 'active',
                            type: 'standard',
                            universal_id: 'status',
                          },
                          position: {
                            label: 'Position',
                            value: 'CTO',
                            type: 'standard',
                            universal_id: 'position',
                          },
                          supervisor: {
                            label: 'Supervisor',
                            value: {
                              type: 'Employee',
                              attributes: {
                                id: { label: 'ID', value: 2, type: 'integer', universal_id: 'id' },
                              },
                            },
                            type: 'standard',
                            universal_id: 'supervisor',
                          },
                          employment_type: {
                            label: 'Employment type',
                            value: 'external',
                            type: 'standard',
                            universal_id: 'employment_type',
                          },
                          weekly_working_hours: {
                            label: 'Weekly hours',
                            value: '40',
                            type: 'standard',
                            universal_id: 'weekly_working_hours',
                          },
                          hire_date: {
                            label: 'Hire date',
                            value: '2014-11-09T00:00:00+01:00',
                            type: 'date',
                            universal_id: 'hire_date',
                          },
                          contract_end_date: {
                            label: 'Contract ends',
                            value: null,
                            type: 'date',
                            universal_id: 'contract_end_date',
                          },
                          termination_date: {
                            label: 'Termination date',
                            value: null,
                            type: 'date',
                            universal_id: 'termination_date',
                          },
                          termination_type: {
                            label: 'Termination type',
                            value: null,
                            type: 'standard',
                            universal_id: 'termination_type',
                          },
                          termination_reason: {
                            label: 'Termination reason',
                            value: null,
                            type: 'standard',
                            universal_id: 'termination_reason',
                          },
                          probation_period_end: {
                            label: 'Probation period end',
                            value: null,
                            type: 'date',
                            universal_id: 'probation_period_end',
                          },
                          created_at: {
                            label: 'created_at',
                            value: '2017-05-23T09:49:03+02:00',
                            type: 'date',
                            universal_id: 'created_at',
                          },
                          last_modified_at: {
                            label: 'Last modified',
                            value: '2020-11-18T17:33:55+01:00',
                            type: 'date',
                            universal_id: 'last_modified_at',
                          },
                          subcompany: {
                            label: 'Subcompany',
                            value: {
                              type: 'Subcompany',
                              attributes: { id: 7033, name: 'CS Demo GmbH' },
                            },
                            type: 'standard',
                            universal_id: 'subcompany',
                          },
                          office: {
                            label: 'Workplace',
                            value: { type: 'Office', attributes: { id: 131014, name: 'Munich' } },
                            type: 'standard',
                            universal_id: 'office',
                          },
                          department: {
                            label: 'Department',
                            value: {
                              type: 'Department',
                              attributes: { id: 281521, name: 'Customer Support' },
                            },
                            type: 'standard',
                            universal_id: 'department',
                          },
                          cost_centers: {
                            label: 'Cost center',
                            value: [
                              {
                                type: 'CostCenter',
                                attributes: { id: 82957, name: 'Cost center 1', percentage: 100 },
                              },
                            ],
                            type: 'standard',
                            universal_id: 'cost_centers',
                          },
                          holiday_calendar: {
                            label: 'Public holidays',
                            value: {
                              type: 'HolidayCalendar',
                              attributes: {
                                id: 2,
                                name: 'Deutschland (Bayern) Feiertage',
                                country: 'DE',
                                state: 'Bayern',
                              },
                            },
                            type: 'standard',
                            universal_id: 'holiday_calendar',
                          },
                          absence_entitlement: {
                            label: 'Absence entitlement',
                            value: [
                              {
                                type: 'TimeOffType',
                                attributes: {
                                  id: 113437,
                                  name: 'Paid vacation',
                                  category: 'paid_vacation',
                                  entitlement: 24,
                                },
                              },
                            ],
                            type: 'standard',
                            universal_id: 'absence_entitlement',
                          },
                          work_schedule: {
                            label: 'Work schedule',
                            value: {
                              type: 'WorkSchedule',
                              attributes: {
                                id: 97188,
                                id_str: '97188',
                                name: 'Full-time, 40 hours without time tracking, (mon,tue,wed,thu,fri)',
                                valid_from: null,
                                monday: '08:00',
                                tuesday: '08:00',
                                wednesday: '08:00',
                                thursday: '08:00',
                                friday: '08:00',
                                saturday: '00:00',
                                sunday: '00:00',
                              },
                            },
                            type: 'standard',
                            universal_id: 'work_schedule',
                          },
                          fix_salary: {
                            label: 'Fix salary',
                            value: 3000,
                            type: 'decimal',
                            universal_id: 'fix_salary',
                            currency: 'EUR',
                          },
                          fix_salary_interval: {
                            label: 'Salary interval',
                            value: 'monthly',
                            type: 'standard',
                            universal_id: 'fix_salary_interval',
                          },
                          hourly_salary: {
                            label: 'Hourly salary',
                            value: 0,
                            type: 'decimal',
                            universal_id: 'hourly_salary',
                            currency: 'EUR',
                          },
                          vacation_day_balance: {
                            label: 'Vacation day balance',
                            value: 2,
                            type: 'decimal',
                            universal_id: 'vacation_day_balance',
                          },
                          last_working_day: {
                            label: 'Last day of work',
                            value: null,
                            type: 'date',
                            universal_id: 'last_working_day',
                          },
                          profile_picture: {
                            label: 'Profile Picture',
                            value:
                              'https://api.personio.de/v1/company/employees/1132888/profile-picture',
                            type: 'standard',
                            universal_id: 'profile_picture',
                          },
                          team: {
                            label: 'Team',
                            value: { type: 'Team', attributes: { id: 59026, name: 'T_X' } },
                            type: 'standard',
                            universal_id: 'team',
                          },
                          dynamic_24407: {
                            label: 'Titel',
                            value: 'Dr',
                            universal_id: null,
                            type: 'standard',
                          },
                          dynamic_21827: {
                            label: 'IBAN',
                            value: 'DE98 8989 9898 0000 8989 00',
                            universal_id: 'iban',
                            type: 'standard',
                          },
                          dynamic_33400: {
                            label: 'Anniversary Date',
                            value: '2021-01-01',
                            universal_id: null,
                            type: 'date',
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
          email: Schema.optionalKey(Schema.String),
          'attributes[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['first_name', 'last_name']] }),
          ),
          updated_since: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2022-12-24T08:15:30'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/employees',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      summary: 'Create an Employee',
      description:
        "Creates a new employee. If the employee's status is not provided, it will be set based on the `hire_date` value - if it is in the past, status will be `active`, otherwise `onboarding`. This endpoint responds with the `id` of the created employee in case of success.\n",
      responses: {
        '200': {
          description: 'Successful creation of a employee',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeCreatedResponseSchema)),
              examples: {
                response: { value: { success: true, data: { id: 81723, message: 'success' } } },
              },
            },
          },
        },
        '422': {
          description: 'Employee creation failed due to invalid payload',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeCreationErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 422, message: 'Supervisor with ID 1 not found' },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee: Schema.optionalKey(
            Schema.Struct({
              email: Schema.String.annotate({
                description:
                  'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
                jsonSchemaExamples: ['john.dou@demo.com'],
              }),
              first_name: Schema.String.annotate({ jsonSchemaExamples: ['John'] }),
              last_name: Schema.String.annotate({ jsonSchemaExamples: ['Dou'] }),
              preferred_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['John Dou'] }),
              ),
              gender: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['male'] })),
              position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['developer'] }),
              ),
              subcompany: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['ACME'],
                }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['IT'],
                }),
              ),
              office: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['Madrid'],
                }),
              ),
              hire_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
                ).annotate({
                  description:
                    'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
                  jsonSchemaExamples: ['2020-01-31'],
                }),
              ),
              weekly_working_hours: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [40] }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
                  jsonSchemaExamples: ['active'],
                }),
              ),
              supervisor_id: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
                  jsonSchemaExamples: [5],
                }),
              ),
              custom_attributes: Schema.optionalKey(
                Schema.Struct({
                  'dynamic_{{ field uid }}': Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Dynamic field, represented by unique id.',
                      jsonSchemaExamples: ['German'],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'employee[email]': Schema.String.annotate({ description: 'Employee email' }),
          'employee[first_name]': Schema.String.annotate({ description: 'Employee first name' }),
          'employee[last_name]': Schema.String.annotate({ description: 'Employee last name' }),
          'employee[preferred_name]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee preferred name' }),
          ),
          'employee[gender]': Schema.optionalKey(
            Schema.Literals(['male', 'female', 'diverse']).annotate({
              description: 'Employee gender',
            }),
          ),
          'employee[position]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee position' }),
          ),
          'employee[department]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee department' }),
          ),
          'employee[hire_date]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
            ).annotate({
              description: 'Employee hire date. Format: yyyy-mm-dd',
              jsonSchemaExamples: ['2020-01-31'],
            }),
          ),
          'employee[weekly_working_hours]': Schema.optionalKey(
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
          'employee[supervisor_id]': Schema.optionalKey(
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
              .annotate({
                description:
                  'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
              }),
          ),
          'employee[status]': Schema.optionalKey(
            Schema.Literals(['onboarding', 'active', 'leave', 'inactive']).annotate({
              description: 'Employee status',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description: 'Get Employee by ID',
      summary: 'Get Employee by ID',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: {
                      type: 'Employee',
                      attributes: {
                        id: { label: 'ID', value: 1, type: 'integer', universal_id: 'id' },
                        first_name: {
                          label: 'First name',
                          value: 'Alexander',
                          type: 'standard',
                          universal_id: 'first_name',
                        },
                        last_name: {
                          label: 'Last name',
                          value: 'Bergmann',
                          type: 'standard',
                          universal_id: 'last_name',
                        },
                        preferred_name: {
                          label: 'Name (preferred)',
                          value: 'Alexander Bergmann',
                          type: 'standard',
                          universal_id: 'preferred_name',
                        },
                        email: {
                          label: 'Email',
                          value: 'alexander.bergmann@demo.email',
                          type: 'standard',
                          universal_id: 'email',
                        },
                        gender: {
                          label: 'Gender',
                          value: 'male',
                          type: 'standard',
                          universal_id: 'gender',
                        },
                        status: {
                          label: 'Status',
                          value: 'active',
                          type: 'standard',
                          universal_id: 'status',
                        },
                        position: {
                          label: 'Position',
                          value: 'CTO',
                          type: 'standard',
                          universal_id: 'position',
                        },
                        supervisor: {
                          label: 'Supervisor',
                          value: {
                            type: 'Employee',
                            attributes: {
                              id: { label: 'ID', value: 2, type: 'integer', universal_id: 'id' },
                            },
                          },
                          type: 'standard',
                          universal_id: 'supervisor',
                        },
                        employment_type: {
                          label: 'Employment type',
                          value: 'external',
                          type: 'standard',
                          universal_id: 'employment_type',
                        },
                        weekly_working_hours: {
                          label: 'Weekly hours',
                          value: '40',
                          type: 'standard',
                          universal_id: 'weekly_working_hours',
                        },
                        hire_date: {
                          label: 'Hire date',
                          value: '2014-11-09T00:00:00+01:00',
                          type: 'date',
                          universal_id: 'hire_date',
                        },
                        contract_end_date: {
                          label: 'Contract ends',
                          value: null,
                          type: 'date',
                          universal_id: 'contract_end_date',
                        },
                        termination_date: {
                          label: 'Termination date',
                          value: null,
                          type: 'date',
                          universal_id: 'termination_date',
                        },
                        termination_type: {
                          label: 'Termination type',
                          value: null,
                          type: 'standard',
                          universal_id: 'termination_type',
                        },
                        termination_reason: {
                          label: 'Termination reason',
                          value: null,
                          type: 'standard',
                          universal_id: 'termination_reason',
                        },
                        probation_period_end: {
                          label: 'Probation period end',
                          value: null,
                          type: 'date',
                          universal_id: 'probation_period_end',
                        },
                        created_at: {
                          label: 'created_at',
                          value: '2017-05-23T09:49:03+02:00',
                          type: 'date',
                          universal_id: 'created_at',
                        },
                        last_modified_at: {
                          label: 'Last modified',
                          value: '2020-11-18T17:33:55+01:00',
                          type: 'date',
                          universal_id: 'last_modified_at',
                        },
                        subcompany: {
                          label: 'Subcompany',
                          value: {
                            type: 'Subcompany',
                            attributes: { id: 7033, name: 'CS Demo GmbH' },
                          },
                          type: 'standard',
                          universal_id: 'subcompany',
                        },
                        office: {
                          label: 'Workplace',
                          value: { type: 'Office', attributes: { id: 131014, name: 'Munich' } },
                          type: 'standard',
                          universal_id: 'office',
                        },
                        department: {
                          label: 'Department',
                          value: {
                            type: 'Department',
                            attributes: { id: 281521, name: 'Customer Support' },
                          },
                          type: 'standard',
                          universal_id: 'department',
                        },
                        cost_centers: {
                          label: 'Cost center',
                          value: [
                            {
                              type: 'CostCenter',
                              attributes: { id: 82957, name: 'Cost center 1', percentage: 100 },
                            },
                          ],
                          type: 'standard',
                          universal_id: 'cost_centers',
                        },
                        holiday_calendar: {
                          label: 'Public holidays',
                          value: {
                            type: 'HolidayCalendar',
                            attributes: {
                              id: 2,
                              name: 'Deutschland (Bayern) Feiertage',
                              country: 'DE',
                              state: 'Bayern',
                            },
                          },
                          type: 'standard',
                          universal_id: 'holiday_calendar',
                        },
                        absence_entitlement: {
                          label: 'Absence entitlement',
                          value: [
                            {
                              type: 'TimeOffType',
                              attributes: {
                                id: 113437,
                                name: 'Paid vacation',
                                category: 'paid_vacation',
                                entitlement: 24,
                              },
                            },
                          ],
                          type: 'standard',
                          universal_id: 'absence_entitlement',
                        },
                        work_schedule: {
                          label: 'Work schedule',
                          value: {
                            type: 'WorkSchedule',
                            attributes: {
                              id: 97188,
                              id_str: '97188',
                              name: 'Full-time, 40 hours without time tracking, (mon,tue,wed,thu,fri)',
                              valid_from: null,
                              monday: '08:00',
                              tuesday: '08:00',
                              wednesday: '08:00',
                              thursday: '08:00',
                              friday: '08:00',
                              saturday: '00:00',
                              sunday: '00:00',
                            },
                          },
                          type: 'standard',
                          universal_id: 'work_schedule',
                        },
                        fix_salary: {
                          label: 'Fix salary',
                          value: 3000,
                          type: 'decimal',
                          universal_id: 'fix_salary',
                          currency: 'EUR',
                        },
                        fix_salary_interval: {
                          label: 'Salary interval',
                          value: 'monthly',
                          type: 'standard',
                          universal_id: 'fix_salary_interval',
                        },
                        hourly_salary: {
                          label: 'Hourly salary',
                          value: 0,
                          type: 'decimal',
                          universal_id: 'hourly_salary',
                          currency: 'EUR',
                        },
                        last_working_day: {
                          label: 'Last day of work',
                          value: null,
                          type: 'date',
                          universal_id: 'last_working_day',
                        },
                        profile_picture: {
                          label: 'Profile Picture',
                          value:
                            'https://api.personio.de/v1/company/employees/1132888/profile-picture',
                          type: 'standard',
                          universal_id: 'profile_picture',
                        },
                        team: {
                          label: 'Team',
                          value: { type: 'Team', attributes: { id: 59026, name: 'T_X' } },
                          type: 'standard',
                          universal_id: 'team',
                        },
                        dynamic_24407: {
                          label: 'Titel',
                          value: 'Dr',
                          universal_id: null,
                          type: 'standard',
                        },
                        dynamic_21827: {
                          label: 'IBAN',
                          value: 'DE98 8989 9898 0000 8989 00',
                          universal_id: 'iban',
                          type: 'standard',
                        },
                        dynamic_33400: {
                          label: 'Anniversary Date',
                          value: '2021-01-01',
                          universal_id: null,
                          type: 'date',
                        },
                        dynamic_180883: {
                          label: 'Birthday',
                          value: '1983-08-18',
                          universal_id: 'date_of_birth',
                          type: 'date',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Employee404ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'Es ist ein Problem aufgetreten ' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/employees/:employee_id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      summary: 'Update Employee by ID',
      description:
        "Updates an existing employee. Note: Only the fields that are listed in the body example are updatable. Attributes that are not part of the sample request body but are present inside the request are ignored. It's not possible to update the Email field.\n",
      responses: {
        '200': {
          description: 'Employee is updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeUpdatedResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Employee update failed due to invalid payload',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeUpdateErrorResponseSchema)),
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee: Schema.optionalKey(
            Schema.Struct({
              first_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['John'] }),
              ),
              last_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Dou'] }),
              ),
              preferred_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['John Dou'] }),
              ),
              gender: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['male'] })),
              position: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['developer'] }),
              ),
              subcompany: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['ACME'],
                }),
              ),
              department: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['IT'],
                }),
              ),
              office: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
                  jsonSchemaExamples: ['Madrid'],
                }),
              ),
              hire_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
                ).annotate({
                  description:
                    'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
                  jsonSchemaExamples: ['2020-01-31'],
                }),
              ),
              weekly_working_hours: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [40] }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Status of the employee.',
                  jsonSchemaExamples: ['active'],
                }),
              ),
              supervisor_id: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
                  jsonSchemaExamples: [5],
                }),
              ),
              custom_attributes: Schema.optionalKey(
                Schema.Struct({
                  'dynamic_{{ field uid }}': Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Dynamic field, represented by unique id.',
                      jsonSchemaExamples: ['German'],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'employee[first_name]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee first name' }),
          ),
          'employee[last_name]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee last name' }),
          ),
          'employee[preferred_name]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee preferred name' }),
          ),
          'employee[gender]': Schema.optionalKey(
            Schema.Literals(['male', 'female', 'diverse']).annotate({
              description: 'Employee gender',
            }),
          ),
          'employee[position]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee position' }),
          ),
          'employee[department]': Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee department' }),
          ),
          'employee[hire_date]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
            ).annotate({
              description: 'Employee hire date. Format: yyyy-mm-dd',
              jsonSchemaExamples: ['2020-01-31'],
            }),
          ),
          'employee[weekly_working_hours]': Schema.optionalKey(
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
          'employee[supervisor_id]': Schema.optionalKey(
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
              .annotate({
                description:
                  "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
              }),
          ),
          'employee[status]': Schema.optionalKey(
            Schema.Literals(['onboarding', 'active', 'leave', 'inactive']).annotate({
              description: 'Employee status',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/absences/balance',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description: 'Retrieve the absence balance for a specific employee',
      summary: 'Get Absence Balance for Employee',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeeAbsenceBalanceSchema)),
            },
          },
        },
        '404': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Employee404ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'Es ist ein Problem aufgetreten ' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/custom-attributes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description: 'This endpoint is an alias for `/company/employees/attributes`.',
      summary: 'List Allowed Custom Attributes',
      responses: { '200': { description: 'Please refer to `/company/employees/attributes`' } },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/attributes',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description:
        'Lists all the allowed atrributes per API credentials including custom (dynamic) attributes.',
      summary: 'List Allowed Attributes',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    success: true,
                    data: [
                      {
                        key: 'first_name',
                        label: 'First Name',
                        type: 'standard',
                        universal_id: 'first_name',
                        options: [],
                      },
                      {
                        key: 'last_name',
                        label: 'Last Name',
                        type: 'standard',
                        universal_id: 'last_name',
                        options: [],
                      },
                      {
                        key: 'dynamic_1',
                        label: 'IBAN',
                        type: 'standard',
                        universal_id: 'iban',
                        options: [],
                      },
                      {
                        key: 'dynamic_2',
                        label: 'Marital status',
                        type: 'list',
                        universal_id: null,
                        options: ['married', 'single'],
                      },
                      {
                        key: 'dynamic_3',
                        label: 'Language Skills',
                        type: 'tags',
                        universal_id: null,
                        options: ['English', 'French', 'Spanish', 'German'],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/employees/:employee_id/profile-picture/:width',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Employees'],
      description:
        "Show employee's profile picture. If profile picture is missing, the 404 error will be thrown. The `Profile Picture` attribute has to be whitelisted.",
      summary: 'Get Employee Profile Picture',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description:
            "When the employee doesn't exist or employee doesn't have profile picture set or Profile Picture attribute is not whitelisted, this error occurs.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Employee404ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'Etwas ist schiefgelaufen ...' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Attendances'],
      description:
        'This endpoint is deprecated, please use v2. Fetch attendance data for the company employees. The result can be `paginated` and `filtered` by period, the date and/or time they were updated, and/or specific employee/employees. The result contains a list of attendances.',
      deprecated: true,
      summary: 'List Attendances (deprecated)',
      responses: {
        '200': {
          description: 'The Attendance periods matching the provided filters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttendancePeriodsResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    metadata: { total_elements: 2, current_page: 0, total_pages: 3 },
                    offset: 0,
                    limit: 200,
                    data: [
                      {
                        id: 1234,
                        type: 'AttendancePeriod',
                        attributes: {
                          employee: 325659,
                          date: '2017-01-17',
                          start_time: '09:00',
                          end_time: '18:00',
                          updated_at: '2017-01-17T16:41:08+00:00',
                          status: 'confirmed',
                          break: 50,
                          comment: 'I was super productive',
                          is_holiday: false,
                          is_on_time_off: 'false,',
                          project: {
                            id: 567,
                            type: 'Project',
                            attributes: { name: 'A project name', active: true },
                          },
                        },
                      },
                      {
                        id: 1235,
                        type: 'AttendancePeriod',
                        attributes: {
                          employee: 325660,
                          date: '2017-01-18',
                          start_time: '09:30',
                          end_time: '18:30',
                          updated_at: '2017-01-18T16:41:08+01:00',
                          status: 'pending',
                          break: 60,
                          comment: "I wasn't productive",
                          is_holiday: false,
                          is_on_time_off: true,
                          project: null,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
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
          includePending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'employees[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: ['?employees[]=1&employees[]=2'] }),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Attendances'],
      description:
        'This endpoint is deprecated, please use v2. The endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
      deprecated: true,
      summary: 'Create an Attendance (deprecated)',
      responses: {
        '200': {
          description: 'The attendance periods are successfully created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NewAttendancePeriodResponseSchema)),
              examples: {
                response: { value: { success: true, data: { id: [1, 2], message: 'success' } } },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AttendanceCreateUpdate400ErrorResponseSchema),
              ),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: {
                      code: 400,
                      message: 'Error when trying to insert Attendances periods rows',
                      detailed_message: [
                        {
                          success: true,
                          error_msg: null,
                          id: 1,
                          employee: 1234,
                          date: '2017-01-01',
                          start_time: '09:00',
                          end_time: '18:00',
                          break: 60,
                          comment: '',
                          project_id: 5,
                        },
                        {
                          success: false,
                          error_msg: 'Existing overlapping attendances periods',
                          id: null,
                          employee: 1234,
                          date: '2017-01-01',
                          start_time: '09:00',
                          end_time: '18:00',
                          break: 60,
                          comment: '',
                          project_id: null,
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AttendanceCreateRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'attendances[][employee]': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Employee identifier' }),
          'attendances[][date]': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Attendance date. Format: yyyy-mm-dd',
            jsonSchemaExamples: ['2020-01-31'],
          }),
          'attendances[][start_time]': Schema.String.check(
            Schema.isPattern(/^\d\d:\d\d$/),
          ).annotate({ description: 'Start time. Format: hh:mm', jsonSchemaExamples: ['08:00'] }),
          'attendances[][end_time]': Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/))).annotate({
              description: 'End time. Format: hh:mm',
              jsonSchemaExamples: ['12:00'],
            }),
          ),
          'attendances[]break': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .annotate({ description: 'Break in minutes' }),
          'attendances[][comment]': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Optional comment' }),
          ),
          skip_approval: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
              }),
          ),
          project_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32()),
                ),
              ),
            ).annotate({ description: 'The ID of the project', jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Attendances'],
      description:
        'This endpoint is deprecated, please use v2. It deletes attendance data for the company employees.',
      deprecated: true,
      summary: 'Delete Attendance by ID (deprecated)',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedAttendanceResponseSchema)),
              examples: {
                response: {
                  value: { success: true, data: { message: 'The attendance period was deleted.' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttendanceDelete400ErrorResponseSchema)),
              examples: {
                response: {
                  value: { success: false, error: { code: 400, message: 'Bad Request' } },
                },
              },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Attendance404ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'The attendance period was not found.' },
                  },
                },
              },
            },
          },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip_approval: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/company/attendances/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Attendances'],
      description:
        'This endpoint is deprecated, please use v2. It is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
      deprecated: true,
      summary: 'Update Attendance by ID (deprecated)',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdatedAttendanceResponseSchema)),
              examples: {
                response: {
                  value: { success: true, data: { message: 'The attendance period was updated.' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AttendanceCreateUpdate400ErrorResponseSchema),
              ),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: {
                      code: 400,
                      message: 'Error when trying to insert Attendances periods rows.',
                    },
                  },
                },
              },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '404': {
          description: 'Not found response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Attendance404ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'The attendance period was not found.' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AttendanceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/attendances/projects',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Projects'],
      description:
        'This endpoint is deprecated, please use v2. Provides a list of all company projects.',
      deprecated: true,
      summary: 'List Projects (deprecated)',
      responses: {
        '200': {
          description: 'List of projects returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(Schema.Array(ProjectSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/attendances/projects',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Projects'],
      description:
        'This endpoint is deprecated, please use v2. Creates a project into the company account',
      deprecated: true,
      summary: 'Create a Project (deprecated)',
      responses: {
        '200': {
          description: 'Project created successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(ProjectSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid data was sent',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Project name cannot be empty'],
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ jsonSchemaExamples: ['A project name'] }),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/attendances/projects/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Projects'],
      description:
        'This endpoint is deprecated, please use v2. Deletes a project from the company account',
      deprecated: true,
      summary: 'Delete Project by ID (deprecated)',
      responses: {
        '204': { description: 'Project was successfully deleted' },
        '404': {
          description: 'Project does not exist',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        message: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['Project 5 not found'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'There are existing attendances for this project',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'There are existing attendances for this project.',
                            ],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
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
    '/company/attendances/projects/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Projects'],
      description:
        'This endpoint is deprecated, please use v2. Updates a project with the given data.',
      deprecated: true,
      summary: 'Update Project by ID (deprecated)',
      responses: {
        '200': {
          description: 'Project updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(ProjectSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid data was sent',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Active field needs to be of type boolean'],
                            }),
                          ),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'This field would be included only if the new name is already used by another project',
                            jsonSchemaExamples: ['Project name already exists'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Project 5 not found'] }),
                    ),
                  }),
                ),
              ),
            },
          },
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['A project name'] }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Marks the availability of the project',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-off-types',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        "Provides a list of absence types for absences **time unit** set to either **days** or **hours**. For example 'Paid vacation', 'Parental leave' or 'Home office'.",
      summary: 'List Time-Off Types',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    data: Schema.optionalKey(Schema.Array(TimeOffTypeResourceSchema)),
                  }),
                ),
              ),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: [
                      {
                        type: 'TimeOffType',
                        attributes: {
                          id: 1234,
                          name: 'Paid vacation',
                          category: 'paid_vacation',
                          unit: 'day',
                          approval_required: true,
                        },
                      },
                      {
                        type: 'TimeOffType',
                        attributes: {
                          id: 1235,
                          name: 'Home office',
                          category: 'offsite_work',
                          unit: 'hour',
                          approval_required: true,
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        'Fetches absence periods for absences with **time unit** set to **days**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of absence periods.',
      summary: 'List Time-Offs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AbsencePeriodsResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    metadata: { total_elements: 1, current_page: 1, total_pages: 1 },
                    data: [
                      {
                        type: 'TimeOffPeriod',
                        attributes: {
                          id: 12345,
                          status: 'approved',
                          start_date: '2017-12-27T00:00:00+0100',
                          end_date: '2017-12-29T00:00:00+0100',
                          days_count: 3,
                          half_day_start: false,
                          half_day_end: false,
                          time_off_type: {
                            type: 'TimeOffType',
                            attributes: { id: 54321, name: 'Vacation', category: 'offsite_work' },
                          },
                          employee: {
                            type: 'Employee',
                            attributes: {
                              id: { label: 'id', value: 4567, type: 'integer', universal_id: 'id' },
                              first_name: {
                                label: 'First name',
                                value: 'Michael',
                                type: 'standard',
                                universal_id: 'first_name',
                              },
                              last_name: {
                                label: 'Last name',
                                value: 'Miller',
                                type: 'standard',
                                universal_id: 'last_name',
                              },
                              email: {
                                label: 'Email',
                                value: 'michael.miller@demo.com',
                                type: 'standard',
                                universal_id: 'email',
                              },
                            },
                          },
                          certificate: { status: 'not-required' },
                          created_at: '2017-01-17T10:32:18+0100',
                          updated_at: '2017-01-17T10:32:18+0100',
                        },
                      },
                    ],
                    offset: '0,',
                    limit: '200,',
                  },
                },
              },
            },
          },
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
          updated_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          'employees[]': Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/time-offs',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description: 'Adds absence data for absence types with **time unit** set to **days**.',
      summary: 'Create a Time-Off',
      responses: {
        '200': {
          description: 'The absence period is successfully created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(AbsencePeriodResponseSchema) }),
                ),
              ),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: {
                      type: 'TimeOffPeriod',
                      attributes: {
                        id: 12345,
                        status: 'approved',
                        start_date: '2017-12-27T00:00:00+0100',
                        end_date: '2017-12-29T00:00:00+0100',
                        days_count: 3,
                        half_day_start: false,
                        half_day_end: false,
                        time_off_type: {
                          type: 'TimeOffType',
                          attributes: { id: 54321, name: 'Vacation', category: 'offsite_work' },
                        },
                        employee: {
                          type: 'Employee',
                          attributes: {
                            id: { label: 'id', value: 4567, type: 'integer', universal_id: 'id' },
                            first_name: {
                              label: 'First name',
                              value: 'Michael',
                              type: 'standard',
                              universal_id: 'first_name',
                            },
                            last_name: {
                              label: 'Last name',
                              value: 'Miller',
                              type: 'standard',
                              universal_id: 'last_name',
                            },
                            email: {
                              label: 'Email',
                              value: 'michael.miller@demo.com',
                              type: 'standard',
                              universal_id: 'email',
                            },
                          },
                        },
                        certificate: { status: 'not-required' },
                        created_at: '2017-01-17T10:32:18+0100',
                        created_by: 'API',
                        updated_at: '2017-01-17T10:32:18+0100',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInsertingAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 400, message: 'Error when trying to insert absence period' },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Employee or Absence type not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 0, message: 'Time-off type not found.' },
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorCreateAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: {
                      code: 0,
                      message: 'The given data failed to pass validation.',
                      error_data: '{...}',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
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
            .check(Schema.isInt())
            .annotate({ description: 'Employee identifier' }),
          time_off_type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Time-off type identifier' }),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Absence start date. Format: yyyy-mm-dd',
            jsonSchemaExamples: ['2020-01-31'],
          }),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Absence end date. Format: yyyy-mm-dd',
            jsonSchemaExamples: ['2020-01-31'],
          }),
          half_day_start: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Whether the start date is a half-day off.',
              jsonSchemaExamples: [false],
            }),
          half_day_end: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Whether the end date is a half-day off.',
              jsonSchemaExamples: [false],
            }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment',
              jsonSchemaExamples: ['Some Comment'],
            }),
          ),
          skip_approval: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
                jsonSchemaExamples: [false],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/time-offs/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description: 'Gets an absence period for absences with **time unit** set to **days**.',
      summary: 'Get Time-Off by ID',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AbsencePeriodResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: {
                      type: 'TimeOffPeriod',
                      attributes: {
                        id: 12345,
                        status: 'approved',
                        start_date: '2017-12-27T00:00:00+0100',
                        end_date: '2017-12-29T00:00:00+0100',
                        days_count: 3,
                        half_day_start: false,
                        half_day_end: false,
                        time_off_type: {
                          type: 'TimeOffType',
                          attributes: { id: 45678, name: 'Vacation', category: 'offsite_work' },
                        },
                        employee: {
                          type: 'Employee',
                          attributes: {
                            id: { label: 'id', value: 2367, type: 'integer', universal_id: 'id' },
                            first_name: {
                              label: 'First name',
                              value: 'Michael',
                              type: 'standard',
                              universal_id: 'first_name',
                            },
                            last_name: {
                              label: 'Last name',
                              value: 'Miller',
                              type: 'standard',
                              universal_id: 'last_name',
                            },
                            email: {
                              label: 'Email',
                              value: 'michael.miller@demo.com',
                              type: 'standard',
                              universal_id: 'email',
                            },
                          },
                        },
                        certificate: { status: 'not-required' },
                        created_at: '2017-01-17T10:32:18+0100',
                        updated_at: '2017-01-17T10:32:18+0100',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'The absence period was not found.' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/time-offs/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        'Deletes absence period data for absence types with **time unit** set to **days**.',
      summary: 'Delete Time-Off by ID',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedAbsenceResponseSchema)),
              examples: {
                response: {
                  value: { success: true, data: { message: 'The absence period was deleted.' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 400, message: 'The absence period id is invalid.' },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'The absence period was not found.' },
                  },
                },
              },
            },
          },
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/absence-periods',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        'Fetches absence periods for absences with **time unit** set to **hours**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of hourly absence periods.',
      summary: 'List Absence Periods',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HourlyAbsencePeriodsResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    metadata: { total_elements: 1, current_page: 1, total_pages: 1 },
                    data: [
                      {
                        type: 'AbsencePeriod',
                        attributes: {
                          id: '9bba303f-0fbc-4514-9958-0befa21923fb',
                          measurement_unit: 'hour',
                          effective_duration: 960,
                          employee: {
                            type: 'Employee',
                            attributes: {
                              id: { label: 'id', value: 2367, type: 'integer', universal_id: 'id' },
                              first_name: {
                                label: 'First name',
                                value: 'Michael',
                                type: 'standard',
                                universal_id: 'first_name',
                              },
                              last_name: {
                                label: 'Last name',
                                value: 'Miller',
                                type: 'standard',
                                universal_id: 'last_name',
                              },
                              email: {
                                label: 'Email',
                                value: 'michael.miller@demo.com',
                                type: 'standard',
                                universal_id: 'email',
                              },
                            },
                          },
                          absence_type: {
                            type: 'AbsenceType',
                            attributes: {
                              id: '9bba303f-0fbc-4514-9958-0befa21923fb',
                              name: 'Absence Type Name',
                              time_off_type_id: 45678,
                            },
                          },
                          certificate: { status: 'not-required' },
                          start: '2022-05-31T22:00:00.0Z',
                          end: '2022-06-02T22:00:00.0Z',
                          half_day_start: true,
                          half_day_end: false,
                          comment: 'this is a comment',
                          origin: 'web',
                          status: 'approved',
                          created_by: 1,
                          created_at: '2022-06-20T14:29:56.510Z',
                          updated_at: '2022-06-20T14:29:56.510Z',
                          approved_at: '2022-06-20T14:29:56.510Z',
                          breakdowns: [
                            { date: '2022-06-01', effective_duration: 480 },
                            { date: '2022-06-02', effective_duration: 480 },
                          ],
                        },
                      },
                    ],
                    offset: '0,',
                    limit: '200,',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'problem+json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'AbsenceType Not Found',
          content: {
            'problem+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [404],
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['models.absence-types.not-found'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'problem+json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
          updated_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updated_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'employees[]': Schema.optionalKey(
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
          'absence_types[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'absence_periods[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/absence-periods',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        'Adds absence data for absence types with **time unit** set to **hours**. Note that creating periods for absence types with certificate requirement enabled is not supported!',
      summary: 'Create an Absence Period',
      responses: {
        '201': {
          description: 'The absence period was successfully created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(HourlyAbsencePeriodResponseSchema) }),
                ),
              ),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: [
                      {
                        type: 'AbsencePeriod',
                        attributes: {
                          id: '9bba303f-0fbc-4514-9958-0befa21923fb',
                          measurement_unit: 'hour',
                          effective_duration: 960,
                          employee: {
                            type: 'Employee',
                            attributes: {
                              id: { label: 'id', value: 2367, type: 'integer', universal_id: 'id' },
                              first_name: {
                                label: 'First name',
                                value: 'Michael',
                                type: 'standard',
                                universal_id: 'first_name',
                              },
                              last_name: {
                                label: 'Last name',
                                value: 'Miller',
                                type: 'standard',
                                universal_id: 'last_name',
                              },
                              email: {
                                label: 'Email',
                                value: 'michael.miller@demo.com',
                                type: 'standard',
                                universal_id: 'email',
                              },
                            },
                          },
                          absence_type: {
                            type: 'AbsenceType',
                            attributes: {
                              id: '9bba303f-0fbc-4514-9958-0befa21923fb',
                              name: 'Absence Type Name',
                              time_off_type_id: 45678,
                            },
                          },
                          certificate: { status: 'not-required' },
                          start: '2022-05-31T22:00:00.0Z',
                          end: '2022-06-02T22:00:00.0Z',
                          half_day_start: true,
                          half_day_end: false,
                          comment: 'this is a comment',
                          origin: 'web',
                          status: 'approved',
                          timezone: 'Europe/Berlin',
                          created_by: 1,
                          created_at: '2022-06-20T14:29:56.510Z',
                          updated_at: '2022-06-20T14:29:56.510Z',
                          approved_at: '2022-06-20T14:29:56.510Z',
                          breakdowns: [
                            { date: '2022-06-01', effective_duration: 480 },
                            { date: '2022-06-02', effective_duration: 480 },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorInsertingAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 400, message: 'Error when trying to insert absence period' },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Employee or Absence type not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                response: {
                  value: { success: false, error: { code: 0, message: 'Absence type not found.' } },
                },
              },
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorCreateAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: {
                      code: 0,
                      message: 'The given data failed to pass validation.',
                      error_data: '{...}',
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                response: {
                  value: { success: false, error: { code: 0, message: 'Something went wrong' } },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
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
            .check(Schema.isInt())
            .annotate({ description: 'Employee identifier', jsonSchemaExamples: [10735] }),
          time_off_type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Time-off type identifier', jsonSchemaExamples: [10735] }),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Absence start date. Format: yyyy-mm-dd',
            jsonSchemaExamples: ['2020-01-31'],
          }),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Absence end date. Format: yyyy-mm-dd',
            jsonSchemaExamples: ['2020-01-31'],
          }),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
              jsonSchemaExamples: ['03:00'],
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
              jsonSchemaExamples: ['15:00'],
            }),
          ),
          half_day_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
                jsonSchemaExamples: [false],
              }),
          ),
          half_day_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
                jsonSchemaExamples: [false],
              }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment',
              jsonSchemaExamples: ['Some Comment'],
            }),
          ),
          skip_approval: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
                jsonSchemaExamples: [false],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/company/absence-periods/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Absences'],
      description:
        'Deletes absence period data for absence types with **time unit** set to **hours**.',
      summary: 'Delete Absence Period by ID',
      responses: {
        '200': {
          description: 'Success response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedAbsenceResponseSchema)),
              examples: {
                response: {
                  value: { success: true, data: { message: 'The absence period was deleted.' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 400, message: 'The absence period id is invalid.' },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAbsenceResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { code: 404, message: 'The absence period was not found.' },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/document-categories',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Documents'],
      description:
        'This endpoint is responsible for fetching all document categories of the company. The result contains a list of document categories.',
      summary: 'List Document Categories',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentCategoriesResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: [
                      {
                        id: 1,
                        type: 'DocumentCategory',
                        attributes: { name: 'Certificates of employment' },
                      },
                      { id: 2, type: 'DocumentCategory', attributes: { name: 'Other documents' } },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/company/documents',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['Documents'],
      description:
        'This endpoint is responsible for uploading documents for the company employees.\nThe Documents endpoint has a rate limit of 60 requests per minute.\n',
      summary: 'Upload Document',
      responses: {
        '201': {
          description: 'The document was successfully uploaded to the employees profile',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentUploadSuccessResponseSchema)),
              examples: {
                response: {
                  value: {
                    success: true,
                    data: {
                      id: 1,
                      type: 'Document',
                      attributes: {
                        title: 'Personio',
                        date: '2022-02-02',
                        comment: 'Enable better organisations',
                        employee: {
                          type: 'Employee',
                          attributes: {
                            id: { label: 'ID', value: 1, type: 'integer', universal_id: 'id' },
                            first_name: {
                              label: 'First name',
                              value: 'Demo',
                              type: 'standard',
                              universal_id: 'first_name',
                            },
                            last_name: {
                              label: 'Last name',
                              value: 'Account',
                              type: 'standard',
                              universal_id: 'last_name',
                            },
                            email: {
                              label: 'Email',
                              value: 'demo.account@demo.de',
                              type: 'standard',
                              universal_id: 'email',
                            },
                          },
                        },
                        category: {
                          id: 1,
                          type: 'DocumentCategory',
                          attributes: { name: 'Other documents' },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description:
            'This status code is returned if the provided employee_id or category_id are not found within the company.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  DocumentUploadFailedWithBadDocumentCategoryResponseSchema,
                ),
              ),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: { message: 'No query results for model [DocumentCategory] 1', code: 0 },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'This status code is returned if the provided request parameters cannot be processed or if the parameters are invalid.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  DocumentUploadFailedWithUnsupportedFileTypeResponseSchema,
                ),
              ),
              examples: {
                response: {
                  value: {
                    success: false,
                    error: {
                      message: 'The given data was invalid.',
                      code: 0,
                      error_data: {
                        file: [
                          'The file must be a file of type: pdf, docx, doc, jpg, zip, png, txt, jpeg, odt, xlsx, rtf, htm, xls, p7s, pptx, pages, rar, ppt, gif, tif, html, msg, asc, tiff, wps, bmp, 7z, csv, ics, vcf, dotx, numbers, eps, gz, ods, otf, odp, odg, rtfd, txz, webarchive, xml, xps, md, fax.',
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.String.annotate({
            description: 'Title of the document. Maximum length is 255 characters.',
          }),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional comment that can be added to the uploaded document.',
            }),
          ),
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
            .check(Schema.isInt())
            .annotate({ description: 'Employee identifier' }),
          category_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Document Category identifier' }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
            }),
          ),
          file: Schema.instanceOf(File).annotate({
            description:
              'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports',
    describeRoute({
      tags: ['Custom Reports'],
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listcompanyreports). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with metadata about existing custom reports in your Personio account, such as report name, report type, report date / timeframe.\n',
      summary: 'List Custom Reports',
      operationId: 'listReports',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicListReportsResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAPIExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/reports/:report_id',
    describeRoute({
      tags: ['Custom Reports'],
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/getreport). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with the data of an existing Custom Report.\n',
      summary: 'Get Custom Report by ID',
      operationId: 'listReportItems',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicReportResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAPIExceptionSchema)),
            },
          },
        },
        '404': {
          description: 'Report not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAPIExceptionSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAPIExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/company/custom-reports/columns',
    describeRoute({
      tags: ['Custom Reports'],
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listreportsattributes). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides human-readable labels for report table columns. It is particularly important if you get a report with custom attributes or absence data to match the column IDs to the translation.\n',
      summary: 'List Custom Report Column Labels',
      operationId: 'listColumns',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicListColumnsResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAPIExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          columns: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          locale: Schema.optionalKey(Schema.String),
          report_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-personio-partner-id': Schema.optionalKey(Schema.String),
          'x-personio-app-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
