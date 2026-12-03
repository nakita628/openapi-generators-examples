import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResponseSchema = type({ success: 'boolean', data: type({}) })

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
})

export type DocumentUploadRequest = typeof DocumentUploadRequestSchema.infer

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'message?': 'string', 'code?': 'number.integer' }),
})

export type DocumentUploadFailedWithBadDocumentCategoryResponse =
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema.infer

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = type({
  'success?': 'boolean',
  'error?': type({
    'message?': 'string',
    'code?': 'number.integer',
    'error_data?': type({ 'file?': 'string[]' }),
  }),
})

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
})

export type DocumentEmployeeResponseObject = typeof DocumentEmployeeResponseObjectSchema.infer

export const DocumentCategorySchema = type({
  'id?': 'number.integer',
  'type?': 'string',
  'attributes?': type({ 'name?': 'string' }),
})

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
})

export type DocumentUploadSuccessResponse = typeof DocumentUploadSuccessResponseSchema.infer

export const DocumentCategoriesResponseSchema = type({
  'success?': 'boolean',
  'data?': type(DocumentCategorySchema).array(),
})

export type DocumentCategoriesResponse = typeof DocumentCategoriesResponseSchema.infer

export const DeletedAbsenceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
})

export type DeletedAbsenceResponse = typeof DeletedAbsenceResponseSchema.infer

export const DeletedAttendanceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
})

export type DeletedAttendanceResponse = typeof DeletedAttendanceResponseSchema.infer

export const UpdatedAttendanceResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'message?': 'unknown' }),
})

export type UpdatedAttendanceResponse = typeof UpdatedAttendanceResponseSchema.infer

export const ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ErrorCreateAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type ErrorCreateAbsenceResponse = typeof ErrorCreateAbsenceResponseSchema.infer

export const ErrorAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type ErrorAbsenceResponse = typeof ErrorAbsenceResponseSchema.infer

export const ErrorInsertingAbsenceResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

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
})

export type AttendanceCreateUpdate400ErrorResponse =
  typeof AttendanceCreateUpdate400ErrorResponseSchema.infer

export const AttendanceDelete400ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type AttendanceDelete400ErrorResponse = typeof AttendanceDelete400ErrorResponseSchema.infer

export const Attendance404ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type Attendance404ErrorResponse = typeof Attendance404ErrorResponseSchema.infer

export const Employee404ErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number.integer', 'message?': 'unknown' }),
})

export type Employee404ErrorResponse = typeof Employee404ErrorResponseSchema.infer

export const EmployeeCreatedResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'id?': 'number', 'message?': 'string' }),
})

export type EmployeeCreatedResponse = typeof EmployeeCreatedResponseSchema.infer

export const EmployeeCreationErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number', 'message?': 'string' }),
})

export type EmployeeCreationErrorResponse = typeof EmployeeCreationErrorResponseSchema.infer

export const EmployeeUpdatedResponseSchema = type({
  'success?': 'boolean',
  'data?': type({ 'id?': 'number' }),
  'meta?': 'string[]',
})

export type EmployeeUpdatedResponse = typeof EmployeeUpdatedResponseSchema.infer

export const EmployeeUpdateErrorResponseSchema = type({
  'success?': 'boolean',
  'error?': type({ 'code?': 'number', 'message?': 'string' }),
})

export type EmployeeUpdateErrorResponse = typeof EmployeeUpdateErrorResponseSchema.infer

export const TypeEnumSchema = type(
  "'standard' | 'date' | 'integer' | 'decimal' | 'list' | 'link' | 'tags' | 'multiline'",
)

export type TypeEnum = typeof TypeEnumSchema.infer

export const OfficeSchema = type({
  'label?': 'unknown',
  'value?': type({ 'type?': 'string', 'attributes?': type({ 'name?': 'unknown' }) }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
})

export type Office = typeof OfficeSchema.infer

export const DepartmentSchema = type({
  'label?': 'unknown',
  'value?': type({
    'type?': 'string',
    'attributes?': type({ id: 'number.integer', name: 'string' }),
  }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
})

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
})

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
})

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
})

export type WorkSchedule = typeof WorkScheduleSchema.infer

