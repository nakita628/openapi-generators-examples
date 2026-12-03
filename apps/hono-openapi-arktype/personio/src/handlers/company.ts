import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(EmployeesResponseSchema),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'email?': 'string',
        'attributes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'updated_since?': 'string',
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(EmployeeCreatedResponseSchema),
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
              schema: resolver(EmployeeCreationErrorResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator(
      'json',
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
    ),
    validator(
      'form',
      type({
        'employee[email]': type('string').describe('Employee email'),
        'employee[first_name]': type('string').describe('Employee first name'),
        'employee[last_name]': type('string').describe('Employee last name'),
        'employee[preferred_name]?': type('string').describe('Employee preferred name'),
        'employee[gender]?': type("'male' | 'female' | 'diverse'").describe('Employee gender'),
        'employee[position]?': type('string').describe('Employee position'),
        'employee[department]?': type('string').describe('Employee department'),
        'employee[hire_date]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Employee hire date. Format: yyyy-mm-dd'),
        'employee[weekly_working_hours]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Employee weekly working hours'),
        'employee[supervisor_id]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
          ),
        'employee[status]?': type("'onboarding' | 'active' | 'leave' | 'inactive'").describe(
          'Employee status',
        ),
      }),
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
              schema: resolver(EmployeeResponseSchema),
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
              schema: resolver(Employee404ErrorResponseSchema),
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
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
          content: { 'application/json': { schema: resolver(EmployeeUpdatedResponseSchema) } },
        },
        '422': {
          description: 'Employee update failed due to invalid payload',
          content: { 'application/json': { schema: resolver(EmployeeUpdateErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator(
      'json',
      type({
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
    ),
    validator(
      'form',
      type({
        'employee[first_name]?': type('string').describe('Employee first name'),
        'employee[last_name]?': type('string').describe('Employee last name'),
        'employee[preferred_name]?': type('string').describe('Employee preferred name'),
        'employee[gender]?': type("'male' | 'female' | 'diverse'").describe('Employee gender'),
        'employee[position]?': type('string').describe('Employee position'),
        'employee[department]?': type('string').describe('Employee department'),
        'employee[hire_date]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('Employee hire date. Format: yyyy-mm-dd'),
        'employee[weekly_working_hours]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Employee weekly working hours'),
        'employee[supervisor_id]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
          ),
        'employee[status]?': type("'onboarding' | 'active' | 'leave' | 'inactive'").describe(
          'Employee status',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(EmployeeAbsenceBalanceSchema) } },
        },
        '404': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Employee404ErrorResponseSchema),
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
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
        '200': { description: 'OK', content: { 'image/png': { schema: resolver(type('File')) } } },
        '404': {
          description:
            "When the employee doesn't exist or employee doesn't have profile picture set or Profile Picture attribute is not whitelisted, this error occurs.",
          content: {
            'application/json': {
              schema: resolver(Employee404ErrorResponseSchema),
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
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        width: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(AttendancePeriodsResponseSchema),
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
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_from?': 'string',
        'updated_to?': 'string',
        'includePending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'employees[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(NewAttendancePeriodResponseSchema),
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
              schema: resolver(AttendanceCreateUpdate400ErrorResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator('json', AttendanceCreateRequestSchema),
    validator(
      'form',
      type({
        'attendances[][employee]': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Employee identifier'),
        'attendances[][date]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Attendance date. Format: yyyy-mm-dd'),
        'attendances[][start_time]': type('string')
          .and(/^\d\d:\d\d$/)
          .describe('Start time. Format: hh:mm'),
        'attendances[][end_time]?': type(type('string').and(/^\d\d:\d\d$/))
          .or('null')
          .describe('End time. Format: hh:mm'),
        'attendances[]break': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0')
          .describe('Break in minutes'),
        'attendances[][comment]?': type('string | null').describe('Optional comment'),
        'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
          ),
        'project_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('The ID of the project'),
        ),
      }),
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
              schema: resolver(DeletedAttendanceResponseSchema),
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
              schema: resolver(AttendanceDelete400ErrorResponseSchema),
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
              schema: resolver(Attendance404ErrorResponseSchema),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(UpdatedAttendanceResponseSchema),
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
              schema: resolver(AttendanceCreateUpdate400ErrorResponseSchema),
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
              schema: resolver(Attendance404ErrorResponseSchema),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator('json', AttendanceUpdateRequestSchema),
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
                type({ 'success?': 'boolean', 'data?': type(ProjectSchema).array() }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(type({ 'success?': 'boolean', 'data?': ProjectSchema })),
            },
          },
        },
        '400': {
          description: 'Invalid data was sent',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'error?': type({ 'name?': 'string[]' }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator('json', type({ name: 'string', 'active?': 'boolean' })),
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
                type({
                  'success?': 'boolean',
                  'error?': type({ 'code?': 'number.integer', 'message?': 'string' }),
                }),
              ),
            },
          },
        },
        '409': {
          description: 'There are existing attendances for this project',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'error?': type({ 'code?': 'number.integer', 'message?': 'string' }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
              schema: resolver(type({ 'success?': 'boolean', 'data?': ProjectSchema })),
            },
          },
        },
        '400': {
          description: 'Invalid data was sent',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'error?': type({
                    'active?': 'string[]',
                    'name?': type('string').describe(
                      'This field would be included only if the new name is already used by another project',
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Project not found',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'message?': 'string' })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type({
        'name?': 'string',
        'active?': type('boolean').describe('Marks the availability of the project'),
      }),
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
                type({ 'success?': 'boolean', 'data?': type(TimeOffTypeResourceSchema).array() }),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(AbsencePeriodsResponseSchema),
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
        'employees[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(type({ 'data?': AbsencePeriodResponseSchema })),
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
              schema: resolver(ErrorInsertingAbsenceResponseSchema),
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
              schema: resolver(ErrorResponseSchema),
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
              schema: resolver(ErrorCreateAbsenceResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator(
      'form',
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Employee identifier'),
        time_off_type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Time-off type identifier'),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Absence start date. Format: yyyy-mm-dd'),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Absence end date. Format: yyyy-mm-dd'),
        half_day_start: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the start date is a half-day off.'),
        half_day_end: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the end date is a half-day off.'),
        'comment?': type('string').describe('Optional comment'),
        'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
          ),
      }),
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
              schema: resolver(AbsencePeriodResponseSchema),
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
              schema: resolver(ErrorAbsenceResponseSchema),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(DeletedAbsenceResponseSchema),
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
              schema: resolver(ErrorAbsenceResponseSchema),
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
              schema: resolver(ErrorAbsenceResponseSchema),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(HourlyAbsencePeriodsResponseSchema),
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
          content: { 'problem+json': { schema: resolver(ErrorResponseSchema) } },
        },
        '404': {
          description: 'AbsenceType Not Found',
          content: {
            'problem+json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'error?': type({ 'code?': 'number.integer', 'message?': 'string' }),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Internal server error',
          content: { 'problem+json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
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
        'employees[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'absence_types[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'absence_periods[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(type({ 'data?': HourlyAbsencePeriodResponseSchema })),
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
              schema: resolver(ErrorInsertingAbsenceResponseSchema),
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
              schema: resolver(ErrorResponseSchema),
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
              schema: resolver(ErrorCreateAbsenceResponseSchema),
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
              schema: resolver(ErrorResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator(
      'form',
      type({
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Employee identifier'),
        time_off_type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Time-off type identifier'),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Absence start date. Format: yyyy-mm-dd'),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Absence end date. Format: yyyy-mm-dd'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        ),
        'half_day_start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
          ),
        'half_day_end?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
          ),
        'comment?': type('string').describe('Optional comment'),
        'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
          ),
      }),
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
              schema: resolver(DeletedAbsenceResponseSchema),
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
              schema: resolver(ErrorAbsenceResponseSchema),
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
              schema: resolver(ErrorAbsenceResponseSchema),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(DocumentCategoriesResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
              schema: resolver(DocumentUploadSuccessResponseSchema),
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
              schema: resolver(DocumentUploadFailedWithBadDocumentCategoryResponseSchema),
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
              schema: resolver(DocumentUploadFailedWithUnsupportedFileTypeResponseSchema),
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
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    validator(
      'form',
      type({
        title: type('string').describe('Title of the document. Maximum length is 255 characters.'),
        'comment?': type('string').describe(
          'Optional comment that can be added to the uploaded document.',
        ),
        employee_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Employee identifier'),
        category_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Document Category identifier'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
        ),
        file: type('File').describe(
          'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PublicListReportsResponseSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(PublicAPIExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'report_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': 'string',
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
          content: { 'application/json': { schema: resolver(PublicReportResponseSchema) } },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(PublicAPIExceptionSchema) } },
        },
        '404': {
          description: 'Report not found',
          content: { 'application/json': { schema: resolver(PublicAPIExceptionSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(PublicAPIExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ report_id: 'string' })),
    validator(
      'query',
      type({
        'locale?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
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
          content: { 'application/json': { schema: resolver(PublicListColumnsResponseSchema) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(PublicAPIExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'columns?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': 'string',
        'report_id?': 'string',
      }),
    ),
    validator(
      'header',
      type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
