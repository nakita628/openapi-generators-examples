import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResponseSchema = v.object({ success: v.boolean(), data: v.object({}) })

export type Response = v.InferOutput<typeof ResponseSchema>

export const DocumentUploadRequestSchema = v.object({
  title: v.pipe(
    v.string(),
    v.description('Title of the document. Maximum length is 255 characters.'),
  ),
  comment: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional comment that can be added to the uploaded document.'),
    ),
  ),
  employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Employee identifier')),
  category_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Document Category identifier'),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
      ),
    ),
  ),
  file: v.pipe(
    v.file(),
    v.description(
      'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
    ),
  ),
})

export type DocumentUploadRequest = v.InferOutput<typeof DocumentUploadRequestSchema>

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['No query results for model [DocumentCategory] 1'] }),
        ),
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      }),
    ),
  }),
)

export type DocumentUploadFailedWithBadDocumentCategoryResponse = v.InferOutput<
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema
>

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        message: v.pipe(v.string(), v.metadata({ examples: ['The given data was invalid.'] })),
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        error_data: v.partial(
          v.object({
            file: v.array(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'The file must be a file of type: pdf, docx, doc, jpg, zip, png, txt, jpeg, odt, xlsx, rtf, htm, xls, p7s, pptx, pages, rar, ppt, gif, tif, html, msg, asc, tiff, wps, bmp, 7z, csv, ics, vcf, dotx, numbers, eps, gz, ods, otf, odp, odg, rtfd, txz, webarchive, xml, xps, md, fax.',
                  ],
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  }),
)

export type DocumentUploadFailedWithUnsupportedFileTypeResponse = v.InferOutput<
  typeof DocumentUploadFailedWithUnsupportedFileTypeResponseSchema
>

export const DocumentEmployeeResponseObjectSchema = v.partial(
  v.object({
    id: v.partial(
      v.object({
        label: v.pipe(v.string(), v.metadata({ examples: ['ID'] })),
        value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['standard'] })),
        universal_id: v.pipe(v.string(), v.metadata({ examples: ['id'] })),
      }),
    ),
    first_name: v.partial(
      v.object({
        label: v.pipe(v.string(), v.metadata({ examples: ['First name'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['Michael'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['standard'] })),
        universal_id: v.pipe(v.string(), v.metadata({ examples: ['first_name'] })),
      }),
    ),
    last_name: v.partial(
      v.object({
        label: v.pipe(v.string(), v.metadata({ examples: ['Last name'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['standard'] })),
        universal_id: v.pipe(v.string(), v.metadata({ examples: ['last_name'] })),
      }),
    ),
    email: v.partial(
      v.object({
        label: v.pipe(v.string(), v.metadata({ examples: ['Email'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['michaeldou@demo.de'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['standard'] })),
        universal_id: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
      }),
    ),
  }),
)

export type DocumentEmployeeResponseObject = v.InferOutput<
  typeof DocumentEmployeeResponseObjectSchema
>

export const DocumentCategorySchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['DocumentCategory'] })),
    attributes: v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Certificates of employment'] })),
      }),
    ),
  }),
)

export type DocumentCategory = v.InferOutput<typeof DocumentCategorySchema>

export const DocumentUploadSuccessResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    data: v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['Document'] })),
        attributes: v.partial(
          v.object({
            title: v.pipe(v.string(), v.metadata({ examples: ['Document Title'] })),
            date: v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] })),
            comment: v.pipe(v.string(), v.metadata({ examples: ['Optional Test Comment'] })),
            employee: DocumentEmployeeResponseObjectSchema,
            category_id: DocumentCategorySchema,
          }),
        ),
      }),
    ),
  }),
)

export type DocumentUploadSuccessResponse = v.InferOutput<
  typeof DocumentUploadSuccessResponseSchema
>

export const DocumentCategoriesResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    data: v.array(DocumentCategorySchema),
  }),
)

export type DocumentCategoriesResponse = v.InferOutput<typeof DocumentCategoriesResponseSchema>

export const DeletedAbsenceResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        message: v.pipe(v.any(), v.metadata({ examples: ['The absence period was deleted.'] })),
      }),
    ),
  }),
)

export type DeletedAbsenceResponse = v.InferOutput<typeof DeletedAbsenceResponseSchema>

export const DeletedAttendanceResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        message: v.pipe(v.any(), v.metadata({ examples: ['The attendance period was deleted'] })),
      }),
    ),
  }),
)

export type DeletedAttendanceResponse = v.InferOutput<typeof DeletedAttendanceResponseSchema>

export const UpdatedAttendanceResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        message: v.pipe(v.any(), v.metadata({ examples: ['The attendance period was updated.'] })),
      }),
    ),
  }),
)

export type UpdatedAttendanceResponse = v.InferOutput<typeof UpdatedAttendanceResponseSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        message: v.pipe(v.any(), v.metadata({ examples: ['Something went wrong'] })),
      }),
    ),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ErrorCreateAbsenceResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        message: v.pipe(
          v.any(),
          v.metadata({ examples: ['The given data failed to pass validation.'] }),
        ),
      }),
    ),
  }),
)

export type ErrorCreateAbsenceResponse = v.InferOutput<typeof ErrorCreateAbsenceResponseSchema>

export const ErrorAbsenceResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [404] })),
        message: v.pipe(v.any(), v.metadata({ examples: ['The absence period was not found.'] })),
      }),
    ),
  }),
)

export type ErrorAbsenceResponse = v.InferOutput<typeof ErrorAbsenceResponseSchema>

export const ErrorInsertingAbsenceResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
        message: v.pipe(
          v.any(),
          v.metadata({ examples: ['Error when trying to insert absence period'] }),
        ),
      }),
    ),
  }),
)

export type ErrorInsertingAbsenceResponse = v.InferOutput<
  typeof ErrorInsertingAbsenceResponseSchema
>

export const AttendanceCreateUpdate400ErrorResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Error when trying to insert Attendances periods rows'] }),
        ),
        detailed_message: v.array(
          v.partial(
            v.object({
              success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              error_msg: v.pipe(
                v.string(),
                v.metadata({ examples: ['Existing overlapping attendances periods'] }),
              ),
              id: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.metadata({ examples: [null] }),
              ),
              employee: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234] })),
              date: v.pipe(v.string(), v.metadata({ examples: ['2017-01-01'] })),
              start_time: v.pipe(v.string(), v.metadata({ examples: ['09:00'] })),
              end_time: v.pipe(v.string(), v.metadata({ examples: ['18:00'] })),
              break: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
              comment: v.pipe(v.string(), v.metadata({ examples: ['Optional Test Comment'] })),
              project_id: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type AttendanceCreateUpdate400ErrorResponse = v.InferOutput<
  typeof AttendanceCreateUpdate400ErrorResponseSchema
>

export const AttendanceDelete400ErrorResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
        message: v.pipe(v.any(), v.metadata({ examples: ['Bad Request'] })),
      }),
    ),
  }),
)

export type AttendanceDelete400ErrorResponse = v.InferOutput<
  typeof AttendanceDelete400ErrorResponseSchema
>

export const Attendance404ErrorResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [404] })),
        message: v.pipe(
          v.any(),
          v.metadata({ examples: ['The attendance period was not found.'] }),
        ),
      }),
    ),
  }),
)

export type Attendance404ErrorResponse = v.InferOutput<typeof Attendance404ErrorResponseSchema>

export const Employee404ErrorResponseSchema = v.partial(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.partial(
      v.object({
        code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        message: v.pipe(v.any(), v.metadata({ examples: ['Es ist ein Problem aufgetreten'] })),
      }),
    ),
  }),
)

export type Employee404ErrorResponse = v.InferOutput<typeof Employee404ErrorResponseSchema>

