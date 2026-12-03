import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ResponseSchema = Type.Object(
  { success: Type.Boolean(), data: Type.Object({}) },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const DocumentUploadRequestSchema = Type.Object(
  {
    title: Type.String({ description: 'Title of the document. Maximum length is 255 characters.' }),
    comment: Type.Optional(
      Type.String({ description: 'Optional comment that can be added to the uploaded document.' }),
    ),
    employee_id: Type.Integer({ description: 'Employee identifier' }),
    category_id: Type.Integer({ description: 'Document Category identifier' }),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
      }),
    ),
    file: Type.String({
      description:
        'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
    }),
  },
  { ref: 'DocumentUploadRequest' },
)

export type DocumentUploadRequest = Static<typeof DocumentUploadRequestSchema>

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = Type.Object({
  success: Type.Optional(Type.Boolean({ examples: [false] })),
  error: Type.Optional(
    Type.Object({
      message: Type.Optional(
        Type.String({ examples: ['No query results for model [DocumentCategory] 1'] }),
      ),
      code: Type.Optional(Type.Integer({ examples: [0] })),
    }),
  ),
})

export type DocumentUploadFailedWithBadDocumentCategoryResponse = Static<
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema
>

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = Type.Object({
  success: Type.Optional(Type.Boolean({ examples: [false] })),
  error: Type.Optional(
    Type.Object({
      message: Type.Optional(Type.String({ examples: ['The given data was invalid.'] })),
      code: Type.Optional(Type.Integer({ examples: [0] })),
      error_data: Type.Optional(
        Type.Object({
          file: Type.Optional(
            Type.Array(
              Type.String({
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
})

export type DocumentUploadFailedWithUnsupportedFileTypeResponse = Static<
  typeof DocumentUploadFailedWithUnsupportedFileTypeResponseSchema
>

export const DocumentEmployeeResponseObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String({ examples: ['ID'] })),
        value: Type.Optional(Type.Integer({ examples: [1] })),
        type: Type.Optional(Type.String({ examples: ['standard'] })),
        universal_id: Type.Optional(Type.String({ examples: ['id'] })),
      }),
    ),
    first_name: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String({ examples: ['First name'] })),
        value: Type.Optional(Type.String({ examples: ['Michael'] })),
        type: Type.Optional(Type.String({ examples: ['standard'] })),
        universal_id: Type.Optional(Type.String({ examples: ['first_name'] })),
      }),
    ),
    last_name: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String({ examples: ['Last name'] })),
        value: Type.Optional(Type.String({ examples: ['Dou'] })),
        type: Type.Optional(Type.String({ examples: ['standard'] })),
        universal_id: Type.Optional(Type.String({ examples: ['last_name'] })),
      }),
    ),
    email: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String({ examples: ['Email'] })),
        value: Type.Optional(Type.String({ examples: ['michaeldou@demo.de'] })),
        type: Type.Optional(Type.String({ examples: ['standard'] })),
        universal_id: Type.Optional(Type.String({ examples: ['email'] })),
      }),
    ),
  },
  { ref: 'DocumentEmployeeResponseObject' },
)

export type DocumentEmployeeResponseObject = Static<typeof DocumentEmployeeResponseObjectSchema>

export const DocumentCategorySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    type: Type.Optional(Type.String({ examples: ['DocumentCategory'] })),
    attributes: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['Certificates of employment'] })),
      }),
    ),
  },
  { ref: 'DocumentCategory' },
)

export type DocumentCategory = Static<typeof DocumentCategorySchema>

export const DocumentUploadSuccessResponseSchema = Type.Object({
  success: Type.Optional(Type.Boolean({ examples: [true] })),
  data: Type.Optional(
    Type.Object({
      id: Type.Optional(Type.Integer({ examples: [1] })),
      type: Type.Optional(Type.String({ examples: ['Document'] })),
      attributes: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String({ examples: ['Document Title'] })),
          date: Type.Optional(Type.String({ examples: ['2022-01-01'] })),
          comment: Type.Optional(Type.String({ examples: ['Optional Test Comment'] })),
          employee: Type.Optional(DocumentEmployeeResponseObjectSchema),
          category_id: Type.Optional(DocumentCategorySchema),
        }),
      ),
    }),
  ),
})

export type DocumentUploadSuccessResponse = Static<typeof DocumentUploadSuccessResponseSchema>

export const DocumentCategoriesResponseSchema = Type.Object({
  success: Type.Optional(Type.Boolean({ examples: [true] })),
  data: Type.Optional(Type.Array(DocumentCategorySchema)),
})

export type DocumentCategoriesResponse = Static<typeof DocumentCategoriesResponseSchema>

export const DeletedAbsenceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        message: Type.Optional(Type.Any({ examples: ['The absence period was deleted.'] })),
      }),
    ),
  },
  { ref: 'DeletedAbsenceResponse' },
)

export type DeletedAbsenceResponse = Static<typeof DeletedAbsenceResponseSchema>

export const DeletedAttendanceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        message: Type.Optional(Type.Any({ examples: ['The attendance period was deleted'] })),
      }),
    ),
  },
  { ref: 'DeletedAttendanceResponse' },
)

export type DeletedAttendanceResponse = Static<typeof DeletedAttendanceResponseSchema>

export const UpdatedAttendanceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        message: Type.Optional(Type.Any({ examples: ['The attendance period was updated.'] })),
      }),
    ),
  },
  { ref: 'UpdatedAttendanceResponse' },
)

export type UpdatedAttendanceResponse = Static<typeof UpdatedAttendanceResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [0] })),
        message: Type.Optional(Type.Any({ examples: ['Something went wrong'] })),
      }),
    ),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ErrorCreateAbsenceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [0] })),
        message: Type.Optional(
          Type.Any({ examples: ['The given data failed to pass validation.'] }),
        ),
      }),
    ),
  },
  { ref: 'ErrorCreateAbsenceResponse' },
)

export type ErrorCreateAbsenceResponse = Static<typeof ErrorCreateAbsenceResponseSchema>

export const ErrorAbsenceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [404] })),
        message: Type.Optional(Type.Any({ examples: ['The absence period was not found.'] })),
      }),
    ),
  },
  { ref: 'ErrorAbsenceResponse' },
)

export type ErrorAbsenceResponse = Static<typeof ErrorAbsenceResponseSchema>

export const ErrorInsertingAbsenceResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [400] })),
        message: Type.Optional(
          Type.Any({ examples: ['Error when trying to insert absence period'] }),
        ),
      }),
    ),
  },
  { ref: 'ErrorInsertingAbsenceResponse' },
)

export type ErrorInsertingAbsenceResponse = Static<typeof ErrorInsertingAbsenceResponseSchema>

