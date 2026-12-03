import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ResponseSchema = Schema.Struct({ success: Schema.Boolean, data: Schema.Struct({}) })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const DocumentUploadRequestSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'Title of the document. Maximum length is 255 characters.',
  }),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional comment that can be added to the uploaded document.',
    }),
  ),
  employee_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Employee identifier' }),
  category_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Document Category identifier',
  }),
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
})

export type DocumentUploadRequest = Schema.Schema.Type<typeof DocumentUploadRequestSchema>

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['No query results for model [DocumentCategory] 1'],
        }),
      ),
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
})

export type DocumentUploadFailedWithBadDocumentCategoryResponse = Schema.Schema.Type<
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema
>

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['The given data was invalid.'] }),
      ),
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      error_data: Schema.optionalKey(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: [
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

export type DocumentUploadFailedWithUnsupportedFileTypeResponse = Schema.Schema.Type<
  typeof DocumentUploadFailedWithUnsupportedFileTypeResponseSchema
>

export const DocumentEmployeeResponseObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ID'] })),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['standard'] })),
      universal_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['First name'] })),
      value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Michael'] })),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['standard'] })),
      universal_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['first_name'] }),
      ),
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Last name'] })),
      value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dou'] })),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['standard'] })),
      universal_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['last_name'] }),
      ),
    }),
  ),
  email: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Email'] })),
      value: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['michaeldou@demo.de'] }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['standard'] })),
      universal_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['email'] })),
    }),
  ),
})

export type DocumentEmployeeResponseObject = Schema.Schema.Type<
  typeof DocumentEmployeeResponseObjectSchema
>

export const DocumentCategorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DocumentCategory'] })),
  attributes: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Certificates of employment'] }),
      ),
    }),
  ),
})

export type DocumentCategory = Schema.Schema.Type<typeof DocumentCategorySchema>

export const DocumentUploadSuccessResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  data: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Document'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Document Title'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-01-01'] })),
          comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Optional Test Comment'] }),
          ),
          employee: Schema.optionalKey(DocumentEmployeeResponseObjectSchema),
          category_id: Schema.optionalKey(DocumentCategorySchema),
        }),
      ),
    }),
  ),
})

export type DocumentUploadSuccessResponse = Schema.Schema.Type<
  typeof DocumentUploadSuccessResponseSchema
>

export const DocumentCategoriesResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  data: Schema.optionalKey(Schema.Array(DocumentCategorySchema)),
})

export type DocumentCategoriesResponse = Schema.Schema.Type<typeof DocumentCategoriesResponseSchema>

export const DeletedAbsenceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['The absence period was deleted.'] }),
      ),
    }),
  ),
})

export type DeletedAbsenceResponse = Schema.Schema.Type<typeof DeletedAbsenceResponseSchema>

export const DeletedAttendanceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['The attendance period was deleted'] }),
      ),
    }),
  ),
})

export type DeletedAttendanceResponse = Schema.Schema.Type<typeof DeletedAttendanceResponseSchema>

export const UpdatedAttendanceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['The attendance period was updated.'] }),
      ),
    }),
  ),
})

export type UpdatedAttendanceResponse = Schema.Schema.Type<typeof UpdatedAttendanceResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Something went wrong'] }),
      ),
    }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ErrorCreateAbsenceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({
          jsonSchemaExamples: ['The given data failed to pass validation.'],
        }),
      ),
    }),
  ),
})

export type ErrorCreateAbsenceResponse = Schema.Schema.Type<typeof ErrorCreateAbsenceResponseSchema>

export const ErrorAbsenceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [404] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['The absence period was not found.'] }),
      ),
    }),
  ),
})

export type ErrorAbsenceResponse = Schema.Schema.Type<typeof ErrorAbsenceResponseSchema>

export const ErrorInsertingAbsenceResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({
          jsonSchemaExamples: ['Error when trying to insert absence period'],
        }),
      ),
    }),
  ),
})

export type ErrorInsertingAbsenceResponse = Schema.Schema.Type<
  typeof ErrorInsertingAbsenceResponseSchema
>

export const AttendanceCreateUpdate400ErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Error when trying to insert Attendances periods rows'],
        }),
      ),
      detailed_message: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            error_msg: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['Existing overlapping attendances periods'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                jsonSchemaExamples: [null],
              }),
            ),
            employee: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
            ),
            date: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2017-01-01'] }),
            ),
            start_time: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['09:00'] }),
            ),
            end_time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['18:00'] })),
            break: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
            ),
            comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Optional Test Comment'] }),
            ),
            project_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                jsonSchemaExamples: [null],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export type AttendanceCreateUpdate400ErrorResponse = Schema.Schema.Type<
  typeof AttendanceCreateUpdate400ErrorResponseSchema
>

export const AttendanceDelete400ErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
      ),
      message: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Bad Request'] })),
    }),
  ),
})

export type AttendanceDelete400ErrorResponse = Schema.Schema.Type<
  typeof AttendanceDelete400ErrorResponseSchema
>

export const Attendance404ErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [404] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['The attendance period was not found.'] }),
      ),
    }),
  ),
})

export type Attendance404ErrorResponse = Schema.Schema.Type<typeof Attendance404ErrorResponseSchema>

