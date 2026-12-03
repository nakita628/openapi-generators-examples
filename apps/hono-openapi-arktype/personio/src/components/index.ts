import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResponseSchema = type({ success: 'boolean', data: type({}) }).configure({
  ref: 'Response',
})

export type Response = typeof ResponseSchema.infer

export const DocumentUploadRequestSchema = type({
  title: type('string').describe('Title of the document. Maximum length is 255 characters.'),
  'comment?': type('string').describe(
    'Optional comment that can be added to the uploaded document.',
  ),
  employee_id: type('number.integer').describe('Employee identifier'),
  category_id: type('number.integer').describe('Document Category identifier'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Optional date can be added to the uploaded document. Must follow the format: Y-m-d'),
  file: type('File').describe(
    'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
  ),
}).configure({ ref: 'DocumentUploadRequest' })

export type DocumentUploadRequest = typeof DocumentUploadRequestSchema.infer

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'message?': 'string', 'code?': 'number.integer' }),
}).configure({ ref: 'DocumentUploadFailedWithBadDocumentCategoryResponse' })

export type DocumentUploadFailedWithBadDocumentCategoryResponse =
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema.infer

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = type({
  'success?': 'boolean',
  'error?': type({
    'message?': 'string',
    'code?': 'number.integer',
    'error_data?': type({ 'file?': 'string[]' }),
  }),
}).configure({ ref: 'DocumentUploadFailedWithUnsupportedFileTypeResponse' })

export type DocumentUploadFailedWithUnsupportedFileTypeResponse =
  typeof DocumentUploadFailedWithUnsupportedFileTypeResponseSchema.infer

export const DocumentEmployeeResponseObjectSchema = type({
  'id?': type({
    'label?': 'string',
    'value?': 'number.integer',
    'type?': 'string',
    'universal_id?': 'string',
  }),
  'first_name?': type({
    'label?': 'string',
    'value?': 'string',
    'type?': 'string',
    'universal_id?': 'string',
  }),
  'last_name?': type({
    'label?': 'string',
    'value?': 'string',
    'type?': 'string',
    'universal_id?': 'string',
  }),
  'email?': type({
    'label?': 'string',
    'value?': 'string',
    'type?': 'string',
    'universal_id?': 'string',
  }),
}).configure({ ref: 'DocumentEmployeeResponseObject' })

export type DocumentEmployeeResponseObject = typeof DocumentEmployeeResponseObjectSchema.infer

export const DocumentCategorySchema = type({
  'id?': 'number.integer',
  'type?': 'string',
  'attributes?': type({ 'name?': 'string' }),
}).configure({ ref: 'DocumentCategory' })

export type DocumentCategory = typeof DocumentCategorySchema.infer

export const DocumentUploadSuccessResponseSchema = type({
  'success?': 'boolean',
  'data?': type({
    'id?': 'number.integer',
    'type?': 'string',
    'attributes?': type({
      'title?': 'string',
      'date?': 'string',
      'comment?': 'string',
      'employee?': DocumentEmployeeResponseObjectSchema,
      'category_id?': DocumentCategorySchema,
    }),
  }),
}).configure({ ref: 'DocumentUploadSuccessResponse' })

export type DocumentUploadSuccessResponse = typeof DocumentUploadSuccessResponseSchema.infer

export const DocumentCategoriesResponseSchema = type({
  'success?': 'boolean',
  'data?': type(DocumentCategorySchema).array(),
}).configure({ ref: 'DocumentCategoriesResponse' })

export type DocumentCategoriesResponse = typeof DocumentCategoriesResponseSchema.infer

export const DeletedAbsenceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
}).configure({ ref: 'DeletedAbsenceResponse' })

export type DeletedAbsenceResponse = typeof DeletedAbsenceResponseSchema.infer

export const DeletedAttendanceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
}).configure({ ref: 'DeletedAttendanceResponse' })

export type DeletedAttendanceResponse = typeof DeletedAttendanceResponseSchema.infer

export const UpdatedAttendanceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
}).configure({ ref: 'UpdatedAttendanceResponse' })

export type UpdatedAttendanceResponse = typeof UpdatedAttendanceResponseSchema.infer

export const ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ErrorCreateAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'ErrorCreateAbsenceResponse' })

export type ErrorCreateAbsenceResponse = typeof ErrorCreateAbsenceResponseSchema.infer

export const ErrorAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'ErrorAbsenceResponse' })

export type ErrorAbsenceResponse = typeof ErrorAbsenceResponseSchema.infer

export const ErrorInsertingAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'ErrorInsertingAbsenceResponse' })

export type ErrorInsertingAbsenceResponse = typeof ErrorInsertingAbsenceResponseSchema.infer

export const AttendanceCreateUpdate400ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({
    'code?': 'number.integer',
    'message?': 'string',
    'detailed_message?': type(
      type({
        'success?': 'boolean',
        'error_msg?': 'string',
        'id?': 'number.integer | null',
        'employee?': 'number.integer',
        'date?': 'string',
        'start_time?': 'string',
        'end_time?': 'string',
        'break?': 'number.integer',
        'comment?': 'string',
        'project_id?': 'number.integer | null',
      }),
    ).array(),
  }),
}).configure({ ref: 'AttendanceCreateUpdate400ErrorResponse' })