export const AttendanceCreateUpdate400ErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [400] })),
        message: Type.Optional(
          Type.String({ examples: ['Error when trying to insert Attendances periods rows'] }),
        ),
        detailed_message: Type.Optional(
          Type.Array(
            Type.Object({
              success: Type.Optional(Type.Boolean({ examples: [false] })),
              error_msg: Type.Optional(
                Type.String({ examples: ['Existing overlapping attendances periods'] }),
              ),
              id: Type.Optional(Type.Union([Type.Integer({ examples: [null] }), Type.Null()])),
              employee: Type.Optional(Type.Integer({ examples: [1234] })),
              date: Type.Optional(Type.String({ examples: ['2017-01-01'] })),
              start_time: Type.Optional(Type.String({ examples: ['09:00'] })),
              end_time: Type.Optional(Type.String({ examples: ['18:00'] })),
              break: Type.Optional(Type.Integer({ examples: [60] })),
              comment: Type.Optional(Type.String({ examples: ['Optional Test Comment'] })),
              project_id: Type.Optional(
                Type.Union([Type.Integer({ examples: [null] }), Type.Null()]),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'AttendanceCreateUpdate400ErrorResponse' },
)

export type AttendanceCreateUpdate400ErrorResponse = Static<
  typeof AttendanceCreateUpdate400ErrorResponseSchema
>

export const AttendanceDelete400ErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [400] })),
        message: Type.Optional(Type.Any({ examples: ['Bad Request'] })),
      }),
    ),
  },
  { ref: 'AttendanceDelete400ErrorResponse' },
)

export type AttendanceDelete400ErrorResponse = Static<typeof AttendanceDelete400ErrorResponseSchema>

export const Attendance404ErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [404] })),
        message: Type.Optional(Type.Any({ examples: ['The attendance period was not found.'] })),
      }),
    ),
  },
  { ref: 'Attendance404ErrorResponse' },
)

export type Attendance404ErrorResponse = Static<typeof Attendance404ErrorResponseSchema>

export const Employee404ErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [false] })),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Integer({ examples: [0] })),
        message: Type.Optional(Type.Any({ examples: ['Es ist ein Problem aufgetreten'] })),
      }),
    ),
  },
  { ref: 'Employee404ErrorResponse' },
)

export type Employee404ErrorResponse = Static<typeof Employee404ErrorResponseSchema>

export const EmployeeCreatedResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Number({ examples: [1] })),
        message: Type.Optional(Type.String({ examples: ['success'] })),
      }),
    ),
  },
  { ref: 'EmployeeCreatedResponse' },
)

export type EmployeeCreatedResponse = Static<typeof EmployeeCreatedResponseSchema>

export const EmployeeCreationErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Number({ examples: [422] })),
        message: Type.Optional(Type.String({ examples: ['Supervisor with ID 1 not found'] })),
      }),
    ),
  },
  { ref: 'EmployeeCreationErrorResponse' },
)

export type EmployeeCreationErrorResponse = Static<typeof EmployeeCreationErrorResponseSchema>

export const EmployeeUpdatedResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean({ examples: [true] })),
    data: Type.Optional(Type.Object({ id: Type.Optional(Type.Number({ examples: [12345] })) })),
    meta: Type.Optional(Type.Array(Type.String(), { default: [] })),
  },
  { ref: 'EmployeeUpdatedResponse' },
)

export type EmployeeUpdatedResponse = Static<typeof EmployeeUpdatedResponseSchema>

export const EmployeeUpdateErrorResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.Number({ examples: [422] })),
        message: Type.Optional(Type.String({ examples: ['Supervisor with ID 1 not found'] })),
      }),
    ),
  },
  { ref: 'EmployeeUpdateErrorResponse' },
)

export type EmployeeUpdateErrorResponse = Static<typeof EmployeeUpdateErrorResponseSchema>

export const TypeEnumSchema = Type.Union(
  [
    Type.Literal('standard'),
    Type.Literal('date'),
    Type.Literal('integer'),
    Type.Literal('decimal'),
    Type.Literal('list'),
    Type.Literal('link'),
    Type.Literal('tags'),
    Type.Literal('multiline'),
  ],
  { ref: 'TypeEnum', examples: ['standard'] },
)

export type TypeEnum = Static<typeof TypeEnumSchema>

export const OfficeSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['Workplace'] })),
    value: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String({ examples: ['Office'] })),
        attributes: Type.Optional(
          Type.Object({ name: Type.Optional(Type.Any({ examples: ['Munich'] })) }),
        ),
      }),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['office'] })),
  },
  { ref: 'Office' },
)

export type Office = Static<typeof OfficeSchema>

export const DepartmentSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['Department'] })),
    value: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String({ examples: ['Department'] })),
        attributes: Type.Optional(
          Type.Object({
            id: Type.Integer({ examples: [1] }),
            name: Type.String({ examples: ['Marketing'] }),
          }),
        ),
      }),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['department'] })),
  },
  { ref: 'Department' },
)

export type Department = Static<typeof DepartmentSchema>

export const CostCentersSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['Cost center'] })),
    value: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.Any({ examples: ['CostCenter'] })),
          attributes: Type.Optional(
            Type.Object({
              name: Type.Optional(Type.Any({ examples: ['Cost Center One'] })),
              id: Type.Optional(Type.Number({ examples: [1] })),
              percentage: Type.Optional(Type.Number({ examples: [50] })),
            }),
          ),
        }),
      ),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['cost_center'] })),
  },
  { ref: 'CostCenters' },
)

export type CostCenters = Static<typeof CostCentersSchema>

export const HolidayCalendarSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['Holiday Calendar'] })),
    value: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.Any({ examples: ['HolidayCalendar'] })),
        attributes: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.Number({ examples: [1] })),
            name: Type.Optional(Type.Any({ examples: ['DE (Hamburg) Feiertage'] })),
            country: Type.Optional(Type.Any({ examples: ['DE'] })),
            state: Type.Optional(Type.Any({ examples: ['Hamburg'] })),
          }),
        ),
      }),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['holiday_calendar'] })),
  },
  { ref: 'HolidayCalendar' },
)

export type HolidayCalendar = Static<typeof HolidayCalendarSchema>

export const WorkScheduleSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['WorkSchedule'] })),
    value: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.Any({ examples: ['WorkSchedule'] })),
        attributes: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.Number({ examples: [1] })),
            name: Type.Optional(Type.Any({ examples: ['Standard Hours'] })),
            monday: Type.Optional(Type.Any({ examples: ['08:30'] })),
            tuesday: Type.Optional(Type.Any({ examples: ['08:30'] })),
            wednesday: Type.Optional(Type.Any({ examples: ['08:30'] })),
            thursday: Type.Optional(Type.Any({ examples: ['08:30'] })),
            friday: Type.Optional(Type.Any({ examples: ['08:30'] })),
            saturday: Type.Optional(Type.Any({ examples: ['00:00'] })),
            sunday: Type.Optional(Type.Any({ examples: ['00:00'] })),
          }),
        ),
      }),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['work_schedule'] })),
  },
  { ref: 'WorkSchedule' },
)

export type WorkSchedule = Static<typeof WorkScheduleSchema>

export const TeamSchema = Type.Object(
  {
    label: Type.Optional(Type.Any({ examples: ['Team'] })),
    value: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String({ examples: ['Team'] })),
        attributes: Type.Optional(
          Type.Object({ name: Type.Optional(Type.Any({ examples: ['Management'] })) }),
        ),
      }),
    ),
    type: Type.Optional(TypeEnumSchema),
    universal_id: Type.Optional(Type.Any({ examples: ['team'] })),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const AbsenceEntitlementSchema = Type.Object(
  {
    label: Type.Any({ examples: ['Absence entitlement'] }),
    value: Type.Array(
      Type.Object({
        type: Type.Optional(Type.Literal('TimeOffType')),
        attributes: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.Integer({ examples: [1] })),
            name: Type.Optional(Type.Any({ examples: ['Paid Vacation'] })),
            entitlement: Type.Optional(Type.Any({ examples: [30] })),
          }),
        ),
      }),
    ),
  },
  { ref: 'AbsenceEntitlement' },
)