export const Employee404ErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      message: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Es ist ein Problem aufgetreten'] }),
      ),
    }),
  ),
})

export type Employee404ErrorResponse = Schema.Schema.Type<typeof Employee404ErrorResponseSchema>

export const EmployeeCreatedResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['success'] })),
    }),
  ),
})

export type EmployeeCreatedResponse = Schema.Schema.Type<typeof EmployeeCreatedResponseSchema>

export const EmployeeCreationErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [422] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Supervisor with ID 1 not found'] }),
      ),
    }),
  ),
})

export type EmployeeCreationErrorResponse = Schema.Schema.Type<
  typeof EmployeeCreationErrorResponseSchema
>

export const EmployeeUpdatedResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  data: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12345] })),
    }),
  ),
  meta: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
})

export type EmployeeUpdatedResponse = Schema.Schema.Type<typeof EmployeeUpdatedResponseSchema>

export const EmployeeUpdateErrorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [422] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Supervisor with ID 1 not found'] }),
      ),
    }),
  ),
})

export type EmployeeUpdateErrorResponse = Schema.Schema.Type<
  typeof EmployeeUpdateErrorResponseSchema
>

export const TypeEnumSchema = Schema.Literals([
  'standard',
  'date',
  'integer',
  'decimal',
  'list',
  'link',
  'tags',
  'multiline',
]).annotate({ jsonSchemaExamples: ['standard'] })

export type TypeEnum = Schema.Schema.Type<typeof TypeEnumSchema>

export const OfficeSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Workplace'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Office'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Munich'] })),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['office'] })),
})

export type Office = Schema.Schema.Type<typeof OfficeSchema>

export const DepartmentSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Department'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Department'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Marketing'] }),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['department'] })),
})

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const CostCentersSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Cost center'] })),
  value: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['CostCenter'] })),
        attributes: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.Unknown.annotate({ jsonSchemaExamples: ['Cost Center One'] }),
            ),
            id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
            percentage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [50] })),
          }),
        ),
      }),
    ),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['cost_center'] }),
  ),
})

export type CostCenters = Schema.Schema.Type<typeof CostCentersSchema>

export const HolidayCalendarSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Holiday Calendar'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['HolidayCalendar'] }),
      ),
      attributes: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          name: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['DE (Hamburg) Feiertage'] }),
          ),
          country: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['DE'] })),
          state: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Hamburg'] })),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['holiday_calendar'] }),
  ),
})

export type HolidayCalendar = Schema.Schema.Type<typeof HolidayCalendarSchema>

export const WorkScheduleSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['WorkSchedule'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['WorkSchedule'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          name: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['Standard Hours'] }),
          ),
          monday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['08:30'] })),
          tuesday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['08:30'] })),
          wednesday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['08:30'] })),
          thursday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['08:30'] })),
          friday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['08:30'] })),
          saturday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['00:00'] })),
          sunday: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['00:00'] })),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(
    Schema.Unknown.annotate({ jsonSchemaExamples: ['work_schedule'] }),
  ),
})

export type WorkSchedule = Schema.Schema.Type<typeof WorkScheduleSchema>

export const TeamSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Team'] })),
  value: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Team'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Management'] })),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(TypeEnumSchema),
  universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['team'] })),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const AbsenceEntitlementSchema = Schema.Struct({
  label: Schema.Unknown.annotate({ jsonSchemaExamples: ['Absence entitlement'] }),
  value: Schema.Array(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('TimeOffType')),
      attributes: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          name: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['Paid Vacation'] }),
          ),
          entitlement: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [30] })),
        }),
      ),
    }),
  ),
})

export type AbsenceEntitlement = Schema.Schema.Type<typeof AbsenceEntitlementSchema>

export const ShortEmployeeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Employee'] })),
  attributes: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Struct({
          label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [1] })),
          value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['id'] })),
          type: Schema.optionalKey(TypeEnumSchema),
          universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
      first_name: Schema.optionalKey(
        Schema.Struct({
          label: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['First Name'] }),
          ),
          value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Michael'] })),
          type: Schema.optionalKey(TypeEnumSchema),
          universal_id: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['first_name'] }),
          ),
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.Struct({
          label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Last Name'] })),
          value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Dou'] })),
          type: Schema.optionalKey(TypeEnumSchema),
          universal_id: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['last_name'] }),
          ),
        }),
      ),
      email: Schema.optionalKey(
        Schema.Struct({
          label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Email'] })),
          value: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['michael.dou@personio.de'] }),
          ),
          type: Schema.optionalKey(TypeEnumSchema),
          universal_id: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    }),
  ),
})

export type ShortEmployee = Schema.Schema.Type<typeof ShortEmployeeSchema>

export const SupervisorSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Supervisor'] })),
  value: Schema.optionalKey(ShortEmployeeSchema),
})

export type Supervisor = Schema.Schema.Type<typeof SupervisorSchema>