export type AttendanceCreateUpdate400ErrorResponse =
  typeof AttendanceCreateUpdate400ErrorResponseSchema.infer

export const AttendanceDelete400ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'AttendanceDelete400ErrorResponse' })

export type AttendanceDelete400ErrorResponse = typeof AttendanceDelete400ErrorResponseSchema.infer

export const Attendance404ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'Attendance404ErrorResponse' })

export type Attendance404ErrorResponse = typeof Attendance404ErrorResponseSchema.infer

export const Employee404ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
}).configure({ ref: 'Employee404ErrorResponse' })

export type Employee404ErrorResponse = typeof Employee404ErrorResponseSchema.infer

export const EmployeeCreatedResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'id?': 'number', 'message?': 'string' }),
}).configure({ ref: 'EmployeeCreatedResponse' })

export type EmployeeCreatedResponse = typeof EmployeeCreatedResponseSchema.infer

export const EmployeeCreationErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number', 'message?': 'string' }),
}).configure({ ref: 'EmployeeCreationErrorResponse' })

export type EmployeeCreationErrorResponse = typeof EmployeeCreationErrorResponseSchema.infer

export const EmployeeUpdatedResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'id?': 'number' }),
  'meta?': 'string[]',
}).configure({ ref: 'EmployeeUpdatedResponse' })

export type EmployeeUpdatedResponse = typeof EmployeeUpdatedResponseSchema.infer

export const EmployeeUpdateErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number', 'message?': 'string' }),
}).configure({ ref: 'EmployeeUpdateErrorResponse' })

export type EmployeeUpdateErrorResponse = typeof EmployeeUpdateErrorResponseSchema.infer

export const TypeEnumSchema = type(
  "'standard' | 'date' | 'integer' | 'decimal' | 'list' | 'link' | 'tags' | 'multiline'",
).configure({ ref: 'TypeEnum' })

export type TypeEnum = typeof TypeEnumSchema.infer

export const OfficeSchema = type({
  'label?': 'unknown',
  'value?': type({ 'type?': 'string', 'attributes?': type({ 'name?': 'unknown' }) }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'Office' })

export type Office = typeof OfficeSchema.infer

export const DepartmentSchema = type({
  'label?': 'unknown',
  'value?': type({
    'type?': 'string',
    'attributes?': type({ id: 'number.integer', name: 'string' }),
  }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'Department' })

export type Department = typeof DepartmentSchema.infer

export const CostCentersSchema = type({
  'label?': 'unknown',
  'value?': type(
    type({
      'type?': 'unknown',
      'attributes?': type({ 'name?': 'unknown', 'id?': 'number', 'percentage?': 'number' }),
    }),
  ).array(),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'CostCenters' })

export type CostCenters = typeof CostCentersSchema.infer

export const HolidayCalendarSchema = type({
  'label?': 'unknown',
  'value?': type({
    'type?': 'unknown',
    'attributes?': type({
      'id?': 'number',
      'name?': 'unknown',
      'country?': 'unknown',
      'state?': 'unknown',
    }),
  }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'HolidayCalendar' })

export type HolidayCalendar = typeof HolidayCalendarSchema.infer

export const WorkScheduleSchema = type({
  'label?': 'unknown',
  'value?': type({
    'type?': 'unknown',
    'attributes?': type({
      'id?': 'number',
      'name?': 'unknown',
      'monday?': 'unknown',
      'tuesday?': 'unknown',
      'wednesday?': 'unknown',
      'thursday?': 'unknown',
      'friday?': 'unknown',
      'saturday?': 'unknown',
      'sunday?': 'unknown',
    }),
  }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'WorkSchedule' })

export type WorkSchedule = typeof WorkScheduleSchema.infer

export const TeamSchema = type({
  'label?': 'unknown',
  'value?': type({ 'type?': 'string', 'attributes?': type({ 'name?': 'unknown' }) }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
}).configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const AbsenceEntitlementSchema = type({
  label: 'unknown',
  value: type(
    type({
      'type?': "'TimeOffType'",
      'attributes?': type({
        'id?': 'number.integer',
        'name?': 'unknown',
        'entitlement?': 'unknown',
      }),
    }),
  ).array(),
}).configure({ ref: 'AbsenceEntitlement' })

export type AbsenceEntitlement = typeof AbsenceEntitlementSchema.infer

export const ShortEmployeeSchema = type({
  'type?': 'string',
  'attributes?': type({
    'id?': type({
      'label?': 'unknown',
      'value?': 'unknown',
      'type?': TypeEnumSchema,
      'universal_id?': 'unknown',
    }),
    'first_name?': type({
      'label?': 'unknown',
      'value?': 'unknown',
      'type?': TypeEnumSchema,
      'universal_id?': 'unknown',
    }),
    'last_name?': type({
      'label?': 'unknown',
      'value?': 'unknown',
      'type?': TypeEnumSchema,
      'universal_id?': 'unknown',
    }),
    'email?': type({
      'label?': 'unknown',
      'value?': 'unknown',
      'type?': TypeEnumSchema,
      'universal_id?': 'unknown',
    }),
  }),
}).configure({ ref: 'ShortEmployee' })

export type ShortEmployee = typeof ShortEmployeeSchema.infer

export const SupervisorSchema = type({
  'label?': 'string',
  'value?': ShortEmployeeSchema,
}).configure({ ref: 'Supervisor' })

export type Supervisor = typeof SupervisorSchema.infer

export const EmployeeSchema = type({
  'id?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'first_name?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'last_name?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'preferred_name?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'email?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'gender?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'status?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'position?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'supervisor?': SupervisorSchema,
  'employment_type?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'weekly_working_hours?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'hire_date?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'contract_end_date?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'termination_date?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'termination_type?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'termination_reason?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'probation_period_end?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'created_at?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'last_modified_at?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'subcompany?': OfficeSchema,
  'office?': OfficeSchema,
  'department?': DepartmentSchema,
  'cost_centers?': CostCentersSchema,
  'holiday_calendar?': HolidayCalendarSchema,
  'work_schedule?': WorkScheduleSchema,
  'absence_entitlement?': AbsenceEntitlementSchema,
  'team?': TeamSchema,
  'fix_salary?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
    'currency?': 'string',
  }),
  'fix_salary_interval?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'hourly_salary?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
    'currency?': 'string',
  }),
  'last_working_day?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'profile_picture?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema,
    'universal_id?': 'unknown',
  }),
  'dynamic_21827?': type({
    'label?': 'unknown',
    'value?': 'unknown',
    'type?': TypeEnumSchema.describe('The type of the field.'),
    'universal_id?': 'unknown',
  }),
}).configure({ ref: 'Employee' })

