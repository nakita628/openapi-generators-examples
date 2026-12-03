import { Elysia, t } from 'elysia'
import {
  AbsenceSchema,
  AbsenceEntitlementSchema,
  AbsenceOverviewAttributeSchema,
  AbsencePeriodAttributeSchema,
  AbsencePeriodBreakdownSchema,
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AbsenceTypeSchema,
  AttendanceSchema,
  Attendance404ErrorResponseSchema,
  AttendanceCreateRequestSchema,
  AttendanceCreateUpdate400ErrorResponseSchema,
  AttendanceDelete400ErrorResponseSchema,
  AttendancePeriodsResponseSchema,
  AttendanceUpdateRequestSchema,
  CompensationAttributeSchema,
  CostCenterSchema,
  CostCenterAttributeSchema,
  CostCenterHistoricalAttributeSchema,
  CostCentersSchema,
  CustomReportsErrorResponseSchema,
  DefaultAttributeSchema,
  DefaultHistoricalAttributeSchema,
  DeletedAbsenceResponseSchema,
  DeletedAttendanceResponseSchema,
  DepartmentSchema,
  DocumentCategoriesResponseSchema,
  DocumentCategorySchema,
  DocumentEmployeeResponseObjectSchema,
  DocumentUploadFailedWithBadDocumentCategoryResponseSchema,
  DocumentUploadFailedWithUnsupportedFileTypeResponseSchema,
  DocumentUploadSuccessResponseSchema,
  DurationAttributeSchema,
  DurationHistoricalAttributeSchema,
  EmployeeSchema,
  Employee404ErrorResponseSchema,
  EmployeeAbsenceBalanceSchema,
  EmployeeCreatedResponseSchema,
  EmployeeCreationErrorResponseSchema,
  EmployeeResponseSchema,
  EmployeeUpdateErrorResponseSchema,
  EmployeeUpdatedResponseSchema,
  EmployeesResponseSchema,
  EntityAttributeSchema,
  EntityHistoricalAttributeSchema,
  ErrorAbsenceResponseSchema,
  ErrorCreateAbsenceResponseSchema,
  ErrorDetailsSchema,
  ErrorInsertingAbsenceResponseSchema,
  ErrorMetaSchema,
  ErrorResponseSchema,
  HolidayCalendarSchema,
  HourlyAbsenceSchema,
  HourlyAbsencePeriodResponseSchema,
  HourlyAbsencePeriodsResponseSchema,
  NewAttendancePeriodResponseSchema,
  OfficeSchema,
  PerformanceKpiAttributeSchema,
  PerformanceTargetSchema,
  PerformanceTargetAttributeSchema,
  ProjectSchema,
  PublicAPIExceptionSchema,
  PublicColumnAttributesSchema,
  PublicColumnDataSchema,
  PublicHistoricalReportItemsAttributesSchema,
  PublicListColumnsResponseSchema,
  PublicListReportsResponseSchema,
  PublicReportAttributesSchema,
  PublicReportDataSchema,
  PublicReportItemsAttributesSchema,
  PublicReportItemsDataSchema,
  PublicReportMetaDataSchema,
  PublicReportResponseSchema,
  PublicTimeframeReportItemsAttributesSchema,
  ResponseSchema,
  SalaryAttributeSchema,
  SalaryHistoricalAttributeSchema,
  ShortEmployeeSchema,
  SupervisorSchema,
  TeamSchema,
  TimeOffTypeResourceSchema,
  TypeEnumSchema,
  UpdatedAttendanceResponseSchema,
  WorkScheduleSchema,
} from '../../components/schemas'
import { CompanyModel } from './model'