export const EmployeeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['ID'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [1] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['id'] })),
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['First name'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Michael'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['first_name'] }),
      ),
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Last name'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Dou'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['last_name'] }),
      ),
    }),
  ),
  preferred_name: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Name (preferred)'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Michael Dou'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['preferred_name'] }),
      ),
    }),
  ),
  email: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Email'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['michael.dou@personio.de'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['email'] })),
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Gender'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['male'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['gender'] })),
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Status'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['active'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['status'] })),
    }),
  ),
  position: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Position'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Online Marketing Specialist'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['position'] }),
      ),
    }),
  ),
  supervisor: Schema.optionalKey(SupervisorSchema),
  employment_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Employment type'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['internal'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['employment_type'] }),
      ),
    }),
  ),
  weekly_working_hours: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Weekly hours'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [40] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['weekly_working_hours'] }),
      ),
    }),
  ),
  hire_date: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Hire date'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2012-02-01T00:00:00+0100'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['hire_date'] }),
      ),
    }),
  ),
  contract_end_date: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Contact end date'] }),
      ),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2020-02-01T00:00:00+0100'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['contract_end_date'] }),
      ),
    }),
  ),
  termination_date: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Termonation date'] }),
      ),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2020-02-01T00:00:00+0100'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['termination_date'] }),
      ),
    }),
  ),
  termination_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Termonation type'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [null] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['termination_type'] }),
      ),
    }),
  ),
  termination_reason: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Termonation reason'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [null] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['termination_reason'] }),
      ),
    }),
  ),
  probation_period_end: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Probation period end'] }),
      ),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2020-02-01T00:00:00+0100'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['probation_period_end'] }),
      ),
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Created at'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2018-02-01T00:00:00+0100'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['created_at'] }),
      ),
    }),
  ),
  last_modified_at: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Last modified'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['2020-11-18T17:33:55+01:00'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['last_modified_at'] }),
      ),
    }),
  ),
  subcompany: Schema.optionalKey(OfficeSchema),
  office: Schema.optionalKey(OfficeSchema),
  department: Schema.optionalKey(DepartmentSchema),
  cost_centers: Schema.optionalKey(CostCentersSchema),
  holiday_calendar: Schema.optionalKey(HolidayCalendarSchema),
  work_schedule: Schema.optionalKey(WorkScheduleSchema),
  absence_entitlement: Schema.optionalKey(AbsenceEntitlementSchema),
  team: Schema.optionalKey(TeamSchema),
  fix_salary: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Fix salary'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [4000] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['fix_salary'] }),
      ),
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
    }),
  ),
  fix_salary_interval: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Salary interval'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['monthly'] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['fix_salary_interval'] }),
      ),
    }),
  ),
  hourly_salary: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Hourly salary'] })),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [0] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['hourly_salary'] }),
      ),
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
    }),
  ),
  last_working_day: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Last day of work'] }),
      ),
      value: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [null] })),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['last_working_day'] }),
      ),
    }),
  ),
  profile_picture: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['Profile Picture'] }),
      ),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({
          jsonSchemaExamples: ['http://api.dev.personio.de/v1/company/employees/1/profile-picture'],
        }),
      ),
      type: Schema.optionalKey(TypeEnumSchema),
      universal_id: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['profile_picture'] }),
      ),
    }),
  ),
  dynamic_21827: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['IBAN'] })),
      value: Schema.optionalKey(
        Schema.Unknown.annotate({ jsonSchemaExamples: ['DE98 8989 9898 0000 8989 00'] }),
      ),
      type: Schema.optionalKey(TypeEnumSchema.annotate({ description: 'The type of the field.' })),
      universal_id: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['iban'] })),
    }),
  ),
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployeesResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Struct({
        total_elements: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of items matching the query filters.',
        }),
        total_pages: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The total number of pages distributing sets of items matching the query filters.',
        }),
        current_page: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        }),
      }),
    ),
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Employee'] })),
          attributes: Schema.optionalKey(EmployeeSchema),
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmployeesResponse = Schema.Schema.Type<typeof EmployeesResponseSchema>

export const EmployeeResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Employee'] })),
        attributes: Schema.optionalKey(EmployeeSchema),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EmployeeResponse = Schema.Schema.Type<typeof EmployeeResponseSchema>

export const EmployeeAbsenceBalanceSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paid Vacation'] })),
        category: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['custom_absence'] }),
        ),
        balance: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
            jsonSchemaExamples: [10.5],
          }),
        ),
        available_balance: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
            jsonSchemaExamples: [8.5],
          }),
        ),
      }),
    ),
  ),
})

export type EmployeeAbsenceBalance = Schema.Schema.Type<typeof EmployeeAbsenceBalanceSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Project'] })),
  attributes: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Project name'] })),
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Marks the availability of the project. The default value is false.',
          jsonSchemaExamples: [true],
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2022-02-01T12:00:00+0100'] }),
      ),
      updated_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2022-02-01T12:00:00+0100'] }),
      ),
    }),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const AttendanceProjectSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Project'] })),
  attributes: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Project name'] })),
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Marks the availability of the project. When a new project is created, it's set by default to false.",
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
})

export type AttendanceProject = Schema.Schema.Type<typeof AttendanceProjectSchema>

export const AttendanceSchema = Schema.Struct({
  employee: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
      jsonSchemaExamples: ['08:00'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/))).annotate({
      jsonSchemaExamples: ['17:00'],
    }),
  ),
  break: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['I was productive as hell'] }),
  ),
  is_holiday: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  is_on_time_off: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  status: Schema.optionalKey(Schema.Literals(['confirmed', 'pending', 'rejected'])),
  project: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Project'] })),
        attributes: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['A project name'] }),
            ),
            active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      }),
    ),
  ),
})