export type Employee = typeof EmployeeSchema.infer

export const EmployeesResponseSchema = type(ResponseSchema)
  .and(
    type({
      'metadata?': type({
        total_elements: type('number.integer').describe(
          'The total number of items matching the query filters.',
        ),
        total_pages: type('number.integer').describe(
          'The total number of pages distributing sets of items matching the query filters.',
        ),
        current_page: type('number.integer').describe(
          'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        ),
      }),
      'offset?': 'number.integer',
      'limit?': 'number.integer',
      'data?': type(type({ 'type?': 'unknown', 'attributes?': EmployeeSchema })).array(),
    }),
  )
  .configure({ ref: 'EmployeesResponse' })

export type EmployeesResponse = typeof EmployeesResponseSchema.infer

export const EmployeeResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ 'type?': 'unknown', 'attributes?': EmployeeSchema }) }))
  .configure({ ref: 'EmployeeResponse' })

export type EmployeeResponse = typeof EmployeeResponseSchema.infer

export const EmployeeAbsenceBalanceSchema = type({
  'success?': 'boolean',
  'data?': type(
    type({
      'id?': 'number.integer',
      'name?': 'string',
      'category?': 'string',
      'balance?': type('number').describe(
        'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
      ),
      'available_balance?': type('number').describe(
        'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
      ),
    }),
  ).array(),
}).configure({ ref: 'EmployeeAbsenceBalance' })

export type EmployeeAbsenceBalance = typeof EmployeeAbsenceBalanceSchema.infer