export type AbsenceEntitlement = Static<typeof AbsenceEntitlementSchema>

export const ShortEmployeeSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Employee'] })),
    attributes: Type.Optional(
      Type.Object({
        id: Type.Optional(
          Type.Object({
            label: Type.Optional(Type.Any({ examples: [1] })),
            value: Type.Optional(Type.Any({ examples: ['id'] })),
            type: Type.Optional(TypeEnumSchema),
            universal_id: Type.Optional(Type.Any({ examples: ['id'] })),
          }),
        ),
        first_name: Type.Optional(
          Type.Object({
            label: Type.Optional(Type.Any({ examples: ['First Name'] })),
            value: Type.Optional(Type.Any({ examples: ['Michael'] })),
            type: Type.Optional(TypeEnumSchema),
            universal_id: Type.Optional(Type.Any({ examples: ['first_name'] })),
          }),
        ),
        last_name: Type.Optional(
          Type.Object({
            label: Type.Optional(Type.Any({ examples: ['Last Name'] })),
            value: Type.Optional(Type.Any({ examples: ['Dou'] })),
            type: Type.Optional(TypeEnumSchema),
            universal_id: Type.Optional(Type.Any({ examples: ['last_name'] })),
          }),
        ),
        email: Type.Optional(
          Type.Object({
            label: Type.Optional(Type.Any({ examples: ['Email'] })),
            value: Type.Optional(Type.Any({ examples: ['michael.dou@personio.de'] })),
            type: Type.Optional(TypeEnumSchema),
            universal_id: Type.Optional(Type.Any({ examples: ['email'] })),
          }),
        ),
      }),
    ),
  },
  { ref: 'ShortEmployee' },
)

export type ShortEmployee = Static<typeof ShortEmployeeSchema>

export const SupervisorSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ examples: ['Supervisor'] })),
    value: Type.Optional(ShortEmployeeSchema),
  },
  { ref: 'Supervisor' },
)

export type Supervisor = Static<typeof SupervisorSchema>

export const EmployeeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['ID'] })),
        value: Type.Optional(Type.Any({ examples: [1] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['id'] })),
      }),
    ),
    first_name: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['First name'] })),
        value: Type.Optional(Type.Any({ examples: ['Michael'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['first_name'] })),
      }),
    ),
    last_name: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Last name'] })),
        value: Type.Optional(Type.Any({ examples: ['Dou'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['last_name'] })),
      }),
    ),
    preferred_name: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Name (preferred)'] })),
        value: Type.Optional(Type.Any({ examples: ['Michael Dou'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['preferred_name'] })),
      }),
    ),
    email: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Email'] })),
        value: Type.Optional(Type.Any({ examples: ['michael.dou@personio.de'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['email'] })),
      }),
    ),
    gender: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Gender'] })),
        value: Type.Optional(Type.Any({ examples: ['male'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['gender'] })),
      }),
    ),
    status: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Status'] })),
        value: Type.Optional(Type.Any({ examples: ['active'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['status'] })),
      }),
    ),
    position: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Position'] })),
        value: Type.Optional(Type.Any({ examples: ['Online Marketing Specialist'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['position'] })),
      }),
    ),
    supervisor: Type.Optional(SupervisorSchema),
    employment_type: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Employment type'] })),
        value: Type.Optional(Type.Any({ examples: ['internal'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['employment_type'] })),
      }),
    ),
    weekly_working_hours: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Weekly hours'] })),
        value: Type.Optional(Type.Any({ examples: [40] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['weekly_working_hours'] })),
      }),
    ),
    hire_date: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Hire date'] })),
        value: Type.Optional(Type.Any({ examples: ['2012-02-01T00:00:00+0100'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['hire_date'] })),
      }),
    ),
    contract_end_date: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Contact end date'] })),
        value: Type.Optional(Type.Any({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['contract_end_date'] })),
      }),
    ),
    termination_date: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Termonation date'] })),
        value: Type.Optional(Type.Any({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['termination_date'] })),
      }),
    ),
    termination_type: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Termonation type'] })),
        value: Type.Optional(Type.Any({ examples: [null] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['termination_type'] })),
      }),
    ),
    termination_reason: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Termonation reason'] })),
        value: Type.Optional(Type.Any({ examples: [null] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['termination_reason'] })),
      }),
    ),
    probation_period_end: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Probation period end'] })),
        value: Type.Optional(Type.Any({ examples: ['2020-02-01T00:00:00+0100'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['probation_period_end'] })),
      }),
    ),
    created_at: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Created at'] })),
        value: Type.Optional(Type.Any({ examples: ['2018-02-01T00:00:00+0100'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['created_at'] })),
      }),
    ),
    last_modified_at: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Last modified'] })),
        value: Type.Optional(Type.Any({ examples: ['2020-11-18T17:33:55+01:00'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['last_modified_at'] })),
      }),
    ),
    subcompany: Type.Optional(OfficeSchema),
    office: Type.Optional(OfficeSchema),
    department: Type.Optional(DepartmentSchema),
    cost_centers: Type.Optional(CostCentersSchema),
    holiday_calendar: Type.Optional(HolidayCalendarSchema),
    work_schedule: Type.Optional(WorkScheduleSchema),
    absence_entitlement: Type.Optional(AbsenceEntitlementSchema),
    team: Type.Optional(TeamSchema),
    fix_salary: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Fix salary'] })),
        value: Type.Optional(Type.Any({ examples: [4000] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['fix_salary'] })),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
      }),
    ),
    fix_salary_interval: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Salary interval'] })),
        value: Type.Optional(Type.Any({ examples: ['monthly'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['fix_salary_interval'] })),
      }),
    ),
    hourly_salary: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Hourly salary'] })),
        value: Type.Optional(Type.Any({ examples: [0] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['hourly_salary'] })),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
      }),
    ),
    last_working_day: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Last day of work'] })),
        value: Type.Optional(Type.Any({ examples: [null] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['last_working_day'] })),
      }),
    ),
    profile_picture: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['Profile Picture'] })),
        value: Type.Optional(
          Type.Any({
            examples: ['http://api.dev.personio.de/v1/company/employees/1/profile-picture'],
          }),
        ),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['profile_picture'] })),
      }),
    ),
    dynamic_21827: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.Any({ examples: ['IBAN'] })),
        value: Type.Optional(Type.Any({ examples: ['DE98 8989 9898 0000 8989 00'] })),
        type: Type.Optional(TypeEnumSchema),
        universal_id: Type.Optional(Type.Any({ examples: ['iban'] })),
      }),
    ),
  },
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeesResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      metadata: Type.Optional(
        Type.Object({
          total_elements: Type.Integer({
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: Type.Integer({
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: Type.Integer({
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      data: Type.Optional(
        Type.Array(
          Type.Object({
            type: Type.Optional(Type.Any({ examples: ['Employee'] })),
            attributes: Type.Optional(EmployeeSchema),
          }),
        ),
      ),
    }),
  ],
  { ref: 'EmployeesResponse' },
)

export type EmployeesResponse = Static<typeof EmployeesResponseSchema>

export const EmployeeResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          type: Type.Optional(Type.Any({ examples: ['Employee'] })),
          attributes: Type.Optional(EmployeeSchema),
        }),
      ),
    }),
  ],
  { ref: 'EmployeeResponse' },
)

export type EmployeeResponse = Static<typeof EmployeeResponseSchema>

export const EmployeeAbsenceBalanceSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer({ examples: [1234] })),
          name: Type.Optional(Type.String({ examples: ['Paid Vacation'] })),
          category: Type.Optional(Type.String({ examples: ['custom_absence'] })),
          balance: Type.Optional(
            Type.Number({
              description:
                'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
              examples: [10.5],
            }),
          ),
          available_balance: Type.Optional(
            Type.Number({
              description:
                'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
              examples: [8.5],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'EmployeeAbsenceBalance' },
)

export type EmployeeAbsenceBalance = Static<typeof EmployeeAbsenceBalanceSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    type: Type.Optional(Type.String({ examples: ['Project'] })),
    attributes: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['Project name'] })),
        active: Type.Optional(
          Type.Boolean({
            description: 'Marks the availability of the project. The default value is false.',
            examples: [true],
          }),
        ),
        created_at: Type.Optional(Type.String({ examples: ['2022-02-01T12:00:00+0100'] })),
        updated_at: Type.Optional(Type.String({ examples: ['2022-02-01T12:00:00+0100'] })),
      }),
    ),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const AttendanceProjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    type: Type.Optional(Type.String({ examples: ['Project'] })),
    attributes: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['Project name'] })),
        active: Type.Optional(
          Type.Boolean({
            description:
              "Marks the availability of the project. When a new project is created, it's set by default to false.",
            examples: [true],
          }),
        ),
      }),
    ),
  },
  { ref: 'AttendanceProject' },
)

export type AttendanceProject = Static<typeof AttendanceProjectSchema>

export const AttendanceSchema = Type.Object(
  {
    employee: Type.Optional(Type.Integer({ examples: [1] })),
    date: Type.Optional(Type.String({ format: 'date' })),
    start_time: Type.Optional(Type.String({ pattern: '^\\d\\d:\\d\\d$', examples: ['08:00'] })),
    end_time: Type.Optional(
      Type.Union([Type.String({ pattern: '^\\d\\d:\\d\\d$', examples: ['17:00'] }), Type.Null()]),
    ),
    break: Type.Optional(Type.Integer({ examples: [60] })),
    comment: Type.Optional(Type.String({ examples: ['I was productive as hell'] })),
    is_holiday: Type.Optional(Type.Boolean({ examples: [false] })),
    is_on_time_off: Type.Optional(Type.Boolean({ examples: [false] })),
    status: Type.Optional(
      Type.Union([Type.Literal('confirmed'), Type.Literal('pending'), Type.Literal('rejected')]),
    ),
    project: Type.Optional(
      Type.Union([
        Type.Object({
          id: Type.Optional(Type.Integer({ examples: [5] })),
          type: Type.Optional(Type.String({ examples: ['Project'] })),
          attributes: Type.Optional(
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['A project name'] })),
              active: Type.Optional(Type.Boolean({ examples: [true] })),
            }),
          ),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Attendance' },
)

export type Attendance = Static<typeof AttendanceSchema>

export const AttendanceCreateRequestSchema = Type.Object(
  {
    attendances: Type.Optional(
      Type.Array(
        Type.Object({
          employee: Type.Integer({ minimum: 1, examples: [1] }),
          date: Type.String({ format: 'date' }),
          start_time: Type.String({
            pattern: '^\\d\\d:\\d\\d$',
            description: 'Format: hh:mm',
            examples: ['08:00'],
          }),
          end_time: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^\\d\\d:\\d\\d$',
                description: 'Format: hh:mm',
                examples: ['17:00'],
              }),
              Type.Null(),
            ]),
          ),
          break: Type.Integer({ minimum: 0, examples: [60] }),
          comment: Type.Optional(
            Type.Union([Type.String({ examples: ['I was productive as hell'] }), Type.Null()]),
          ),
          project_id: Type.Optional(Type.Union([Type.Integer({ examples: [5] }), Type.Null()])),
        }),
        { minItems: 1 },
      ),
    ),
    skip_approval: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      }),
    ),
  },
  { ref: 'AttendanceCreateRequest' },
)

export type AttendanceCreateRequest = Static<typeof AttendanceCreateRequestSchema>

export const AttendanceUpdateRequestSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date' })),
    start_time: Type.Optional(
      Type.String({
        pattern: '^\\d\\d:\\d\\d$',
        description: 'Format: hh:mm',
        examples: ['08:00'],
      }),
    ),
    end_time: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d\\d:\\d\\d$',
          description: 'Format: hh:mm',
          examples: ['17:00'],
        }),
        Type.Null(),
      ]),
    ),
    break: Type.Optional(Type.Integer({ minimum: 0, examples: [60] })),
    comment: Type.Optional(
      Type.Union([Type.String({ examples: ['I was productive as hell'] }), Type.Null()]),
    ),
    project_id: Type.Optional(Type.Union([Type.Integer({ examples: [5] }), Type.Null()])),
    skip_approval: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      }),
    ),
  },
  { ref: 'AttendanceUpdateRequest' },
)

export type AttendanceUpdateRequest = Static<typeof AttendanceUpdateRequestSchema>

export const AttendancePeriodsResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      metadata: Type.Optional(
        Type.Object({
          total_elements: Type.Integer({
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: Type.Integer({
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: Type.Integer({
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      data: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ examples: [1] }),
            type: Type.Any({ examples: ['AttendancePeriod'] }),
            attributes: AttendanceSchema,
          }),
        ),
      ),
    }),
  ],
  { ref: 'AttendancePeriodsResponse' },
)

export type AttendancePeriodsResponse = Static<typeof AttendancePeriodsResponseSchema>

export const NewAttendancePeriodParametersRequestSchema = Type.Object(
  {
    'attendances[][employee]': Type.Integer({ description: 'Employee identifier' }),
    'attendances[][date]': Type.String({
      format: 'date',
      description: 'Attendance date. Format: yyyy-mm-dd',
      examples: ['2020-01-31'],
    }),
    'attendances[][start_time]': Type.String({
      pattern: '^\\d\\d:\\d\\d$',
      description: 'Start time. Format: hh:mm',
      examples: ['08:00'],
    }),
    'attendances[][end_time]': Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d\\d:\\d\\d$',
          description: 'End time. Format: hh:mm',
          examples: ['12:00'],
        }),
        Type.Null(),
      ]),
    ),
    'attendances[]break': Type.Integer({ minimum: 0, description: 'Break in minutes' }),
    'attendances[][comment]': Type.Optional(
      Type.Union([Type.String({ description: 'Optional comment' }), Type.Null()]),
    ),
    skip_approval: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      }),
    ),
    project_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The ID of the project', examples: [5] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NewAttendancePeriodParametersRequest' },
)

export type NewAttendancePeriodParametersRequest = Static<
  typeof NewAttendancePeriodParametersRequestSchema
>

export const NewAttendancePeriodResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          id: Type.Optional(Type.Array(Type.Integer({ examples: [1] }))),
          message: Type.Optional(Type.Any({ examples: ['Success'] })),
        }),
      ),
    }),
  ],
  { ref: 'NewAttendancePeriodResponse' },
)