export type Attendance = Schema.Schema.Type<typeof AttendanceSchema>

export const AttendanceCreateRequestSchema = Schema.Struct({
  attendances: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        employee: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          jsonSchemaExamples: [1],
        }),
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        start_time: Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
          description: 'Format: hh:mm',
          jsonSchemaExamples: ['08:00'],
        }),
        end_time: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/))).annotate({
            description: 'Format: hh:mm',
            jsonSchemaExamples: ['17:00'],
          }),
        ),
        break: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [60],
        }),
        comment: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['I was productive as hell'],
          }),
        ),
        project_id: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
    ).check(Schema.isMinLength(1)),
  ),
  skip_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
    }),
  ),
})

export type AttendanceCreateRequest = Schema.Schema.Type<typeof AttendanceCreateRequestSchema>

export const AttendanceUpdateRequestSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
      description: 'Format: hh:mm',
      jsonSchemaExamples: ['08:00'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/))).annotate({
      description: 'Format: hh:mm',
      jsonSchemaExamples: ['17:00'],
    }),
  ),
  break: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      jsonSchemaExamples: [60],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['I was productive as hell'] }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [5] }),
  ),
  skip_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
    }),
  ),
})

export type AttendanceUpdateRequest = Schema.Schema.Type<typeof AttendanceUpdateRequestSchema>

export const AttendancePeriodsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Struct({
        total_elements: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of items matching the query filters.',
        }),
        total_pages: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The total number of pages distributing sets of items matching the query filters.',
        }),
        current_page: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        }),
      }),
    ),
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          type: Schema.Unknown.annotate({ jsonSchemaExamples: ['AttendancePeriod'] }),
          attributes: AttendanceSchema,
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttendancePeriodsResponse = Schema.Schema.Type<typeof AttendancePeriodsResponseSchema>

export const NewAttendancePeriodParametersRequestSchema = Schema.Struct({
  'attendances[][employee]': Schema.Number.check(Schema.isInt()).annotate({
    description: 'Employee identifier',
  }),
  'attendances[][date]': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Attendance date. Format: yyyy-mm-dd',
    jsonSchemaExamples: ['2020-01-31'],
  }),
  'attendances[][start_time]': Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
    description: 'Start time. Format: hh:mm',
    jsonSchemaExamples: ['08:00'],
  }),
  'attendances[][end_time]': Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/))).annotate({
      description: 'End time. Format: hh:mm',
      jsonSchemaExamples: ['12:00'],
    }),
  ),
  'attendances[]break': Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({ description: 'Break in minutes' }),
  'attendances[][comment]': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional comment' }),
  ),
  skip_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The ID of the project',
      jsonSchemaExamples: [5],
    }),
  ),
})

export type NewAttendancePeriodParametersRequest = Schema.Schema.Type<
  typeof NewAttendancePeriodParametersRequestSchema
>

export const NewAttendancePeriodResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
        ),
        message: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: ['Success'] })),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NewAttendancePeriodResponse = Schema.Schema.Type<
  typeof NewAttendancePeriodResponseSchema
>

export const TimeOffTypeResourceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('TimeOffType').annotate({ description: 'Time-off type resource name' }),
  ),
  attributes: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'identifier',
          jsonSchemaExamples: [1],
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paid vacation'] })),
      category: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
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
        ).annotate({ jsonSchemaExamples: ['offsite_work'] }),
      ),
      unit: Schema.optionalKey(
        Schema.Literals(['day', 'hour']).annotate({ jsonSchemaExamples: ['day'] }),
      ),
      approval_required: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
})

export type TimeOffTypeResource = Schema.Schema.Type<typeof TimeOffTypeResourceSchema>

export const CreateTimeOffPeriodRequestSchema = Schema.Struct({
  employee_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Employee identifier' }),
  time_off_type_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time-off type identifier',
  }),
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
  half_day_start: Schema.Boolean.annotate({
    description: 'Whether the start date is a half-day off.',
    jsonSchemaExamples: [false],
  }),
  half_day_end: Schema.Boolean.annotate({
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
    Schema.Boolean.annotate({
      description:
        'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type CreateTimeOffPeriodRequest = Schema.Schema.Type<typeof CreateTimeOffPeriodRequestSchema>

export const CreateAbsencePeriodRequestSchema = Schema.Struct({
  employee_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Employee identifier',
    jsonSchemaExamples: [10735],
  }),
  time_off_type_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Time-off type identifier',
    jsonSchemaExamples: [10735],
  }),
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
    Schema.Boolean.annotate({
      description:
        'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
      jsonSchemaExamples: [false],
    }),
  ),
  half_day_end: Schema.optionalKey(
    Schema.Boolean.annotate({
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
    Schema.Boolean.annotate({
      description:
        'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type CreateAbsencePeriodRequest = Schema.Schema.Type<typeof CreateAbsencePeriodRequestSchema>

export const AbsenceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['approved'] })),
  start_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-12-27T00:00:00+0100'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-12-79T00:00:00+0100'] }),
  ),
  days_count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3] })),
  half_day_start: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  half_day_end: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  time_off_type: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TimeOffType'] })),
      attributes: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Vacation'] })),
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['offsite_work'] }),
          ),
        }),
      ),
    }),
  ),
  employee: Schema.optionalKey(ShortEmployeeSchema),
  certificate: Schema.optionalKey(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['not-required'] })),
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-01-17T10:32:18+0100'] }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
      jsonSchemaExamples: ['API'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-01-17T10:32:18+0100'] }),
  ),
})