export const EmployeeCreatedResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
      }),
    ),
  }),
)

export type EmployeeCreatedResponse = v.InferOutput<typeof EmployeeCreatedResponseSchema>

export const EmployeeCreationErrorResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    error: v.partial(
      v.object({
        code: v.pipe(v.number(), v.metadata({ examples: [422] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Supervisor with ID 1 not found'] })),
      }),
    ),
  }),
)

export type EmployeeCreationErrorResponse = v.InferOutput<
  typeof EmployeeCreationErrorResponseSchema
>

export const EmployeeUpdatedResponseSchema = v.object({
  success: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  data: v.optional(
    v.partial(v.object({ id: v.pipe(v.number(), v.metadata({ examples: [12345] })) })),
  ),
  meta: v.optional(v.array(v.string()), []),
})

export type EmployeeUpdatedResponse = v.InferOutput<typeof EmployeeUpdatedResponseSchema>

export const EmployeeUpdateErrorResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    error: v.partial(
      v.object({
        code: v.pipe(v.number(), v.metadata({ examples: [422] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Supervisor with ID 1 not found'] })),
      }),
    ),
  }),
)

export type EmployeeUpdateErrorResponse = v.InferOutput<typeof EmployeeUpdateErrorResponseSchema>

export const TypeEnumSchema = v.pipe(
  v.picklist(['standard', 'date', 'integer', 'decimal', 'list', 'link', 'tags', 'multiline']),
  v.metadata({ examples: ['standard'] }),
)

export type TypeEnum = v.InferOutput<typeof TypeEnumSchema>

export const OfficeSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['Workplace'] })),
    value: v.partial(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
        attributes: v.partial(
          v.object({ name: v.pipe(v.any(), v.metadata({ examples: ['Munich'] })) }),
        ),
      }),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['office'] })),
  }),
)

export type Office = v.InferOutput<typeof OfficeSchema>

export const DepartmentSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['Department'] })),
    value: v.partial(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['Department'] })),
        attributes: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Marketing'] })),
        }),
      }),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['department'] })),
  }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const CostCentersSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['Cost center'] })),
    value: v.array(
      v.partial(
        v.object({
          type: v.pipe(v.any(), v.metadata({ examples: ['CostCenter'] })),
          attributes: v.partial(
            v.object({
              name: v.pipe(v.any(), v.metadata({ examples: ['Cost Center One'] })),
              id: v.pipe(v.number(), v.metadata({ examples: [1] })),
              percentage: v.pipe(v.number(), v.metadata({ examples: [50] })),
            }),
          ),
        }),
      ),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['cost_center'] })),
  }),
)

export type CostCenters = v.InferOutput<typeof CostCentersSchema>

export const HolidayCalendarSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['Holiday Calendar'] })),
    value: v.partial(
      v.object({
        type: v.pipe(v.any(), v.metadata({ examples: ['HolidayCalendar'] })),
        attributes: v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [1] })),
            name: v.pipe(v.any(), v.metadata({ examples: ['DE (Hamburg) Feiertage'] })),
            country: v.pipe(v.any(), v.metadata({ examples: ['DE'] })),
            state: v.pipe(v.any(), v.metadata({ examples: ['Hamburg'] })),
          }),
        ),
      }),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['holiday_calendar'] })),
  }),
)

export type HolidayCalendar = v.InferOutput<typeof HolidayCalendarSchema>

export const WorkScheduleSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['WorkSchedule'] })),
    value: v.partial(
      v.object({
        type: v.pipe(v.any(), v.metadata({ examples: ['WorkSchedule'] })),
        attributes: v.partial(
          v.object({
            id: v.pipe(v.number(), v.metadata({ examples: [1] })),
            name: v.pipe(v.any(), v.metadata({ examples: ['Standard Hours'] })),
            monday: v.pipe(v.any(), v.metadata({ examples: ['08:30'] })),
            tuesday: v.pipe(v.any(), v.metadata({ examples: ['08:30'] })),
            wednesday: v.pipe(v.any(), v.metadata({ examples: ['08:30'] })),
            thursday: v.pipe(v.any(), v.metadata({ examples: ['08:30'] })),
            friday: v.pipe(v.any(), v.metadata({ examples: ['08:30'] })),
            saturday: v.pipe(v.any(), v.metadata({ examples: ['00:00'] })),
            sunday: v.pipe(v.any(), v.metadata({ examples: ['00:00'] })),
          }),
        ),
      }),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['work_schedule'] })),
  }),
)

export type WorkSchedule = v.InferOutput<typeof WorkScheduleSchema>

export const TeamSchema = v.partial(
  v.object({
    label: v.pipe(v.any(), v.metadata({ examples: ['Team'] })),
    value: v.partial(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['Team'] })),
        attributes: v.partial(
          v.object({ name: v.pipe(v.any(), v.metadata({ examples: ['Management'] })) }),
        ),
      }),
    ),
    type: TypeEnumSchema,
    universal_id: v.pipe(v.any(), v.metadata({ examples: ['team'] })),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const AbsenceEntitlementSchema = v.object({
  label: v.pipe(v.any(), v.metadata({ examples: ['Absence entitlement'] })),
  value: v.array(
    v.partial(
      v.object({
        type: v.literal('TimeOffType'),
        attributes: v.partial(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            name: v.pipe(v.any(), v.metadata({ examples: ['Paid Vacation'] })),
            entitlement: v.pipe(v.any(), v.metadata({ examples: [30] })),
          }),
        ),
      }),
    ),
  ),
})

export type AbsenceEntitlement = v.InferOutput<typeof AbsenceEntitlementSchema>

export const ShortEmployeeSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['Employee'] })),
    attributes: v.partial(
      v.object({
        id: v.partial(
          v.object({
            label: v.pipe(v.any(), v.metadata({ examples: [1] })),
            value: v.pipe(v.any(), v.metadata({ examples: ['id'] })),
            type: TypeEnumSchema,
            universal_id: v.pipe(v.any(), v.metadata({ examples: ['id'] })),
          }),
        ),
        first_name: v.partial(
          v.object({
            label: v.pipe(v.any(), v.metadata({ examples: ['First Name'] })),
            value: v.pipe(v.any(), v.metadata({ examples: ['Michael'] })),
            type: TypeEnumSchema,
            universal_id: v.pipe(v.any(), v.metadata({ examples: ['first_name'] })),
          }),
        ),
        last_name: v.partial(
          v.object({
            label: v.pipe(v.any(), v.metadata({ examples: ['Last Name'] })),
            value: v.pipe(v.any(), v.metadata({ examples: ['Dou'] })),
            type: TypeEnumSchema,
            universal_id: v.pipe(v.any(), v.metadata({ examples: ['last_name'] })),
          }),
        ),
        email: v.partial(
          v.object({
            label: v.pipe(v.any(), v.metadata({ examples: ['Email'] })),
            value: v.pipe(v.any(), v.metadata({ examples: ['michael.dou@personio.de'] })),
            type: TypeEnumSchema,
            universal_id: v.pipe(v.any(), v.metadata({ examples: ['email'] })),
          }),
        ),
      }),
    ),
  }),
)

export type ShortEmployee = v.InferOutput<typeof ShortEmployeeSchema>

export const SupervisorSchema = v.partial(
  v.object({
    label: v.pipe(v.string(), v.metadata({ examples: ['Supervisor'] })),
    value: ShortEmployeeSchema,
  }),
)

export type Supervisor = v.InferOutput<typeof SupervisorSchema>