export type NewAttendancePeriodResponse = Static<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('TimeOffType', { description: 'Time-off type resource name' }),
    ),
    attributes: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer({ description: 'identifier', examples: [1] })),
        name: Type.Optional(Type.String({ examples: ['Paid vacation'] })),
        category: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('family_care'),
                Type.Literal('maternity_parental_leave'),
                Type.Literal('child_care'),
                Type.Literal('short_time_allowance'),
                Type.Literal('quarantine'),
                Type.Literal('irrevocable_exemption'),
                Type.Literal('sick_leave'),
                Type.Literal('strike_and_lockout'),
                Type.Literal('public_duty'),
                Type.Literal('unpaid_suspension'),
                Type.Literal('paid_vacation'),
                Type.Literal('unpaid_vacation'),
                Type.Literal('unexcused_absence'),
                Type.Literal('offsite_work'),
                Type.Literal('other'),
                Type.Literal('undefined'),
              ],
              { examples: ['offsite_work'] },
            ),
            Type.Null(),
          ]),
        ),
        unit: Type.Optional(
          Type.Union([Type.Literal('day'), Type.Literal('hour')], { examples: ['day'] }),
        ),
        approval_required: Type.Optional(Type.Boolean({ examples: [true] })),
      }),
    ),
  },
  { ref: 'TimeOffTypeResource' },
)

export type TimeOffTypeResource = Static<typeof TimeOffTypeResourceSchema>

export const CreateTimeOffPeriodRequestSchema = Type.Object(
  {
    employee_id: Type.Integer({ description: 'Employee identifier' }),
    time_off_type_id: Type.Integer({ description: 'Time-off type identifier' }),
    start_date: Type.String({
      format: 'date',
      description: 'Absence start date. Format: yyyy-mm-dd',
      examples: ['2020-01-31'],
    }),
    end_date: Type.String({
      format: 'date',
      description: 'Absence end date. Format: yyyy-mm-dd',
      examples: ['2020-01-31'],
    }),
    half_day_start: Type.Boolean({
      description: 'Whether the start date is a half-day off.',
      examples: [false],
    }),
    half_day_end: Type.Boolean({
      description: 'Whether the end date is a half-day off.',
      examples: [false],
    }),
    comment: Type.Optional(
      Type.String({ description: 'Optional comment', examples: ['Some Comment'] }),
    ),
    skip_approval: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        examples: [false],
      }),
    ),
  },
  { ref: 'CreateTimeOffPeriodRequest' },
)

export type CreateTimeOffPeriodRequest = Static<typeof CreateTimeOffPeriodRequestSchema>

export const CreateAbsencePeriodRequestSchema = Type.Object(
  {
    employee_id: Type.Integer({ description: 'Employee identifier', examples: [10735] }),
    time_off_type_id: Type.Integer({ description: 'Time-off type identifier', examples: [10735] }),
    start_date: Type.String({
      format: 'date',
      description: 'Absence start date. Format: yyyy-mm-dd',
      examples: ['2020-01-31'],
    }),
    end_date: Type.String({
      format: 'date',
      description: 'Absence end date. Format: yyyy-mm-dd',
      examples: ['2020-01-31'],
    }),
    start_time: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        examples: ['03:00'],
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        examples: ['15:00'],
      }),
    ),
    half_day_start: Type.Optional(
      Type.Boolean({
        description:
          'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        examples: [false],
      }),
    ),
    half_day_end: Type.Optional(
      Type.Boolean({
        description:
          'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        examples: [false],
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Optional comment', examples: ['Some Comment'] }),
    ),
    skip_approval: Type.Optional(
      Type.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        examples: [false],
      }),
    ),
  },
  { ref: 'CreateAbsencePeriodRequest' },
)

export type CreateAbsencePeriodRequest = Static<typeof CreateAbsencePeriodRequestSchema>

export const AbsenceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    status: Type.Optional(Type.String({ examples: ['approved'] })),
    start_date: Type.Optional(Type.String({ examples: ['2017-12-27T00:00:00+0100'] })),
    end_date: Type.Optional(Type.String({ examples: ['2017-12-79T00:00:00+0100'] })),
    days_count: Type.Optional(Type.Number({ examples: [3] })),
    half_day_start: Type.Optional(Type.Boolean({ examples: [false] })),
    half_day_end: Type.Optional(Type.Boolean({ examples: [false] })),
    time_off_type: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String({ examples: ['TimeOffType'] })),
        attributes: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.Integer({ examples: [1] })),
            name: Type.Optional(Type.String({ examples: ['Vacation'] })),
            category: Type.Optional(Type.String({ examples: ['offsite_work'] })),
          }),
        ),
      }),
    ),
    employee: Type.Optional(ShortEmployeeSchema),
    certificate: Type.Optional(
      Type.Object({ status: Type.Optional(Type.String({ examples: ['not-required'] })) }),
    ),
    created_at: Type.Optional(Type.String({ examples: ['2017-01-17T10:32:18+0100'] })),
    created_by: Type.Optional(
      Type.String({
        description:
          "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
        examples: ['API'],
      }),
    ),
    updated_at: Type.Optional(Type.String({ examples: ['2017-01-17T10:32:18+0100'] })),
  },
  { ref: 'Absence' },
)

export type Absence = Static<typeof AbsenceSchema>

export const AbsencePeriodsResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      metadata: Type.Optional(
        Type.Object({
          total_elements: Type.Integer({
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: Type.Integer({
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: Type.Integer({
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      data: Type.Optional(
        Type.Array(
          Type.Object({
            type: Type.Any({ examples: ['TimeOffPeriod'] }),
            attributes: AbsenceSchema,
          }),
        ),
      ),
    }),
  ],
  { ref: 'AbsencePeriodsResponse' },
)

export type AbsencePeriodsResponse = Static<typeof AbsencePeriodsResponseSchema>

export const AbsenceTypeSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
    name: Type.Optional(Type.String({ examples: ['Absence Type Name'] })),
    time_off_type_id: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'AbsenceType' },
)

export type AbsenceType = Static<typeof AbsenceTypeSchema>

export const AbsencePeriodBreakdownSchema = Type.Object(
  {
    date: Type.String({ format: 'date' }),
    effective_duration: Type.Integer({
      description: 'Number representing the value of duration in minutes.',
      examples: [60],
    }),
  },
  { ref: 'AbsencePeriodBreakdown' },
)

export type AbsencePeriodBreakdown = Static<typeof AbsencePeriodBreakdownSchema>

export const HourlyAbsenceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
    ),
    measurement_unit: Type.Optional(Type.String({ examples: ['hours'] })),
    effective_duration: Type.Optional(
      Type.Integer({ description: 'Period effective duration in minutes', examples: [16] }),
    ),
    employee: Type.Optional(ShortEmployeeSchema),
    absence_type: Type.Optional(AbsenceTypeSchema),
    certificate: Type.Optional(
      Type.Object({ status: Type.Optional(Type.String({ examples: ['not-required'] })) }),
    ),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    half_day_start: Type.Optional(Type.Boolean()),
    half_day_end: Type.Optional(Type.Boolean()),
    comment: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String({ examples: ['web'] })),
    status: Type.Optional(Type.String({ examples: ['approved'] })),
    timezone: Type.Optional(Type.String({ examples: ['Europe/Berlin'] })),
    created_by: Type.Optional(
      Type.Integer({
        description: 'ID of the employee who created the absence period.',
        examples: [1],
      }),
    ),
    created_at: Type.Optional(Type.String({ examples: ['2017-01-17T10:32:18+0100'] })),
    updated_at: Type.Optional(Type.String({ examples: ['2017-01-17T10:32:18+0100'] })),
    approved_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    breakdowns: Type.Optional(
      Type.Array(AbsencePeriodBreakdownSchema, {
        description: 'Breakdowns of effective duration by day of absence.',
      }),
    ),
  },
  { ref: 'HourlyAbsence' },
)