export const ProjectSchema = type({
  'id?': 'number.integer',
  'type?': 'string',
  'attributes?': type({
    'name?': 'string',
    'active?': type('boolean').describe(
      'Marks the availability of the project. The default value is false.',
    ),
    'created_at?': 'string',
    'updated_at?': 'string',
  }),
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const AttendanceProjectSchema = type({
  'id?': 'number.integer',
  'type?': 'string',
  'attributes?': type({
    'name?': 'string',
    'active?': type('boolean').describe(
      "Marks the availability of the project. When a new project is created, it's set by default to false.",
    ),
  }),
}).configure({ ref: 'AttendanceProject' })

export type AttendanceProject = typeof AttendanceProjectSchema.infer

export const AttendanceSchema = type({
  'employee?': 'number.integer',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'start_time?': type('string').and(/^\d\d:\d\d$/),
  'end_time?': type(type('string').and(/^\d\d:\d\d$/)).or('null'),
  'break?': 'number.integer',
  'comment?': 'string',
  'is_holiday?': 'boolean',
  'is_on_time_off?': 'boolean',
  'status?': "'confirmed' | 'pending' | 'rejected'",
  'project?': type(
    type({
      'id?': 'number.integer',
      'type?': 'string',
      'attributes?': type({ 'name?': 'string', 'active?': 'boolean' }),
    }),
  ).or('null'),
}).configure({ ref: 'Attendance' })

export type Attendance = typeof AttendanceSchema.infer

export const AttendanceCreateRequestSchema = type({
  'attendances?': type(
    type(
      type({
        employee: 'number.integer >= 1',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        start_time: type('string')
          .and(/^\d\d:\d\d$/)
          .describe('Format: hh:mm'),
        'end_time?': type(type('string').and(/^\d\d:\d\d$/))
          .or('null')
          .describe('Format: hh:mm'),
        break: 'number.integer >= 0',
        'comment?': 'string | null',
        'project_id?': 'number.integer | null',
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'skip_approval?': type('boolean').describe(
    'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
  ),
}).configure({ ref: 'AttendanceCreateRequest' })

export type AttendanceCreateRequest = typeof AttendanceCreateRequestSchema.infer

export const AttendanceUpdateRequestSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'start_time?': type('string')
    .and(/^\d\d:\d\d$/)
    .describe('Format: hh:mm'),
  'end_time?': type(type('string').and(/^\d\d:\d\d$/))
    .or('null')
    .describe('Format: hh:mm'),
  'break?': 'number.integer >= 0',
  'comment?': 'string | null',
  'project_id?': 'number.integer | null',
  'skip_approval?': type('boolean').describe(
    'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
  ),
}).configure({ ref: 'AttendanceUpdateRequest' })

export type AttendanceUpdateRequest = typeof AttendanceUpdateRequestSchema.infer

export const AttendancePeriodsResponseSchema = type(ResponseSchema)
  .and(
    type({
      'metadata?': type({
        total_elements: type('number.integer').describe(
          'The total number of items matching the query filters.',
        ),
        total_pages: type('number.integer').describe(
          'The total number of pages distributing sets of items matching the query filters.',
        ),
        current_page: type('number.integer').describe(
          'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        ),
      }),
      'offset?': 'number.integer',
      'limit?': 'number.integer',
      'data?': type(
        type({ id: 'number.integer', type: 'unknown', attributes: AttendanceSchema }),
      ).array(),
    }),
  )
  .configure({ ref: 'AttendancePeriodsResponse' })

export type AttendancePeriodsResponse = typeof AttendancePeriodsResponseSchema.infer

export const NewAttendancePeriodParametersRequestSchema = type({
  'attendances[][employee]': type('number.integer').describe('Employee identifier'),
  'attendances[][date]': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Attendance date. Format: yyyy-mm-dd'),
  'attendances[][start_time]': type('string')
    .and(/^\d\d:\d\d$/)
    .describe('Start time. Format: hh:mm'),
  'attendances[][end_time]?': type(type('string').and(/^\d\d:\d\d$/))
    .or('null')
    .describe('End time. Format: hh:mm'),
  'attendances[]break': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Break in minutes'),
  'attendances[][comment]?': type('string | null').describe('Optional comment'),
  'skip_approval?': type('boolean').describe(
    'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
  ),
  'project_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('The ID of the project'),
}).configure({ ref: 'NewAttendancePeriodParametersRequest' })

export type NewAttendancePeriodParametersRequest =
  typeof NewAttendancePeriodParametersRequestSchema.infer

export const NewAttendancePeriodResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ 'id?': 'number.integer[]', 'message?': 'unknown' }) }))
  .configure({ ref: 'NewAttendancePeriodResponse' })

export type NewAttendancePeriodResponse = typeof NewAttendancePeriodResponseSchema.infer

export const TimeOffTypeResourceSchema = type({
  'type?': type("'TimeOffType'").describe('Time-off type resource name'),
  'attributes?': type({
    'id?': type('number.integer').describe('identifier'),
    'name?': 'string',
    'category?': type(
      "'family_care' | 'maternity_parental_leave' | 'child_care' | 'short_time_allowance' | 'quarantine' | 'irrevocable_exemption' | 'sick_leave' | 'strike_and_lockout' | 'public_duty' | 'unpaid_suspension' | 'paid_vacation' | 'unpaid_vacation' | 'unexcused_absence' | 'offsite_work' | 'other' | 'undefined'",
    ).or('null'),
    'unit?': "'day' | 'hour'",
    'approval_required?': 'boolean',
  }),
}).configure({ ref: 'TimeOffTypeResource' })

export type TimeOffTypeResource = typeof TimeOffTypeResourceSchema.infer

export const CreateTimeOffPeriodRequestSchema = type({
  employee_id: type('number.integer').describe('Employee identifier'),
  time_off_type_id: type('number.integer').describe('Time-off type identifier'),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Absence start date. Format: yyyy-mm-dd'),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Absence end date. Format: yyyy-mm-dd'),
  half_day_start: type('boolean').describe('Whether the start date is a half-day off.'),
  half_day_end: type('boolean').describe('Whether the end date is a half-day off.'),
  'comment?': type('string').describe('Optional comment'),
  'skip_approval?': type('boolean').describe(
    'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
  ),
}).configure({ ref: 'CreateTimeOffPeriodRequest' })

export type CreateTimeOffPeriodRequest = typeof CreateTimeOffPeriodRequestSchema.infer

export const CreateAbsencePeriodRequestSchema = type({
  employee_id: type('number.integer').describe('Employee identifier'),
  time_off_type_id: type('number.integer').describe('Time-off type identifier'),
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
  'half_day_start?': type('boolean').describe(
    'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
  ),
  'half_day_end?': type('boolean').describe(
    'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
  ),
  'comment?': type('string').describe('Optional comment'),
  'skip_approval?': type('boolean').describe(
    'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
  ),
}).configure({ ref: 'CreateAbsencePeriodRequest' })