export const company = new Elysia()
  .model({
    Absence: AbsenceSchema,
    AbsenceEntitlement: AbsenceEntitlementSchema,
    AbsenceOverviewAttribute: AbsenceOverviewAttributeSchema,
    AbsencePeriodAttribute: AbsencePeriodAttributeSchema,
    AbsencePeriodBreakdown: AbsencePeriodBreakdownSchema,
    AbsencePeriodResponse: AbsencePeriodResponseSchema,
    AbsencePeriodsResponse: AbsencePeriodsResponseSchema,
    AbsenceType: AbsenceTypeSchema,
    Attendance: AttendanceSchema,
    Attendance404ErrorResponse: Attendance404ErrorResponseSchema,
    AttendanceCreateRequest: AttendanceCreateRequestSchema,
    AttendanceCreateUpdate400ErrorResponse: AttendanceCreateUpdate400ErrorResponseSchema,
    AttendanceDelete400ErrorResponse: AttendanceDelete400ErrorResponseSchema,
    AttendancePeriodsResponse: AttendancePeriodsResponseSchema,
    AttendanceUpdateRequest: AttendanceUpdateRequestSchema,
    CompensationAttribute: CompensationAttributeSchema,
    CostCenter: CostCenterSchema,
    CostCenterAttribute: CostCenterAttributeSchema,
    CostCenterHistoricalAttribute: CostCenterHistoricalAttributeSchema,
    CostCenters: CostCentersSchema,
    CustomReportsErrorResponse: CustomReportsErrorResponseSchema,
    DefaultAttribute: DefaultAttributeSchema,
    DefaultHistoricalAttribute: DefaultHistoricalAttributeSchema,
    DeletedAbsenceResponse: DeletedAbsenceResponseSchema,
    DeletedAttendanceResponse: DeletedAttendanceResponseSchema,
    Department: DepartmentSchema,
    DocumentCategoriesResponse: DocumentCategoriesResponseSchema,
    DocumentCategory: DocumentCategorySchema,
    DocumentEmployeeResponseObject: DocumentEmployeeResponseObjectSchema,
    DocumentUploadFailedWithBadDocumentCategoryResponse:
      DocumentUploadFailedWithBadDocumentCategoryResponseSchema,
    DocumentUploadFailedWithUnsupportedFileTypeResponse:
      DocumentUploadFailedWithUnsupportedFileTypeResponseSchema,
    DocumentUploadSuccessResponse: DocumentUploadSuccessResponseSchema,
    DurationAttribute: DurationAttributeSchema,
    DurationHistoricalAttribute: DurationHistoricalAttributeSchema,
    Employee: EmployeeSchema,
    Employee404ErrorResponse: Employee404ErrorResponseSchema,
    EmployeeAbsenceBalance: EmployeeAbsenceBalanceSchema,
    EmployeeCreatedResponse: EmployeeCreatedResponseSchema,
    EmployeeCreationErrorResponse: EmployeeCreationErrorResponseSchema,
    EmployeeResponse: EmployeeResponseSchema,
    EmployeeUpdateErrorResponse: EmployeeUpdateErrorResponseSchema,
    EmployeeUpdatedResponse: EmployeeUpdatedResponseSchema,
    EmployeesResponse: EmployeesResponseSchema,
    EntityAttribute: EntityAttributeSchema,
    EntityHistoricalAttribute: EntityHistoricalAttributeSchema,
    ErrorAbsenceResponse: ErrorAbsenceResponseSchema,
    ErrorCreateAbsenceResponse: ErrorCreateAbsenceResponseSchema,
    ErrorDetails: ErrorDetailsSchema,
    ErrorInsertingAbsenceResponse: ErrorInsertingAbsenceResponseSchema,
    ErrorMeta: ErrorMetaSchema,
    ErrorResponse: ErrorResponseSchema,
    HolidayCalendar: HolidayCalendarSchema,
    HourlyAbsence: HourlyAbsenceSchema,
    HourlyAbsencePeriodResponse: HourlyAbsencePeriodResponseSchema,
    HourlyAbsencePeriodsResponse: HourlyAbsencePeriodsResponseSchema,
    NewAttendancePeriodResponse: NewAttendancePeriodResponseSchema,
    Office: OfficeSchema,
    PerformanceKpiAttribute: PerformanceKpiAttributeSchema,
    PerformanceTarget: PerformanceTargetSchema,
    PerformanceTargetAttribute: PerformanceTargetAttributeSchema,
    Project: ProjectSchema,
    PublicAPIException: PublicAPIExceptionSchema,
    PublicColumnAttributes: PublicColumnAttributesSchema,
    PublicColumnData: PublicColumnDataSchema,
    PublicHistoricalReportItemsAttributes: PublicHistoricalReportItemsAttributesSchema,
    PublicListColumnsResponse: PublicListColumnsResponseSchema,
    PublicListReportsResponse: PublicListReportsResponseSchema,
    PublicReportAttributes: PublicReportAttributesSchema,
    PublicReportData: PublicReportDataSchema,
    PublicReportItemsAttributes: PublicReportItemsAttributesSchema,
    PublicReportItemsData: PublicReportItemsDataSchema,
    PublicReportMetaData: PublicReportMetaDataSchema,
    PublicReportResponse: PublicReportResponseSchema,
    PublicTimeframeReportItemsAttributes: PublicTimeframeReportItemsAttributesSchema,
    Response: ResponseSchema,
    SalaryAttribute: SalaryAttributeSchema,
    SalaryHistoricalAttribute: SalaryHistoricalAttributeSchema,
    ShortEmployee: ShortEmployeeSchema,
    Supervisor: SupervisorSchema,
    Team: TeamSchema,
    TimeOffTypeResource: TimeOffTypeResourceSchema,
    TypeEnum: TypeEnumSchema,
    UpdatedAttendanceResponse: UpdatedAttendanceResponseSchema,
    WorkSchedule: WorkScheduleSchema,
  })
  .get('/company/employees', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyEmployeesQuery,
    headers: CompanyModel.getCompanyEmployeesHeaders,
    response: { 200: 'EmployeesResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'List Employees',
      description: 'List Company Employees',
      operationId: 'getCompanyEmployees',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/employees', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyEmployeesHeaders,
    body: CompanyModel.postCompanyEmployeesBody,
    response: {
      200: CompanyModel.postCompanyEmployeesResponse200,
      422: CompanyModel.postCompanyEmployeesResponse422,
    },
    detail: {
      tags: ['Employees'],
      summary: 'Create an Employee',
      description:
        "Creates a new employee. If the employee's status is not provided, it will be set based on the `hire_date` value - if it is in the past, status will be `active`, otherwise `onboarding`. This endpoint responds with the `id` of the created employee in case of success.\n",
      operationId: 'postCompanyEmployees',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/employees/:employee_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyEmployeesByEmployee_idParams,
    headers: CompanyModel.getCompanyEmployeesByEmployee_idHeaders,
    response: { 200: 'EmployeeResponse', 404: 'Employee404ErrorResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'Get Employee by ID',
      description: 'Get Employee by ID',
      operationId: 'getCompanyEmployeesByEmployee_id',
      security: [{ BearerAuth: [] }],
    },
  })
  .patch('/company/employees/:employee_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.patchCompanyEmployeesByEmployee_idParams,
    headers: CompanyModel.patchCompanyEmployeesByEmployee_idHeaders,
    body: CompanyModel.patchCompanyEmployeesByEmployee_idBody,
    response: { 200: 'EmployeeUpdatedResponse', 422: 'EmployeeUpdateErrorResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'Update Employee by ID',
      description:
        "Updates an existing employee. Note: Only the fields that are listed in the body example are updatable. Attributes that are not part of the sample request body but are present inside the request are ignored. It's not possible to update the Email field.\n",
      operationId: 'patchCompanyEmployeesByEmployee_id',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/employees/:employee_id/absences/balance', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyEmployeesByEmployee_idAbsencesBalanceParams,
    headers: CompanyModel.getCompanyEmployeesByEmployee_idAbsencesBalanceHeaders,
    response: { 200: 'EmployeeAbsenceBalance', 404: 'Employee404ErrorResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'Get Absence Balance for Employee',
      description: 'Retrieve the absence balance for a specific employee',
      operationId: 'getCompanyEmployeesByEmployee_idAbsencesBalance',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/employees/custom-attributes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.getCompanyEmployeesCustomAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Employees'],
      summary: 'List Allowed Custom Attributes',
      description: 'This endpoint is an alias for `/company/employees/attributes`.',
      operationId: 'getCompanyEmployeesCustomAttributes',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/employees/attributes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.getCompanyEmployeesAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Employees'],
      summary: 'List Allowed Attributes',
      description:
        'Lists all the allowed atrributes per API credentials including custom (dynamic) attributes.',
      operationId: 'getCompanyEmployeesAttributes',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/employees/:employee_id/profile-picture/:width', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyEmployeesByEmployee_idProfilePictureByWidthParams,
    headers: CompanyModel.getCompanyEmployeesByEmployee_idProfilePictureByWidthHeaders,
    response: { 200: t.Void(), 404: 'Employee404ErrorResponse' },
    detail: {
      tags: ['Employees'],
      summary: 'Get Employee Profile Picture',
      description:
        "Show employee's profile picture. If profile picture is missing, the 404 error will be thrown. The `Profile Picture` attribute has to be whitelisted.",
      operationId: 'getCompanyEmployeesByEmployee_idProfilePictureByWidth',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/attendances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyAttendancesQuery,
    headers: CompanyModel.getCompanyAttendancesHeaders,
    response: { 200: 'AttendancePeriodsResponse', 401: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['Attendances'],
      summary: 'List Attendances (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. Fetch attendance data for the company employees. The result can be `paginated` and `filtered` by period, the date and/or time they were updated, and/or specific employee/employees. The result contains a list of attendances.',
      operationId: 'getCompanyAttendances',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/attendances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyAttendancesHeaders,
    body: CompanyModel.postCompanyAttendancesBody,
    response: {
      200: 'NewAttendancePeriodResponse',
      400: 'AttendanceCreateUpdate400ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['Attendances'],
      summary: 'Create an Attendance (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. The endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
      operationId: 'postCompanyAttendances',
      security: [{ BearerAuth: [] }],
    },
  })
  .delete('/company/attendances/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyAttendancesByIdParams,
    query: CompanyModel.deleteCompanyAttendancesByIdQuery,
    headers: CompanyModel.deleteCompanyAttendancesByIdHeaders,
    response: {
      200: 'DeletedAttendanceResponse',
      400: 'AttendanceDelete400ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'Attendance404ErrorResponse',
    },
    detail: {
      tags: ['Attendances'],
      summary: 'Delete Attendance by ID (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. It deletes attendance data for the company employees.',
      operationId: 'deleteCompanyAttendancesById',
      security: [{ BearerAuth: [] }],
    },
  })
  .patch('/company/attendances/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.patchCompanyAttendancesByIdParams,
    headers: CompanyModel.patchCompanyAttendancesByIdHeaders,
    body: 'AttendanceUpdateRequest',
    response: {
      200: 'UpdatedAttendanceResponse',
      400: 'AttendanceCreateUpdate400ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'Attendance404ErrorResponse',
    },
    detail: {
      tags: ['Attendances'],
      summary: 'Update Attendance by ID (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. It is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
      operationId: 'patchCompanyAttendancesById',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/attendances/projects', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.getCompanyAttendancesProjectsHeaders,
    response: { 200: CompanyModel.getCompanyAttendancesProjectsResponse200 },
    detail: {
      tags: ['Projects'],
      summary: 'List Projects (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. Provides a list of all company projects.',
      operationId: 'getCompanyAttendancesProjects',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/attendances/projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyAttendancesProjectsHeaders,
    body: CompanyModel.postCompanyAttendancesProjectsBody,
    response: {
      200: CompanyModel.postCompanyAttendancesProjectsResponse200,
      400: CompanyModel.postCompanyAttendancesProjectsResponse400,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a Project (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. Creates a project into the company account',
      operationId: 'postCompanyAttendancesProjects',
      security: [{ BearerAuth: [] }],
    },
  })
  .delete('/company/attendances/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyAttendancesProjectsByIdParams,
    response: {
      204: t.Void(),
      404: CompanyModel.deleteCompanyAttendancesProjectsByIdResponse404,
      409: CompanyModel.deleteCompanyAttendancesProjectsByIdResponse409,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Delete Project by ID (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. Deletes a project from the company account',
      operationId: 'deleteCompanyAttendancesProjectsById',
      security: [{ BearerAuth: [] }],
    },
  })
  .patch('/company/attendances/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.patchCompanyAttendancesProjectsByIdParams,
    body: CompanyModel.patchCompanyAttendancesProjectsByIdBody,
    response: {
      200: CompanyModel.patchCompanyAttendancesProjectsByIdResponse200,
      400: CompanyModel.patchCompanyAttendancesProjectsByIdResponse400,
      404: CompanyModel.patchCompanyAttendancesProjectsByIdResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update Project by ID (deprecated)',
      description:
        'This endpoint is deprecated, please use v2. Updates a project with the given data.',
      operationId: 'patchCompanyAttendancesProjectsById',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/time-off-types', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyTimeOffTypesQuery,
    headers: CompanyModel.getCompanyTimeOffTypesHeaders,
    response: { 200: CompanyModel.getCompanyTimeOffTypesResponse200 },
    detail: {
      tags: ['Absences'],
      summary: 'List Time-Off Types',
      description:
        "Provides a list of absence types for absences **time unit** set to either **days** or **hours**. For example 'Paid vacation', 'Parental leave' or 'Home office'.",
      operationId: 'getCompanyTimeOffTypes',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/time-offs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyTimeOffsQuery,
    headers: CompanyModel.getCompanyTimeOffsHeaders,
    response: { 200: 'AbsencePeriodsResponse' },
    detail: {
      tags: ['Absences'],
      summary: 'List Time-Offs',
      description:
        'Fetches absence periods for absences with **time unit** set to **days**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of absence periods.',
      operationId: 'getCompanyTimeOffs',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/time-offs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyTimeOffsHeaders,
    body: CompanyModel.postCompanyTimeOffsBody,
    response: {
      200: CompanyModel.postCompanyTimeOffsResponse200,
      400: 'ErrorInsertingAbsenceResponse',
      404: 'ErrorResponse',
      422: 'ErrorCreateAbsenceResponse',
    },
    detail: {
      tags: ['Absences'],
      summary: 'Create a Time-Off',
      description: 'Adds absence data for absence types with **time unit** set to **days**.',
      operationId: 'postCompanyTimeOffs',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/time-offs/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.getCompanyTimeOffsByIdParams,
    headers: CompanyModel.getCompanyTimeOffsByIdHeaders,
    response: { 200: 'AbsencePeriodResponse', 404: 'ErrorAbsenceResponse' },
    detail: {
      tags: ['Absences'],
      summary: 'Get Time-Off by ID',
      description: 'Gets an absence period for absences with **time unit** set to **days**.',
      operationId: 'getCompanyTimeOffsById',
      security: [{ BearerAuth: [] }],
    },
  })
  .delete('/company/time-offs/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyTimeOffsByIdParams,
    headers: CompanyModel.deleteCompanyTimeOffsByIdHeaders,
    response: {
      200: 'DeletedAbsenceResponse',
      400: 'ErrorAbsenceResponse',
      404: 'ErrorAbsenceResponse',
    },
    detail: {
      tags: ['Absences'],
      summary: 'Delete Time-Off by ID',
      description:
        'Deletes absence period data for absence types with **time unit** set to **days**.',
      operationId: 'deleteCompanyTimeOffsById',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/absence-periods', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.getCompanyAbsencePeriodsQuery,
    headers: CompanyModel.getCompanyAbsencePeriodsHeaders,
    response: { 200: 'HourlyAbsencePeriodsResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Absences'],
      summary: 'List Absence Periods',
      description:
        'Fetches absence periods for absences with **time unit** set to **hours**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of hourly absence periods.',
      operationId: 'getCompanyAbsencePeriods',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/absence-periods', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyAbsencePeriodsHeaders,
    body: CompanyModel.postCompanyAbsencePeriodsBody,
    response: {
      201: CompanyModel.postCompanyAbsencePeriodsResponse201,
      400: 'ErrorInsertingAbsenceResponse',
      404: 'ErrorResponse',
      422: 'ErrorCreateAbsenceResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Absences'],
      summary: 'Create an Absence Period',
      description:
        'Adds absence data for absence types with **time unit** set to **hours**. Note that creating periods for absence types with certificate requirement enabled is not supported!',
      operationId: 'postCompanyAbsencePeriods',
      security: [{ BearerAuth: [] }],
    },
  })
  .delete('/company/absence-periods/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.deleteCompanyAbsencePeriodsByIdParams,
    headers: CompanyModel.deleteCompanyAbsencePeriodsByIdHeaders,
    response: {
      200: 'DeletedAbsenceResponse',
      400: 'ErrorAbsenceResponse',
      404: 'ErrorAbsenceResponse',
    },
    detail: {
      tags: ['Absences'],
      summary: 'Delete Absence Period by ID',
      description:
        'Deletes absence period data for absence types with **time unit** set to **hours**.',
      operationId: 'deleteCompanyAbsencePeriodsById',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/document-categories', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.getCompanyDocumentCategoriesHeaders,
    response: { 200: 'DocumentCategoriesResponse' },
    detail: {
      tags: ['Documents'],
      summary: 'List Document Categories',
      description:
        'This endpoint is responsible for fetching all document categories of the company. The result contains a list of document categories.',
      operationId: 'getCompanyDocumentCategories',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/company/documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompanyModel.postCompanyDocumentsHeaders,
    body: CompanyModel.postCompanyDocumentsBody,
    response: {
      201: 'DocumentUploadSuccessResponse',
      404: 'DocumentUploadFailedWithBadDocumentCategoryResponse',
      422: 'DocumentUploadFailedWithUnsupportedFileTypeResponse',
    },
    detail: {
      tags: ['Documents'],
      summary: 'Upload Document',
      description:
        'This endpoint is responsible for uploading documents for the company employees.\nThe Documents endpoint has a rate limit of 60 requests per minute.\n',
      operationId: 'postCompanyDocuments',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/company/custom-reports/reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.listReportsQuery,
    headers: CompanyModel.listReportsHeaders,
    response: { 200: 'PublicListReportsResponse', 500: 'PublicAPIException' },
    detail: {
      tags: ['Custom Reports'],
      summary: 'List Custom Reports',
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listcompanyreports). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with metadata about existing custom reports in your Personio account, such as report name, report type, report date / timeframe.\n',
      operationId: 'listReports',
    },
  })
  .get('/company/custom-reports/reports/:report_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CompanyModel.listReportItemsParams,
    query: CompanyModel.listReportItemsQuery,
    headers: CompanyModel.listReportItemsHeaders,
    response: {
      200: 'PublicReportResponse',
      400: 'PublicAPIException',
      404: 'PublicAPIException',
      500: 'PublicAPIException',
    },
    detail: {
      tags: ['Custom Reports'],
      summary: 'Get Custom Report by ID',
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/getreport). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with the data of an existing Custom Report.\n',
      operationId: 'listReportItems',
    },
  })
  .get('/company/custom-reports/columns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompanyModel.listColumnsQuery,
    headers: CompanyModel.listColumnsHeaders,
    response: { 200: 'PublicListColumnsResponse', 500: 'PublicAPIException' },
    detail: {
      tags: ['Custom Reports'],
      summary: 'List Custom Report Column Labels',
      description:
        '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listreportsattributes). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides human-readable labels for report table columns. It is particularly important if you get a report with custom attributes or absence data to match the column IDs to the translation.\n',
      operationId: 'listColumns',
    },
  })