export type HourlyAbsence = Static<typeof HourlyAbsenceSchema>

export const HourlyAbsencePeriodsResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      metadata: Type.Optional(
        Type.Object({
          total_elements: Type.Integer({
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: Type.Integer({
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: Type.Integer({
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: Type.Optional(Type.Integer()),
      limit: Type.Optional(Type.Integer()),
      data: Type.Optional(
        Type.Array(
          Type.Object({
            type: Type.Any({ examples: ['AbsencePeriod'] }),
            attributes: HourlyAbsenceSchema,
          }),
        ),
      ),
    }),
  ],
  { ref: 'HourlyAbsencePeriodsResponse' },
)

export type HourlyAbsencePeriodsResponse = Static<typeof HourlyAbsencePeriodsResponseSchema>

export const HourlyAbsencePeriodResponseAttributesSchema = Type.Object(
  {
    id: Type.String({ examples: ['9bba303f-0fbc-4514-9958-0befa21923fb'] }),
    measurement_unit: Type.Optional(Type.Literal('minutes', { examples: ['minutes'] })),
    effective_duration: Type.Integer({
      description: 'Period effective duration in minutes',
      examples: [60],
    }),
    employee: ShortEmployeeSchema,
    absence_type_id: AbsenceTypeSchema,
    certificate: Type.Object({
      status: Type.Optional(Type.String({ examples: ['not-required'] })),
    }),
    start: Type.String({ format: 'date-time' }),
    end: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    half_day_start: Type.Boolean(),
    half_day_end: Type.Boolean(),
    comment: Type.Optional(Type.String()),
    origin: Type.Union([
      Type.Union(
        [
          Type.Literal('web'),
          Type.Literal('api'),
          Type.Literal('mobile'),
          Type.Literal('slack'),
          Type.Literal('msteams'),
        ],
        { examples: ['web'] },
      ),
      Type.Null(),
    ]),
    status: Type.String({ examples: ['approved'] }),
    created_by: Type.Integer({
      description: 'ID of the employee who created the absence period.',
      examples: [1],
    }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    approved_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    breakdowns: Type.Array(AbsencePeriodBreakdownSchema, {
      description: 'Breakdowns of effective duration by day of absence.',
    }),
  },
  { ref: 'HourlyAbsencePeriodResponseAttributes' },
)

export type HourlyAbsencePeriodResponseAttributes = Static<
  typeof HourlyAbsencePeriodResponseAttributesSchema
>

export const AbsencePeriodResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({ type: Type.Any({ examples: ['TimeOffPeriod'] }), attributes: AbsenceSchema }),
      ),
    }),
  ],
  { ref: 'AbsencePeriodResponse' },
)

export type AbsencePeriodResponse = Static<typeof AbsencePeriodResponseSchema>

export const HourlyAbsencePeriodResponseSchema = Type.Intersect(
  [
    ResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          type: Type.Any({ examples: ['AbsencePeriod'] }),
          attributes: HourlyAbsenceSchema,
        }),
      ),
    }),
  ],
  { ref: 'HourlyAbsencePeriodResponse' },
)

export type HourlyAbsencePeriodResponse = Static<typeof HourlyAbsencePeriodResponseSchema>

export const PublicReportMetaDataSchema = Type.Object(
  {
    total_elements: Type.Optional(Type.Integer()),
    current_page: Type.Optional(Type.Integer()),
    total_pages: Type.Optional(Type.Integer()),
  },
  { ref: 'PublicReportMetaData' },
)

export type PublicReportMetaData = Static<typeof PublicReportMetaDataSchema>

export const PublicReportAttributesSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: Type.Optional(Type.String({ examples: ['Employee vacations past month'] })),
    description: Type.Optional(
      Type.String({ examples: ['Shows vacations of all employees that were taken past month'] }),
    ),
    author_first_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Robert'] }),
    ),
    author_last_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Sirano'] }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('point_in_time'), Type.Literal('historical_data'), Type.Literal('timeframe')],
        { examples: ['point_in_time'] },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('up_to_date'), Type.Literal('updating'), Type.Literal('update_failed')],
        { examples: ['up_to_date'] },
      ),
    ),
    start_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-09-01'] })),
    end_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-09-30'] })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String({ examples: ['office_id'] })),
          comparison: Type.Optional(Type.String({ examples: ['eq'] })),
          value: Type.Optional(Type.String({ examples: [1] })),
        }),
      ),
    ),
    period_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed'),
          Type.Literal('today'),
          Type.Literal('last_day_of_this_month'),
          Type.Literal('this_year'),
          Type.Literal('last_month'),
          Type.Literal('last_thirty_days'),
          Type.Literal('this_month'),
          Type.Literal('year_to_date'),
        ],
        { examples: ['fixed'] },
      ),
    ),
  },
  { ref: 'PublicReportAttributes' },
)

export type PublicReportAttributes = Static<typeof PublicReportAttributesSchema>

export const PublicReportDataSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Report'] })),
    attributes: Type.Optional(PublicReportAttributesSchema),
  },
  { ref: 'PublicReportData' },
)

export type PublicReportData = Static<typeof PublicReportDataSchema>

export const PublicListReportsResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(PublicReportMetaDataSchema),
    offset: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(PublicReportDataSchema)),
  },
  { ref: 'PublicListReportsResponse' },
)

export type PublicListReportsResponse = Static<typeof PublicListReportsResponseSchema>

export const DefaultAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['first_name'] })),
    data_type: Type.Optional(Type.Literal('TEXT')),
    value: Type.Optional(Type.String({ examples: ['Robert'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'DefaultAttribute' },
)

export type DefaultAttribute = Static<typeof DefaultAttributeSchema>

export const EntityAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['department'] })),
    entity_id: Type.Optional(Type.String({ examples: [1] })),
    data_type: Type.Optional(Type.Literal('ENTITY')),
    value: Type.Optional(Type.String({ examples: ['IT'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'EntityAttribute' },
)

export type EntityAttribute = Static<typeof EntityAttributeSchema>

export const DurationAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['attendance_contractual_target_hours'] })),
    data_type: Type.Optional(Type.Literal('DURATION')),
    duration: Type.Optional(Type.Integer({ examples: [10] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'DurationAttribute' },
)

export type DurationAttribute = Static<typeof DurationAttributeSchema>

export const CostCenterSchema = Type.Object(
  {
    cost_center_id: Type.Optional(Type.String({ examples: [1] })),
    value: Type.Optional(Type.String({ examples: ['Test Center'] })),
    weight: Type.Optional(Type.String({ examples: ['100%'] })),
  },
  { ref: 'CostCenter' },
)

export type CostCenter = Static<typeof CostCenterSchema>

export const CostCenterAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['cost_center'] })),
    data_type: Type.Optional(Type.Literal('COST_CENTER')),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    cost_centers: Type.Optional(Type.Array(CostCenterSchema)),
  },
  { ref: 'CostCenterAttribute' },
)

export type CostCenterAttribute = Static<typeof CostCenterAttributeSchema>

