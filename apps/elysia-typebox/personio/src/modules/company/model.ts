import { t, type UnwrapSchema } from 'elysia'
import {
  AbsencePeriodResponseSchema,
  AttendanceCreateRequestSchema,
  EmployeeCreatedResponseSchema,
  EmployeeCreationErrorResponseSchema,
  HourlyAbsencePeriodResponseSchema,
  ProjectSchema,
  TimeOffTypeResourceSchema,
} from '../../components/schemas'

export const CompanyModel = {
  getCompanyEmployeesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 10, default: 10 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 0, default: 0 }),
    ),
    email: t.Optional(t.String()),
    'attributes[]': t.Optional(t.Array(t.String(), { example: ['first_name', 'last_name'] })),
    updated_since: t.Optional(t.String({ example: '2022-12-24T08:15:30' })),
  }),
  getCompanyEmployeesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyEmployeesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyEmployeesBody: t.Object({
    employee: t.Optional(
      t.Object({
        email: t.String({
          example: 'john.dou@demo.com',
          description:
            'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
        }),
        first_name: t.String({ example: 'John' }),
        last_name: t.String({ example: 'Dou' }),
        preferred_name: t.Optional(t.String({ example: 'John Dou' })),
        gender: t.Optional(t.String({ example: 'male' })),
        position: t.Optional(t.String({ example: 'developer' })),
        subcompany: t.Optional(
          t.String({
            example: 'ACME',
            description:
              'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        department: t.Optional(
          t.String({
            example: 'IT',
            description:
              'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        office: t.Optional(
          t.String({
            example: 'Madrid',
            description:
              'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        hire_date: t.Optional(
          t.Date({
            example: '2020-01-31',
            description:
              'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
          }),
        ),
        weekly_working_hours: t.Optional(t.Number({ example: 40 })),
        status: t.Optional(
          t.String({
            example: 'active',
            description:
              'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
          }),
        ),
        supervisor_id: t.Optional(
          t.Number({
            example: 5,
            description:
              'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
          }),
        ),
        custom_attributes: t.Optional(
          t.Object({
            'dynamic_{{ field uid }}': t.Optional(
              t.String({
                example: 'German',
                description: 'Dynamic field, represented by unique id.',
              }),
            ),
          }),
        ),
      }),
    ),
  }),
  postCompanyEmployeesResponse200: EmployeeCreatedResponseSchema,
  postCompanyEmployeesResponse422: EmployeeCreationErrorResponseSchema,
  getCompanyEmployeesByEmployee_idParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyEmployeesByEmployee_idHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  patchCompanyEmployeesByEmployee_idParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  patchCompanyEmployeesByEmployee_idHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  patchCompanyEmployeesByEmployee_idBody: t.Object({
    employee: t.Optional(
      t.Object({
        first_name: t.Optional(t.String({ example: 'John' })),
        last_name: t.Optional(t.String({ example: 'Dou' })),
        preferred_name: t.Optional(t.String({ example: 'John Dou' })),
        gender: t.Optional(t.String({ example: 'male' })),
        position: t.Optional(t.String({ example: 'developer' })),
        subcompany: t.Optional(
          t.String({
            example: 'ACME',
            description:
              'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        department: t.Optional(
          t.String({
            example: 'IT',
            description:
              'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        office: t.Optional(
          t.String({
            example: 'Madrid',
            description:
              'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
          }),
        ),
        hire_date: t.Optional(
          t.Date({
            example: '2020-01-31',
            description:
              'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
          }),
        ),
        weekly_working_hours: t.Optional(t.Number({ example: 40 })),
        status: t.Optional(t.String({ example: 'active', description: 'Status of the employee.' })),
        supervisor_id: t.Optional(
          t.Number({
            example: 5,
            description:
              "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
          }),
        ),
        custom_attributes: t.Optional(
          t.Object({
            'dynamic_{{ field uid }}': t.Optional(
              t.String({
                example: 'German',
                description: 'Dynamic field, represented by unique id.',
              }),
            ),
          }),
        ),
      }),
    ),
  }),
  getCompanyEmployeesByEmployee_idAbsencesBalanceParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyEmployeesByEmployee_idAbsencesBalanceHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyEmployeesCustomAttributesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyEmployeesAttributesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyEmployeesByEmployee_idProfilePictureByWidthParams: t.Object({
    employee_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyEmployeesByEmployee_idProfilePictureByWidthHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyAttendancesQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    updated_from: t.Optional(t.String()),
    updated_to: t.Optional(t.String()),
    includePending: t.Optional(t.Boolean()),
    'employees[]': t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: '?employees[]=1&employees[]=2',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getCompanyAttendancesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyAttendancesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyAttendancesBody: AttendanceCreateRequestSchema,
  deleteCompanyAttendancesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteCompanyAttendancesByIdQuery: t.Object({
    skip_approval: t.Optional(t.Boolean({ default: true })),
  }),
  deleteCompanyAttendancesByIdHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  patchCompanyAttendancesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  patchCompanyAttendancesByIdHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyAttendancesProjectsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyAttendancesProjectsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    data: t.Optional(t.Array(ProjectSchema)),
  }),
  postCompanyAttendancesProjectsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyAttendancesProjectsBody: t.Object({
    name: t.String({ example: 'A project name' }),
    active: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  postCompanyAttendancesProjectsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    data: t.Optional(ProjectSchema),
  }),
  postCompanyAttendancesProjectsResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        name: t.Optional(t.Array(t.String({ example: 'Project name cannot be empty' }))),
      }),
    ),
  }),
  deleteCompanyAttendancesProjectsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteCompanyAttendancesProjectsByIdResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        message: t.Optional(t.String({ example: 'Project 5 not found' })),
      }),
    ),
  }),
  deleteCompanyAttendancesProjectsByIdResponse409: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        message: t.Optional(
          t.String({ example: 'There are existing attendances for this project.' }),
        ),
      }),
    ),
  }),
  patchCompanyAttendancesProjectsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  patchCompanyAttendancesProjectsByIdBody: t.Object({
    name: t.Optional(t.String({ example: 'A project name' })),
    active: t.Optional(
      t.Boolean({ example: true, description: 'Marks the availability of the project' }),
    ),
  }),
  patchCompanyAttendancesProjectsByIdResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    data: t.Optional(ProjectSchema),
  }),
  patchCompanyAttendancesProjectsByIdResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        active: t.Optional(
          t.Array(t.String({ example: 'Active field needs to be of type boolean' })),
        ),
        name: t.Optional(
          t.String({
            example: 'Project name already exists',
            description:
              'This field would be included only if the new name is already used by another project',
          }),
        ),
      }),
    ),
  }),
  patchCompanyAttendancesProjectsByIdResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    message: t.Optional(t.String({ example: 'Project 5 not found' })),
  }),
  getCompanyTimeOffTypesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getCompanyTimeOffTypesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyTimeOffTypesResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    data: t.Optional(t.Array(TimeOffTypeResourceSchema)),
  }),
  getCompanyTimeOffsQuery: t.Object({
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    updated_from: t.Optional(t.Date()),
    updated_to: t.Optional(t.Date()),
    'employees[]': t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getCompanyTimeOffsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyTimeOffsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyTimeOffsBody: t.Object(
    {
      employee_id: t.Integer({ maximum: 9007199254740991, description: 'Employee identifier' }),
      time_off_type_id: t.Integer({
        maximum: 9007199254740991,
        description: 'Time-off type identifier',
      }),
      start_date: t.Date({
        example: '2020-01-31',
        description: 'Absence start date. Format: yyyy-mm-dd',
      }),
      end_date: t.Date({
        example: '2020-01-31',
        description: 'Absence end date. Format: yyyy-mm-dd',
      }),
      half_day_start: t.BooleanString({
        example: false,
        description: 'Whether the start date is a half-day off.',
      }),
      half_day_end: t.BooleanString({
        example: false,
        description: 'Whether the end date is a half-day off.',
      }),
      comment: t.Optional(t.String({ example: 'Some Comment', description: 'Optional comment' })),
      skip_approval: t.Optional(
        t.BooleanString({
          example: false,
          description:
            'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        }),
      ),
    },
    { title: 'Create time-off periods' },
  ),
  postCompanyTimeOffsResponse200: t.Object({ data: t.Optional(AbsencePeriodResponseSchema) }),
  getCompanyTimeOffsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompanyTimeOffsByIdHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  deleteCompanyTimeOffsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteCompanyTimeOffsByIdHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyAbsencePeriodsQuery: t.Object({
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    updated_from: t.Optional(t.Date()),
    updated_to: t.Optional(t.Date()),
    'employees[]': t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    'absence_types[]': t.Optional(t.Array(t.String())),
    'absence_periods[]': t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 200 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getCompanyAbsencePeriodsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyAbsencePeriodsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyAbsencePeriodsBody: t.Object(
    {
      employee_id: t.Integer({
        maximum: 9007199254740991,
        example: 10735,
        description: 'Employee identifier',
      }),
      time_off_type_id: t.Integer({
        maximum: 9007199254740991,
        example: 10735,
        description: 'Time-off type identifier',
      }),
      start_date: t.Date({
        example: '2020-01-31',
        description: 'Absence start date. Format: yyyy-mm-dd',
      }),
      end_date: t.Date({
        example: '2020-01-31',
        description: 'Absence end date. Format: yyyy-mm-dd',
      }),
      start_time: t.Optional(
        t.Date({
          example: '03:00',
          description:
            'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        }),
      ),
      end_time: t.Optional(
        t.Date({
          example: '15:00',
          description:
            'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        }),
      ),
      half_day_start: t.Optional(
        t.BooleanString({
          example: false,
          description:
            'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        }),
      ),
      half_day_end: t.Optional(
        t.BooleanString({
          example: false,
          description:
            'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        }),
      ),
      comment: t.Optional(t.String({ example: 'Some Comment', description: 'Optional comment' })),
      skip_approval: t.Optional(
        t.BooleanString({
          example: false,
          description:
            'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        }),
      ),
    },
    { title: 'Create Absence periods with **time unit** set to **hours**' },
  ),
  postCompanyAbsencePeriodsResponse201: t.Object({
    data: t.Optional(HourlyAbsencePeriodResponseSchema),
  }),
  deleteCompanyAbsencePeriodsByIdParams: t.Object({
    id: t.String({ format: 'uuid', example: '61fe126b-a7b3-449a-b5ee-3865a6fcc546' }),
  }),
  deleteCompanyAbsencePeriodsByIdHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  getCompanyDocumentCategoriesHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyDocumentsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  postCompanyDocumentsBody: t.Form({
    title: t.String({ description: 'Title of the document. Maximum length is 255 characters.' }),
    comment: t.Optional(
      t.String({ description: 'Optional comment that can be added to the uploaded document.' }),
    ),
    employee_id: t.Integer({ maximum: 9007199254740991, description: 'Employee identifier' }),
    category_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Document Category identifier',
    }),
    date: t.Optional(
      t.Date({
        description:
          'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
      }),
    ),
    file: t.File({
      description:
        'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
    }),
  }),
  listReportsQuery: t.Object({
    report_ids: t.Optional(t.Array(t.String())),
    status: t.Optional(t.String()),
  }),
  listReportsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  listReportItemsParams: t.Object({ report_id: t.String() }),
  listReportItemsQuery: t.Object({
    locale: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listReportItemsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
  listColumnsQuery: t.Object({
    columns: t.Optional(t.Array(t.String())),
    locale: t.Optional(t.String()),
    report_id: t.Optional(t.String()),
  }),
  listColumnsHeaders: t.Object({
    'x-personio-partner-id': t.Optional(t.String()),
    'x-personio-app-id': t.Optional(t.String()),
  }),
} as const

export type CompanyModel = {
  [k in keyof typeof CompanyModel]: UnwrapSchema<(typeof CompanyModel)[k]>
}