export type CreateAbsencePeriodRequest = typeof CreateAbsencePeriodRequestSchema.infer

export const AbsenceSchema = type({
  'id?': 'number.integer',
  'status?': 'string',
  'start_date?': 'string',
  'end_date?': 'string',
  'days_count?': 'number',
  'half_day_start?': 'boolean',
  'half_day_end?': 'boolean',
  'time_off_type?': type({
    'type?': 'string',
    'attributes?': type({ 'id?': 'number.integer', 'name?': 'string', 'category?': 'string' }),
  }),
  'employee?': ShortEmployeeSchema,
  'certificate?': type({ 'status?': 'string' }),
  'created_at?': 'string',
  'created_by?': type('string').describe(
    "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
  ),
  'updated_at?': 'string',
}).configure({ ref: 'Absence' })

export type Absence = typeof AbsenceSchema.infer

export const AbsencePeriodsResponseSchema = type(ResponseSchema)
  .and(
    type({
      'metadata?': type({
        total_elements: type('number.integer').describe(
          'The total number of items matching the query filters.',
        ),
        total_pages: type('number.integer').describe(
          'The total number of pages distributing sets of items matching the query filters.',
        ),
        current_page: type('number.integer').describe(
          'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        ),
      }),
      'offset?': 'number.integer',
      'limit?': 'number.integer',
      'data?': type(type({ type: 'unknown', attributes: AbsenceSchema })).array(),
    }),
  )
  .configure({ ref: 'AbsencePeriodsResponse' })

export type AbsencePeriodsResponse = typeof AbsencePeriodsResponseSchema.infer

export const AbsenceTypeSchema = type({
  id: 'string.uuid',
  'name?': 'string',
  'time_off_type_id?': 'number.integer',
}).configure({ ref: 'AbsenceType' })

export type AbsenceType = typeof AbsenceTypeSchema.infer

export const AbsencePeriodBreakdownSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  effective_duration: type('number.integer').describe(
    'Number representing the value of duration in minutes.',
  ),
}).configure({ ref: 'AbsencePeriodBreakdown' })

export type AbsencePeriodBreakdown = typeof AbsencePeriodBreakdownSchema.infer

export const HourlyAbsenceSchema = type({
  'id?': 'string.uuid',
  'measurement_unit?': 'string',
  'effective_duration?': type('number.integer').describe('Period effective duration in minutes'),
  'employee?': ShortEmployeeSchema,
  'absence_type?': AbsenceTypeSchema,
  'certificate?': type({ 'status?': 'string' }),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'half_day_start?': 'boolean',
  'half_day_end?': 'boolean',
  'comment?': 'string',
  'origin?': 'string',
  'status?': 'string',
  'timezone?': 'string',
  'created_by?': type('number.integer').describe(
    'ID of the employee who created the absence period.',
  ),
  'created_at?': 'string',
  'updated_at?': 'string',
  'approved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'breakdowns?': type(AbsencePeriodBreakdownSchema)
    .array()
    .describe('Breakdowns of effective duration by day of absence.'),
}).configure({ ref: 'HourlyAbsence' })

export type HourlyAbsence = typeof HourlyAbsenceSchema.infer

export const HourlyAbsencePeriodsResponseSchema = type(ResponseSchema)
  .and(
    type({
      'metadata?': type({
        total_elements: type('number.integer').describe(
          'The total number of items matching the query filters.',
        ),
        total_pages: type('number.integer').describe(
          'The total number of pages distributing sets of items matching the query filters.',
        ),
        current_page: type('number.integer').describe(
          'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        ),
      }),
      'offset?': 'number.integer',
      'limit?': 'number.integer',
      'data?': type(type({ type: 'unknown', attributes: HourlyAbsenceSchema })).array(),
    }),
  )
  .configure({ ref: 'HourlyAbsencePeriodsResponse' })

export type HourlyAbsencePeriodsResponse = typeof HourlyAbsencePeriodsResponseSchema.infer

export const HourlyAbsencePeriodResponseAttributesSchema = type({
  id: 'string',
  'measurement_unit?': "'minutes'",
  effective_duration: type('number.integer').describe('Period effective duration in minutes'),
  employee: ShortEmployeeSchema,
  absence_type_id: AbsenceTypeSchema,
  certificate: type({ 'status?': 'string' }),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  half_day_start: 'boolean',
  half_day_end: 'boolean',
  'comment?': 'string',
  origin: "'web' | 'api' | 'mobile' | 'slack' | 'msteams' | null",
  status: 'string',
  created_by: type('number.integer').describe('ID of the employee who created the absence period.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'approved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  breakdowns: type(AbsencePeriodBreakdownSchema)
    .array()
    .describe('Breakdowns of effective duration by day of absence.'),
}).configure({ ref: 'HourlyAbsencePeriodResponseAttributes' })

export type HourlyAbsencePeriodResponseAttributes =
  typeof HourlyAbsencePeriodResponseAttributesSchema.infer

export const AbsencePeriodResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ type: 'unknown', attributes: AbsenceSchema }) }))
  .configure({ ref: 'AbsencePeriodResponse' })