export const AbsenceOverviewAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['absence_123'] })),
    data_type: Type.Optional(Type.Literal('ABSENCE_OVERVIEW')),
    start_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-03-01'] })),
    end_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-03-03'] })),
    duration_days: Type.Optional(Type.String({ examples: [2] })),
    duration_hours: Type.Optional(Type.String({ examples: [5] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'AbsenceOverviewAttribute' },
)

export type AbsenceOverviewAttribute = Static<typeof AbsenceOverviewAttributeSchema>

export const AbsencePeriodAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['absence_123:periods'] })),
    data_type: Type.Optional(Type.Literal('ABSENCE_PERIOD')),
    start_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-03-01'] })),
    end_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-03-03'] })),
    half_day_at_start: Type.Optional(Type.Boolean()),
    half_day_at_end: Type.Optional(Type.Boolean()),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'AbsencePeriodAttribute' },
)

export type AbsencePeriodAttribute = Static<typeof AbsencePeriodAttributeSchema>

export const PerformanceTargetSchema = Type.Object(
  {
    performance_target_id: Type.Optional(Type.String({ examples: [1] })),
    performance_target_value: Type.Optional(Type.String({ examples: [20] })),
  },
  { ref: 'PerformanceTarget' },
)

export type PerformanceTarget = Static<typeof PerformanceTargetSchema>

export const PerformanceTargetAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['performance_target_name'] })),
    data_type: Type.Optional(Type.Literal('PERFORMANCE_TARGET')),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    performance_targets: Type.Optional(Type.Array(PerformanceTargetSchema)),
  },
  { ref: 'PerformanceTargetAttribute' },
)

export type PerformanceTargetAttribute = Static<typeof PerformanceTargetAttributeSchema>

export const PerformanceKpiAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String()),
    data_type: Type.Optional(Type.Literal('PERFORMANCE_KPI')),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    performance_target_kpis: Type.Optional(Type.Array(PerformanceTargetSchema)),
  },
  { ref: 'PerformanceKpiAttribute' },
)

export type PerformanceKpiAttribute = Static<typeof PerformanceKpiAttributeSchema>

export const SalaryAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['salary_123'] })),
    data_type: Type.Optional(Type.Literal('SALARY')),
    amount: Type.Optional(Type.String({ examples: [12.2] })),
    currency_symbol: Type.Optional(Type.String({ examples: ['$'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'SalaryAttribute' },
)

export type SalaryAttribute = Static<typeof SalaryAttributeSchema>

export const CompensationAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['ABCXXX'] })),
    data_type: Type.Optional(Type.Literal('COMPENSATION')),
    amount: Type.Optional(Type.String({ examples: [12.2] })),
    currency_code: Type.Optional(Type.String({ examples: ['USD'] })),
    currency_symbol: Type.Optional(Type.String({ examples: ['$'] })),
    overtime_hours: Type.Optional(Type.String({ examples: [12] })),
    bonus_type: Type.Optional(Type.String({ examples: ['MAX'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
  },
  { ref: 'CompensationAttribute' },
)

export type CompensationAttribute = Static<typeof CompensationAttributeSchema>

export const PublicReportItemsAttributesSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: Type.Optional(
      Type.String({ examples: ['Employee vacations at a specific point in time'] }),
    ),
    description: Type.Optional(
      Type.String({ examples: ['Shows vacations of all employees on a specific date'] }),
    ),
    author_first_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Robert'] }),
    ),
    author_last_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Sirano'] }),
    ),
    type: Type.Optional(Type.Literal('point_in_time', { examples: ['point_in_time'] })),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('up_to_date'), Type.Literal('updating'), Type.Literal('update_failed')],
        { examples: ['created'] },
      ),
    ),
    start_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-04-10'] })),
    end_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-04-10'] })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String({ examples: ['office_id'] })),
          comparison: Type.Optional(Type.String({ examples: ['eq'] })),
          value: Type.Optional(Type.String({ examples: [1] })),
        }),
      ),
    ),
    period_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed'),
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('last_day_of_this_week'),
          Type.Literal('last_day_of_last_week'),
          Type.Literal('last_day_of_this_month'),
          Type.Literal('last_day_of_last_month'),
          Type.Literal('last_day_of_this_quarter'),
          Type.Literal('last_day_of_last_quarter'),
          Type.Literal('last_day_of_this_year'),
          Type.Literal('last_day_of_last_year'),
        ],
        { examples: ['fixed'] },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          employee_id: Type.Optional(Type.Integer({ examples: [17] })),
          attributes: Type.Optional(
            Type.Array(
              Type.Union([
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
          ),
        }),
      ),
    ),
  },
  { ref: 'PublicReportItemsAttributes' },
)

export type PublicReportItemsAttributes = Static<typeof PublicReportItemsAttributesSchema>

export const PublicTimeframeReportItemsAttributesSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: Type.Optional(Type.String({ examples: ['Employee vacations past month'] })),
    description: Type.Optional(
      Type.String({ examples: ['Shows vacations of all employees that were taken past month'] }),
    ),
    author_first_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Robert'] }),
    ),
    author_last_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Sirano'] }),
    ),
    type: Type.Optional(Type.Literal('timeframe', { examples: ['timeframe'] })),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('up_to_date'), Type.Literal('updating'), Type.Literal('update_failed')],
        { examples: ['created'] },
      ),
    ),
    start_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-04-01'] })),
    end_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-04-10'] })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String({ examples: ['office_id'] })),
          comparison: Type.Optional(Type.String({ examples: ['eq'] })),
          value: Type.Optional(Type.String({ examples: [1] })),
        }),
      ),
    ),
    period_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed'),
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('this_week'),
          Type.Literal('last_week'),
          Type.Literal('this_month'),
          Type.Literal('last_month'),
          Type.Literal('last_thirty_days'),
          Type.Literal('next_month'),
          Type.Literal('this_quarter'),
          Type.Literal('last_quarter'),
          Type.Literal('this_year'),
          Type.Literal('year_to_date'),
          Type.Literal('last_year'),
          Type.Literal('next_year'),
        ],
        { examples: ['fixed'] },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          employee_id: Type.Optional(Type.Integer({ examples: [17] })),
          attributes: Type.Optional(
            Type.Array(
              Type.Union([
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
          ),
        }),
      ),
    ),
  },
  { ref: 'PublicTimeframeReportItemsAttributes' },
)

export type PublicTimeframeReportItemsAttributes = Static<
  typeof PublicTimeframeReportItemsAttributesSchema
>

export const DefaultHistoricalAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['first_name'] })),
    data_type: Type.Optional(Type.Literal('TEXT')),
    value: Type.Optional(Type.String({ examples: ['Robert'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    effective_date: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
  },
  { ref: 'DefaultHistoricalAttribute' },
)

export type DefaultHistoricalAttribute = Static<typeof DefaultHistoricalAttributeSchema>

export const EntityHistoricalAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['department'] })),
    entity_id: Type.Optional(Type.String({ examples: [1] })),
    data_type: Type.Optional(Type.Literal('ENTITY')),
    value: Type.Optional(Type.String({ examples: ['IT'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    effective_date: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
  },
  { ref: 'EntityHistoricalAttribute' },
)

export type EntityHistoricalAttribute = Static<typeof EntityHistoricalAttributeSchema>

export const DurationHistoricalAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['attendance_contractual_target_hours'] })),
    data_type: Type.Optional(Type.Literal('DURATION')),
    duration: Type.Optional(Type.Integer({ examples: [10] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    effective_date: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
  },
  { ref: 'DurationHistoricalAttribute' },
)

export type DurationHistoricalAttribute = Static<typeof DurationHistoricalAttributeSchema>

export const CostCenterHistoricalAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['cost_center'] })),
    data_type: Type.Optional(Type.Literal('COST_CENTER')),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    cost_centers: Type.Optional(Type.Array(CostCenterSchema)),
    effective_date: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
  },
  { ref: 'CostCenterHistoricalAttribute' },
)

