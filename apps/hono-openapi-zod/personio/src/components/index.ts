import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResponseSchema = z
  .object({ success: z.boolean(), data: z.object({}) })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const DocumentUploadRequestSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'Title of the document. Maximum length is 255 characters.' }),
    comment: z
      .string()
      .meta({ description: 'Optional comment that can be added to the uploaded document.' })
      .exactOptional(),
    employee_id: z.int().meta({ description: 'Employee identifier' }),
    category_id: z.int().meta({ description: 'Document Category identifier' }),
    date: z.iso
      .date()
      .meta({
        description:
          'Optional date can be added to the uploaded document. Must follow the format: Y-m-d',
      })
      .exactOptional(),
    file: z
      .file()
      .meta({
        description:
          'The document that shall be uploaded to an employees profile. Maximum file size is 30MB.',
      }),
  })
  .meta({ ref: 'DocumentUploadRequest' })

export type DocumentUploadRequest = z.infer<typeof DocumentUploadRequestSchema>

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        message: z
          .string()
          .meta({ examples: ['No query results for model [DocumentCategory] 1'] })
          .exactOptional(),
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentUploadFailedWithBadDocumentCategoryResponse' })

export type DocumentUploadFailedWithBadDocumentCategoryResponse = z.infer<
  typeof DocumentUploadFailedWithBadDocumentCategoryResponseSchema