export type AbsencePeriodResponse = typeof AbsencePeriodResponseSchema.infer

export const HourlyAbsencePeriodResponseSchema = type(ResponseSchema)
  .and(type({ 'data?': type({ type: 'unknown', attributes: HourlyAbsenceSchema }) }))
  .configure({ ref: 'HourlyAbsencePeriodResponse' })

export type HourlyAbsencePeriodResponse = typeof HourlyAbsencePeriodResponseSchema.infer

export const PublicReportMetaDataSchema = type({
  'total_elements?': 'number.integer',
  'current_page?': 'number.integer',
  'total_pages?': 'number.integer',
}).configure({ ref: 'PublicReportMetaData' })

export type PublicReportMetaData = typeof PublicReportMetaDataSchema.infer

export const PublicReportAttributesSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'author_first_name?': type('string').describe('Report author'),
  'author_last_name?': type('string').describe('Report author'),
  'type?': "'point_in_time' | 'historical_data' | 'timeframe'",
  'status?': "'up_to_date' | 'updating' | 'update_failed'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data_refreshed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'columns?': 'string[]',
  'filters?': type(
    type({ 'column?': 'string', 'comparison?': 'string', 'value?': 'string' }),
  ).array(),
  'period_type?':
    "'fixed' | 'today' | 'last_day_of_this_month' | 'this_year' | 'last_month' | 'last_thirty_days' | 'this_month' | 'year_to_date'",
}).configure({ ref: 'PublicReportAttributes' })

export type PublicReportAttributes = typeof PublicReportAttributesSchema.infer

export const PublicReportDataSchema = type({
  'type?': 'string',
  'attributes?': PublicReportAttributesSchema,
}).configure({ ref: 'PublicReportData' })

export type PublicReportData = typeof PublicReportDataSchema.infer

export const PublicListReportsResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': type(PublicReportDataSchema).array(),
}).configure({ ref: 'PublicListReportsResponse' })

export type PublicListReportsResponse = typeof PublicListReportsResponseSchema.infer

export const DefaultAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'TEXT'",
  'value?': 'string',
  'employee_id?': 'number.integer',
}).configure({ ref: 'DefaultAttribute' })

export type DefaultAttribute = typeof DefaultAttributeSchema.infer

export const EntityAttributeSchema = type({
  'attribute_id?': 'string',
  'entity_id?': 'string',
  'data_type?': "'ENTITY'",
  'value?': 'string',
  'employee_id?': 'number.integer',
}).configure({ ref: 'EntityAttribute' })

export type EntityAttribute = typeof EntityAttributeSchema.infer

export const DurationAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'DURATION'",
  'duration?': 'number.integer',
  'employee_id?': 'number.integer',
}).configure({ ref: 'DurationAttribute' })

export type DurationAttribute = typeof DurationAttributeSchema.infer

export const CostCenterSchema = type({
  'cost_center_id?': 'string',
  'value?': 'string',
  'weight?': 'string',
}).configure({ ref: 'CostCenter' })

export type CostCenter = typeof CostCenterSchema.infer

export const CostCenterAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'COST_CENTER'",
  'employee_id?': 'number.integer',
  'cost_centers?': type(CostCenterSchema).array(),
}).configure({ ref: 'CostCenterAttribute' })

export type CostCenterAttribute = typeof CostCenterAttributeSchema.infer

export const AbsenceOverviewAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'ABSENCE_OVERVIEW'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'duration_days?': 'string',
  'duration_hours?': 'string',
  'employee_id?': 'number.integer',
}).configure({ ref: 'AbsenceOverviewAttribute' })

export type AbsenceOverviewAttribute = typeof AbsenceOverviewAttributeSchema.infer

export const AbsencePeriodAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'ABSENCE_PERIOD'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'half_day_at_start?': 'boolean',
  'half_day_at_end?': 'boolean',
  'employee_id?': 'number.integer',
}).configure({ ref: 'AbsencePeriodAttribute' })

export type AbsencePeriodAttribute = typeof AbsencePeriodAttributeSchema.infer

export const PerformanceTargetSchema = type({
  'performance_target_id?': 'string',
  'performance_target_value?': 'string',
}).configure({ ref: 'PerformanceTarget' })

export type PerformanceTarget = typeof PerformanceTargetSchema.infer

export const PerformanceTargetAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'PERFORMANCE_TARGET'",
  'employee_id?': 'number.integer',
  'performance_targets?': type(PerformanceTargetSchema).array(),
}).configure({ ref: 'PerformanceTargetAttribute' })

export type PerformanceTargetAttribute = typeof PerformanceTargetAttributeSchema.infer

export const PerformanceKpiAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'PERFORMANCE_KPI'",
  'employee_id?': 'number.integer',
  'performance_target_kpis?': type(PerformanceTargetSchema).array(),
}).configure({ ref: 'PerformanceKpiAttribute' })

export type PerformanceKpiAttribute = typeof PerformanceKpiAttributeSchema.infer

export const SalaryAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'SALARY'",
  'amount?': 'string',
  'currency_symbol?': 'string',
  'employee_id?': 'number.integer',
}).configure({ ref: 'SalaryAttribute' })