export type Absence = Schema.Schema.Type<typeof AbsenceSchema>

export const AbsencePeriodsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Struct({
        total_elements: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of items matching the query filters.',
        }),
        total_pages: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The total number of pages distributing sets of items matching the query filters.',
        }),
        current_page: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        }),
      }),
    ),
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.Unknown.annotate({ jsonSchemaExamples: ['TimeOffPeriod'] }),
          attributes: AbsenceSchema,
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AbsencePeriodsResponse = Schema.Schema.Type<typeof AbsencePeriodsResponseSchema>

export const AbsenceTypeSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'],
  }),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Absence Type Name'] })),
  time_off_type_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type AbsenceType = Schema.Schema.Type<typeof AbsenceTypeSchema>

export const AbsencePeriodBreakdownSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  effective_duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number representing the value of duration in minutes.',
    jsonSchemaExamples: [60],
  }),
})

export type AbsencePeriodBreakdown = Schema.Schema.Type<typeof AbsencePeriodBreakdownSchema>

export const HourlyAbsenceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'],
    }),
  ),
  measurement_unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hours'] })),
  effective_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Period effective duration in minutes',
      jsonSchemaExamples: [16],
    }),
  ),
  employee: Schema.optionalKey(ShortEmployeeSchema),
  absence_type: Schema.optionalKey(AbsenceTypeSchema),
  certificate: Schema.optionalKey(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['not-required'] })),
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  half_day_start: Schema.optionalKey(Schema.Boolean),
  half_day_end: Schema.optionalKey(Schema.Boolean),
  comment: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['web'] })),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['approved'] })),
  timezone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Europe/Berlin'] })),
  created_by: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the employee who created the absence period.',
      jsonSchemaExamples: [1],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-01-17T10:32:18+0100'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-01-17T10:32:18+0100'] }),
  ),
  approved_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  breakdowns: Schema.optionalKey(
    Schema.Array(AbsencePeriodBreakdownSchema).annotate({
      description: 'Breakdowns of effective duration by day of absence.',
    }),
  ),
})

export type HourlyAbsence = Schema.Schema.Type<typeof HourlyAbsenceSchema>

export const HourlyAbsencePeriodsResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(
      Schema.Struct({
        total_elements: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of items matching the query filters.',
        }),
        total_pages: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The total number of pages distributing sets of items matching the query filters.',
        }),
        current_page: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
        }),
      }),
    ),
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.Unknown.annotate({ jsonSchemaExamples: ['AbsencePeriod'] }),
          attributes: HourlyAbsenceSchema,
        }),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HourlyAbsencePeriodsResponse = Schema.Schema.Type<
  typeof HourlyAbsencePeriodsResponseSchema
>

export const HourlyAbsencePeriodResponseAttributesSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['9bba303f-0fbc-4514-9958-0befa21923fb'] }),
  measurement_unit: Schema.optionalKey(
    Schema.Literal('minutes').annotate({ jsonSchemaExamples: ['minutes'] }),
  ),
  effective_duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Period effective duration in minutes',
    jsonSchemaExamples: [60],
  }),
  employee: ShortEmployeeSchema,
  absence_type_id: AbsenceTypeSchema,
  certificate: Schema.Struct({
    status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['not-required'] })),
  }),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  half_day_start: Schema.Boolean,
  half_day_end: Schema.Boolean,
  comment: Schema.optionalKey(Schema.String),
  origin: Schema.NullOr(Schema.Literals(['web', 'api', 'mobile', 'slack', 'msteams'])).annotate({
    jsonSchemaExamples: ['web'],
  }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['approved'] }),
  created_by: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the employee who created the absence period.',
    jsonSchemaExamples: [1],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  approved_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  breakdowns: Schema.Array(AbsencePeriodBreakdownSchema).annotate({
    description: 'Breakdowns of effective duration by day of absence.',
  }),
})

export type HourlyAbsencePeriodResponseAttributes = Schema.Schema.Type<
  typeof HourlyAbsencePeriodResponseAttributesSchema
>

export const AbsencePeriodResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        type: Schema.Unknown.annotate({ jsonSchemaExamples: ['TimeOffPeriod'] }),
        attributes: AbsenceSchema,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AbsencePeriodResponse = Schema.Schema.Type<typeof AbsencePeriodResponseSchema>