export const EmployeeSchema = v.partial(
  v.object({
    id: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['ID'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [1] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['id'] })),
      }),
    ),
    first_name: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['First name'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['Michael'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['first_name'] })),
      }),
    ),
    last_name: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Last name'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['Dou'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['last_name'] })),
      }),
    ),
    preferred_name: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Name (preferred)'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['Michael Dou'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['preferred_name'] })),
      }),
    ),
    email: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Email'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['michael.dou@personio.de'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['email'] })),
      }),
    ),
    gender: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Gender'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['male'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['gender'] })),
      }),
    ),
    status: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Status'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['active'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['status'] })),
      }),
    ),
    position: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Position'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['Online Marketing Specialist'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['position'] })),
      }),
    ),
    supervisor: SupervisorSchema,
    employment_type: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Employment type'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['internal'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['employment_type'] })),
      }),
    ),
    weekly_working_hours: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Weekly hours'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [40] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['weekly_working_hours'] })),
      }),
    ),
    hire_date: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Hire date'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2012-02-01T00:00:00+0100'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['hire_date'] })),
      }),
    ),
    contract_end_date: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Contact end date'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['contract_end_date'] })),
      }),
    ),
    termination_date: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Termonation date'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['termination_date'] })),
      }),
    ),
    termination_type: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Termonation type'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [null] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['termination_type'] })),
      }),
    ),
    termination_reason: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Termonation reason'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [null] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['termination_reason'] })),
      }),
    ),
    probation_period_end: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Probation period end'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['probation_period_end'] })),
      }),
    ),
    created_at: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Created at'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2018-02-01T00:00:00+0100'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['created_at'] })),
      }),
    ),
    last_modified_at: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Last modified'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['2020-11-18T17:33:55+01:00'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['last_modified_at'] })),
      }),
    ),
    subcompany: OfficeSchema,
    office: OfficeSchema,
    department: DepartmentSchema,
    cost_centers: CostCentersSchema,
    holiday_calendar: HolidayCalendarSchema,
    work_schedule: WorkScheduleSchema,
    absence_entitlement: AbsenceEntitlementSchema,
    team: TeamSchema,
    fix_salary: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Fix salary'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [4000] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['fix_salary'] })),
        currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      }),
    ),
    fix_salary_interval: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Salary interval'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['monthly'] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['fix_salary_interval'] })),
      }),
    ),
    hourly_salary: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Hourly salary'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [0] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['hourly_salary'] })),
        currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      }),
    ),
    last_working_day: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Last day of work'] })),
        value: v.pipe(v.any(), v.metadata({ examples: [null] })),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['last_working_day'] })),
      }),
    ),
    profile_picture: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['Profile Picture'] })),
        value: v.pipe(
          v.any(),
          v.metadata({
            examples: ['http://api.dev.personio.de/v1/company/employees/1/profile-picture'],
          }),
        ),
        type: TypeEnumSchema,
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['profile_picture'] })),
      }),
    ),
    dynamic_21827: v.partial(
      v.object({
        label: v.pipe(v.any(), v.metadata({ examples: ['IBAN'] })),
        value: v.pipe(v.any(), v.metadata({ examples: ['DE98 8989 9898 0000 8989 00'] })),
        type: v.pipe(TypeEnumSchema, v.description('The type of the field.')),
        universal_id: v.pipe(v.any(), v.metadata({ examples: ['iban'] })),
      }),
    ),
  }),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeesResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      metadata: v.object({
        total_elements: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of items matching the query filters.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total number of pages distributing sets of items matching the query filters.',
          ),
        ),
        current_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          ),
        ),
      }),
      offset: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.partial(
          v.object({
            type: v.pipe(v.any(), v.metadata({ examples: ['Employee'] })),
            attributes: EmployeeSchema,
          }),
        ),
      ),
    }),
  ),
])

export type EmployeesResponse = v.InferOutput<typeof EmployeesResponseSchema>

export const EmployeeResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          type: v.pipe(v.any(), v.metadata({ examples: ['Employee'] })),
          attributes: EmployeeSchema,
        }),
      ),
    }),
  ),
])

export type EmployeeResponse = v.InferOutput<typeof EmployeeResponseSchema>

export const EmployeeAbsenceBalanceSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.array(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Paid Vacation'] })),
          category: v.pipe(v.string(), v.metadata({ examples: ['custom_absence'] })),
          balance: v.pipe(
            v.number(),
            v.description(
              'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
            ),
            v.metadata({ examples: [10.5] }),
          ),
          available_balance: v.pipe(
            v.number(),
            v.description(
              'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
            ),
            v.metadata({ examples: [8.5] }),
          ),
        }),
      ),
    ),
  }),
)

export type EmployeeAbsenceBalance = v.InferOutput<typeof EmployeeAbsenceBalanceSchema>

export const ProjectSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['Project'] })),
    attributes: v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Project name'] })),
        active: v.pipe(
          v.boolean(),
          v.description('Marks the availability of the project. The default value is false.'),
          v.metadata({ examples: [true] }),
        ),
        created_at: v.pipe(v.string(), v.metadata({ examples: ['2022-02-01T12:00:00+0100'] })),
        updated_at: v.pipe(v.string(), v.metadata({ examples: ['2022-02-01T12:00:00+0100'] })),
      }),
    ),
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const AttendanceProjectSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['Project'] })),
    attributes: v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Project name'] })),
        active: v.pipe(
          v.boolean(),
          v.description(
            "Marks the availability of the project. When a new project is created, it's set by default to false.",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  }),
)

export type AttendanceProject = v.InferOutput<typeof AttendanceProjectSchema>

export const AttendanceSchema = v.partial(
  v.object({
    employee: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    start_time: v.pipe(
      v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
      v.metadata({ examples: ['08:00'] }),
    ),
    end_time: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
      v.metadata({ examples: ['17:00'] }),
    ),
    break: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
    comment: v.pipe(v.string(), v.metadata({ examples: ['I was productive as hell'] })),
    is_holiday: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    is_on_time_off: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    status: v.picklist(['confirmed', 'pending', 'rejected']),
    project: v.nullable(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['Project'] })),
          attributes: v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
              active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
        }),
      ),
    ),
  }),
)

export type Attendance = v.InferOutput<typeof AttendanceSchema>

export const AttendanceCreateRequestSchema = v.partial(
  v.object({
    attendances: v.pipe(
      v.array(
        v.object({
          employee: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [1] }),
          ),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          start_time: v.pipe(
            v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
            v.description('Format: hh:mm'),
            v.metadata({ examples: ['08:00'] }),
          ),
          end_time: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
              v.description('Format: hh:mm'),
              v.metadata({ examples: ['17:00'] }),
            ),
          ),
          break: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [60] }),
          ),
          comment: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['I was productive as hell'] })),
          ),
          project_id: v.optional(
            v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [5] })),
          ),
        }),
      ),
      v.minLength(1),
    ),
    skip_approval: v.pipe(
      v.boolean(),
      v.description(
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      ),
    ),
  }),
)

export type AttendanceCreateRequest = v.InferOutput<typeof AttendanceCreateRequestSchema>

export const AttendanceUpdateRequestSchema = v.partial(
  v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    start_time: v.pipe(
      v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
      v.description('Format: hh:mm'),
      v.metadata({ examples: ['08:00'] }),
    ),
    end_time: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
      v.description('Format: hh:mm'),
      v.metadata({ examples: ['17:00'] }),
    ),
    break: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [60] })),
    comment: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['I was productive as hell'] })),
    project_id: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [5] })),
    skip_approval: v.pipe(
      v.boolean(),
      v.description(
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      ),
    ),
  }),
)

export type AttendanceUpdateRequest = v.InferOutput<typeof AttendanceUpdateRequestSchema>

export const AttendancePeriodsResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      metadata: v.object({
        total_elements: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of items matching the query filters.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total number of pages distributing sets of items matching the query filters.',
          ),
        ),
        current_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          ),
        ),
      }),
      offset: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          type: v.pipe(v.any(), v.metadata({ examples: ['AttendancePeriod'] })),
          attributes: AttendanceSchema,
        }),
      ),
    }),
  ),
])