>

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        message: z
          .string()
          .meta({ examples: ['The given data was invalid.'] })
          .exactOptional(),
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        error_data: z
          .object({
            file: z
              .array(
                z
                  .string()
                  .meta({
                    examples: [
                      'The file must be a file of type: pdf, docx, doc, jpg, zip, png, txt, jpeg, odt, xlsx, rtf, htm, xls, p7s, pptx, pages, rar, ppt, gif, tif, html, msg, asc, tiff, wps, bmp, 7z, csv, ics, vcf, dotx, numbers, eps, gz, ods, otf, odp, odg, rtfd, txz, webarchive, xml, xps, md, fax.',
                    ],
                  }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentUploadFailedWithUnsupportedFileTypeResponse' })

export type DocumentUploadFailedWithUnsupportedFileTypeResponse = z.infer<
  typeof DocumentUploadFailedWithUnsupportedFileTypeResponseSchema
>

export const DocumentEmployeeResponseObjectSchema = z
  .object({
    id: z
      .object({
        label: z
          .string()
          .meta({ examples: ['ID'] })
          .exactOptional(),
        value: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['standard'] })
          .exactOptional(),
        universal_id: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      })
      .exactOptional(),
    first_name: z
      .object({
        label: z
          .string()
          .meta({ examples: ['First name'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['Michael'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['standard'] })
          .exactOptional(),
        universal_id: z
          .string()
          .meta({ examples: ['first_name'] })
          .exactOptional(),
      })
      .exactOptional(),
    last_name: z
      .object({
        label: z
          .string()
          .meta({ examples: ['Last name'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['Dou'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['standard'] })
          .exactOptional(),
        universal_id: z
          .string()
          .meta({ examples: ['last_name'] })
          .exactOptional(),
      })
      .exactOptional(),
    email: z
      .object({
        label: z
          .string()
          .meta({ examples: ['Email'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['michaeldou@demo.de'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['standard'] })
          .exactOptional(),
        universal_id: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentEmployeeResponseObject' })

export type DocumentEmployeeResponseObject = z.infer<typeof DocumentEmployeeResponseObjectSchema>

export const DocumentCategorySchema = z
  .object({
    id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['DocumentCategory'] })
      .exactOptional(),
    attributes: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Certificates of employment'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentCategory' })

export type DocumentCategory = z.infer<typeof DocumentCategorySchema>

export const DocumentUploadSuccessResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        id: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['Document'] })
          .exactOptional(),
        attributes: z
          .object({
            title: z
              .string()
              .meta({ examples: ['Document Title'] })
              .exactOptional(),
            date: z
              .string()
              .meta({ examples: ['2022-01-01'] })
              .exactOptional(),
            comment: z
              .string()
              .meta({ examples: ['Optional Test Comment'] })
              .exactOptional(),
            employee: DocumentEmployeeResponseObjectSchema.exactOptional(),
            category_id: DocumentCategorySchema.exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentUploadSuccessResponse' })

export type DocumentUploadSuccessResponse = z.infer<typeof DocumentUploadSuccessResponseSchema>

export const DocumentCategoriesResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z.array(DocumentCategorySchema).exactOptional(),
  })
  .meta({ ref: 'DocumentCategoriesResponse' })

export type DocumentCategoriesResponse = z.infer<typeof DocumentCategoriesResponseSchema>

export const DeletedAbsenceResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    data: z
      .object({
        message: z
          .any()
          .meta({ examples: ['The absence period was deleted.'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeletedAbsenceResponse' })

export type DeletedAbsenceResponse = z.infer<typeof DeletedAbsenceResponseSchema>

export const DeletedAttendanceResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    data: z
      .object({
        message: z
          .any()
          .meta({ examples: ['The attendance period was deleted'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeletedAttendanceResponse' })

export type DeletedAttendanceResponse = z.infer<typeof DeletedAttendanceResponseSchema>

export const UpdatedAttendanceResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    data: z
      .object({
        message: z
          .any()
          .meta({ examples: ['The attendance period was updated.'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdatedAttendanceResponse' })

export type UpdatedAttendanceResponse = z.infer<typeof UpdatedAttendanceResponseSchema>

export const ErrorResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['Something went wrong'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ErrorCreateAbsenceResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['The given data failed to pass validation.'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorCreateAbsenceResponse' })

export type ErrorCreateAbsenceResponse = z.infer<typeof ErrorCreateAbsenceResponseSchema>

export const ErrorAbsenceResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [404] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['The absence period was not found.'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorAbsenceResponse' })

export type ErrorAbsenceResponse = z.infer<typeof ErrorAbsenceResponseSchema>

export const ErrorInsertingAbsenceResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['Error when trying to insert absence period'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorInsertingAbsenceResponse' })

export type ErrorInsertingAbsenceResponse = z.infer<typeof ErrorInsertingAbsenceResponseSchema>

export const AttendanceCreateUpdate400ErrorResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Error when trying to insert Attendances periods rows'] })
          .exactOptional(),
        detailed_message: z
          .array(
            z.object({
              success: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              error_msg: z
                .string()
                .meta({ examples: ['Existing overlapping attendances periods'] })
                .exactOptional(),
              id: z
                .int()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              employee: z
                .int()
                .meta({ examples: [1234] })
                .exactOptional(),
              date: z
                .string()
                .meta({ examples: ['2017-01-01'] })
                .exactOptional(),
              start_time: z
                .string()
                .meta({ examples: ['09:00'] })
                .exactOptional(),
              end_time: z
                .string()
                .meta({ examples: ['18:00'] })
                .exactOptional(),
              break: z
                .int()
                .meta({ examples: [60] })
                .exactOptional(),
              comment: z
                .string()
                .meta({ examples: ['Optional Test Comment'] })
                .exactOptional(),
              project_id: z
                .int()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttendanceCreateUpdate400ErrorResponse' })

export type AttendanceCreateUpdate400ErrorResponse = z.infer<
  typeof AttendanceCreateUpdate400ErrorResponseSchema
>

export const AttendanceDelete400ErrorResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['Bad Request'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttendanceDelete400ErrorResponse' })

export type AttendanceDelete400ErrorResponse = z.infer<
  typeof AttendanceDelete400ErrorResponseSchema
>

export const Attendance404ErrorResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [404] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['The attendance period was not found.'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Attendance404ErrorResponse' })

export type Attendance404ErrorResponse = z.infer<typeof Attendance404ErrorResponseSchema>

export const Employee404ErrorResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        message: z
          .any()
          .meta({ examples: ['Es ist ein Problem aufgetreten'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Employee404ErrorResponse' })

export type Employee404ErrorResponse = z.infer<typeof Employee404ErrorResponseSchema>

export const EmployeeCreatedResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    data: z
      .object({
        id: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['success'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmployeeCreatedResponse' })

export type EmployeeCreatedResponse = z.infer<typeof EmployeeCreatedResponseSchema>

export const EmployeeCreationErrorResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    error: z
      .object({
        code: z
          .number()
          .meta({ examples: [422] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Supervisor with ID 1 not found'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmployeeCreationErrorResponse' })

export type EmployeeCreationErrorResponse = z.infer<typeof EmployeeCreationErrorResponseSchema>

export const EmployeeUpdatedResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        id: z
          .number()
          .meta({ examples: [12345] })
          .exactOptional(),
      })
      .exactOptional(),
    meta: z.array(z.string()).default([]).exactOptional(),
  })
  .meta({ ref: 'EmployeeUpdatedResponse' })

export type EmployeeUpdatedResponse = z.infer<typeof EmployeeUpdatedResponseSchema>

export const EmployeeUpdateErrorResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    error: z
      .object({
        code: z
          .number()
          .meta({ examples: [422] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Supervisor with ID 1 not found'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmployeeUpdateErrorResponse' })

export type EmployeeUpdateErrorResponse = z.infer<typeof EmployeeUpdateErrorResponseSchema>

export const TypeEnumSchema = z
  .enum(['standard', 'date', 'integer', 'decimal', 'list', 'link', 'tags', 'multiline'])
  .meta({ examples: ['standard'] })
  .meta({ ref: 'TypeEnum' })

export type TypeEnum = z.infer<typeof TypeEnumSchema>

export const OfficeSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['Workplace'] })
      .exactOptional(),
    value: z
      .object({
        type: z
          .string()
          .meta({ examples: ['Office'] })
          .exactOptional(),
        attributes: z
          .object({
            name: z
              .any()
              .meta({ examples: ['Munich'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['office'] })
      .exactOptional(),
  })
  .meta({ ref: 'Office' })

export type Office = z.infer<typeof OfficeSchema>

export const DepartmentSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['Department'] })
      .exactOptional(),
    value: z
      .object({
        type: z
          .string()
          .meta({ examples: ['Department'] })
          .exactOptional(),
        attributes: z
          .object({
            id: z.int().meta({ examples: [1] }),
            name: z.string().meta({ examples: ['Marketing'] }),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['department'] })
      .exactOptional(),
  })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const CostCentersSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['Cost center'] })
      .exactOptional(),
    value: z
      .array(
        z.object({
          type: z
            .any()
            .meta({ examples: ['CostCenter'] })
            .exactOptional(),
          attributes: z
            .object({
              name: z
                .any()
                .meta({ examples: ['Cost Center One'] })
                .exactOptional(),
              id: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              percentage: z
                .number()
                .meta({ examples: [50] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['cost_center'] })
      .exactOptional(),
  })
  .meta({ ref: 'CostCenters' })

export type CostCenters = z.infer<typeof CostCentersSchema>

export const HolidayCalendarSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['Holiday Calendar'] })
      .exactOptional(),
    value: z
      .object({
        type: z
          .any()
          .meta({ examples: ['HolidayCalendar'] })
          .exactOptional(),
        attributes: z
          .object({
            id: z
              .number()
              .meta({ examples: [1] })
              .exactOptional(),
            name: z
              .any()
              .meta({ examples: ['DE (Hamburg) Feiertage'] })
              .exactOptional(),
            country: z
              .any()
              .meta({ examples: ['DE'] })
              .exactOptional(),
            state: z
              .any()
              .meta({ examples: ['Hamburg'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['holiday_calendar'] })
      .exactOptional(),
  })
  .meta({ ref: 'HolidayCalendar' })

export type HolidayCalendar = z.infer<typeof HolidayCalendarSchema>

export const WorkScheduleSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['WorkSchedule'] })
      .exactOptional(),
    value: z
      .object({
        type: z
          .any()
          .meta({ examples: ['WorkSchedule'] })
          .exactOptional(),
        attributes: z
          .object({
            id: z
              .number()
              .meta({ examples: [1] })
              .exactOptional(),
            name: z
              .any()
              .meta({ examples: ['Standard Hours'] })
              .exactOptional(),
            monday: z
              .any()
              .meta({ examples: ['08:30'] })
              .exactOptional(),
            tuesday: z
              .any()
              .meta({ examples: ['08:30'] })
              .exactOptional(),
            wednesday: z
              .any()
              .meta({ examples: ['08:30'] })
              .exactOptional(),
            thursday: z
              .any()
              .meta({ examples: ['08:30'] })
              .exactOptional(),
            friday: z
              .any()
              .meta({ examples: ['08:30'] })
              .exactOptional(),
            saturday: z
              .any()
              .meta({ examples: ['00:00'] })
              .exactOptional(),
            sunday: z
              .any()
              .meta({ examples: ['00:00'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['work_schedule'] })
      .exactOptional(),
  })
  .meta({ ref: 'WorkSchedule' })

export type WorkSchedule = z.infer<typeof WorkScheduleSchema>

export const TeamSchema = z
  .object({
    label: z
      .any()
      .meta({ examples: ['Team'] })
      .exactOptional(),
    value: z
      .object({
        type: z
          .string()
          .meta({ examples: ['Team'] })
          .exactOptional(),
        attributes: z
          .object({
            name: z
              .any()
              .meta({ examples: ['Management'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    universal_id: z
      .any()
      .meta({ examples: ['team'] })
      .exactOptional(),
  })
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const AbsenceEntitlementSchema = z
  .object({
    label: z.any().meta({ examples: ['Absence entitlement'] }),
    value: z.array(
      z.object({
        type: z.literal('TimeOffType').exactOptional(),
        attributes: z
          .object({
            id: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            name: z
              .any()
              .meta({ examples: ['Paid Vacation'] })
              .exactOptional(),
            entitlement: z
              .any()
              .meta({ examples: [30] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'AbsenceEntitlement' })

export type AbsenceEntitlement = z.infer<typeof AbsenceEntitlementSchema>

export const ShortEmployeeSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Employee'] })
      .exactOptional(),
    attributes: z
      .object({
        id: z
          .object({
            label: z
              .any()
              .meta({ examples: [1] })
              .exactOptional(),
            value: z
              .any()
              .meta({ examples: ['id'] })
              .exactOptional(),
            type: TypeEnumSchema.exactOptional(),
            universal_id: z
              .any()
              .meta({ examples: ['id'] })
              .exactOptional(),
          })
          .exactOptional(),
        first_name: z
          .object({
            label: z
              .any()
              .meta({ examples: ['First Name'] })
              .exactOptional(),
            value: z
              .any()
              .meta({ examples: ['Michael'] })
              .exactOptional(),
            type: TypeEnumSchema.exactOptional(),
            universal_id: z
              .any()
              .meta({ examples: ['first_name'] })
              .exactOptional(),
          })
          .exactOptional(),
        last_name: z
          .object({
            label: z
              .any()
              .meta({ examples: ['Last Name'] })
              .exactOptional(),
            value: z
              .any()
              .meta({ examples: ['Dou'] })
              .exactOptional(),
            type: TypeEnumSchema.exactOptional(),
            universal_id: z
              .any()
              .meta({ examples: ['last_name'] })
              .exactOptional(),
          })
          .exactOptional(),
        email: z
          .object({
            label: z
              .any()
              .meta({ examples: ['Email'] })
              .exactOptional(),
            value: z
              .any()
              .meta({ examples: ['michael.dou@personio.de'] })
              .exactOptional(),
            type: TypeEnumSchema.exactOptional(),
            universal_id: z
              .any()
              .meta({ examples: ['email'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShortEmployee' })

export type ShortEmployee = z.infer<typeof ShortEmployeeSchema>

export const SupervisorSchema = z
  .object({
    label: z
      .string()
      .meta({ examples: ['Supervisor'] })
      .exactOptional(),
    value: ShortEmployeeSchema.exactOptional(),
  })
  .meta({ ref: 'Supervisor' })

export type Supervisor = z.infer<typeof SupervisorSchema>

export const EmployeeSchema = z
  .object({
    id: z
      .object({
        label: z
          .any()
          .meta({ examples: ['ID'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [1] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['id'] })
          .exactOptional(),
      })
      .exactOptional(),
    first_name: z
      .object({
        label: z
          .any()
          .meta({ examples: ['First name'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['Michael'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['first_name'] })
          .exactOptional(),
      })
      .exactOptional(),
    last_name: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Last name'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['Dou'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['last_name'] })
          .exactOptional(),
      })
      .exactOptional(),
    preferred_name: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Name (preferred)'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['Michael Dou'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['preferred_name'] })
          .exactOptional(),
      })
      .exactOptional(),
    email: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Email'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['michael.dou@personio.de'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['email'] })
          .exactOptional(),
      })
      .exactOptional(),
    gender: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Gender'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['male'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['gender'] })
          .exactOptional(),
      })
      .exactOptional(),
    status: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Status'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['active'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['status'] })
          .exactOptional(),
      })
      .exactOptional(),
    position: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Position'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['Online Marketing Specialist'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['position'] })
          .exactOptional(),
      })
      .exactOptional(),
    supervisor: SupervisorSchema.exactOptional(),
    employment_type: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Employment type'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['internal'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['employment_type'] })
          .exactOptional(),
      })
      .exactOptional(),
    weekly_working_hours: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Weekly hours'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [40] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['weekly_working_hours'] })
          .exactOptional(),
      })
      .exactOptional(),
    hire_date: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Hire date'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2012-02-01T00:00:00+0100'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['hire_date'] })
          .exactOptional(),
      })
      .exactOptional(),
    contract_end_date: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Contact end date'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2020-02-01T00:00:00+0100'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['contract_end_date'] })
          .exactOptional(),
      })
      .exactOptional(),
    termination_date: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Termonation date'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2020-02-01T00:00:00+0100'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['termination_date'] })
          .exactOptional(),
      })
      .exactOptional(),
    termination_type: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Termonation type'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [null] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['termination_type'] })
          .exactOptional(),
      })
      .exactOptional(),
    termination_reason: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Termonation reason'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [null] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['termination_reason'] })
          .exactOptional(),
      })
      .exactOptional(),
    probation_period_end: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Probation period end'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2020-02-01T00:00:00+0100'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['probation_period_end'] })
          .exactOptional(),
      })
      .exactOptional(),
    created_at: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Created at'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2018-02-01T00:00:00+0100'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      })
      .exactOptional(),
    last_modified_at: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Last modified'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['2020-11-18T17:33:55+01:00'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['last_modified_at'] })
          .exactOptional(),
      })
      .exactOptional(),
    subcompany: OfficeSchema.exactOptional(),
    office: OfficeSchema.exactOptional(),
    department: DepartmentSchema.exactOptional(),
    cost_centers: CostCentersSchema.exactOptional(),
    holiday_calendar: HolidayCalendarSchema.exactOptional(),
    work_schedule: WorkScheduleSchema.exactOptional(),
    absence_entitlement: AbsenceEntitlementSchema.exactOptional(),
    team: TeamSchema.exactOptional(),
    fix_salary: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Fix salary'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [4000] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['fix_salary'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
      })
      .exactOptional(),
    fix_salary_interval: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Salary interval'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['fix_salary_interval'] })
          .exactOptional(),
      })
      .exactOptional(),
    hourly_salary: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Hourly salary'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [0] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['hourly_salary'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
      })
      .exactOptional(),
    last_working_day: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Last day of work'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: [null] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['last_working_day'] })
          .exactOptional(),
      })
      .exactOptional(),
    profile_picture: z
      .object({
        label: z
          .any()
          .meta({ examples: ['Profile Picture'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['http://api.dev.personio.de/v1/company/employees/1/profile-picture'] })
          .exactOptional(),
        type: TypeEnumSchema.exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['profile_picture'] })
          .exactOptional(),
      })
      .exactOptional(),
    dynamic_21827: z
      .object({
        label: z
          .any()
          .meta({ examples: ['IBAN'] })
          .exactOptional(),
        value: z
          .any()
          .meta({ examples: ['DE98 8989 9898 0000 8989 00'] })
          .exactOptional(),
        type: TypeEnumSchema.meta({ description: 'The type of the field.' }).exactOptional(),
        universal_id: z
          .any()
          .meta({ examples: ['iban'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Employee' })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeesResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      metadata: z
        .object({
          total_elements: z
            .int()
            .meta({ description: 'The total number of items matching the query filters.' }),
          total_pages: z
            .int()
            .meta({
              description:
                'The total number of pages distributing sets of items matching the query filters.',
            }),
          current_page: z
            .int()
            .meta({
              description:
                'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
            }),
        })
        .exactOptional(),
      offset: z.int().exactOptional(),
      limit: z.int().exactOptional(),
      data: z
        .array(
          z.object({
            type: z
              .any()
              .meta({ examples: ['Employee'] })
              .exactOptional(),
            attributes: EmployeeSchema.exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'EmployeesResponse' })

export type EmployeesResponse = z.infer<typeof EmployeesResponseSchema>

export const EmployeeResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      data: z
        .object({
          type: z
            .any()
            .meta({ examples: ['Employee'] })
            .exactOptional(),
          attributes: EmployeeSchema.exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'EmployeeResponse' })

export type EmployeeResponse = z.infer<typeof EmployeeResponseSchema>

export const EmployeeAbsenceBalanceSchema = z
  .object({
    success: z.boolean().exactOptional(),
    data: z
      .array(
        z.object({
          id: z
            .int()
            .meta({ examples: [1234] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Paid Vacation'] })
            .exactOptional(),
          category: z
            .string()
            .meta({ examples: ['custom_absence'] })
            .exactOptional(),
          balance: z
            .number()
            .meta({
              description:
                'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
              examples: [10.5],
            })
            .exactOptional(),
          available_balance: z
            .number()
            .meta({
              description:
                'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
              examples: [8.5],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'EmployeeAbsenceBalance' })

export type EmployeeAbsenceBalance = z.infer<typeof EmployeeAbsenceBalanceSchema>

export const ProjectSchema = z
  .object({
    id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Project'] })
      .exactOptional(),
    attributes: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Project name'] })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description: 'Marks the availability of the project. The default value is false.',
            examples: [true],
          })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2022-02-01T12:00:00+0100'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2022-02-01T12:00:00+0100'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const AttendanceProjectSchema = z
  .object({
    id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Project'] })
      .exactOptional(),
    attributes: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Project name'] })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              "Marks the availability of the project. When a new project is created, it's set by default to false.",
            examples: [true],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttendanceProject' })

export type AttendanceProject = z.infer<typeof AttendanceProjectSchema>

export const AttendanceSchema = z
  .object({
    employee: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    date: z.iso.date().exactOptional(),
    start_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .meta({ examples: ['08:00'] })
      .exactOptional(),
    end_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .nullable()
      .meta({ examples: ['17:00'] })
      .exactOptional(),
    break: z
      .int()
      .meta({ examples: [60] })
      .exactOptional(),
    comment: z
      .string()
      .meta({ examples: ['I was productive as hell'] })
      .exactOptional(),
    is_holiday: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    is_on_time_off: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    status: z.enum(['confirmed', 'pending', 'rejected']).exactOptional(),
    project: z
      .object({
        id: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['Project'] })
          .exactOptional(),
        attributes: z
          .object({
            name: z
              .string()
              .meta({ examples: ['A project name'] })
              .exactOptional(),
            active: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'Attendance' })

export type Attendance = z.infer<typeof AttendanceSchema>

export const AttendanceCreateRequestSchema = z
  .object({
    attendances: z
      .array(
        z.object({
          employee: z
            .int()
            .min(1)
            .meta({ examples: [1] }),
          date: z.iso.date(),
          start_time: z
            .string()
            .regex(/^\d\d:\d\d$/)
            .meta({ description: 'Format: hh:mm', examples: ['08:00'] }),
          end_time: z
            .string()
            .regex(/^\d\d:\d\d$/)
            .nullable()
            .meta({ description: 'Format: hh:mm', examples: ['17:00'] })
            .exactOptional(),
          break: z
            .int()
            .min(0)
            .meta({ examples: [60] }),
          comment: z
            .string()
            .nullable()
            .meta({ examples: ['I was productive as hell'] })
            .exactOptional(),
          project_id: z
            .int()
            .nullable()
            .meta({ examples: [5] })
            .exactOptional(),
        }),
      )
      .min(1)
      .exactOptional(),
    skip_approval: z
      .boolean()
      .meta({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttendanceCreateRequest' })

export type AttendanceCreateRequest = z.infer<typeof AttendanceCreateRequestSchema>

export const AttendanceUpdateRequestSchema = z
  .object({
    date: z.iso.date().exactOptional(),
    start_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .meta({ description: 'Format: hh:mm', examples: ['08:00'] })
      .exactOptional(),
    end_time: z
      .string()
      .regex(/^\d\d:\d\d$/)
      .nullable()
      .meta({ description: 'Format: hh:mm', examples: ['17:00'] })
      .exactOptional(),
    break: z
      .int()
      .min(0)
      .meta({ examples: [60] })
      .exactOptional(),
    comment: z
      .string()
      .nullable()
      .meta({ examples: ['I was productive as hell'] })
      .exactOptional(),
    project_id: z
      .int()
      .nullable()
      .meta({ examples: [5] })
      .exactOptional(),
    skip_approval: z
      .boolean()
      .meta({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttendanceUpdateRequest' })

export type AttendanceUpdateRequest = z.infer<typeof AttendanceUpdateRequestSchema>

export const AttendancePeriodsResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      metadata: z
        .object({
          total_elements: z
            .int()
            .meta({ description: 'The total number of items matching the query filters.' }),
          total_pages: z
            .int()
            .meta({
              description:
                'The total number of pages distributing sets of items matching the query filters.',
            }),
          current_page: z
            .int()
            .meta({
              description:
                'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
            }),
        })
        .exactOptional(),
      offset: z.int().exactOptional(),
      limit: z.int().exactOptional(),
      data: z
        .array(
          z.object({
            id: z.int().meta({ examples: [1] }),
            type: z.any().meta({ examples: ['AttendancePeriod'] }),
            attributes: AttendanceSchema,
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AttendancePeriodsResponse' })

export type AttendancePeriodsResponse = z.infer<typeof AttendancePeriodsResponseSchema>

export const NewAttendancePeriodParametersRequestSchema = z
  .object({
    'attendances[][employee]': z.int().meta({ description: 'Employee identifier' }),
    'attendances[][date]': z.iso
      .date()
      .meta({ description: 'Attendance date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
    'attendances[][start_time]': z
      .string()
      .regex(/^\d\d:\d\d$/)
      .meta({ description: 'Start time. Format: hh:mm', examples: ['08:00'] }),
    'attendances[][end_time]': z
      .string()
      .regex(/^\d\d:\d\d$/)
      .nullable()
      .meta({ description: 'End time. Format: hh:mm', examples: ['12:00'] })
      .exactOptional(),
    'attendances[]break': z.int32().min(0).meta({ description: 'Break in minutes' }),
    'attendances[][comment]': z
      .string()
      .nullable()
      .meta({ description: 'Optional comment' })
      .exactOptional(),
    skip_approval: z
      .boolean()
      .meta({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      })
      .exactOptional(),
    project_id: z
      .int32()
      .nullable()
      .meta({ description: 'The ID of the project', examples: [5] })
      .exactOptional(),
  })
  .meta({ ref: 'NewAttendancePeriodParametersRequest' })

export type NewAttendancePeriodParametersRequest = z.infer<
  typeof NewAttendancePeriodParametersRequestSchema
>

export const NewAttendancePeriodResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      data: z
        .object({
          id: z.array(z.int().meta({ examples: [1] })).exactOptional(),
          message: z
            .any()
            .meta({ examples: ['Success'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'NewAttendancePeriodResponse' })

export type NewAttendancePeriodResponse = z.infer<typeof NewAttendancePeriodResponseSchema>

export const TimeOffTypeResourceSchema = z
  .object({
    type: z
      .literal('TimeOffType')
      .meta({ description: 'Time-off type resource name' })
      .exactOptional(),
    attributes: z
      .object({
        id: z
          .int()
          .meta({ description: 'identifier', examples: [1] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Paid vacation'] })
          .exactOptional(),
        category: z
          .enum([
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
          ])
          .nullable()
          .meta({ examples: ['offsite_work'] })
          .exactOptional(),
        unit: z
          .enum(['day', 'hour'])
          .meta({ examples: ['day'] })
          .exactOptional(),
        approval_required: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeOffTypeResource' })

export type TimeOffTypeResource = z.infer<typeof TimeOffTypeResourceSchema>

export const CreateTimeOffPeriodRequestSchema = z
  .object({
    employee_id: z.int().meta({ description: 'Employee identifier' }),
    time_off_type_id: z.int().meta({ description: 'Time-off type identifier' }),
    start_date: z.iso
      .date()
      .meta({ description: 'Absence start date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
    end_date: z.iso
      .date()
      .meta({ description: 'Absence end date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
    half_day_start: z
      .boolean()
      .meta({ description: 'Whether the start date is a half-day off.', examples: [false] }),
    half_day_end: z
      .boolean()
      .meta({ description: 'Whether the end date is a half-day off.', examples: [false] }),
    comment: z
      .string()
      .meta({ description: 'Optional comment', examples: ['Some Comment'] })
      .exactOptional(),
    skip_approval: z
      .boolean()
      .meta({
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateTimeOffPeriodRequest' })

export type CreateTimeOffPeriodRequest = z.infer<typeof CreateTimeOffPeriodRequestSchema>

export const CreateAbsencePeriodRequestSchema = z
  .object({
    employee_id: z.int().meta({ description: 'Employee identifier', examples: [10735] }),
    time_off_type_id: z.int().meta({ description: 'Time-off type identifier', examples: [10735] }),
    start_date: z.iso
      .date()
      .meta({ description: 'Absence start date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
    end_date: z.iso
      .date()
      .meta({ description: 'Absence end date. Format: yyyy-mm-dd', examples: ['2020-01-31'] }),
    start_time: z.iso
      .date()
      .meta({
        description:
          'Absence start time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        examples: ['03:00'],
      })
      .exactOptional(),
    end_time: z.iso
      .date()
      .meta({
        description:
          'Absence end time. Format: HH:mm (hours and minutes) and only required if the start_date and end_date are the same (partial-day absence)',
        examples: ['15:00'],
      })
      .exactOptional(),
    half_day_start: z
      .boolean()
      .meta({
        description:
          'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        examples: [false],
      })
      .exactOptional(),
    half_day_end: z
      .boolean()
      .meta({
        description:
          'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
        examples: [false],
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Optional comment', examples: ['Some Comment'] })
      .exactOptional(),
    skip_approval: z
      .boolean()
      .meta({
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateAbsencePeriodRequest' })

export type CreateAbsencePeriodRequest = z.infer<typeof CreateAbsencePeriodRequestSchema>

export const AbsenceSchema = z
  .object({
    id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['approved'] })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ examples: ['2017-12-27T00:00:00+0100'] })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ examples: ['2017-12-79T00:00:00+0100'] })
      .exactOptional(),
    days_count: z
      .number()
      .meta({ examples: [3] })
      .exactOptional(),
    half_day_start: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    half_day_end: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    time_off_type: z
      .object({
        type: z
          .string()
          .meta({ examples: ['TimeOffType'] })
          .exactOptional(),
        attributes: z
          .object({
            id: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Vacation'] })
              .exactOptional(),
            category: z
              .string()
              .meta({ examples: ['offsite_work'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    employee: ShortEmployeeSchema.exactOptional(),
    certificate: z
      .object({
        status: z
          .string()
          .meta({ examples: ['not-required'] })
          .exactOptional(),
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2017-01-17T10:32:18+0100'] })
      .exactOptional(),
    created_by: z
      .string()
      .meta({
        description:
          "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
        examples: ['API'],
      })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2017-01-17T10:32:18+0100'] })
      .exactOptional(),
  })
  .meta({ ref: 'Absence' })

export type Absence = z.infer<typeof AbsenceSchema>

export const AbsencePeriodsResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      metadata: z
        .object({
          total_elements: z
            .int()
            .meta({ description: 'The total number of items matching the query filters.' }),
          total_pages: z
            .int()
            .meta({
              description:
                'The total number of pages distributing sets of items matching the query filters.',
            }),
          current_page: z
            .int()
            .meta({
              description:
                'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
            }),
        })
        .exactOptional(),
      offset: z.int().exactOptional(),
      limit: z.int().exactOptional(),
      data: z
        .array(
          z.object({
            type: z.any().meta({ examples: ['TimeOffPeriod'] }),
            attributes: AbsenceSchema,
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AbsencePeriodsResponse' })

export type AbsencePeriodsResponse = z.infer<typeof AbsencePeriodsResponseSchema>

export const AbsenceTypeSchema = z
  .object({
    id: z.uuid().meta({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
    name: z
      .string()
      .meta({ examples: ['Absence Type Name'] })
      .exactOptional(),
    time_off_type_id: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'AbsenceType' })

export type AbsenceType = z.infer<typeof AbsenceTypeSchema>

export const AbsencePeriodBreakdownSchema = z
  .object({
    date: z.iso.date(),
    effective_duration: z
      .int()
      .meta({
        description: 'Number representing the value of duration in minutes.',
        examples: [60],
      }),
  })
  .meta({ ref: 'AbsencePeriodBreakdown' })

export type AbsencePeriodBreakdown = z.infer<typeof AbsencePeriodBreakdownSchema>

export const HourlyAbsenceSchema = z
  .object({
    id: z
      .uuid()
      .meta({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] })
      .exactOptional(),
    measurement_unit: z
      .string()
      .meta({ examples: ['hours'] })
      .exactOptional(),
    effective_duration: z
      .int()
      .meta({ description: 'Period effective duration in minutes', examples: [16] })
      .exactOptional(),
    employee: ShortEmployeeSchema.exactOptional(),
    absence_type: AbsenceTypeSchema.exactOptional(),
    certificate: z
      .object({
        status: z
          .string()
          .meta({ examples: ['not-required'] })
          .exactOptional(),
      })
      .exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    half_day_start: z.boolean().exactOptional(),
    half_day_end: z.boolean().exactOptional(),
    comment: z.string().exactOptional(),
    origin: z
      .string()
      .meta({ examples: ['web'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['approved'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ examples: ['Europe/Berlin'] })
      .exactOptional(),
    created_by: z
      .int()
      .meta({ description: 'ID of the employee who created the absence period.', examples: [1] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2017-01-17T10:32:18+0100'] })
      .exactOptional(),
    updated_at: z
      .string()
      .meta({ examples: ['2017-01-17T10:32:18+0100'] })
      .exactOptional(),
    approved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    breakdowns: z
      .array(AbsencePeriodBreakdownSchema)
      .meta({ description: 'Breakdowns of effective duration by day of absence.' })
      .exactOptional(),
  })
  .meta({ ref: 'HourlyAbsence' })

export type HourlyAbsence = z.infer<typeof HourlyAbsenceSchema>

export const HourlyAbsencePeriodsResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      metadata: z
        .object({
          total_elements: z
            .int()
            .meta({ description: 'The total number of items matching the query filters.' }),
          total_pages: z
            .int()
            .meta({
              description:
                'The total number of pages distributing sets of items matching the query filters.',
            }),
          current_page: z
            .int()
            .meta({
              description:
                'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
            }),
        })
        .exactOptional(),
      offset: z.int().exactOptional(),
      limit: z.int().exactOptional(),
      data: z
        .array(
          z.object({
            type: z.any().meta({ examples: ['AbsencePeriod'] }),
            attributes: HourlyAbsenceSchema,
          }),
        )
        .exactOptional(),
    }),
  )
  .meta({ ref: 'HourlyAbsencePeriodsResponse' })

export type HourlyAbsencePeriodsResponse = z.infer<typeof HourlyAbsencePeriodsResponseSchema>

export const HourlyAbsencePeriodResponseAttributesSchema = z
  .object({
    id: z.string().meta({ examples: ['9bba303f-0fbc-4514-9958-0befa21923fb'] }),
    measurement_unit: z
      .literal('minutes')
      .meta({ examples: ['minutes'] })
      .exactOptional(),
    effective_duration: z
      .int()
      .meta({ description: 'Period effective duration in minutes', examples: [60] }),
    employee: ShortEmployeeSchema,
    absence_type_id: AbsenceTypeSchema,
    certificate: z.object({
      status: z
        .string()
        .meta({ examples: ['not-required'] })
        .exactOptional(),
    }),
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    half_day_start: z.boolean(),
    half_day_end: z.boolean(),
    comment: z.string().exactOptional(),
    origin: z
      .enum(['web', 'api', 'mobile', 'slack', 'msteams'])
      .nullable()
      .meta({ examples: ['web'] }),
    status: z.string().meta({ examples: ['approved'] }),
    created_by: z
      .int()
      .meta({ description: 'ID of the employee who created the absence period.', examples: [1] }),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    approved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    breakdowns: z
      .array(AbsencePeriodBreakdownSchema)
      .meta({ description: 'Breakdowns of effective duration by day of absence.' }),
  })
  .meta({ ref: 'HourlyAbsencePeriodResponseAttributes' })

export type HourlyAbsencePeriodResponseAttributes = z.infer<
  typeof HourlyAbsencePeriodResponseAttributesSchema
>

export const AbsencePeriodResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      data: z
        .object({ type: z.any().meta({ examples: ['TimeOffPeriod'] }), attributes: AbsenceSchema })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'AbsencePeriodResponse' })

export type AbsencePeriodResponse = z.infer<typeof AbsencePeriodResponseSchema>

export const HourlyAbsencePeriodResponseSchema = z
  .intersection(
    ResponseSchema,
    z.object({
      data: z
        .object({
          type: z.any().meta({ examples: ['AbsencePeriod'] }),
          attributes: HourlyAbsenceSchema,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'HourlyAbsencePeriodResponse' })

export type HourlyAbsencePeriodResponse = z.infer<typeof HourlyAbsencePeriodResponseSchema>

export const PublicReportMetaDataSchema = z
  .object({
    total_elements: z.int().exactOptional(),
    current_page: z.int().exactOptional(),
    total_pages: z.int().exactOptional(),
  })
  .meta({ ref: 'PublicReportMetaData' })

export type PublicReportMetaData = z.infer<typeof PublicReportMetaDataSchema>

export const PublicReportAttributesSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Employee vacations past month'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Shows vacations of all employees that were taken past month'] })
      .exactOptional(),
    author_first_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Robert'] })
      .exactOptional(),
    author_last_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Sirano'] })
      .exactOptional(),
    type: z
      .enum(['point_in_time', 'historical_data', 'timeframe'])
      .meta({ examples: ['point_in_time'] })
      .exactOptional(),
    status: z
      .enum(['up_to_date', 'updating', 'update_failed'])
      .meta({ examples: ['up_to_date'] })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({ examples: ['2022-09-01'] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ examples: ['2022-09-30'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    data_refreshed_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    columns: z.array(z.string()).exactOptional(),
    filters: z
      .array(
        z.object({
          column: z
            .string()
            .meta({ examples: ['office_id'] })
            .exactOptional(),
          comparison: z
            .string()
            .meta({ examples: ['eq'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    period_type: z
      .enum([
        'fixed',
        'today',
        'last_day_of_this_month',
        'this_year',
        'last_month',
        'last_thirty_days',
        'this_month',
        'year_to_date',
      ])
      .meta({ examples: ['fixed'] })
      .exactOptional(),
  })
  .meta({ ref: 'PublicReportAttributes' })

export type PublicReportAttributes = z.infer<typeof PublicReportAttributesSchema>

export const PublicReportDataSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Report'] })
      .exactOptional(),
    attributes: PublicReportAttributesSchema.exactOptional(),
  })
  .meta({ ref: 'PublicReportData' })

export type PublicReportData = z.infer<typeof PublicReportDataSchema>

export const PublicListReportsResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    metadata: PublicReportMetaDataSchema.exactOptional(),
    offset: z.int().exactOptional(),
    limit: z.int().exactOptional(),
    data: z.array(PublicReportDataSchema).exactOptional(),
  })
  .meta({ ref: 'PublicListReportsResponse' })

export type PublicListReportsResponse = z.infer<typeof PublicListReportsResponseSchema>

export const DefaultAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['first_name'] })
      .exactOptional(),
    data_type: z.literal('TEXT').exactOptional(),
    value: z
      .string()
      .meta({ examples: ['Robert'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'DefaultAttribute' })

export type DefaultAttribute = z.infer<typeof DefaultAttributeSchema>

export const EntityAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['department'] })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({ examples: [1] })
      .exactOptional(),
    data_type: z.literal('ENTITY').exactOptional(),
    value: z
      .string()
      .meta({ examples: ['IT'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'EntityAttribute' })

export type EntityAttribute = z.infer<typeof EntityAttributeSchema>

export const DurationAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['attendance_contractual_target_hours'] })
      .exactOptional(),
    data_type: z.literal('DURATION').exactOptional(),
    duration: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'DurationAttribute' })

export type DurationAttribute = z.infer<typeof DurationAttributeSchema>

export const CostCenterSchema = z
  .object({
    cost_center_id: z
      .string()
      .meta({ examples: [1] })
      .exactOptional(),
    value: z
      .string()
      .meta({ examples: ['Test Center'] })
      .exactOptional(),
    weight: z
      .string()
      .meta({ examples: ['100%'] })
      .exactOptional(),
  })
  .meta({ ref: 'CostCenter' })

export type CostCenter = z.infer<typeof CostCenterSchema>

export const CostCenterAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['cost_center'] })
      .exactOptional(),
    data_type: z.literal('COST_CENTER').exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    cost_centers: z.array(CostCenterSchema).exactOptional(),
  })
  .meta({ ref: 'CostCenterAttribute' })

export type CostCenterAttribute = z.infer<typeof CostCenterAttributeSchema>

export const AbsenceOverviewAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['absence_123'] })
      .exactOptional(),
    data_type: z.literal('ABSENCE_OVERVIEW').exactOptional(),
    start_date: z.iso
      .date()
      .meta({ examples: ['2022-03-01'] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ examples: ['2022-03-03'] })
      .exactOptional(),
    duration_days: z
      .string()
      .meta({ examples: [2] })
      .exactOptional(),
    duration_hours: z
      .string()
      .meta({ examples: [5] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'AbsenceOverviewAttribute' })

export type AbsenceOverviewAttribute = z.infer<typeof AbsenceOverviewAttributeSchema>

export const AbsencePeriodAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['absence_123:periods'] })
      .exactOptional(),
    data_type: z.literal('ABSENCE_PERIOD').exactOptional(),
    start_date: z.iso
      .date()
      .meta({ examples: ['2022-03-01'] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ examples: ['2022-03-03'] })
      .exactOptional(),
    half_day_at_start: z.boolean().exactOptional(),
    half_day_at_end: z.boolean().exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'AbsencePeriodAttribute' })

export type AbsencePeriodAttribute = z.infer<typeof AbsencePeriodAttributeSchema>

export const PerformanceTargetSchema = z
  .object({
    performance_target_id: z
      .string()
      .meta({ examples: [1] })
      .exactOptional(),
    performance_target_value: z
      .string()
      .meta({ examples: [20] })
      .exactOptional(),
  })
  .meta({ ref: 'PerformanceTarget' })

export type PerformanceTarget = z.infer<typeof PerformanceTargetSchema>

export const PerformanceTargetAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['performance_target_name'] })
      .exactOptional(),
    data_type: z.literal('PERFORMANCE_TARGET').exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    performance_targets: z.array(PerformanceTargetSchema).exactOptional(),
  })
  .meta({ ref: 'PerformanceTargetAttribute' })

export type PerformanceTargetAttribute = z.infer<typeof PerformanceTargetAttributeSchema>

export const PerformanceKpiAttributeSchema = z
  .object({
    attribute_id: z.string().exactOptional(),
    data_type: z.literal('PERFORMANCE_KPI').exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    performance_target_kpis: z.array(PerformanceTargetSchema).exactOptional(),
  })
  .meta({ ref: 'PerformanceKpiAttribute' })

export type PerformanceKpiAttribute = z.infer<typeof PerformanceKpiAttributeSchema>

export const SalaryAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['salary_123'] })
      .exactOptional(),
    data_type: z.literal('SALARY').exactOptional(),
    amount: z
      .string()
      .meta({ examples: [12.2] })
      .exactOptional(),
    currency_symbol: z
      .string()
      .meta({ examples: ['$'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'SalaryAttribute' })

export type SalaryAttribute = z.infer<typeof SalaryAttributeSchema>

export const CompensationAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['ABCXXX'] })
      .exactOptional(),
    data_type: z.literal('COMPENSATION').exactOptional(),
    amount: z
      .string()
      .meta({ examples: [12.2] })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ examples: ['USD'] })
      .exactOptional(),
    currency_symbol: z
      .string()
      .meta({ examples: ['$'] })
      .exactOptional(),
    overtime_hours: z
      .string()
      .meta({ examples: [12] })
      .exactOptional(),
    bonus_type: z
      .string()
      .meta({ examples: ['MAX'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
  })
  .meta({ ref: 'CompensationAttribute' })

export type CompensationAttribute = z.infer<typeof CompensationAttributeSchema>

export const PublicReportItemsAttributesSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Employee vacations at a specific point in time'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Shows vacations of all employees on a specific date'] })
      .exactOptional(),
    author_first_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Robert'] })
      .exactOptional(),
    author_last_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Sirano'] })
      .exactOptional(),
    type: z
      .literal('point_in_time')
      .meta({ examples: ['point_in_time'] })
      .exactOptional(),
    status: z
      .enum(['up_to_date', 'updating', 'update_failed'])
      .meta({ examples: ['created'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10'] })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    data_refreshed_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    columns: z.array(z.string()).exactOptional(),
    filters: z
      .array(
        z.object({
          column: z
            .string()
            .meta({ examples: ['office_id'] })
            .exactOptional(),
          comparison: z
            .string()
            .meta({ examples: ['eq'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    period_type: z
      .enum([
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
      ])
      .meta({ examples: ['fixed'] })
      .exactOptional(),
    items: z
      .array(
        z.object({
          employee_id: z
            .int()
            .meta({ examples: [17] })
            .exactOptional(),
          attributes: z
            .array(
              z.union([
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
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PublicReportItemsAttributes' })

export type PublicReportItemsAttributes = z.infer<typeof PublicReportItemsAttributesSchema>

export const PublicTimeframeReportItemsAttributesSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Employee vacations past month'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Shows vacations of all employees that were taken past month'] })
      .exactOptional(),
    author_first_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Robert'] })
      .exactOptional(),
    author_last_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Sirano'] })
      .exactOptional(),
    type: z
      .literal('timeframe')
      .meta({ examples: ['timeframe'] })
      .exactOptional(),
    status: z
      .enum(['up_to_date', 'updating', 'update_failed'])
      .meta({ examples: ['created'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-01'] })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    data_refreshed_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    columns: z.array(z.string()).exactOptional(),
    filters: z
      .array(
        z.object({
          column: z
            .string()
            .meta({ examples: ['office_id'] })
            .exactOptional(),
          comparison: z
            .string()
            .meta({ examples: ['eq'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    period_type: z
      .enum([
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
      ])
      .meta({ examples: ['fixed'] })
      .exactOptional(),
    items: z
      .array(
        z.object({
          employee_id: z
            .int()
            .meta({ examples: [17] })
            .exactOptional(),
          attributes: z
            .array(
              z.union([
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
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PublicTimeframeReportItemsAttributes' })

export type PublicTimeframeReportItemsAttributes = z.infer<
  typeof PublicTimeframeReportItemsAttributesSchema
>

export const DefaultHistoricalAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['first_name'] })
      .exactOptional(),
    data_type: z.literal('TEXT').exactOptional(),
    value: z
      .string()
      .meta({ examples: ['Robert'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    effective_date: z
      .string()
      .meta({ examples: ['2021-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'DefaultHistoricalAttribute' })

export type DefaultHistoricalAttribute = z.infer<typeof DefaultHistoricalAttributeSchema>

export const EntityHistoricalAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['department'] })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({ examples: [1] })
      .exactOptional(),
    data_type: z.literal('ENTITY').exactOptional(),
    value: z
      .string()
      .meta({ examples: ['IT'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    effective_date: z
      .string()
      .meta({ examples: ['2021-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'EntityHistoricalAttribute' })

export type EntityHistoricalAttribute = z.infer<typeof EntityHistoricalAttributeSchema>

export const DurationHistoricalAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['attendance_contractual_target_hours'] })
      .exactOptional(),
    data_type: z.literal('DURATION').exactOptional(),
    duration: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    effective_date: z
      .string()
      .meta({ examples: ['2021-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'DurationHistoricalAttribute' })

export type DurationHistoricalAttribute = z.infer<typeof DurationHistoricalAttributeSchema>

export const CostCenterHistoricalAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['cost_center'] })
      .exactOptional(),
    data_type: z.literal('COST_CENTER').exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    cost_centers: z.array(CostCenterSchema).exactOptional(),
    effective_date: z
      .string()
      .meta({ examples: ['2021-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'CostCenterHistoricalAttribute' })

export type CostCenterHistoricalAttribute = z.infer<typeof CostCenterHistoricalAttributeSchema>

export const SalaryHistoricalAttributeSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['salary_123'] })
      .exactOptional(),
    data_type: z.literal('SALARY').exactOptional(),
    amount: z
      .string()
      .meta({ examples: [12.2] })
      .exactOptional(),
    currency_symbol: z
      .string()
      .meta({ examples: ['$'] })
      .exactOptional(),
    employee_id: z
      .int()
      .meta({ examples: [17] })
      .exactOptional(),
    effective_date: z
      .string()
      .meta({ examples: ['2021-01-01'] })
      .exactOptional(),
  })
  .meta({ ref: 'SalaryHistoricalAttribute' })

export type SalaryHistoricalAttribute = z.infer<typeof SalaryHistoricalAttributeSchema>

export const PublicHistoricalReportItemsAttributesSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['eb7482f3-2323-43e2-87ed-99d2399e8e22'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Department changes in the past year'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Shows department changes of all employees over the past year'] })
      .exactOptional(),
    author_first_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Robert'] })
      .exactOptional(),
    author_last_name: z
      .string()
      .meta({ description: 'Report author', examples: ['Sirano'] })
      .exactOptional(),
    type: z
      .literal('historical_data')
      .meta({ examples: ['historical_data'] })
      .exactOptional(),
    status: z
      .enum(['up_to_date', 'updating', 'update_failed'])
      .meta({ examples: ['created'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-01-01'] })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-09-30'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    data_refreshed_at: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-10T17:32:28Z'] })
      .exactOptional(),
    columns: z.array(z.string()).exactOptional(),
    filters: z
      .array(
        z.object({
          column: z
            .string()
            .meta({ examples: ['office_id'] })
            .exactOptional(),
          comparison: z
            .string()
            .meta({ examples: ['eq'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ examples: [1] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    period_type: z
      .enum([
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
      ])
      .meta({ examples: ['fixed'] })
      .exactOptional(),
    items: z
      .array(
        z.object({
          employee_id: z
            .int()
            .meta({ examples: [17] })
            .exactOptional(),
          historical_attributes: z
            .array(
              z.union([
                DefaultHistoricalAttributeSchema,
                EntityHistoricalAttributeSchema,
                DurationHistoricalAttributeSchema,
                CostCenterHistoricalAttributeSchema,
                SalaryHistoricalAttributeSchema,
              ]),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PublicHistoricalReportItemsAttributes' })

export type PublicHistoricalReportItemsAttributes = z.infer<
  typeof PublicHistoricalReportItemsAttributesSchema
>

export const PublicReportItemsDataSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Report'] })
      .exactOptional(),
    attributes: z
      .xor([
        PublicReportItemsAttributesSchema,
        PublicTimeframeReportItemsAttributesSchema,
        PublicHistoricalReportItemsAttributesSchema,
      ])
      .exactOptional(),
  })
  .meta({ ref: 'PublicReportItemsData' })

export type PublicReportItemsData = z.infer<typeof PublicReportItemsDataSchema>

export const PublicReportResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    metadata: PublicReportMetaDataSchema.exactOptional(),
    offset: z.int().meta({ deprecated: true }).exactOptional(),
    limit: z.int().exactOptional(),
    data: z.array(PublicReportItemsDataSchema).exactOptional(),
  })
  .meta({ ref: 'PublicReportResponse' })

export type PublicReportResponse = z.infer<typeof PublicReportResponseSchema>

export const PublicColumnAttributesSchema = z
  .object({
    attribute_id: z
      .string()
      .meta({ examples: ['first_name'] })
      .exactOptional(),
    human_readable: z
      .string()
      .meta({ examples: ['First Name'] })
      .exactOptional(),
    data_type: z
      .string()
      .meta({ examples: ['TEXT'] })
      .exactOptional(),
  })
  .meta({ ref: 'PublicColumnAttributes' })

export type PublicColumnAttributes = z.infer<typeof PublicColumnAttributesSchema>

export const PublicColumnDataSchema = z
  .object({
    type: z
      .string()
      .meta({ examples: ['Column'] })
      .exactOptional(),
    attributes: z.array(PublicColumnAttributesSchema).exactOptional(),
  })
  .meta({ ref: 'PublicColumnData' })

export type PublicColumnData = z.infer<typeof PublicColumnDataSchema>

export const PublicListColumnsResponseSchema = z
  .object({
    success: z.boolean().exactOptional(),
    metadata: PublicReportMetaDataSchema.exactOptional(),
    offset: z.int().exactOptional(),
    limit: z.int().exactOptional(),
    data: PublicColumnDataSchema.exactOptional(),
  })
  .meta({ ref: 'PublicListColumnsResponse' })

export type PublicListColumnsResponse = z.infer<typeof PublicListColumnsResponseSchema>

export const PerformanceKpiSchema = z
  .object({
    performance_kpi_id: z
      .string()
      .meta({ examples: ['kpi_123'] })
      .exactOptional(),
    performance_kpi_value: z
      .string()
      .meta({ examples: [14] })
      .exactOptional(),
  })
  .meta({ ref: 'PerformanceKpi' })

export type PerformanceKpi = z.infer<typeof PerformanceKpiSchema>

export const PerformanceTargetKpiSchema = z
  .object({
    performance_target_id: z
      .string()
      .meta({ examples: ['id_123'] })
      .exactOptional(),
    performance_kpis: z.array(PerformanceKpiSchema).exactOptional(),
  })
  .meta({ ref: 'PerformanceTargetKpi' })

export type PerformanceTargetKpi = z.infer<typeof PerformanceTargetKpiSchema>

export const ErrorMetaSchema = z
  .object({
    field: z
      .string()
      .meta({ examples: ['ID'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Report ID not found'] })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorMeta' })

export type ErrorMeta = z.infer<typeof ErrorMetaSchema>

export const ErrorDetailsSchema = z
  .object({
    title: z
      .string()
      .meta({ examples: ['Not Found'] })
      .exactOptional(),
    details: z
      .string()
      .meta({ examples: ['Report not found'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['search'] })
      .exactOptional(),
    _meta: z.array(ErrorMetaSchema).exactOptional(),
  })
  .meta({ ref: 'ErrorDetails' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const CustomReportsErrorResponseSchema = z
  .object({
    status: z
      .int()
      .meta({ examples: [500] })
      .exactOptional(),
    trace_id: z
      .string()
      .meta({ examples: ['ABCXXX'] })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-01-01T00:00:00Z'] })
      .exactOptional(),
    errors: z.array(ErrorDetailsSchema).exactOptional(),
  })
  .meta({ ref: 'CustomReportsErrorResponse' })

export type CustomReportsErrorResponse = z.infer<typeof CustomReportsErrorResponseSchema>

export const PublicAPIExceptionSchema = z
  .array(CustomReportsErrorResponseSchema)
  .meta({ ref: 'PublicAPIException' })

export type PublicAPIException = z.infer<typeof PublicAPIExceptionSchema>

export const XPersonioPartnerIDParamsSchema = resolver(z.string())
export const XPersonioAppIDParamsSchema = resolver(z.string())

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