export const HourlyAbsencePeriodResponseSchema = (() => {
  const M0 = ResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        type: Schema.Unknown.annotate({ jsonSchemaExamples: ['AbsencePeriod'] }),
        attributes: HourlyAbsenceSchema,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HourlyAbsencePeriodResponse = Schema.Schema.Type<
  typeof HourlyAbsencePeriodResponseSchema
>

export const PublicReportMetaDataSchema = Schema.Struct({
  total_elements: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  current_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_pages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PublicReportMetaData = Schema.Schema.Type<typeof PublicReportMetaDataSchema>

export const PublicReportAttributesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Employee vacations past month'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Shows vacations of all employees that were taken past month'],
    }),
  ),
  author_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Robert'] }),
  ),
  author_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Sirano'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['point_in_time', 'historical_data', 'timeframe']).annotate({
      jsonSchemaExamples: ['point_in_time'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['up_to_date', 'updating', 'update_failed']).annotate({
      jsonSchemaExamples: ['up_to_date'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-09-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-09-30'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  data_refreshed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['office_id'] })),
        comparison: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eq'] })),
        value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
      }),
    ),
  ),
  period_type: Schema.optionalKey(
    Schema.Literals([
      'fixed',
      'today',
      'last_day_of_this_month',
      'this_year',
      'last_month',
      'last_thirty_days',
      'this_month',
      'year_to_date',
    ]).annotate({ jsonSchemaExamples: ['fixed'] }),
  ),
})

export type PublicReportAttributes = Schema.Schema.Type<typeof PublicReportAttributesSchema>

export const PublicReportDataSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Report'] })),
  attributes: Schema.optionalKey(PublicReportAttributesSchema),
})

export type PublicReportData = Schema.Schema.Type<typeof PublicReportDataSchema>

export const PublicListReportsResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(PublicReportMetaDataSchema),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(PublicReportDataSchema)),
})

export type PublicListReportsResponse = Schema.Schema.Type<typeof PublicListReportsResponseSchema>

export const DefaultAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_name'] })),
  data_type: Schema.optionalKey(Schema.Literal('TEXT')),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Robert'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type DefaultAttribute = Schema.Schema.Type<typeof DefaultAttributeSchema>

export const EntityAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['department'] })),
  entity_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
  data_type: Schema.optionalKey(Schema.Literal('ENTITY')),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['IT'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type EntityAttribute = Schema.Schema.Type<typeof EntityAttributeSchema>

export const DurationAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['attendance_contractual_target_hours'] }),
  ),
  data_type: Schema.optionalKey(Schema.Literal('DURATION')),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type DurationAttribute = Schema.Schema.Type<typeof DurationAttributeSchema>

export const CostCenterSchema = Schema.Struct({
  cost_center_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Test Center'] })),
  weight: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100%'] })),
})

export type CostCenter = Schema.Schema.Type<typeof CostCenterSchema>

export const CostCenterAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cost_center'] })),
  data_type: Schema.optionalKey(Schema.Literal('COST_CENTER')),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  cost_centers: Schema.optionalKey(Schema.Array(CostCenterSchema)),
})

export type CostCenterAttribute = Schema.Schema.Type<typeof CostCenterAttributeSchema>

export const AbsenceOverviewAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['absence_123'] })),
  data_type: Schema.optionalKey(Schema.Literal('ABSENCE_OVERVIEW')),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-03'] }),
  ),
  duration_days: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [2] })),
  duration_hours: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [5] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type AbsenceOverviewAttribute = Schema.Schema.Type<typeof AbsenceOverviewAttributeSchema>

export const AbsencePeriodAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['absence_123:periods'] }),
  ),
  data_type: Schema.optionalKey(Schema.Literal('ABSENCE_PERIOD')),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-03'] }),
  ),
  half_day_at_start: Schema.optionalKey(Schema.Boolean),
  half_day_at_end: Schema.optionalKey(Schema.Boolean),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type AbsencePeriodAttribute = Schema.Schema.Type<typeof AbsencePeriodAttributeSchema>

export const PerformanceTargetSchema = Schema.Struct({
  performance_target_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
  performance_target_value: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: [20] }),
  ),
})

export type PerformanceTarget = Schema.Schema.Type<typeof PerformanceTargetSchema>

export const PerformanceTargetAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['performance_target_name'] }),
  ),
  data_type: Schema.optionalKey(Schema.Literal('PERFORMANCE_TARGET')),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  performance_targets: Schema.optionalKey(Schema.Array(PerformanceTargetSchema)),
})

export type PerformanceTargetAttribute = Schema.Schema.Type<typeof PerformanceTargetAttributeSchema>

export const PerformanceKpiAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String),
  data_type: Schema.optionalKey(Schema.Literal('PERFORMANCE_KPI')),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  performance_target_kpis: Schema.optionalKey(Schema.Array(PerformanceTargetSchema)),
})

export type PerformanceKpiAttribute = Schema.Schema.Type<typeof PerformanceKpiAttributeSchema>

export const SalaryAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['salary_123'] })),
  data_type: Schema.optionalKey(Schema.Literal('SALARY')),
  amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [12.2] })),
  currency_symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['$'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type SalaryAttribute = Schema.Schema.Type<typeof SalaryAttributeSchema>

export const CompensationAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ABCXXX'] })),
  data_type: Schema.optionalKey(Schema.Literal('COMPENSATION')),
  amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [12.2] })),
  currency_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
  currency_symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['$'] })),
  overtime_hours: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [12] })),
  bonus_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MAX'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
})

export type CompensationAttribute = Schema.Schema.Type<typeof CompensationAttributeSchema>