export type AttendancePeriodsResponse = v.InferOutput<typeof AttendancePeriodsResponseSchema>

export const NewAttendancePeriodParametersRequestSchema = v.object({
  'attendances[][employee]': v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Employee identifier'),
  ),
  'attendances[][date]': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Attendance date. Format: yyyy-mm-dd'),
    v.metadata({ examples: ['2020-01-31'] }),
  ),
  'attendances[][start_time]': v.pipe(
    v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
    v.description('Start time. Format: hh:mm'),
    v.metadata({ examples: ['08:00'] }),
  ),
  'attendances[][end_time]': v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
      v.description('End time. Format: hh:mm'),
      v.metadata({ examples: ['12:00'] }),
    ),
  ),
  'attendances[]break': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description('Break in minutes'),
  ),
  'attendances[][comment]': v.optional(
    v.pipe(v.nullable(v.string()), v.description('Optional comment')),
  ),
  skip_approval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The ID of the project'),
      v.metadata({ examples: [5] }),
    ),
  ),
})

export type NewAttendancePeriodParametersRequest = v.InferOutput<
  typeof NewAttendancePeriodParametersRequestSchema
>

export const NewAttendancePeriodResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          id: v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
          message: v.pipe(v.any(), v.metadata({ examples: ['Success'] })),
        }),
      ),
    }),
  ),
])

export type NewAttendancePeriodResponse = v.InferOutput<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = v.partial(
  v.object({
    type: v.pipe(v.literal('TimeOffType'), v.description('Time-off type resource name')),
    attributes: v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('identifier'),
          v.metadata({ examples: [1] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Paid vacation'] })),
        category: v.pipe(
          v.nullable(
            v.picklist([
              'family_care',
              'maternity_parental_leave',
              'child_care',
              'short_time_allowance',
              'quarantine',
              'irrevocable_exemption',
              'sick_leave',
              'strike_and_lockout',
              'public_duty',
              'unpaid_suspension',
              'paid_vacation',
              'unpaid_vacation',
              'unexcused_absence',
              'offsite_work',
              'other',
              'undefined',
            ]),
          ),
          v.metadata({ examples: ['offsite_work'] }),
        ),
        unit: v.pipe(v.picklist(['day', 'hour']), v.metadata({ examples: ['day'] })),
        approval_required: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  }),
)

export type TimeOffTypeResource = v.InferOutput<typeof TimeOffTypeResourceSchema>

export const CreateTimeOffPeriodRequestSchema = v.object({
  employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Employee identifier')),
  time_off_type_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time-off type identifier'),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence start date. Format: yyyy-mm-dd'),
    v.metadata({ examples: ['2020-01-31'] }),
  ),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence end date. Format: yyyy-mm-dd'),
    v.metadata({ examples: ['2020-01-31'] }),
  ),
  half_day_start: v.pipe(
    v.boolean(),
    v.description('Whether the start date is a half-day off.'),
    v.metadata({ examples: [false] }),
  ),
  half_day_end: v.pipe(
    v.boolean(),
    v.description('Whether the end date is a half-day off.'),
    v.metadata({ examples: [false] }),
  ),
  comment: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional comment'),
      v.metadata({ examples: ['Some Comment'] }),
    ),
  ),
  skip_approval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type CreateTimeOffPeriodRequest = v.InferOutput<typeof CreateTimeOffPeriodRequestSchema>

export const CreateAbsencePeriodRequestSchema = v.object({
  employee_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Employee identifier'),
    v.metadata({ examples: [10735] }),
  ),
  time_off_type_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Time-off type identifier'),
    v.metadata({ examples: [10735] }),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence start date. Format: yyyy-mm-dd'),
    v.metadata({ examples: ['2020-01-31'] }),
  ),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Absence end date. Format: yyyy-mm-dd'),
    v.metadata({ examples: ['2020-01-31'] }),
  ),
  start_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
      ),
      v.metadata({ examples: ['03:00'] }),
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
      ),
      v.metadata({ examples: ['15:00'] }),
    ),
  ),
  half_day_start: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  half_day_end: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  comment: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional comment'),
      v.metadata({ examples: ['Some Comment'] }),
    ),
  ),
  skip_approval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type CreateAbsencePeriodRequest = v.InferOutput<typeof CreateAbsencePeriodRequestSchema>

export const AbsenceSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['approved'] })),
    start_date: v.pipe(v.string(), v.metadata({ examples: ['2017-12-27T00:00:00+0100'] })),
    end_date: v.pipe(v.string(), v.metadata({ examples: ['2017-12-79T00:00:00+0100'] })),
    days_count: v.pipe(v.number(), v.metadata({ examples: [3] })),
    half_day_start: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    half_day_end: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    time_off_type: v.partial(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['TimeOffType'] })),
        attributes: v.partial(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Vacation'] })),
            category: v.pipe(v.string(), v.metadata({ examples: ['offsite_work'] })),
          }),
        ),
      }),
    ),
    employee: ShortEmployeeSchema,
    certificate: v.partial(
      v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['not-required'] })) }),
    ),
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2017-01-17T10:32:18+0100'] })),
    created_by: v.pipe(
      v.string(),
      v.description(
        "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
      ),
      v.metadata({ examples: ['API'] }),
    ),
    updated_at: v.pipe(v.string(), v.metadata({ examples: ['2017-01-17T10:32:18+0100'] })),
  }),
)

export type Absence = v.InferOutput<typeof AbsenceSchema>

export const AbsencePeriodsResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      metadata: v.object({
        total_elements: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of items matching the query filters.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total number of pages distributing sets of items matching the query filters.',
          ),
        ),
        current_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          ),
        ),
      }),
      offset: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.object({
          type: v.pipe(v.any(), v.metadata({ examples: ['TimeOffPeriod'] })),
          attributes: AbsenceSchema,
        }),
      ),
    }),
  ),
])

export type AbsencePeriodsResponse = v.InferOutput<typeof AbsencePeriodsResponseSchema>

export const AbsenceTypeSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Absence Type Name'] }))),
  time_off_type_id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  ),
})

export type AbsenceType = v.InferOutput<typeof AbsenceTypeSchema>

export const AbsencePeriodBreakdownSchema = v.object({
  date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  effective_duration: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number representing the value of duration in minutes.'),
    v.metadata({ examples: [60] }),
  ),
})

export type AbsencePeriodBreakdown = v.InferOutput<typeof AbsencePeriodBreakdownSchema>

export const HourlyAbsenceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
    ),
    measurement_unit: v.pipe(v.string(), v.metadata({ examples: ['hours'] })),
    effective_duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Period effective duration in minutes'),
      v.metadata({ examples: [16] }),
    ),
    employee: ShortEmployeeSchema,
    absence_type: AbsenceTypeSchema,
    certificate: v.partial(
      v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['not-required'] })) }),
    ),
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    half_day_start: v.boolean(),
    half_day_end: v.boolean(),
    comment: v.string(),
    origin: v.pipe(v.string(), v.metadata({ examples: ['web'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['approved'] })),
    timezone: v.pipe(v.string(), v.metadata({ examples: ['Europe/Berlin'] })),
    created_by: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the employee who created the absence period.'),
      v.metadata({ examples: [1] }),
    ),
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2017-01-17T10:32:18+0100'] })),
    updated_at: v.pipe(v.string(), v.metadata({ examples: ['2017-01-17T10:32:18+0100'] })),
    approved_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    breakdowns: v.pipe(
      v.array(AbsencePeriodBreakdownSchema),
      v.description('Breakdowns of effective duration by day of absence.'),
    ),
  }),
)

export type HourlyAbsence = v.InferOutput<typeof HourlyAbsenceSchema>

export const HourlyAbsencePeriodsResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      metadata: v.object({
        total_elements: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of items matching the query filters.'),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total number of pages distributing sets of items matching the query filters.',
          ),
        ),
        current_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          ),
        ),
      }),
      offset: v.pipe(v.number(), v.integer()),
      limit: v.pipe(v.number(), v.integer()),
      data: v.array(
        v.object({
          type: v.pipe(v.any(), v.metadata({ examples: ['AbsencePeriod'] })),
          attributes: HourlyAbsenceSchema,
        }),
      ),
    }),
  ),
])

export type HourlyAbsencePeriodsResponse = v.InferOutput<typeof HourlyAbsencePeriodsResponseSchema>

export const HourlyAbsencePeriodResponseAttributesSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['9bba303f-0fbc-4514-9958-0befa21923fb'] })),
  measurement_unit: v.optional(v.pipe(v.literal('minutes'), v.metadata({ examples: ['minutes'] }))),
  effective_duration: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Period effective duration in minutes'),
    v.metadata({ examples: [60] }),
  ),
  employee: ShortEmployeeSchema,
  absence_type_id: AbsenceTypeSchema,
  certificate: v.partial(
    v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['not-required'] })) }),
  ),
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  half_day_start: v.boolean(),
  half_day_end: v.boolean(),
  comment: v.optional(v.string()),
  origin: v.pipe(
    v.nullable(v.picklist(['web', 'api', 'mobile', 'slack', 'msteams'])),
    v.metadata({ examples: ['web'] }),
  ),
  status: v.pipe(v.string(), v.metadata({ examples: ['approved'] })),
  created_by: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the employee who created the absence period.'),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  approved_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  breakdowns: v.pipe(
    v.array(AbsencePeriodBreakdownSchema),
    v.description('Breakdowns of effective duration by day of absence.'),
  ),
})

export type HourlyAbsencePeriodResponseAttributes = v.InferOutput<
  typeof HourlyAbsencePeriodResponseAttributesSchema
>

export const AbsencePeriodResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.object({
        type: v.pipe(v.any(), v.metadata({ examples: ['TimeOffPeriod'] })),
        attributes: AbsenceSchema,
      }),
    }),
  ),
])

export type AbsencePeriodResponse = v.InferOutput<typeof AbsencePeriodResponseSchema>

export const HourlyAbsencePeriodResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(
    v.object({
      data: v.object({
        type: v.pipe(v.any(), v.metadata({ examples: ['AbsencePeriod'] })),
        attributes: HourlyAbsenceSchema,
      }),
    }),
  ),
])

export type HourlyAbsencePeriodResponse = v.InferOutput<typeof HourlyAbsencePeriodResponseSchema>

export const PublicReportMetaDataSchema = v.partial(
  v.object({
    total_elements: v.pipe(v.number(), v.integer()),
    current_page: v.pipe(v.number(), v.integer()),
    total_pages: v.pipe(v.number(), v.integer()),
  }),
)

export type PublicReportMetaData = v.InferOutput<typeof PublicReportMetaDataSchema>

export const PublicReportAttributesSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Employee vacations past month'] })),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['Shows vacations of all employees that were taken past month'] }),
    ),
    author_first_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Robert'] }),
    ),
    author_last_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Sirano'] }),
    ),
    type: v.pipe(
      v.picklist(['point_in_time', 'historical_data', 'timeframe']),
      v.metadata({ examples: ['point_in_time'] }),
    ),
    status: v.pipe(
      v.picklist(['up_to_date', 'updating', 'update_failed']),
      v.metadata({ examples: ['up_to_date'] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-09-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-09-30'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: v.array(v.string()),
    filters: v.array(
      v.partial(
        v.object({
          column: v.pipe(v.string(), v.metadata({ examples: ['office_id'] })),
          comparison: v.pipe(v.string(), v.metadata({ examples: ['eq'] })),
          value: v.pipe(v.string(), v.metadata({ examples: [1] })),
        }),
      ),
    ),
    period_type: v.pipe(
      v.picklist([
        'fixed',
        'today',
        'last_day_of_this_month',
        'this_year',
        'last_month',
        'last_thirty_days',
        'this_month',
        'year_to_date',
      ]),
      v.metadata({ examples: ['fixed'] }),
    ),
  }),
)

export type PublicReportAttributes = v.InferOutput<typeof PublicReportAttributesSchema>

export const PublicReportDataSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['Report'] })),
    attributes: PublicReportAttributesSchema,
  }),
)

export type PublicReportData = v.InferOutput<typeof PublicReportDataSchema>

export const PublicListReportsResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    metadata: PublicReportMetaDataSchema,
    offset: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    data: v.array(PublicReportDataSchema),
  }),
)

export type PublicListReportsResponse = v.InferOutput<typeof PublicListReportsResponseSchema>

export const DefaultAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['first_name'] })),
    data_type: v.literal('TEXT'),
    value: v.pipe(v.string(), v.metadata({ examples: ['Robert'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type DefaultAttribute = v.InferOutput<typeof DefaultAttributeSchema>

export const EntityAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['department'] })),
    entity_id: v.pipe(v.string(), v.metadata({ examples: [1] })),
    data_type: v.literal('ENTITY'),
    value: v.pipe(v.string(), v.metadata({ examples: ['IT'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type EntityAttribute = v.InferOutput<typeof EntityAttributeSchema>

export const DurationAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['attendance_contractual_target_hours'] }),
    ),
    data_type: v.literal('DURATION'),
    duration: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type DurationAttribute = v.InferOutput<typeof DurationAttributeSchema>

export const CostCenterSchema = v.partial(
  v.object({
    cost_center_id: v.pipe(v.string(), v.metadata({ examples: [1] })),
    value: v.pipe(v.string(), v.metadata({ examples: ['Test Center'] })),
    weight: v.pipe(v.string(), v.metadata({ examples: ['100%'] })),
  }),
)

export type CostCenter = v.InferOutput<typeof CostCenterSchema>

export const CostCenterAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['cost_center'] })),
    data_type: v.literal('COST_CENTER'),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    cost_centers: v.array(CostCenterSchema),
  }),
)

export type CostCenterAttribute = v.InferOutput<typeof CostCenterAttributeSchema>

export const AbsenceOverviewAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['absence_123'] })),
    data_type: v.literal('ABSENCE_OVERVIEW'),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-03-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-03-03'] }),
    ),
    duration_days: v.pipe(v.string(), v.metadata({ examples: [2] })),
    duration_hours: v.pipe(v.string(), v.metadata({ examples: [5] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type AbsenceOverviewAttribute = v.InferOutput<typeof AbsenceOverviewAttributeSchema>

export const AbsencePeriodAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['absence_123:periods'] })),
    data_type: v.literal('ABSENCE_PERIOD'),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-03-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2022-03-03'] }),
    ),
    half_day_at_start: v.boolean(),
    half_day_at_end: v.boolean(),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type AbsencePeriodAttribute = v.InferOutput<typeof AbsencePeriodAttributeSchema>

export const PerformanceTargetSchema = v.partial(
  v.object({
    performance_target_id: v.pipe(v.string(), v.metadata({ examples: [1] })),
    performance_target_value: v.pipe(v.string(), v.metadata({ examples: [20] })),
  }),
)

export type PerformanceTarget = v.InferOutput<typeof PerformanceTargetSchema>

export const PerformanceTargetAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['performance_target_name'] })),
    data_type: v.literal('PERFORMANCE_TARGET'),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    performance_targets: v.array(PerformanceTargetSchema),
  }),
)

export type PerformanceTargetAttribute = v.InferOutput<typeof PerformanceTargetAttributeSchema>

export const PerformanceKpiAttributeSchema = v.partial(
  v.object({
    attribute_id: v.string(),
    data_type: v.literal('PERFORMANCE_KPI'),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    performance_target_kpis: v.array(PerformanceTargetSchema),
  }),
)