export const TeamSchema = type({
  'label?': 'unknown',
  'value?': type({ 'type?': 'string', 'attributes?': type({ 'name?': 'unknown' }) }),
  'type?': TypeEnumSchema,
  'universal_id?': 'unknown',
})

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
})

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
})

export type ShortEmployee = typeof ShortEmployeeSchema.infer

export const SupervisorSchema = type({ 'label?': 'string', 'value?': ShortEmployeeSchema })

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
})

export type Employee = typeof EmployeeSchema.infer

export const EmployeesResponseSchema = type(ResponseSchema).and(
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

export type EmployeesResponse = typeof EmployeesResponseSchema.infer

export const EmployeeResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ 'type?': 'unknown', 'attributes?': EmployeeSchema }) }),
)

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
})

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
})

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
})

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
})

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
})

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
})

export type AttendanceUpdateRequest = typeof AttendanceUpdateRequestSchema.infer

export const AttendancePeriodsResponseSchema = type(ResponseSchema).and(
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
})

export type NewAttendancePeriodParametersRequest =
  typeof NewAttendancePeriodParametersRequestSchema.infer

export const NewAttendancePeriodResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ 'id?': 'number.integer[]', 'message?': 'unknown' }) }),
)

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
})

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
})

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
})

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
})

export type Absence = typeof AbsenceSchema.infer

export const AbsencePeriodsResponseSchema = type(ResponseSchema).and(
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

export type AbsencePeriodsResponse = typeof AbsencePeriodsResponseSchema.infer

export const AbsenceTypeSchema = type({
  id: 'string.uuid',
  'name?': 'string',
  'time_off_type_id?': 'number.integer',
})

export type AbsenceType = typeof AbsenceTypeSchema.infer

export const AbsencePeriodBreakdownSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  effective_duration: type('number.integer').describe(
    'Number representing the value of duration in minutes.',
  ),
})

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
})

export type HourlyAbsence = typeof HourlyAbsenceSchema.infer

export const HourlyAbsencePeriodsResponseSchema = type(ResponseSchema).and(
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
})

export type HourlyAbsencePeriodResponseAttributes =
  typeof HourlyAbsencePeriodResponseAttributesSchema.infer

export const AbsencePeriodResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ type: 'unknown', attributes: AbsenceSchema }) }),
)

export type AbsencePeriodResponse = typeof AbsencePeriodResponseSchema.infer

export const HourlyAbsencePeriodResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ type: 'unknown', attributes: HourlyAbsenceSchema }) }),
)

export type HourlyAbsencePeriodResponse = typeof HourlyAbsencePeriodResponseSchema.infer

export const PublicReportMetaDataSchema = type({
  'total_elements?': 'number.integer',
  'current_page?': 'number.integer',
  'total_pages?': 'number.integer',
})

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
})

export type PublicReportAttributes = typeof PublicReportAttributesSchema.infer

export const PublicReportDataSchema = type({
  'type?': 'string',
  'attributes?': PublicReportAttributesSchema,
})

export type PublicReportData = typeof PublicReportDataSchema.infer

export const PublicListReportsResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': type(PublicReportDataSchema).array(),
})

export type PublicListReportsResponse = typeof PublicListReportsResponseSchema.infer

export const DefaultAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'TEXT'",
  'value?': 'string',
  'employee_id?': 'number.integer',
})

export type DefaultAttribute = typeof DefaultAttributeSchema.infer

export const EntityAttributeSchema = type({
  'attribute_id?': 'string',
  'entity_id?': 'string',
  'data_type?': "'ENTITY'",
  'value?': 'string',
  'employee_id?': 'number.integer',
})

export type EntityAttribute = typeof EntityAttributeSchema.infer

export const DurationAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'DURATION'",
  'duration?': 'number.integer',
  'employee_id?': 'number.integer',
})

export type DurationAttribute = typeof DurationAttributeSchema.infer

export const CostCenterSchema = type({
  'cost_center_id?': 'string',
  'value?': 'string',
  'weight?': 'string',
})

export type CostCenter = typeof CostCenterSchema.infer

export const CostCenterAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'COST_CENTER'",
  'employee_id?': 'number.integer',
  'cost_centers?': type(CostCenterSchema).array(),
})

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
})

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
})