export const PublicReportItemsAttributesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Employee vacations at a specific point in time'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Shows vacations of all employees on a specific date'],
    }),
  ),
  author_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Robert'] }),
  ),
  author_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Sirano'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('point_in_time').annotate({ jsonSchemaExamples: ['point_in_time'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['up_to_date', 'updating', 'update_failed']).annotate({
      jsonSchemaExamples: ['created'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  data_refreshed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['office_id'] })),
        comparison: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eq'] })),
        value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
      }),
    ),
  ),
  period_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['fixed'] }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        employee_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
        ),
        attributes: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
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
})

export type PublicReportItemsAttributes = Schema.Schema.Type<
  typeof PublicReportItemsAttributesSchema
>

export const PublicTimeframeReportItemsAttributesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Employee vacations past month'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Shows vacations of all employees that were taken past month'],
    }),
  ),
  author_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Robert'] }),
  ),
  author_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Sirano'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('timeframe').annotate({ jsonSchemaExamples: ['timeframe'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['up_to_date', 'updating', 'update_failed']).annotate({
      jsonSchemaExamples: ['created'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  data_refreshed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['office_id'] })),
        comparison: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eq'] })),
        value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
      }),
    ),
  ),
  period_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['fixed'] }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        employee_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
        ),
        attributes: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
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
})

export type PublicTimeframeReportItemsAttributes = Schema.Schema.Type<
  typeof PublicTimeframeReportItemsAttributesSchema
>

export const DefaultHistoricalAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_name'] })),
  data_type: Schema.optionalKey(Schema.Literal('TEXT')),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Robert'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
  ),
})

export type DefaultHistoricalAttribute = Schema.Schema.Type<typeof DefaultHistoricalAttributeSchema>

export const EntityHistoricalAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['department'] })),
  entity_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
  data_type: Schema.optionalKey(Schema.Literal('ENTITY')),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['IT'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
  ),
})

export type EntityHistoricalAttribute = Schema.Schema.Type<typeof EntityHistoricalAttributeSchema>

export const DurationHistoricalAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['attendance_contractual_target_hours'] }),
  ),
  data_type: Schema.optionalKey(Schema.Literal('DURATION')),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
  ),
})

export type DurationHistoricalAttribute = Schema.Schema.Type<
  typeof DurationHistoricalAttributeSchema
>

export const CostCenterHistoricalAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cost_center'] })),
  data_type: Schema.optionalKey(Schema.Literal('COST_CENTER')),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  cost_centers: Schema.optionalKey(Schema.Array(CostCenterSchema)),
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
  ),
})

export type CostCenterHistoricalAttribute = Schema.Schema.Type<
  typeof CostCenterHistoricalAttributeSchema
>

export const SalaryHistoricalAttributeSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['salary_123'] })),
  data_type: Schema.optionalKey(Schema.Literal('SALARY')),
  amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [12.2] })),
  currency_symbol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['$'] })),
  employee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
  ),
})

export type SalaryHistoricalAttribute = Schema.Schema.Type<typeof SalaryHistoricalAttributeSchema>

export const PublicHistoricalReportItemsAttributesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Department changes in the past year'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Shows department changes of all employees over the past year'],
    }),
  ),
  author_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Robert'] }),
  ),
  author_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report author', jsonSchemaExamples: ['Sirano'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('historical_data').annotate({ jsonSchemaExamples: ['historical_data'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['up_to_date', 'updating', 'update_failed']).annotate({
      jsonSchemaExamples: ['created'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-01-01'] }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-09-30'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  data_refreshed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-04-10T17:32:28Z'] }),
  ),
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        column: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['office_id'] })),
        comparison: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eq'] })),
        value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1] })),
      }),
    ),
  ),
  period_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['fixed'] }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        employee_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [17] }),
        ),
        historical_attributes: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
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
})

export type PublicHistoricalReportItemsAttributes = Schema.Schema.Type<
  typeof PublicHistoricalReportItemsAttributesSchema
>

export const PublicReportItemsDataSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Report'] })),
  attributes: Schema.optionalKey(
    Schema.Union([
      PublicReportItemsAttributesSchema,
      PublicTimeframeReportItemsAttributesSchema,
      PublicHistoricalReportItemsAttributesSchema,
    ]),
  ),
})

export type PublicReportItemsData = Schema.Schema.Type<typeof PublicReportItemsDataSchema>

export const PublicReportResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(PublicReportMetaDataSchema),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
  ),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Array(PublicReportItemsDataSchema)),
})

export type PublicReportResponse = Schema.Schema.Type<typeof PublicReportResponseSchema>

export const PublicColumnAttributesSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_name'] })),
  human_readable: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['First Name'] }),
  ),
  data_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] })),
})

export type PublicColumnAttributes = Schema.Schema.Type<typeof PublicColumnAttributesSchema>

export const PublicColumnDataSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Column'] })),
  attributes: Schema.optionalKey(Schema.Array(PublicColumnAttributesSchema)),
})

export type PublicColumnData = Schema.Schema.Type<typeof PublicColumnDataSchema>

export const PublicListColumnsResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  metadata: Schema.optionalKey(PublicReportMetaDataSchema),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(PublicColumnDataSchema),
})

export type PublicListColumnsResponse = Schema.Schema.Type<typeof PublicListColumnsResponseSchema>