export type PerformanceKpiAttribute = v.InferOutput<typeof PerformanceKpiAttributeSchema>

export const SalaryAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['salary_123'] })),
    data_type: v.literal('SALARY'),
    amount: v.pipe(v.string(), v.metadata({ examples: [12.2] })),
    currency_symbol: v.pipe(v.string(), v.metadata({ examples: ['$'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type SalaryAttribute = v.InferOutput<typeof SalaryAttributeSchema>

export const CompensationAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['ABCXXX'] })),
    data_type: v.literal('COMPENSATION'),
    amount: v.pipe(v.string(), v.metadata({ examples: [12.2] })),
    currency_code: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
    currency_symbol: v.pipe(v.string(), v.metadata({ examples: ['$'] })),
    overtime_hours: v.pipe(v.string(), v.metadata({ examples: [12] })),
    bonus_type: v.pipe(v.string(), v.metadata({ examples: ['MAX'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
  }),
)

export type CompensationAttribute = v.InferOutput<typeof CompensationAttributeSchema>

export const PublicReportItemsAttributesSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['Employee vacations at a specific point in time'] }),
    ),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['Shows vacations of all employees on a specific date'] }),
    ),
    author_first_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Robert'] }),
    ),
    author_last_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Sirano'] }),
    ),
    type: v.pipe(v.literal('point_in_time'), v.metadata({ examples: ['point_in_time'] })),
    status: v.pipe(
      v.picklist(['up_to_date', 'updating', 'update_failed']),
      v.metadata({ examples: ['created'] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: v.array(v.string()),
    filters: v.array(
      v.partial(
        v.object({
          column: v.pipe(v.string(), v.metadata({ examples: ['office_id'] })),
          comparison: v.pipe(v.string(), v.metadata({ examples: ['eq'] })),
          value: v.pipe(v.string(), v.metadata({ examples: [1] })),
        }),
      ),
    ),
    period_type: v.pipe(
      v.picklist([
        'fixed',
        'today',
        'yesterday',
        'last_day_of_this_week',
        'last_day_of_last_week',
        'last_day_of_this_month',
        'last_day_of_last_month',
        'last_day_of_this_quarter',
        'last_day_of_last_quarter',
        'last_day_of_this_year',
        'last_day_of_last_year',
      ]),
      v.metadata({ examples: ['fixed'] }),
    ),
    items: v.array(
      v.partial(
        v.object({
          employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
          attributes: v.array(
            v.union([
              DefaultAttributeSchema,
              EntityAttributeSchema,
              DurationAttributeSchema,
              CostCenterAttributeSchema,
              AbsenceOverviewAttributeSchema,
              AbsencePeriodAttributeSchema,
              PerformanceTargetAttributeSchema,
              PerformanceKpiAttributeSchema,
              SalaryAttributeSchema,
              CompensationAttributeSchema,
            ]),
          ),
        }),
      ),
    ),
  }),
)

export type PublicReportItemsAttributes = v.InferOutput<typeof PublicReportItemsAttributesSchema>

export const PublicTimeframeReportItemsAttributesSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Employee vacations past month'] })),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['Shows vacations of all employees that were taken past month'] }),
    ),
    author_first_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Robert'] }),
    ),
    author_last_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Sirano'] }),
    ),
    type: v.pipe(v.literal('timeframe'), v.metadata({ examples: ['timeframe'] })),
    status: v.pipe(
      v.picklist(['up_to_date', 'updating', 'update_failed']),
      v.metadata({ examples: ['created'] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: v.array(v.string()),
    filters: v.array(
      v.partial(
        v.object({
          column: v.pipe(v.string(), v.metadata({ examples: ['office_id'] })),
          comparison: v.pipe(v.string(), v.metadata({ examples: ['eq'] })),
          value: v.pipe(v.string(), v.metadata({ examples: [1] })),
        }),
      ),
    ),
    period_type: v.pipe(
      v.picklist([
        'fixed',
        'today',
        'yesterday',
        'this_week',
        'last_week',
        'this_month',
        'last_month',
        'last_thirty_days',
        'next_month',
        'this_quarter',
        'last_quarter',
        'this_year',
        'year_to_date',
        'last_year',
        'next_year',
      ]),
      v.metadata({ examples: ['fixed'] }),
    ),
    items: v.array(
      v.partial(
        v.object({
          employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
          attributes: v.array(
            v.union([
              DefaultAttributeSchema,
              EntityAttributeSchema,
              DurationAttributeSchema,
              CostCenterAttributeSchema,
              AbsenceOverviewAttributeSchema,
              AbsencePeriodAttributeSchema,
              PerformanceTargetAttributeSchema,
              PerformanceKpiAttributeSchema,
              SalaryAttributeSchema,
              CompensationAttributeSchema,
            ]),
          ),
        }),
      ),
    ),
  }),
)

export type PublicTimeframeReportItemsAttributes = v.InferOutput<
  typeof PublicTimeframeReportItemsAttributesSchema
>

export const DefaultHistoricalAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['first_name'] })),
    data_type: v.literal('TEXT'),
    value: v.pipe(v.string(), v.metadata({ examples: ['Robert'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    effective_date: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
  }),
)

export type DefaultHistoricalAttribute = v.InferOutput<typeof DefaultHistoricalAttributeSchema>

export const EntityHistoricalAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['department'] })),
    entity_id: v.pipe(v.string(), v.metadata({ examples: [1] })),
    data_type: v.literal('ENTITY'),
    value: v.pipe(v.string(), v.metadata({ examples: ['IT'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    effective_date: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
  }),
)

export type EntityHistoricalAttribute = v.InferOutput<typeof EntityHistoricalAttributeSchema>

export const DurationHistoricalAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['attendance_contractual_target_hours'] }),
    ),
    data_type: v.literal('DURATION'),
    duration: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    effective_date: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
  }),
)

export type DurationHistoricalAttribute = v.InferOutput<typeof DurationHistoricalAttributeSchema>

export const CostCenterHistoricalAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['cost_center'] })),
    data_type: v.literal('COST_CENTER'),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    cost_centers: v.array(CostCenterSchema),
    effective_date: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
  }),
)

export type CostCenterHistoricalAttribute = v.InferOutput<
  typeof CostCenterHistoricalAttributeSchema
>

export const SalaryHistoricalAttributeSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['salary_123'] })),
    data_type: v.literal('SALARY'),
    amount: v.pipe(v.string(), v.metadata({ examples: [12.2] })),
    currency_symbol: v.pipe(v.string(), v.metadata({ examples: ['$'] })),
    employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
    effective_date: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
  }),
)

export type SalaryHistoricalAttribute = v.InferOutput<typeof SalaryHistoricalAttributeSchema>

export const PublicHistoricalReportItemsAttributesSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Department changes in the past year'] })),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['Shows department changes of all employees over the past year'] }),
    ),
    author_first_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Robert'] }),
    ),
    author_last_name: v.pipe(
      v.string(),
      v.description('Report author'),
      v.metadata({ examples: ['Sirano'] }),
    ),
    type: v.pipe(v.literal('historical_data'), v.metadata({ examples: ['historical_data'] })),
    status: v.pipe(
      v.picklist(['up_to_date', 'updating', 'update_failed']),
      v.metadata({ examples: ['created'] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-01-01'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-09-30'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: v.array(v.string()),
    filters: v.array(
      v.partial(
        v.object({
          column: v.pipe(v.string(), v.metadata({ examples: ['office_id'] })),
          comparison: v.pipe(v.string(), v.metadata({ examples: ['eq'] })),
          value: v.pipe(v.string(), v.metadata({ examples: [1] })),
        }),
      ),
    ),
    period_type: v.pipe(
      v.picklist([
        'fixed',
        'today',
        'yesterday',
        'this_week',
        'last_week',
        'this_month',
        'last_month',
        'last_thirty_days',
        'next_month',
        'this_quarter',
        'last_quarter',
        'this_year',
        'year_to_date',
        'last_year',
        'next_year',
      ]),
      v.metadata({ examples: ['fixed'] }),
    ),
    items: v.array(
      v.partial(
        v.object({
          employee_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [17] })),
          historical_attributes: v.array(
            v.union([
              DefaultHistoricalAttributeSchema,
              EntityHistoricalAttributeSchema,
              DurationHistoricalAttributeSchema,
              CostCenterHistoricalAttributeSchema,
              SalaryHistoricalAttributeSchema,
            ]),
          ),
        }),
      ),
    ),
  }),
)

