import { Elysia, t } from 'elysia'
import {
  AbsenceEntitlementSchema,
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendancePeriodsResponseSchema,
  AttributeSchema,
  CostCentersSchema,
  CreateTimeOffPeriodRequestSchema,
  CreateTimeOffPeriodResponseSchema,
  DepartmentSchema,
  DetailedErrorResponseSchema,
  EmployeeSchema,
  EmployeeResponseSchema,
  EmployeesResponseSchema,
  ErrorResponseSchema,
  HolidayCalendarSchema,
  NewAttendancePeriodRequestSchema,
  NewAttendancePeriodResponseSchema,
  OfficeSchema,
  ResponseSchema,
  SupervisorSchema,
  TimeOffTypeResourceSchema,
  UpdateAttendancePeriodRequestSchema,
  WorkScheduleSchema,
} from '../../components/schemas'
import { CompanyModel } from './model'

export const company = new Elysia()
  .model({
    AbsenceEntitlement: AbsenceEntitlementSchema,
    AbsencePeriodResponse: AbsencePeriodResponseSchema,
    AbsencePeriodsResponse: AbsencePeriodsResponseSchema,
    AttendancePeriodsResponse: AttendancePeriodsResponseSchema,
    Attribute: AttributeSchema,
    CostCenters: CostCentersSchema,
    CreateTimeOffPeriodRequest: CreateTimeOffPeriodRequestSchema,
    CreateTimeOffPeriodResponse: CreateTimeOffPeriodResponseSchema,
    Department: DepartmentSchema,
    DetailedErrorResponse: DetailedErrorResponseSchema,
    Employee: EmployeeSchema,
    EmployeeResponse: EmployeeResponseSchema,
    EmployeesResponse: EmployeesResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    HolidayCalendar: HolidayCalendarSchema,
    NewAttendancePeriodRequest: NewAttendancePeriodRequestSchema,
    NewAttendancePeriodResponse: NewAttendancePeriodResponseSchema,
    Office: OfficeSchema,
    Response: ResponseSchema,
    Supervisor: SupervisorSchema,
    TimeOffTypeResource: TimeOffTypeResourceSchema,
    UpdateAttendancePeriodRequest: UpdateAttendancePeriodRequestSchema,
    WorkSchedule: WorkScheduleSchema,
  })
  .get('/company/attendances', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyAttendancesQuery,
    response: { 200: 'AttendancePeriodsResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for fetching attendance data for the company employees. It is possible to paginate results, filter by period, the date and/or time it was updated, and/or specific employees. The result will contain a list of attendance periods, structured as defined here.',
      operationId: 'getCompanyAttendances',
    },
  })
  .post('/company/attendances', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewAttendancePeriodRequest',
    response: { 200: 'NewAttendancePeriodResponse', 400: 'DetailedErrorResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
      operationId: 'postCompanyAttendances',
    },
  })
  .delete('/company/attendances/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyAttendancesByIdParams,
    response: { 200: 'Response', 404: 'ErrorResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for deleting attendance data for the company employees.',
      operationId: 'deleteCompanyAttendancesById',
    },
  })
  .patch('/company/attendances/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.patchCompanyAttendancesByIdParams,
    body: 'UpdateAttendancePeriodRequest',
    response: { 200: 'Response', 404: 'ErrorResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
      operationId: 'patchCompanyAttendancesById',
    },
  })
  .get('/company/employees', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmployeesResponse' },
    detail: { tags: [], description: 'List Employees', operationId: 'getCompanyEmployees' },
  })
  .post('/company/employees', ({ body }) => { throw new Error('Not implemented') }, {
    body: CompanyModel.postCompanyEmployeesBody,
    response: { 200: CompanyModel.postCompanyEmployeesResponse200 },
    detail: {
      tags: [],
      summary: 'Create an employee',
      description:
        'Creates new employee. Status of the employee will be set to `active` if `hire_date` provided is in past. Otherwise status will be set to `onboarding`. This endpoint will respond with `id` of created employee in case of success.\n',
      operationId: 'postCompanyEmployees',
    },
  })
  .get('/company/employees/:employee_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyEmployeesByEmployee_idParams,
    response: { 200: 'EmployeeResponse' },
    detail: {
      tags: [],
      description: 'Show employee by ID',
      operationId: 'getCompanyEmployeesByEmployee_id',
    },
  })
  .get('/company/employees/:employee_id/profile-picture/:width', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyEmployeesByEmployee_idProfilePictureByWidthParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Show employee profile picture',
      operationId: 'getCompanyEmployeesByEmployee_idProfilePictureByWidth',
    },
  })
  .get('/company/time-off-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyTimeOffTypesQuery,
    response: { 200: CompanyModel.getCompanyTimeOffTypesResponse200 },
    detail: {
      tags: [],
      description:
        "Provides a list of available time-off types, for example 'Paid vacation', 'Parental leave' or 'Home office'",
      operationId: 'getCompanyTimeOffTypes',
    },
  })
  .get('/company/time-offs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyTimeOffsQuery,
    response: { 200: 'AbsencePeriodsResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for fetching absence data for the company employees. It is possible to paginate results, filter by period and/or specific employees. The result will contain a list of absence periods, structured as defined here.',
      operationId: 'getCompanyTimeOffs',
    },
  })
  .post('/company/time-offs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTimeOffPeriodRequest',
    response: {
      201: CompanyModel.postCompanyTimeOffsResponse201,
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      422: 'ErrorResponse',
    },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for adding absence data for the company employees.',
      operationId: 'postCompanyTimeOffs',
    },
  })
  .get('/company/time-offs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyTimeOffsByIdParams,
    response: { 200: 'AbsencePeriodResponse' },
    detail: { tags: [], description: 'Absence Period', operationId: 'getCompanyTimeOffsById' },
  })
  .delete('/company/time-offs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyTimeOffsByIdParams,
    response: { 200: 'Response', 404: 'ErrorResponse' },
    detail: {
      tags: [],
      description:
        'This endpoint is responsible for deleting absence period data for the company employees.',
      operationId: 'deleteCompanyTimeOffsById',
    },
  })