export type SalaryAttribute = typeof SalaryAttributeSchema.infer

export const CompensationAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'COMPENSATION'",
  'amount?': 'string',
  'currency_code?': 'string',
  'currency_symbol?': 'string',
  'overtime_hours?': 'string',
  'bonus_type?': 'string',
  'employee_id?': 'number.integer',
}).configure({ ref: 'CompensationAttribute' })

export type CompensationAttribute = typeof CompensationAttributeSchema.infer

export const PublicReportItemsAttributesSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'author_first_name?': type('string').describe('Report author'),
  'author_last_name?': type('string').describe('Report author'),
  'type?': "'point_in_time'",
  'status?': "'up_to_date' | 'updating' | 'update_failed'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data_refreshed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'columns?': 'string[]',
  'filters?': type(
    type({ 'column?': 'string', 'comparison?': 'string', 'value?': 'string' }),
  ).array(),
  'period_type?':
    "'fixed' | 'today' | 'yesterday' | 'last_day_of_this_week' | 'last_day_of_last_week' | 'last_day_of_this_month' | 'last_day_of_last_month' | 'last_day_of_this_quarter' | 'last_day_of_last_quarter' | 'last_day_of_this_year' | 'last_day_of_last_year'",
  'items?': type(
    type({
      'employee_id?': 'number.integer',
      'attributes?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(DefaultAttributeSchema).or(EntityAttributeSchema)).or(
                        DurationAttributeSchema,
                      ),
                    ).or(CostCenterAttributeSchema),
                  ).or(AbsenceOverviewAttributeSchema),
                ).or(AbsencePeriodAttributeSchema),
              ).or(PerformanceTargetAttributeSchema),
            ).or(PerformanceKpiAttributeSchema),
          ).or(SalaryAttributeSchema),
        ).or(CompensationAttributeSchema),
      ).array(),
    }),
  ).array(),
}).configure({ ref: 'PublicReportItemsAttributes' })

export type PublicReportItemsAttributes = typeof PublicReportItemsAttributesSchema.infer

export const PublicTimeframeReportItemsAttributesSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'author_first_name?': type('string').describe('Report author'),
  'author_last_name?': type('string').describe('Report author'),
  'type?': "'timeframe'",
  'status?': "'up_to_date' | 'updating' | 'update_failed'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data_refreshed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'columns?': 'string[]',
  'filters?': type(
    type({ 'column?': 'string', 'comparison?': 'string', 'value?': 'string' }),
  ).array(),
  'period_type?':
    "'fixed' | 'today' | 'yesterday' | 'this_week' | 'last_week' | 'this_month' | 'last_month' | 'last_thirty_days' | 'next_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'year_to_date' | 'last_year' | 'next_year'",
  'items?': type(
    type({
      'employee_id?': 'number.integer',
      'attributes?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(DefaultAttributeSchema).or(EntityAttributeSchema)).or(
                        DurationAttributeSchema,
                      ),
                    ).or(CostCenterAttributeSchema),
                  ).or(AbsenceOverviewAttributeSchema),
                ).or(AbsencePeriodAttributeSchema),
              ).or(PerformanceTargetAttributeSchema),
            ).or(PerformanceKpiAttributeSchema),
          ).or(SalaryAttributeSchema),
        ).or(CompensationAttributeSchema),
      ).array(),
    }),
  ).array(),
}).configure({ ref: 'PublicTimeframeReportItemsAttributes' })

export type PublicTimeframeReportItemsAttributes =
  typeof PublicTimeframeReportItemsAttributesSchema.infer

export const DefaultHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'TEXT'",
  'value?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
}).configure({ ref: 'DefaultHistoricalAttribute' })

export type DefaultHistoricalAttribute = typeof DefaultHistoricalAttributeSchema.infer

export const EntityHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'entity_id?': 'string',
  'data_type?': "'ENTITY'",
  'value?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
}).configure({ ref: 'EntityHistoricalAttribute' })

export type EntityHistoricalAttribute = typeof EntityHistoricalAttributeSchema.infer

export const DurationHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'DURATION'",
  'duration?': 'number.integer',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
}).configure({ ref: 'DurationHistoricalAttribute' })

export type DurationHistoricalAttribute = typeof DurationHistoricalAttributeSchema.infer

export const CostCenterHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'COST_CENTER'",
  'employee_id?': 'number.integer',
  'cost_centers?': type(CostCenterSchema).array(),
  'effective_date?': 'string',
}).configure({ ref: 'CostCenterHistoricalAttribute' })

export type CostCenterHistoricalAttribute = typeof CostCenterHistoricalAttributeSchema.infer

export const SalaryHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'SALARY'",
  'amount?': 'string',
  'currency_symbol?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
}).configure({ ref: 'SalaryHistoricalAttribute' })

export type SalaryHistoricalAttribute = typeof SalaryHistoricalAttributeSchema.infer

export const PublicHistoricalReportItemsAttributesSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'author_first_name?': type('string').describe('Report author'),
  'author_last_name?': type('string').describe('Report author'),
  'type?': "'historical_data'",
  'status?': "'up_to_date' | 'updating' | 'update_failed'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'data_refreshed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'columns?': 'string[]',
  'filters?': type(
    type({ 'column?': 'string', 'comparison?': 'string', 'value?': 'string' }),
  ).array(),
  'period_type?':
    "'fixed' | 'today' | 'yesterday' | 'this_week' | 'last_week' | 'this_month' | 'last_month' | 'last_thirty_days' | 'next_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'year_to_date' | 'last_year' | 'next_year'",
  'items?': type(
    type({
      'employee_id?': 'number.integer',
      'historical_attributes?': type(
        type(
          type(
            type(type(DefaultHistoricalAttributeSchema).or(EntityHistoricalAttributeSchema)).or(
              DurationHistoricalAttributeSchema,
            ),
          ).or(CostCenterHistoricalAttributeSchema),
        ).or(SalaryHistoricalAttributeSchema),
      ).array(),
    }),
  ).array(),
}).configure({ ref: 'PublicHistoricalReportItemsAttributes' })

export type PublicHistoricalReportItemsAttributes =
  typeof PublicHistoricalReportItemsAttributesSchema.infer

export const PublicReportItemsDataSchema = type({
  'type?': 'string',
  'attributes?': type(
    type(PublicReportItemsAttributesSchema).or(PublicTimeframeReportItemsAttributesSchema),
  ).or(PublicHistoricalReportItemsAttributesSchema),
}).configure({ ref: 'PublicReportItemsData' })

export type PublicReportItemsData = typeof PublicReportItemsDataSchema.infer

export const PublicReportResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': type(PublicReportItemsDataSchema).array(),
}).configure({ ref: 'PublicReportResponse' })

export type PublicReportResponse = typeof PublicReportResponseSchema.infer

export const PublicColumnAttributesSchema = type({
  'attribute_id?': 'string',
  'human_readable?': 'string',
  'data_type?': 'string',
}).configure({ ref: 'PublicColumnAttributes' })

export type PublicColumnAttributes = typeof PublicColumnAttributesSchema.infer

export const PublicColumnDataSchema = type({
  'type?': 'string',
  'attributes?': type(PublicColumnAttributesSchema).array(),
}).configure({ ref: 'PublicColumnData' })

export type PublicColumnData = typeof PublicColumnDataSchema.infer

export const PublicListColumnsResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': PublicColumnDataSchema,
}).configure({ ref: 'PublicListColumnsResponse' })

export type PublicListColumnsResponse = typeof PublicListColumnsResponseSchema.infer

export const PerformanceKpiSchema = type({
  'performance_kpi_id?': 'string',
  'performance_kpi_value?': 'string',
}).configure({ ref: 'PerformanceKpi' })

export type PerformanceKpi = typeof PerformanceKpiSchema.infer

export const PerformanceTargetKpiSchema = type({
  'performance_target_id?': 'string',
  'performance_kpis?': type(PerformanceKpiSchema).array(),
}).configure({ ref: 'PerformanceTargetKpi' })

export type PerformanceTargetKpi = typeof PerformanceTargetKpiSchema.infer

export const ErrorMetaSchema = type({ 'field?': 'string', 'description?': 'string' }).configure({
  ref: 'ErrorMeta',
})

export type ErrorMeta = typeof ErrorMetaSchema.infer

export const ErrorDetailsSchema = type({
  'title?': 'string',
  'details?': 'string',
  'type?': 'string',
  '_meta?': type(ErrorMetaSchema).array(),
}).configure({ ref: 'ErrorDetails' })

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const CustomReportsErrorResponseSchema = type({
  'status?': 'number.integer',
  'trace_id?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'errors?': type(ErrorDetailsSchema).array(),
}).configure({ ref: 'CustomReportsErrorResponse' })

export type CustomReportsErrorResponse = typeof CustomReportsErrorResponseSchema.infer

export const PublicAPIExceptionSchema = type(CustomReportsErrorResponseSchema)
  .array()
  .configure({ ref: 'PublicAPIException' })

export type PublicAPIException = typeof PublicAPIExceptionSchema.infer

export const XPersonioPartnerIDParamsSchema = resolver(type('string'))
export const XPersonioAppIDParamsSchema = resolver(type('string'))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _401UnauthorizedResponseResponse = {
  description: 'Unauthorized Access',
  content: {
    'application/json': {
      schema: resolver(ErrorResponseSchema),
      examples: { response: { $ref: '#/components/examples/401UnauthorizedErrorExample' } },
    },
  },
}
export const _403ForbiddenResponseResponse = {
  description: 'Forbidden Access',
  content: {
    'application/json': {
      schema: resolver(ErrorResponseSchema),
      examples: { response: { $ref: '#/components/examples/403ForbiddenErrorExample' } },
    },
  },
}

export const _401UnauthorizedErrorExampleExample = {
  value: { success: false, error: { message: 'Authorization is not provided', code: 401 } },
}
export const _403ForbiddenErrorExampleExample = {
  value: { success: false, error: { message: 'Provided authorization is not valid', code: 403 } },
}