export type PublicHistoricalReportItemsAttributes = v.InferOutput<
  typeof PublicHistoricalReportItemsAttributesSchema
>

export const PublicReportItemsDataSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['Report'] })),
    attributes: v.union([
      PublicReportItemsAttributesSchema,
      PublicTimeframeReportItemsAttributesSchema,
      PublicHistoricalReportItemsAttributesSchema,
    ]),
  }),
)

export type PublicReportItemsData = v.InferOutput<typeof PublicReportItemsDataSchema>

export const PublicReportResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    metadata: PublicReportMetaDataSchema,
    offset: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
    limit: v.pipe(v.number(), v.integer()),
    data: v.array(PublicReportItemsDataSchema),
  }),
)

export type PublicReportResponse = v.InferOutput<typeof PublicReportResponseSchema>

export const PublicColumnAttributesSchema = v.partial(
  v.object({
    attribute_id: v.pipe(v.string(), v.metadata({ examples: ['first_name'] })),
    human_readable: v.pipe(v.string(), v.metadata({ examples: ['First Name'] })),
    data_type: v.pipe(v.string(), v.metadata({ examples: ['TEXT'] })),
  }),
)

export type PublicColumnAttributes = v.InferOutput<typeof PublicColumnAttributesSchema>

export const PublicColumnDataSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['Column'] })),
    attributes: v.array(PublicColumnAttributesSchema),
  }),
)

export type PublicColumnData = v.InferOutput<typeof PublicColumnDataSchema>

export const PublicListColumnsResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    metadata: PublicReportMetaDataSchema,
    offset: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    data: PublicColumnDataSchema,
  }),
)

export type PublicListColumnsResponse = v.InferOutput<typeof PublicListColumnsResponseSchema>

export const PerformanceKpiSchema = v.partial(
  v.object({
    performance_kpi_id: v.pipe(v.string(), v.metadata({ examples: ['kpi_123'] })),
    performance_kpi_value: v.pipe(v.string(), v.metadata({ examples: [14] })),
  }),
)

export type PerformanceKpi = v.InferOutput<typeof PerformanceKpiSchema>

export const PerformanceTargetKpiSchema = v.partial(
  v.object({
    performance_target_id: v.pipe(v.string(), v.metadata({ examples: ['id_123'] })),
    performance_kpis: v.array(PerformanceKpiSchema),
  }),
)

export type PerformanceTargetKpi = v.InferOutput<typeof PerformanceTargetKpiSchema>

export const ErrorMetaSchema = v.partial(
  v.object({
    field: v.pipe(v.string(), v.metadata({ examples: ['ID'] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['Report ID not found'] })),
  }),
)

export type ErrorMeta = v.InferOutput<typeof ErrorMetaSchema>

export const ErrorDetailsSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.metadata({ examples: ['Not Found'] })),
    details: v.pipe(v.string(), v.metadata({ examples: ['Report not found'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['search'] })),
    _meta: v.array(ErrorMetaSchema),
  }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const CustomReportsErrorResponseSchema = v.partial(
  v.object({
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [500] })),
    trace_id: v.pipe(v.string(), v.metadata({ examples: ['ABCXXX'] })),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-01-01T00:00:00Z'] }),
    ),
    errors: v.array(ErrorDetailsSchema),
  }),
)

export type CustomReportsErrorResponse = v.InferOutput<typeof CustomReportsErrorResponseSchema>

export const PublicAPIExceptionSchema = v.array(CustomReportsErrorResponseSchema)

export type PublicAPIException = v.InferOutput<typeof PublicAPIExceptionSchema>

export const XPersonioPartnerIDParamsSchema = v.string()
export const XPersonioAppIDParamsSchema = v.string()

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
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    email: v.optional(v.string()),
    'attributes[]': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['first_name', 'last_name']] }),
      ),
    ),
    updated_since: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2022-12-24T08:15:30'] })),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: EmployeesResponseSchema,
})

export const postCompanyEmployeesHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.object({
    'employee[email]': v.pipe(v.string(), v.description('Employee email')),
    'employee[first_name]': v.pipe(v.string(), v.description('Employee first name')),
    'employee[last_name]': v.pipe(v.string(), v.description('Employee last name')),
    'employee[preferred_name]': v.optional(
      v.pipe(v.string(), v.description('Employee preferred name')),
    ),
    'employee[gender]': v.optional(
      v.pipe(v.picklist(['male', 'female', 'diverse']), v.description('Employee gender')),
    ),
    'employee[position]': v.optional(v.pipe(v.string(), v.description('Employee position'))),
    'employee[department]': v.optional(v.pipe(v.string(), v.description('Employee department'))),
    'employee[hire_date]': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^\d{4}-\d{2}-\d{2}$/),
        ),
        v.description('Employee hire date. Format: yyyy-mm-dd'),
        v.metadata({ examples: ['2020-01-31'] }),
      ),
    ),
    'employee[weekly_working_hours]': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Employee weekly working hours'),
      ),
    ),
    'employee[supervisor_id]': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
        ),
      ),
    ),
    'employee[status]': v.optional(
      v.pipe(
        v.picklist(['onboarding', 'active', 'leave', 'inactive']),
        v.description('Employee status'),
      ),
    ),
  }),
  json: v.partial(
    v.object({
      employee: v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
          ),
          v.metadata({ examples: ['john.dou@demo.com'] }),
        ),
        first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
        last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
        preferred_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Dou'] }))),
        gender: v.optional(v.pipe(v.string(), v.metadata({ examples: ['male'] }))),
        position: v.optional(v.pipe(v.string(), v.metadata({ examples: ['developer'] }))),
        subcompany: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['ACME'] }),
          ),
        ),
        department: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['IT'] }),
          ),
        ),
        office: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['Madrid'] }),
          ),
        ),
        hire_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/^\d{4}-\d{2}-\d{2}$/),
            ),
            v.description(
              'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
            ),
            v.metadata({ examples: ['2020-01-31'] }),
          ),
        ),
        weekly_working_hours: v.optional(v.pipe(v.number(), v.metadata({ examples: [40] }))),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        supervisor_id: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        custom_attributes: v.optional(
          v.partial(
            v.object({
              'dynamic_{{ field uid }}': v.pipe(
                v.string(),
                v.description('Dynamic field, represented by unique id.'),
                v.metadata({ examples: ['German'] }),
              ),
            }),
          ),
        ),
      }),
    }),
  ),
  response: EmployeeCreatedResponseSchema,
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: EmployeeResponseSchema,
})