export type CostCenterHistoricalAttribute = Static<typeof CostCenterHistoricalAttributeSchema>

export const SalaryHistoricalAttributeSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['salary_123'] })),
    data_type: Type.Optional(Type.Literal('SALARY')),
    amount: Type.Optional(Type.String({ examples: [12.2] })),
    currency_symbol: Type.Optional(Type.String({ examples: ['$'] })),
    employee_id: Type.Optional(Type.Integer({ examples: [17] })),
    effective_date: Type.Optional(Type.String({ examples: ['2021-01-01'] })),
  },
  { ref: 'SalaryHistoricalAttribute' },
)

export type SalaryHistoricalAttribute = Static<typeof SalaryHistoricalAttributeSchema>

export const PublicHistoricalReportItemsAttributesSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })),
    name: Type.Optional(Type.String({ examples: ['Department changes in the past year'] })),
    description: Type.Optional(
      Type.String({ examples: ['Shows department changes of all employees over the past year'] }),
    ),
    author_first_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Robert'] }),
    ),
    author_last_name: Type.Optional(
      Type.String({ description: 'Report author', examples: ['Sirano'] }),
    ),
    type: Type.Optional(Type.Literal('historical_data', { examples: ['historical_data'] })),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('up_to_date'), Type.Literal('updating'), Type.Literal('update_failed')],
        { examples: ['created'] },
      ),
    ),
    start_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-01-01'] })),
    end_date: Type.Optional(Type.String({ format: 'date-time', examples: ['2022-09-30'] })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    data_refreshed_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-04-10T17:32:28Z'] }),
    ),
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String({ examples: ['office_id'] })),
          comparison: Type.Optional(Type.String({ examples: ['eq'] })),
          value: Type.Optional(Type.String({ examples: [1] })),
        }),
      ),
    ),
    period_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed'),
          Type.Literal('today'),
          Type.Literal('yesterday'),
          Type.Literal('this_week'),
          Type.Literal('last_week'),
          Type.Literal('this_month'),
          Type.Literal('last_month'),
          Type.Literal('last_thirty_days'),
          Type.Literal('next_month'),
          Type.Literal('this_quarter'),
          Type.Literal('last_quarter'),
          Type.Literal('this_year'),
          Type.Literal('year_to_date'),
          Type.Literal('last_year'),
          Type.Literal('next_year'),
        ],
        { examples: ['fixed'] },
      ),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          employee_id: Type.Optional(Type.Integer({ examples: [17] })),
          historical_attributes: Type.Optional(
            Type.Array(
              Type.Union([
                DefaultHistoricalAttributeSchema,
                EntityHistoricalAttributeSchema,
                DurationHistoricalAttributeSchema,
                CostCenterHistoricalAttributeSchema,
                SalaryHistoricalAttributeSchema,
              ]),
            ),
          ),
        }),
      ),
    ),
  },
  { ref: 'PublicHistoricalReportItemsAttributes' },
)

export type PublicHistoricalReportItemsAttributes = Static<
  typeof PublicHistoricalReportItemsAttributesSchema
>

export const PublicReportItemsDataSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Report'] })),
    attributes: Type.Optional(
      Type.Union([
        PublicReportItemsAttributesSchema,
        PublicTimeframeReportItemsAttributesSchema,
        PublicHistoricalReportItemsAttributesSchema,
      ]),
    ),
  },
  { ref: 'PublicReportItemsData' },
)

export type PublicReportItemsData = Static<typeof PublicReportItemsDataSchema>

export const PublicReportResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(PublicReportMetaDataSchema),
    offset: Type.Optional(Type.Integer({ deprecated: true })),
    limit: Type.Optional(Type.Integer()),
    data: Type.Optional(Type.Array(PublicReportItemsDataSchema)),
  },
  { ref: 'PublicReportResponse' },
)

export type PublicReportResponse = Static<typeof PublicReportResponseSchema>

export const PublicColumnAttributesSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.String({ examples: ['first_name'] })),
    human_readable: Type.Optional(Type.String({ examples: ['First Name'] })),
    data_type: Type.Optional(Type.String({ examples: ['TEXT'] })),
  },
  { ref: 'PublicColumnAttributes' },
)

export type PublicColumnAttributes = Static<typeof PublicColumnAttributesSchema>

export const PublicColumnDataSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['Column'] })),
    attributes: Type.Optional(Type.Array(PublicColumnAttributesSchema)),
  },
  { ref: 'PublicColumnData' },
)

export type PublicColumnData = Static<typeof PublicColumnDataSchema>

export const PublicListColumnsResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(PublicReportMetaDataSchema),
    offset: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    data: Type.Optional(PublicColumnDataSchema),
  },
  { ref: 'PublicListColumnsResponse' },
)

export type PublicListColumnsResponse = Static<typeof PublicListColumnsResponseSchema>

export const PerformanceKpiSchema = Type.Object(
  {
    performance_kpi_id: Type.Optional(Type.String({ examples: ['kpi_123'] })),
    performance_kpi_value: Type.Optional(Type.String({ examples: [14] })),
  },
  { ref: 'PerformanceKpi' },
)

export type PerformanceKpi = Static<typeof PerformanceKpiSchema>

export const PerformanceTargetKpiSchema = Type.Object(
  {
    performance_target_id: Type.Optional(Type.String({ examples: ['id_123'] })),
    performance_kpis: Type.Optional(Type.Array(PerformanceKpiSchema)),
  },
  { ref: 'PerformanceTargetKpi' },
)

export type PerformanceTargetKpi = Static<typeof PerformanceTargetKpiSchema>

export const ErrorMetaSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ examples: ['ID'] })),
    description: Type.Optional(Type.String({ examples: ['Report ID not found'] })),
  },
  { ref: 'ErrorMeta' },
)

export type ErrorMeta = Static<typeof ErrorMetaSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ examples: ['Not Found'] })),
    details: Type.Optional(Type.String({ examples: ['Report not found'] })),
    type: Type.Optional(Type.String({ examples: ['search'] })),
    _meta: Type.Optional(Type.Array(ErrorMetaSchema)),
  },
  { ref: 'ErrorDetails' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const CustomReportsErrorResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer({ examples: [500] })),
    trace_id: Type.Optional(Type.String({ examples: ['ABCXXX'] })),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-01-01T00:00:00Z'] }),
    ),
    errors: Type.Optional(Type.Array(ErrorDetailsSchema)),
  },
  { ref: 'CustomReportsErrorResponse' },
)

export type CustomReportsErrorResponse = Static<typeof CustomReportsErrorResponseSchema>

export const PublicAPIExceptionSchema = Type.Array(CustomReportsErrorResponseSchema, {
  ref: 'PublicAPIException',
})

export type PublicAPIException = Static<typeof PublicAPIExceptionSchema>

export const XPersonioPartnerIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XPersonioAppIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _401UnauthorizedResponseResponse = {
  description: 'Unauthorized Access',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: { response: { $ref: '#/components/examples/401UnauthorizedErrorExample' } },
    },
  },
}
export const _403ForbiddenResponseResponse = {
  description: 'Forbidden Access',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