export type AbsencePeriodAttribute = typeof AbsencePeriodAttributeSchema.infer

export const PerformanceTargetSchema = type({
  'performance_target_id?': 'string',
  'performance_target_value?': 'string',
})

export type PerformanceTarget = typeof PerformanceTargetSchema.infer

export const PerformanceTargetAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'PERFORMANCE_TARGET'",
  'employee_id?': 'number.integer',
  'performance_targets?': type(PerformanceTargetSchema).array(),
})

export type PerformanceTargetAttribute = typeof PerformanceTargetAttributeSchema.infer

export const PerformanceKpiAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'PERFORMANCE_KPI'",
  'employee_id?': 'number.integer',
  'performance_target_kpis?': type(PerformanceTargetSchema).array(),
})

export type PerformanceKpiAttribute = typeof PerformanceKpiAttributeSchema.infer

export const SalaryAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'SALARY'",
  'amount?': 'string',
  'currency_symbol?': 'string',
  'employee_id?': 'number.integer',
})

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
})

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
})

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
})

export type PublicTimeframeReportItemsAttributes =
  typeof PublicTimeframeReportItemsAttributesSchema.infer

export const DefaultHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'TEXT'",
  'value?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
})

export type DefaultHistoricalAttribute = typeof DefaultHistoricalAttributeSchema.infer

export const EntityHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'entity_id?': 'string',
  'data_type?': "'ENTITY'",
  'value?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
})

export type EntityHistoricalAttribute = typeof EntityHistoricalAttributeSchema.infer

export const DurationHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'DURATION'",
  'duration?': 'number.integer',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
})

export type DurationHistoricalAttribute = typeof DurationHistoricalAttributeSchema.infer

export const CostCenterHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'COST_CENTER'",
  'employee_id?': 'number.integer',
  'cost_centers?': type(CostCenterSchema).array(),
  'effective_date?': 'string',
})

export type CostCenterHistoricalAttribute = typeof CostCenterHistoricalAttributeSchema.infer

export const SalaryHistoricalAttributeSchema = type({
  'attribute_id?': 'string',
  'data_type?': "'SALARY'",
  'amount?': 'string',
  'currency_symbol?': 'string',
  'employee_id?': 'number.integer',
  'effective_date?': 'string',
})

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
})

export type PublicHistoricalReportItemsAttributes =
  typeof PublicHistoricalReportItemsAttributesSchema.infer

export const PublicReportItemsDataSchema = type({
  'type?': 'string',
  'attributes?': type(
    type(PublicReportItemsAttributesSchema).or(PublicTimeframeReportItemsAttributesSchema),
  ).or(PublicHistoricalReportItemsAttributesSchema),
})

export type PublicReportItemsData = typeof PublicReportItemsDataSchema.infer

export const PublicReportResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': type(PublicReportItemsDataSchema).array(),
})

export type PublicReportResponse = typeof PublicReportResponseSchema.infer

export const PublicColumnAttributesSchema = type({
  'attribute_id?': 'string',
  'human_readable?': 'string',
  'data_type?': 'string',
})

export type PublicColumnAttributes = typeof PublicColumnAttributesSchema.infer

export const PublicColumnDataSchema = type({
  'type?': 'string',
  'attributes?': type(PublicColumnAttributesSchema).array(),
})

export type PublicColumnData = typeof PublicColumnDataSchema.infer

export const PublicListColumnsResponseSchema = type({
  'success?': 'boolean',
  'metadata?': PublicReportMetaDataSchema,
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'data?': PublicColumnDataSchema,
})

export type PublicListColumnsResponse = typeof PublicListColumnsResponseSchema.infer

export const PerformanceKpiSchema = type({
  'performance_kpi_id?': 'string',
  'performance_kpi_value?': 'string',
})

export type PerformanceKpi = typeof PerformanceKpiSchema.infer

export const PerformanceTargetKpiSchema = type({
  'performance_target_id?': 'string',
  'performance_kpis?': type(PerformanceKpiSchema).array(),
})

export type PerformanceTargetKpi = typeof PerformanceTargetKpiSchema.infer

export const ErrorMetaSchema = type({ 'field?': 'string', 'description?': 'string' })