export const patchCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.partial(
    v.object({
      'employee[first_name]': v.pipe(v.string(), v.description('Employee first name')),
      'employee[last_name]': v.pipe(v.string(), v.description('Employee last name')),
      'employee[preferred_name]': v.pipe(v.string(), v.description('Employee preferred name')),
      'employee[gender]': v.pipe(
        v.picklist(['male', 'female', 'diverse']),
        v.description('Employee gender'),
      ),
      'employee[position]': v.pipe(v.string(), v.description('Employee position')),
      'employee[department]': v.pipe(v.string(), v.description('Employee department')),
      'employee[hire_date]': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^\d{4}-\d{2}-\d{2}$/),
        ),
        v.description('Employee hire date. Format: yyyy-mm-dd'),
        v.metadata({ examples: ['2020-01-31'] }),
      ),
      'employee[weekly_working_hours]': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Employee weekly working hours'),
      ),
      'employee[supervisor_id]': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
        ),
      ),
      'employee[status]': v.pipe(
        v.picklist(['onboarding', 'active', 'leave', 'inactive']),
        v.description('Employee status'),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      employee: v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
          preferred_name: v.pipe(v.string(), v.metadata({ examples: ['John Dou'] })),
          gender: v.pipe(v.string(), v.metadata({ examples: ['male'] })),
          position: v.pipe(v.string(), v.metadata({ examples: ['developer'] })),
          subcompany: v.pipe(
            v.string(),
            v.description(
              'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['ACME'] }),
          ),
          department: v.pipe(
            v.string(),
            v.description(
              'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['IT'] }),
          ),
          office: v.pipe(
            v.string(),
            v.description(
              'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
            ),
            v.metadata({ examples: ['Madrid'] }),
          ),
          hire_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(/^\d{4}-\d{2}-\d{2}$/),
            ),
            v.description(
              'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
            ),
            v.metadata({ examples: ['2020-01-31'] }),
          ),
          weekly_working_hours: v.pipe(v.number(), v.metadata({ examples: [40] })),
          status: v.pipe(
            v.string(),
            v.description('Status of the employee.'),
            v.metadata({ examples: ['active'] }),
          ),
          supervisor_id: v.pipe(
            v.number(),
            v.description(
              "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
            ),
            v.metadata({ examples: [5] }),
          ),
          custom_attributes: v.partial(
            v.object({
              'dynamic_{{ field uid }}': v.pipe(
                v.string(),
                v.description('Dynamic field, represented by unique id.'),
                v.metadata({ examples: ['German'] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: EmployeeUpdatedResponseSchema,
})

export const getCompanyEmployeesEmployeeIdAbsencesBalanceHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: EmployeeAbsenceBalanceSchema,
})

export const getCompanyEmployeesCustomAttributesHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
})

export const getCompanyEmployeesAttributesHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: v.object({
    employee_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
})

export const getCompanyAttendancesHandler = defineHandler({
  query: v.object({
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    updated_from: v.optional(v.string()),
    updated_to: v.optional(v.string()),
    includePending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'employees[]': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.metadata({ examples: ['?employees[]=1&employees[]=2'] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: AttendancePeriodsResponseSchema,
})

export const postCompanyAttendancesHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.object({
    'attendances[][employee]': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Employee identifier'),
    ),
    'attendances[][date]': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Attendance date. Format: yyyy-mm-dd'),
      v.metadata({ examples: ['2020-01-31'] }),
    ),
    'attendances[][start_time]': v.pipe(
      v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
      v.description('Start time. Format: hh:mm'),
      v.metadata({ examples: ['08:00'] }),
    ),
    'attendances[][end_time]': v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
        v.description('End time. Format: hh:mm'),
        v.metadata({ examples: ['12:00'] }),
      ),
    ),
    'attendances[]break': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Break in minutes'),
    ),
    'attendances[][comment]': v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional comment')),
    ),
    skip_approval: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
        ),
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('The ID of the project'),
        v.metadata({ examples: [5] }),
      ),
    ),
  }),
  json: AttendanceCreateRequestSchema,
  response: NewAttendancePeriodResponseSchema,
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    skip_approval: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: DeletedAttendanceResponseSchema,
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  json: AttendanceUpdateRequestSchema,
  response: UpdatedAttendanceResponseSchema,
})

export const getCompanyAttendancesProjectsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: v.partial(v.object({ success: v.boolean(), data: v.array(ProjectSchema) })),
})

export const postCompanyAttendancesProjectsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  json: v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
    active: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
  }),
  response: v.partial(v.object({ success: v.boolean(), data: ProjectSchema })),
})

export const deleteCompanyAttendancesProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchCompanyAttendancesProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
      active: v.pipe(
        v.boolean(),
        v.description('Marks the availability of the project'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: v.partial(v.object({ success: v.boolean(), data: ProjectSchema })),
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: v.partial(v.object({ success: v.boolean(), data: v.array(TimeOffTypeResourceSchema) })),
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    updated_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    updated_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    'employees[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: AbsencePeriodsResponseSchema,
})

export const postCompanyTimeOffsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Employee identifier'),
    ),
    time_off_type_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Time-off type identifier'),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Absence start date. Format: yyyy-mm-dd'),
      v.metadata({ examples: ['2020-01-31'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Absence end date. Format: yyyy-mm-dd'),
      v.metadata({ examples: ['2020-01-31'] }),
    ),
    half_day_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Whether the start date is a half-day off.'),
      v.metadata({ examples: [false] }),
    ),
    half_day_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Whether the end date is a half-day off.'),
      v.metadata({ examples: [false] }),
    ),
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional comment'),
        v.metadata({ examples: ['Some Comment'] }),
      ),
    ),
    skip_approval: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  response: v.partial(v.object({ data: AbsencePeriodResponseSchema })),
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: AbsencePeriodResponseSchema,
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: DeletedAbsenceResponseSchema,
})

export const getCompanyAbsencePeriodsHandler = defineHandler({
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    updated_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'employees[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    'absence_types[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'absence_periods[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: HourlyAbsencePeriodsResponseSchema,
})

export const postCompanyAbsencePeriodsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.object({
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Employee identifier'),
      v.metadata({ examples: [10735] }),
    ),
    time_off_type_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Time-off type identifier'),
      v.metadata({ examples: [10735] }),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Absence start date. Format: yyyy-mm-dd'),
      v.metadata({ examples: ['2020-01-31'] }),
    ),
    end_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Absence end date. Format: yyyy-mm-dd'),
      v.metadata({ examples: ['2020-01-31'] }),
    ),
    start_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        ),
        v.metadata({ examples: ['03:00'] }),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        ),
        v.metadata({ examples: ['15:00'] }),
      ),
    ),
    half_day_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    half_day_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional comment'),
        v.metadata({ examples: ['Some Comment'] }),
      ),
    ),
    skip_approval: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  response: v.partial(v.object({ data: HourlyAbsencePeriodResponseSchema })),
})

export const deleteCompanyAbsencePeriodsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: DeletedAbsenceResponseSchema,
})

export const getCompanyDocumentCategoriesHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: DocumentCategoriesResponseSchema,
})

export const postCompanyDocumentsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  form: v.object({
    title: v.pipe(
      v.string(),
      v.description('Title of the document. Maximum length is 255 characters.'),
    ),
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional comment that can be added to the uploaded document.'),
      ),
    ),
    employee_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Employee identifier'),
    ),
    category_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Document Category identifier'),
    ),
    date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
        ),
      ),
    ),
    file: v.pipe(
      v.file(),
      v.description(
        'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
      ),
    ),
  }),
  response: DocumentUploadSuccessResponseSchema,
})

export const getCompanyCustomReportsReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      report_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      status: v.string(),
    }),
  ),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: PublicListReportsResponseSchema,
})

export const getCompanyCustomReportsReportsReportIdHandler = defineHandler({
  param: v.object({ report_id: v.string() }),
  query: v.partial(
    v.object({
      locale: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: PublicReportResponseSchema,
})

export const getCompanyCustomReportsColumnsHandler = defineHandler({
  query: v.partial(
    v.object({
      columns: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      locale: v.string(),
      report_id: v.string(),
    }),
  ),
  header: v.partial(
    v.object({ 'x-personio-partner-id': v.string(), 'x-personio-app-id': v.string() }),
  ),
  response: PublicListColumnsResponseSchema,
})