export const PerformanceKpiSchema = Schema.Struct({
  performance_kpi_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['kpi_123'] }),
  ),
  performance_kpi_value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [14] })),
})

export type PerformanceKpi = Schema.Schema.Type<typeof PerformanceKpiSchema>

export const PerformanceTargetKpiSchema = Schema.Struct({
  performance_target_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['id_123'] }),
  ),
  performance_kpis: Schema.optionalKey(Schema.Array(PerformanceKpiSchema)),
})

export type PerformanceTargetKpi = Schema.Schema.Type<typeof PerformanceTargetKpiSchema>

export const ErrorMetaSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ID'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Report ID not found'] }),
  ),
})

export type ErrorMeta = Schema.Schema.Type<typeof ErrorMetaSchema>

export const ErrorDetailsSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Not Found'] })),
  details: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Report not found'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['search'] })),
  _meta: Schema.optionalKey(Schema.Array(ErrorMetaSchema)),
})

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const CustomReportsErrorResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [500] }),
  ),
  trace_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ABCXXX'] })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-01-01T00:00:00Z'] }),
  ),
  errors: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
})

export type CustomReportsErrorResponse = Schema.Schema.Type<typeof CustomReportsErrorResponseSchema>

export const PublicAPIExceptionSchema = Schema.Array(CustomReportsErrorResponseSchema)

export type PublicAPIException = Schema.Schema.Type<typeof PublicAPIExceptionSchema>

export const XPersonioPartnerIDParamsSchema = Schema.String
export const XPersonioAppIDParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeesResponseSchema),
})

export const postCompanyEmployeesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'employee[email]': Schema.String.annotate({ description: 'Employee email' }),
      'employee[first_name]': Schema.String.annotate({ description: 'Employee first name' }),
      'employee[last_name]': Schema.String.annotate({ description: 'Employee last name' }),
      'employee[preferred_name]': Schema.optionalKey(
        Schema.String.annotate({ description: 'Employee preferred name' }),
      ),
      'employee[gender]': Schema.optionalKey(
        Schema.Literals(['male', 'female', 'diverse']).annotate({ description: 'Employee gender' }),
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
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(EmployeeCreatedResponseSchema),
})

export const getCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeResponseSchema),
})

export const patchCompanyEmployeesEmployeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
        Schema.Literals(['male', 'female', 'diverse']).annotate({ description: 'Employee gender' }),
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      employee: Schema.optionalKey(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
          last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dou'] })),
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
  response: Schema.toStandardSchemaV1(EmployeeUpdatedResponseSchema),
})

export const getCompanyEmployeesEmployeeIdAbsencesBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmployeeAbsenceBalanceSchema),
})

export const getCompanyEmployeesCustomAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCompanyEmployeesAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCompanyEmployeesEmployeeIdProfilePictureWidthHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCompanyAttendancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttendancePeriodsResponseSchema),
})

export const postCompanyAttendancesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
      'attendances[][start_time]': Schema.String.check(Schema.isPattern(/^\d\d:\d\d$/)).annotate({
        description: 'Start time. Format: hh:mm',
        jsonSchemaExamples: ['08:00'],
      }),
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
  json: Schema.toStandardSchemaV1(AttendanceCreateRequestSchema),
  response: Schema.toStandardSchemaV1(NewAttendancePeriodResponseSchema),
})

export const deleteCompanyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedAttendanceResponseSchema),
})

export const patchCompanyAttendancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AttendanceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UpdatedAttendanceResponseSchema),
})

export const getCompanyAttendancesProjectsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(Schema.Array(ProjectSchema)),
    }),
  ),
})

export const postCompanyAttendancesProjectsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ jsonSchemaExamples: ['A project name'] }),
      active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        jsonSchemaExamples: [true],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(ProjectSchema),
    }),
  ),
})

export const deleteCompanyAttendancesProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const patchCompanyAttendancesProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A project name'] })),
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Marks the availability of the project',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(ProjectSchema),
    }),
  ),
})

export const getCompanyTimeOffTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(Schema.Array(TimeOffTypeResourceSchema)),
    }),
  ),
})

export const getCompanyTimeOffsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AbsencePeriodsResponseSchema),
})

export const postCompanyTimeOffsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(AbsencePeriodResponseSchema) }),
  ),
})

export const getCompanyTimeOffsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AbsencePeriodResponseSchema),
})

export const deleteCompanyTimeOffsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedAbsenceResponseSchema),
})

export const getCompanyAbsencePeriodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HourlyAbsencePeriodsResponseSchema),
})

export const postCompanyAbsencePeriodsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(HourlyAbsencePeriodResponseSchema) }),
  ),
})

export const deleteCompanyAbsencePeriodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedAbsenceResponseSchema),
})

export const getCompanyDocumentCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentCategoriesResponseSchema),
})

export const postCompanyDocumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DocumentUploadSuccessResponseSchema),
})

export const getCompanyCustomReportsReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      report_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicListReportsResponseSchema),
})

export const getCompanyCustomReportsReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicReportResponseSchema),
})

export const getCompanyCustomReportsColumnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      columns: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-personio-partner-id': Schema.optionalKey(Schema.String),
      'x-personio-app-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicListColumnsResponseSchema),
})