export type ErrorMeta = typeof ErrorMetaSchema.infer

export const ErrorDetailsSchema = type({
  'title?': 'string',
  'details?': 'string',
  'type?': 'string',
  '_meta?': type(ErrorMetaSchema).array(),
})

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const CustomReportsErrorResponseSchema = type({
  'status?': 'number.integer',
  'trace_id?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'errors?': type(ErrorDetailsSchema).array(),
})

export type CustomReportsErrorResponse = typeof CustomReportsErrorResponseSchema.infer

export const PublicAPIExceptionSchema = type(CustomReportsErrorResponseSchema).array()

export type PublicAPIException = typeof PublicAPIExceptionSchema.infer

export const XPersonioPartnerIDParamsSchema = type('string')
export const XPersonioAppIDParamsSchema = type('string')

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _401UnauthorizedResponseResponse = {
  description: 'Unauthorized Access',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { response: { $ref: '#/components/examples/401UnauthorizedErrorExample' } },
    },
  },
}
export const _403ForbiddenResponseResponse = {
  description: 'Forbidden Access',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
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

export const getCompanyEmployeesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': EmployeesResponseSchema['~standard'] },
})

export const postCompanyEmployeesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': EmployeeCreatedResponseSchema['~standard'] },
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': EmployeeResponseSchema['~standard'] },
})

export const patchCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': EmployeeUpdatedResponseSchema['~standard'] },
})

export const getCompanyEmployeesEmployeeIdAbsencesBalanceHandler = defineHandler({
  param: {
    '~standard': type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': EmployeeAbsenceBalanceSchema['~standard'] },
})

export const getCompanyEmployeesCustomAttributesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
})

export const getCompanyEmployeesAttributesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
})

export const getCompanyAttendancesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AttendancePeriodsResponseSchema['~standard'] },
})

export const postCompanyAttendancesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': AttendanceCreateRequestSchema['~standard'] },
  response: { '~standard': NewAttendancePeriodResponseSchema['~standard'] },
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeletedAttendanceResponseSchema['~standard'] },
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': AttendanceUpdateRequestSchema['~standard'] },
  response: { '~standard': UpdatedAttendanceResponseSchema['~standard'] },
})

export const getCompanyAttendancesProjectsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'success?': 'boolean', 'data?': type(ProjectSchema).array() })['~standard'],
  },
})

export const postCompanyAttendancesProjectsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ name: 'string', 'active?': 'boolean' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean', 'data?': ProjectSchema })['~standard'] },
})

export const deleteCompanyAttendancesProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchCompanyAttendancesProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': 'string',
      'active?': type('boolean').describe('Marks the availability of the project'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean', 'data?': ProjectSchema })['~standard'] },
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'success?': 'boolean', 'data?': type(TimeOffTypeResourceSchema).array() })[
      '~standard'
    ],
  },
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AbsencePeriodsResponseSchema['~standard'] },
})

export const postCompanyTimeOffsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': AbsencePeriodResponseSchema })['~standard'] },
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': AbsencePeriodResponseSchema['~standard'] },
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeletedAbsenceResponseSchema['~standard'] },
})

export const getCompanyAbsencePeriodsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': HourlyAbsencePeriodsResponseSchema['~standard'] },
})

export const postCompanyAbsencePeriodsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': HourlyAbsencePeriodResponseSchema })['~standard'] },
})

export const deleteCompanyAbsencePeriodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeletedAbsenceResponseSchema['~standard'] },
})

export const getCompanyDocumentCategoriesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DocumentCategoriesResponseSchema['~standard'] },
})

export const postCompanyDocumentsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': DocumentUploadSuccessResponseSchema['~standard'] },
})

export const getCompanyCustomReportsReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'report_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PublicListReportsResponseSchema['~standard'] },
})

export const getCompanyCustomReportsReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'locale?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PublicReportResponseSchema['~standard'] },
})

export const getCompanyCustomReportsColumnsHandler = defineHandler({
  query: {
    '~standard': type({
      'columns?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'locale?': 'string',
      'report_id?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-personio-partner-id?': 'string', 'x-personio-app-id?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PublicListColumnsResponseSchema['~standard'] },
})
