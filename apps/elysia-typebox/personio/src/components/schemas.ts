import { t } from 'elysia'

export const ResponseSchema = t.Object(
  { success: t.Boolean(), data: t.Object({}) },
  { title: 'Default response object' },
)

export const DocumentUploadRequestSchema = t.Object({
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
})

export const DocumentUploadFailedWithBadDocumentCategoryResponseSchema = t.Object({
  success: t.Optional(t.Boolean({ example: false })),
  error: t.Optional(
    t.Object({
      message: t.Optional(t.String({ example: 'No query results for model [DocumentCategory] 1' })),
      code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    }),
  ),
})

export const DocumentUploadFailedWithUnsupportedFileTypeResponseSchema = t.Object({
  success: t.Optional(t.Boolean({ example: false })),
  error: t.Optional(
    t.Object({
      message: t.Optional(t.String({ example: 'The given data was invalid.' })),
      code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
      error_data: t.Optional(
        t.Object({
          file: t.Optional(
            t.Array(
              t.String({
                example:
                  'The file must be a file of type: pdf, docx, doc, jpg, zip, png, txt, jpeg, odt, xlsx, rtf, htm, xls, p7s, pptx, pages, rar, ppt, gif, tif, html, msg, asc, tiff, wps, bmp, 7z, csv, ics, vcf, dotx, numbers, eps, gz, ods, otf, odp, odg, rtfd, txz, webarchive, xml, xps, md, fax.',
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const DocumentEmployeeResponseObjectSchema = t.Object({
  id: t.Optional(
    t.Object({
      label: t.Optional(t.String({ example: 'ID' })),
      value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      type: t.Optional(t.String({ example: 'standard' })),
      universal_id: t.Optional(t.String({ example: 'id' })),
    }),
  ),
  first_name: t.Optional(
    t.Object({
      label: t.Optional(t.String({ example: 'First name' })),
      value: t.Optional(t.String({ example: 'Michael' })),
      type: t.Optional(t.String({ example: 'standard' })),
      universal_id: t.Optional(t.String({ example: 'first_name' })),
    }),
  ),
  last_name: t.Optional(
    t.Object({
      label: t.Optional(t.String({ example: 'Last name' })),
      value: t.Optional(t.String({ example: 'Dou' })),
      type: t.Optional(t.String({ example: 'standard' })),
      universal_id: t.Optional(t.String({ example: 'last_name' })),
    }),
  ),
  email: t.Optional(
    t.Object({
      label: t.Optional(t.String({ example: 'Email' })),
      value: t.Optional(t.String({ example: 'michaeldou@demo.de' })),
      type: t.Optional(t.String({ example: 'standard' })),
      universal_id: t.Optional(t.String({ example: 'email' })),
    }),
  ),
})

export const DocumentCategorySchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  type: t.Optional(t.String({ example: 'DocumentCategory' })),
  attributes: t.Optional(
    t.Object({ name: t.Optional(t.String({ example: 'Certificates of employment' })) }),
  ),
})

export const DocumentUploadSuccessResponseSchema = t.Object({
  success: t.Optional(t.Boolean({ example: true })),
  data: t.Optional(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      type: t.Optional(t.String({ example: 'Document' })),
      attributes: t.Optional(
        t.Object({
          title: t.Optional(t.String({ example: 'Document Title' })),
          date: t.Optional(t.String({ example: '2022-01-01' })),
          comment: t.Optional(t.String({ example: 'Optional Test Comment' })),
          employee: t.Optional(DocumentEmployeeResponseObjectSchema),
          category_id: t.Optional(DocumentCategorySchema),
        }),
      ),
    }),
  ),
})

export const DocumentCategoriesResponseSchema = t.Object({
  success: t.Optional(t.Boolean({ example: true })),
  data: t.Optional(t.Array(DocumentCategorySchema)),
})

export const DeletedAbsenceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    data: t.Optional(t.Object({ message: t.Optional(t.Unknown()) })),
  },
  { title: 'Default response object' },
)

export const DeletedAttendanceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    data: t.Optional(t.Object({ message: t.Optional(t.Unknown()) })),
  },
  { title: 'Default response object' },
)

export const UpdatedAttendanceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    data: t.Optional(t.Object({ message: t.Optional(t.Unknown()) })),
  },
  { title: 'Default response object' },
)

export const ErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: 'Default error response' },
)

export const ErrorCreateAbsenceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: 'Default error response' },
)

export const ErrorAbsenceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 404 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: '404 absence error' },
)

export const ErrorInsertingAbsenceResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: '400 absence error' },
)

export const AttendanceCreateUpdate400ErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
        message: t.Optional(
          t.String({ example: 'Error when trying to insert Attendances periods rows' }),
        ),
        detailed_message: t.Optional(
          t.Array(
            t.Object({
              success: t.Optional(t.Boolean({ example: false })),
              error_msg: t.Optional(
                t.String({ example: 'Existing overlapping attendances periods' }),
              ),
              id: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991, example: null }), t.Null()]),
              ),
              employee: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1234 })),
              date: t.Optional(t.String({ example: '2017-01-01' })),
              start_time: t.Optional(t.String({ example: '09:00' })),
              end_time: t.Optional(t.String({ example: '18:00' })),
              break: t.Optional(t.Integer({ maximum: 9007199254740991, example: 60 })),
              comment: t.Optional(t.String({ example: 'Optional Test Comment' })),
              project_id: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991, example: null }), t.Null()]),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { title: '400 [Bad Request] Attendances Creation Error' },
)

export const AttendanceDelete400ErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: '400 [Bad Request] Attendance Error' },
)

export const Attendance404ErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 404 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: '404 [Not Found] Attendance Error' },
)

export const Employee404ErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
        message: t.Optional(t.Unknown()),
      }),
    ),
  },
  { title: '404 [Not Found] Employee Error' },
)

export const EmployeeCreatedResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    data: t.Optional(
      t.Object({
        id: t.Optional(t.Number({ example: 1 })),
        message: t.Optional(t.String({ example: 'success' })),
      }),
    ),
  },
  { title: 'Successfully created employee response' },
)

export const EmployeeCreationErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Number({ example: 422 })),
        message: t.Optional(t.String({ example: 'Supervisor with ID 1 not found' })),
      }),
    ),
  },
  { title: 'Employee creation failed due to invalid payload' },
)

export const EmployeeUpdatedResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(t.Object({ id: t.Optional(t.Number({ example: 12345 })) })),
    meta: t.Optional(t.Array(t.String(), { default: [] })),
  },
  { title: 'Successfully updated employee response' },
)

export const EmployeeUpdateErrorResponseSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Number({ example: 422 })),
        message: t.Optional(t.String({ example: 'Supervisor with ID 1 not found' })),
      }),
    ),
  },
  { title: 'Employee update failed due to invalid payload' },
)

export const TypeEnumSchema = t.UnionEnum(
  ['standard', 'date', 'integer', 'decimal', 'list', 'link', 'tags', 'multiline'],
  { example: 'standard', default: undefined },
)

export const OfficeSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Object({
      type: t.Optional(t.String({ example: 'Office' })),
      attributes: t.Optional(t.Object({ name: t.Optional(t.Unknown()) })),
    }),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const DepartmentSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Object({
      type: t.Optional(t.String({ example: 'Department' })),
      attributes: t.Optional(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991, example: 1 }),
          name: t.String({ example: 'Marketing' }),
        }),
      ),
    }),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const CostCentersSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.Unknown()),
        attributes: t.Optional(
          t.Object({
            name: t.Optional(t.Unknown()),
            id: t.Optional(t.Number({ example: 1 })),
            percentage: t.Optional(t.Number({ example: 50 })),
          }),
        ),
      }),
    ),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const HolidayCalendarSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Object({
      type: t.Optional(t.Unknown()),
      attributes: t.Optional(
        t.Object({
          id: t.Optional(t.Number({ example: 1 })),
          name: t.Optional(t.Unknown()),
          country: t.Optional(t.Unknown()),
          state: t.Optional(t.Unknown()),
        }),
      ),
    }),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const WorkScheduleSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Object({
      type: t.Optional(t.Unknown()),
      attributes: t.Optional(
        t.Object({
          id: t.Optional(t.Number({ example: 1 })),
          name: t.Optional(t.Unknown()),
          monday: t.Optional(t.Unknown()),
          tuesday: t.Optional(t.Unknown()),
          wednesday: t.Optional(t.Unknown()),
          thursday: t.Optional(t.Unknown()),
          friday: t.Optional(t.Unknown()),
          saturday: t.Optional(t.Unknown()),
          sunday: t.Optional(t.Unknown()),
        }),
      ),
    }),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const TeamSchema = t.Object({
  label: t.Optional(t.Unknown()),
  value: t.Optional(
    t.Object({
      type: t.Optional(t.String({ example: 'Team' })),
      attributes: t.Optional(t.Object({ name: t.Optional(t.Unknown()) })),
    }),
  ),
  type: t.Optional(TypeEnumSchema),
  universal_id: t.Optional(t.Unknown()),
})

export const AbsenceEntitlementSchema = t.Object({
  label: t.Unknown(),
  value: t.Array(
    t.Object({
      type: t.Optional(t.Literal('TimeOffType')),
      attributes: t.Optional(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          name: t.Optional(t.Unknown()),
          entitlement: t.Optional(t.Unknown()),
        }),
      ),
    }),
  ),
})

export const ShortEmployeeSchema = t.Object({
  type: t.Optional(t.String({ example: 'Employee' })),
  attributes: t.Optional(
    t.Object({
      id: t.Optional(
        t.Object({
          label: t.Optional(t.Unknown()),
          value: t.Optional(t.Unknown()),
          type: t.Optional(TypeEnumSchema),
          universal_id: t.Optional(t.Unknown()),
        }),
      ),
      first_name: t.Optional(
        t.Object({
          label: t.Optional(t.Unknown()),
          value: t.Optional(t.Unknown()),
          type: t.Optional(TypeEnumSchema),
          universal_id: t.Optional(t.Unknown()),
        }),
      ),
      last_name: t.Optional(
        t.Object({
          label: t.Optional(t.Unknown()),
          value: t.Optional(t.Unknown()),
          type: t.Optional(TypeEnumSchema),
          universal_id: t.Optional(t.Unknown()),
        }),
      ),
      email: t.Optional(
        t.Object({
          label: t.Optional(t.Unknown()),
          value: t.Optional(t.Unknown()),
          type: t.Optional(TypeEnumSchema),
          universal_id: t.Optional(t.Unknown()),
        }),
      ),
    }),
  ),
})

export const SupervisorSchema = t.Object({
  label: t.Optional(t.String({ example: 'Supervisor' })),
  value: t.Optional(ShortEmployeeSchema),
})

export const EmployeeSchema = t.Object({
  id: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  first_name: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  last_name: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  preferred_name: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  email: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  gender: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  status: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  position: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  supervisor: t.Optional(SupervisorSchema),
  employment_type: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  weekly_working_hours: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  hire_date: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  contract_end_date: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  termination_date: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  termination_type: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  termination_reason: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  probation_period_end: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  created_at: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  last_modified_at: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  subcompany: t.Optional(OfficeSchema),
  office: t.Optional(OfficeSchema),
  department: t.Optional(DepartmentSchema),
  cost_centers: t.Optional(CostCentersSchema),
  holiday_calendar: t.Optional(HolidayCalendarSchema),
  work_schedule: t.Optional(WorkScheduleSchema),
  absence_entitlement: t.Optional(AbsenceEntitlementSchema),
  team: t.Optional(TeamSchema),
  fix_salary: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
      currency: t.Optional(t.String({ example: 'EUR' })),
    }),
  ),
  fix_salary_interval: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  hourly_salary: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
      currency: t.Optional(t.String({ example: 'EUR' })),
    }),
  ),
  last_working_day: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  profile_picture: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
  dynamic_21827: t.Optional(
    t.Object({
      label: t.Optional(t.Unknown()),
      value: t.Optional(t.Unknown()),
      type: t.Optional(TypeEnumSchema),
      universal_id: t.Optional(t.Unknown()),
    }),
  ),
})

export const EmployeesResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      metadata: t.Optional(
        t.Object({
          total_elements: t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: t.Integer({
            maximum: 9007199254740991,
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: t.Integer({
            maximum: 9007199254740991,
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(
        t.Array(
          t.Object({ type: t.Optional(t.Unknown()), attributes: t.Optional(EmployeeSchema) }),
        ),
      ),
    }),
  ],
  { title: 'List of Employees' },
)

export const EmployeeResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      data: t.Optional(
        t.Object({ type: t.Optional(t.Unknown()), attributes: t.Optional(EmployeeSchema) }),
      ),
    }),
  ],
  { title: 'Employee Response' },
)

export const EmployeeAbsenceBalanceSchema = t.Object(
  {
    success: t.Optional(t.Boolean()),
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1234 })),
          name: t.Optional(t.String({ example: 'Paid Vacation' })),
          category: t.Optional(t.String({ example: 'custom_absence' })),
          balance: t.Optional(
            t.Number({
              example: 10.5,
              description:
                'Effective balance, as of request date; not deducting any upcoming absence periods, but only what has been taken. If the absence period is currently ongoing, the effective balance only considers the part of the period until today.\n',
            }),
          ),
          available_balance: t.Optional(
            t.Number({
              example: 8.5,
              description:
                'Available balance is what actually left to be planned (where upcoming absence periods are already deducted).',
            }),
          ),
        }),
      ),
    ),
  },
  { title: 'Employee Absence Balance' },
)

export const ProjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  type: t.Optional(t.String({ example: 'Project' })),
  attributes: t.Optional(
    t.Object({
      name: t.Optional(t.String({ example: 'Project name' })),
      active: t.Optional(
        t.Boolean({
          example: true,
          description: 'Marks the availability of the project. The default value is false.',
        }),
      ),
      created_at: t.Optional(t.String({ example: '2022-02-01T12:00:00+0100' })),
      updated_at: t.Optional(t.String({ example: '2022-02-01T12:00:00+0100' })),
    }),
  ),
})

export const AttendanceProjectSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  type: t.Optional(t.String({ example: 'Project' })),
  attributes: t.Optional(
    t.Object({
      name: t.Optional(t.String({ example: 'Project name' })),
      active: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Marks the availability of the project. When a new project is created, it's set by default to false.",
        }),
      ),
    }),
  ),
})

export const AttendanceSchema = t.Object({
  employee: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  date: t.Optional(t.Date()),
  start_time: t.Optional(t.String({ pattern: '^\\d\\d:\\d\\d$', example: '08:00' })),
  end_time: t.Optional(
    t.Union([t.String({ pattern: '^\\d\\d:\\d\\d$', example: '17:00' }), t.Null()]),
  ),
  break: t.Optional(t.Integer({ maximum: 9007199254740991, example: 60 })),
  comment: t.Optional(t.String({ example: 'I was productive as hell' })),
  is_holiday: t.Optional(t.Boolean({ example: false })),
  is_on_time_off: t.Optional(t.Boolean({ example: false })),
  status: t.Optional(t.UnionEnum(['confirmed', 'pending', 'rejected'], { default: undefined })),
  project: t.Optional(
    t.Union([
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
        type: t.Optional(t.String({ example: 'Project' })),
        attributes: t.Optional(
          t.Object({
            name: t.Optional(t.String({ example: 'A project name' })),
            active: t.Optional(t.Boolean({ example: true })),
          }),
        ),
      }),
      t.Null(),
    ]),
  ),
})

export const AttendanceCreateRequestSchema = t.Object({
  attendances: t.Optional(
    t.Array(
      t.Object({
        employee: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1 }),
        date: t.Date(),
        start_time: t.String({
          pattern: '^\\d\\d:\\d\\d$',
          example: '08:00',
          description: 'Format: hh:mm',
        }),
        end_time: t.Optional(
          t.Union([
            t.String({
              pattern: '^\\d\\d:\\d\\d$',
              example: '17:00',
              description: 'Format: hh:mm',
            }),
            t.Null(),
          ]),
        ),
        break: t.Integer({ minimum: 0, maximum: 9007199254740991, example: 60 }),
        comment: t.Optional(t.Union([t.String({ example: 'I was productive as hell' }), t.Null()])),
        project_id: t.Optional(
          t.Union([t.Integer({ maximum: 9007199254740991, example: 5 }), t.Null()]),
        ),
      }),
      { minItems: 1 },
    ),
  ),
  skip_approval: t.Optional(
    t.Boolean({
      description:
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
    }),
  ),
})

export const AttendanceUpdateRequestSchema = t.Object({
  date: t.Optional(t.Date()),
  start_time: t.Optional(
    t.String({ pattern: '^\\d\\d:\\d\\d$', example: '08:00', description: 'Format: hh:mm' }),
  ),
  end_time: t.Optional(
    t.Union([
      t.String({ pattern: '^\\d\\d:\\d\\d$', example: '17:00', description: 'Format: hh:mm' }),
      t.Null(),
    ]),
  ),
  break: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 60 })),
  comment: t.Optional(t.Union([t.String({ example: 'I was productive as hell' }), t.Null()])),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, example: 5 }), t.Null()])),
  skip_approval: t.Optional(
    t.Boolean({
      description:
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
    }),
  ),
})

export const AttendancePeriodsResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      metadata: t.Optional(
        t.Object({
          total_elements: t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: t.Integer({
            maximum: 9007199254740991,
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: t.Integer({
            maximum: 9007199254740991,
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(
        t.Array(
          t.Object({
            id: t.Integer({ maximum: 9007199254740991, example: 1 }),
            type: t.Unknown(),
            attributes: AttendanceSchema,
          }),
        ),
      ),
    }),
  ],
  { title: 'List All Attendance Periods response' },
)

export const NewAttendancePeriodParametersRequestSchema = t.Object(
  {
    'attendances[][employee]': t.Integer({
      maximum: 9007199254740991,
      description: 'Employee identifier',
    }),
    'attendances[][date]': t.Date({
      example: '2020-01-31',
      description: 'Attendance date. Format: yyyy-mm-dd',
    }),
    'attendances[][start_time]': t.String({
      pattern: '^\\d\\d:\\d\\d$',
      example: '08:00',
      description: 'Start time. Format: hh:mm',
    }),
    'attendances[][end_time]': t.Optional(
      t.Union([
        t.String({
          pattern: '^\\d\\d:\\d\\d$',
          example: '12:00',
          description: 'End time. Format: hh:mm',
        }),
        t.Null(),
      ]),
    ),
    'attendances[]break': t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Break in minutes',
    }),
    'attendances[][comment]': t.Optional(
      t.Union([t.String({ description: 'Optional comment' }), t.Null()]),
    ),
    skip_approval: t.Optional(
      t.Boolean({
        description:
          'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
      }),
    ),
    project_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 5,
          description: 'The ID of the project',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Create a New Attendance Period request' },
)

export const NewAttendancePeriodResponseSchema = t.Intersect([
  ResponseSchema,
  t.Object({
    data: t.Optional(
      t.Object({
        id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991, example: 1 }))),
        message: t.Optional(t.Unknown()),
      }),
    ),
  }),
])

export const TimeOffTypeResourceSchema = t.Object(
  {
    type: t.Optional(t.Literal('TimeOffType', { description: 'Time-off type resource name' })),
    attributes: t.Optional(
      t.Object({
        id: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1, description: 'identifier' }),
        ),
        name: t.Optional(t.String({ example: 'Paid vacation' })),
        category: t.Optional(
          t.Union([
            t.UnionEnum(
              [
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
              ],
              { example: 'offsite_work', default: undefined },
            ),
            t.Null(),
          ]),
        ),
        unit: t.Optional(t.UnionEnum(['day', 'hour'], { example: 'day', default: undefined })),
        approval_required: t.Optional(t.Boolean({ example: true })),
      }),
    ),
  },
  { title: 'Type of time-off resource' },
)

export const CreateTimeOffPeriodRequestSchema = t.Object(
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
    half_day_start: t.Boolean({
      example: false,
      description: 'Whether the start date is a half-day off.',
    }),
    half_day_end: t.Boolean({
      example: false,
      description: 'Whether the end date is a half-day off.',
    }),
    comment: t.Optional(t.String({ example: 'Some Comment', description: 'Optional comment' })),
    skip_approval: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      }),
    ),
  },
  { title: 'Create time-off periods' },
)

export const CreateAbsencePeriodRequestSchema = t.Object(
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
      t.Boolean({
        example: false,
        description:
          'Whether the start date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
      }),
    ),
    half_day_end: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the end date is a half-day off, only considered if the start_date and end_date are not the same (more than one day absence)',
      }),
    ),
    comment: t.Optional(t.String({ example: 'Some Comment', description: 'Optional comment' })),
    skip_approval: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Optional, default value is true. If set to false, the approval status of the absence request will be "pending" if an approval rule is set for the absence type in Personio. The respective approval flow will be triggered.',
      }),
    ),
  },
  { title: 'Create Absence periods with **time unit** set to **hours**' },
)

export const AbsenceSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  status: t.Optional(t.String({ example: 'approved' })),
  start_date: t.Optional(t.String({ example: '2017-12-27T00:00:00+0100' })),
  end_date: t.Optional(t.String({ example: '2017-12-79T00:00:00+0100' })),
  days_count: t.Optional(t.Number({ example: 3 })),
  half_day_start: t.Optional(t.Boolean({ example: false })),
  half_day_end: t.Optional(t.Boolean({ example: false })),
  time_off_type: t.Optional(
    t.Object({
      type: t.Optional(t.String({ example: 'TimeOffType' })),
      attributes: t.Optional(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          name: t.Optional(t.String({ example: 'Vacation' })),
          category: t.Optional(t.String({ example: 'offsite_work' })),
        }),
      ),
    }),
  ),
  employee: t.Optional(ShortEmployeeSchema),
  certificate: t.Optional(t.Object({ status: t.Optional(t.String({ example: 'not-required' })) })),
  created_at: t.Optional(t.String({ example: '2017-01-17T10:32:18+0100' })),
  created_by: t.Optional(
    t.String({
      example: 'API',
      description:
        "API if the origin is api, otherwise returns an admin employee's name who's account is used to create the absence",
    }),
  ),
  updated_at: t.Optional(t.String({ example: '2017-01-17T10:32:18+0100' })),
})

export const AbsencePeriodsResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      metadata: t.Optional(
        t.Object({
          total_elements: t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: t.Integer({
            maximum: 9007199254740991,
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: t.Integer({
            maximum: 9007199254740991,
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(t.Array(t.Object({ type: t.Unknown(), attributes: AbsenceSchema }))),
    }),
  ],
  { title: 'List All Absence Periods response' },
)

export const AbsenceTypeSchema = t.Object({
  id: t.String({ format: 'uuid', example: '61fe126b-a7b3-449a-b5ee-3865a6fcc546' }),
  name: t.Optional(t.String({ example: 'Absence Type Name' })),
  time_off_type_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const AbsencePeriodBreakdownSchema = t.Object({
  date: t.Date(),
  effective_duration: t.Integer({
    maximum: 9007199254740991,
    example: 60,
    description: 'Number representing the value of duration in minutes.',
  }),
})

export const HourlyAbsenceSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', example: '61fe126b-a7b3-449a-b5ee-3865a6fcc546' })),
  measurement_unit: t.Optional(t.String({ example: 'hours' })),
  effective_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 16,
      description: 'Period effective duration in minutes',
    }),
  ),
  employee: t.Optional(ShortEmployeeSchema),
  absence_type: t.Optional(AbsenceTypeSchema),
  certificate: t.Optional(t.Object({ status: t.Optional(t.String({ example: 'not-required' })) })),
  start: t.Optional(t.Date()),
  end: t.Optional(t.Union([t.Date(), t.Null()])),
  half_day_start: t.Optional(t.Boolean()),
  half_day_end: t.Optional(t.Boolean()),
  comment: t.Optional(t.String()),
  origin: t.Optional(t.String({ example: 'web' })),
  status: t.Optional(t.String({ example: 'approved' })),
  timezone: t.Optional(t.String({ example: 'Europe/Berlin' })),
  created_by: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'ID of the employee who created the absence period.',
    }),
  ),
  created_at: t.Optional(t.String({ example: '2017-01-17T10:32:18+0100' })),
  updated_at: t.Optional(t.String({ example: '2017-01-17T10:32:18+0100' })),
  approved_at: t.Optional(t.Union([t.Date(), t.Null()])),
  breakdowns: t.Optional(
    t.Array(AbsencePeriodBreakdownSchema, {
      description: 'Breakdowns of effective duration by day of absence.',
    }),
  ),
})

export const HourlyAbsencePeriodsResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      metadata: t.Optional(
        t.Object({
          total_elements: t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of items matching the query filters.',
          }),
          total_pages: t.Integer({
            maximum: 9007199254740991,
            description:
              'The total number of pages distributing sets of items matching the query filters.',
          }),
          current_page: t.Integer({
            maximum: 9007199254740991,
            description:
              'Current page number containing the returned set of items matching with the query filters. The page number range is from 0 to total_pages - 1',
          }),
        }),
      ),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      data: t.Optional(t.Array(t.Object({ type: t.Unknown(), attributes: HourlyAbsenceSchema }))),
    }),
  ],
  { title: 'List All Hourly Absence Periods response' },
)

export const HourlyAbsencePeriodResponseAttributesSchema = t.Object({
  id: t.String({ example: '9bba303f-0fbc-4514-9958-0befa21923fb' }),
  measurement_unit: t.Optional(t.Literal('minutes', { example: 'minutes' })),
  effective_duration: t.Integer({
    maximum: 9007199254740991,
    example: 60,
    description: 'Period effective duration in minutes',
  }),
  employee: ShortEmployeeSchema,
  absence_type_id: AbsenceTypeSchema,
  certificate: t.Object({ status: t.Optional(t.String({ example: 'not-required' })) }),
  start: t.Date(),
  end: t.Optional(t.Union([t.Date(), t.Null()])),
  half_day_start: t.Boolean(),
  half_day_end: t.Boolean(),
  comment: t.Optional(t.String()),
  origin: t.Union([
    t.UnionEnum(['web', 'api', 'mobile', 'slack', 'msteams'], {
      example: 'web',
      default: undefined,
    }),
    t.Null(),
  ]),
  status: t.String({ example: 'approved' }),
  created_by: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'ID of the employee who created the absence period.',
  }),
  created_at: t.Date(),
  updated_at: t.Date(),
  approved_at: t.Optional(t.Union([t.Date(), t.Null()])),
  breakdowns: t.Array(AbsencePeriodBreakdownSchema, {
    description: 'Breakdowns of effective duration by day of absence.',
  }),
})

export const AbsencePeriodResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({ data: t.Optional(t.Object({ type: t.Unknown(), attributes: AbsenceSchema })) }),
  ],
  { title: 'Absence Periods response' },
)

export const HourlyAbsencePeriodResponseSchema = t.Intersect(
  [
    ResponseSchema,
    t.Object({
      data: t.Optional(t.Object({ type: t.Unknown(), attributes: HourlyAbsenceSchema })),
    }),
  ],
  { title: 'Absence Periods response' },
)

export const PublicReportMetaDataSchema = t.Object({
  total_elements: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  current_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_pages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PublicReportAttributesSchema = t.Object({
  id: t.Optional(t.String({ example: 'eb7482f3-2323-43e2-87ed-99d2399e8e22' })),
  name: t.Optional(t.String({ example: 'Employee vacations past month' })),
  description: t.Optional(
    t.String({ example: 'Shows vacations of all employees that were taken past month' }),
  ),
  author_first_name: t.Optional(t.String({ example: 'Robert', description: 'Report author' })),
  author_last_name: t.Optional(t.String({ example: 'Sirano', description: 'Report author' })),
  type: t.Optional(
    t.UnionEnum(['point_in_time', 'historical_data', 'timeframe'], {
      example: 'point_in_time',
      default: undefined,
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['up_to_date', 'updating', 'update_failed'], {
      example: 'up_to_date',
      default: undefined,
    }),
  ),
  start_date: t.Optional(t.Date({ example: '2022-09-01' })),
  end_date: t.Optional(t.Date({ example: '2022-09-30' })),
  created_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  updated_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  data_refreshed_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        column: t.Optional(t.String({ example: 'office_id' })),
        comparison: t.Optional(t.String({ example: 'eq' })),
        value: t.Optional(t.String({ example: 1 })),
      }),
    ),
  ),
  period_type: t.Optional(
    t.UnionEnum(
      [
        'fixed',
        'today',
        'last_day_of_this_month',
        'this_year',
        'last_month',
        'last_thirty_days',
        'this_month',
        'year_to_date',
      ],
      { example: 'fixed', default: undefined },
    ),
  ),
})

export const PublicReportDataSchema = t.Object({
  type: t.Optional(t.String({ example: 'Report' })),
  attributes: t.Optional(PublicReportAttributesSchema),
})

export const PublicListReportsResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  metadata: t.Optional(PublicReportMetaDataSchema),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data: t.Optional(t.Array(PublicReportDataSchema)),
})

export const DefaultAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'first_name' })),
  data_type: t.Optional(t.Literal('TEXT')),
  value: t.Optional(t.String({ example: 'Robert' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const EntityAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'department' })),
  entity_id: t.Optional(t.String({ example: 1 })),
  data_type: t.Optional(t.Literal('ENTITY')),
  value: t.Optional(t.String({ example: 'IT' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const DurationAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'attendance_contractual_target_hours' })),
  data_type: t.Optional(t.Literal('DURATION')),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const CostCenterSchema = t.Object({
  cost_center_id: t.Optional(t.String({ example: 1 })),
  value: t.Optional(t.String({ example: 'Test Center' })),
  weight: t.Optional(t.String({ example: '100%' })),
})

export const CostCenterAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'cost_center' })),
  data_type: t.Optional(t.Literal('COST_CENTER')),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  cost_centers: t.Optional(t.Array(CostCenterSchema)),
})

export const AbsenceOverviewAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'absence_123' })),
  data_type: t.Optional(t.Literal('ABSENCE_OVERVIEW')),
  start_date: t.Optional(t.Date({ example: '2022-03-01' })),
  end_date: t.Optional(t.Date({ example: '2022-03-03' })),
  duration_days: t.Optional(t.String({ example: 2 })),
  duration_hours: t.Optional(t.String({ example: 5 })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const AbsencePeriodAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'absence_123:periods' })),
  data_type: t.Optional(t.Literal('ABSENCE_PERIOD')),
  start_date: t.Optional(t.Date({ example: '2022-03-01' })),
  end_date: t.Optional(t.Date({ example: '2022-03-03' })),
  half_day_at_start: t.Optional(t.Boolean()),
  half_day_at_end: t.Optional(t.Boolean()),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const PerformanceTargetSchema = t.Object({
  performance_target_id: t.Optional(t.String({ example: 1 })),
  performance_target_value: t.Optional(t.String({ example: 20 })),
})

export const PerformanceTargetAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'performance_target_name' })),
  data_type: t.Optional(t.Literal('PERFORMANCE_TARGET')),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  performance_targets: t.Optional(t.Array(PerformanceTargetSchema)),
})

export const PerformanceKpiAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String()),
  data_type: t.Optional(t.Literal('PERFORMANCE_KPI')),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  performance_target_kpis: t.Optional(t.Array(PerformanceTargetSchema)),
})

export const SalaryAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'salary_123' })),
  data_type: t.Optional(t.Literal('SALARY')),
  amount: t.Optional(t.String({ example: 12.2 })),
  currency_symbol: t.Optional(t.String({ example: '$' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const CompensationAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'ABCXXX' })),
  data_type: t.Optional(t.Literal('COMPENSATION')),
  amount: t.Optional(t.String({ example: 12.2 })),
  currency_code: t.Optional(t.String({ example: 'USD' })),
  currency_symbol: t.Optional(t.String({ example: '$' })),
  overtime_hours: t.Optional(t.String({ example: 12 })),
  bonus_type: t.Optional(t.String({ example: 'MAX' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
})

export const PublicReportItemsAttributesSchema = t.Object({
  id: t.Optional(t.String({ example: 'eb7482f3-2323-43e2-87ed-99d2399e8e22' })),
  name: t.Optional(t.String({ example: 'Employee vacations at a specific point in time' })),
  description: t.Optional(
    t.String({ example: 'Shows vacations of all employees on a specific date' }),
  ),
  author_first_name: t.Optional(t.String({ example: 'Robert', description: 'Report author' })),
  author_last_name: t.Optional(t.String({ example: 'Sirano', description: 'Report author' })),
  type: t.Optional(t.Literal('point_in_time', { example: 'point_in_time' })),
  status: t.Optional(
    t.UnionEnum(['up_to_date', 'updating', 'update_failed'], {
      example: 'created',
      default: undefined,
    }),
  ),
  start_date: t.Optional(t.Date({ example: '2022-04-10' })),
  end_date: t.Optional(t.Date({ example: '2022-04-10' })),
  created_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  updated_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  data_refreshed_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        column: t.Optional(t.String({ example: 'office_id' })),
        comparison: t.Optional(t.String({ example: 'eq' })),
        value: t.Optional(t.String({ example: 1 })),
      }),
    ),
  ),
  period_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'fixed', default: undefined },
    ),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
        attributes: t.Optional(
          t.Array(
            t.Union([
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

export const PublicTimeframeReportItemsAttributesSchema = t.Object({
  id: t.Optional(t.String({ example: 'eb7482f3-2323-43e2-87ed-99d2399e8e22' })),
  name: t.Optional(t.String({ example: 'Employee vacations past month' })),
  description: t.Optional(
    t.String({ example: 'Shows vacations of all employees that were taken past month' }),
  ),
  author_first_name: t.Optional(t.String({ example: 'Robert', description: 'Report author' })),
  author_last_name: t.Optional(t.String({ example: 'Sirano', description: 'Report author' })),
  type: t.Optional(t.Literal('timeframe', { example: 'timeframe' })),
  status: t.Optional(
    t.UnionEnum(['up_to_date', 'updating', 'update_failed'], {
      example: 'created',
      default: undefined,
    }),
  ),
  start_date: t.Optional(t.Date({ example: '2022-04-01' })),
  end_date: t.Optional(t.Date({ example: '2022-04-10' })),
  created_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  updated_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  data_refreshed_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        column: t.Optional(t.String({ example: 'office_id' })),
        comparison: t.Optional(t.String({ example: 'eq' })),
        value: t.Optional(t.String({ example: 1 })),
      }),
    ),
  ),
  period_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'fixed', default: undefined },
    ),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
        attributes: t.Optional(
          t.Array(
            t.Union([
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

export const DefaultHistoricalAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'first_name' })),
  data_type: t.Optional(t.Literal('TEXT')),
  value: t.Optional(t.String({ example: 'Robert' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  effective_date: t.Optional(t.String({ example: '2021-01-01' })),
})

export const EntityHistoricalAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'department' })),
  entity_id: t.Optional(t.String({ example: 1 })),
  data_type: t.Optional(t.Literal('ENTITY')),
  value: t.Optional(t.String({ example: 'IT' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  effective_date: t.Optional(t.String({ example: '2021-01-01' })),
})

export const DurationHistoricalAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'attendance_contractual_target_hours' })),
  data_type: t.Optional(t.Literal('DURATION')),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  effective_date: t.Optional(t.String({ example: '2021-01-01' })),
})

export const CostCenterHistoricalAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'cost_center' })),
  data_type: t.Optional(t.Literal('COST_CENTER')),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  cost_centers: t.Optional(t.Array(CostCenterSchema)),
  effective_date: t.Optional(t.String({ example: '2021-01-01' })),
})

export const SalaryHistoricalAttributeSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'salary_123' })),
  data_type: t.Optional(t.Literal('SALARY')),
  amount: t.Optional(t.String({ example: 12.2 })),
  currency_symbol: t.Optional(t.String({ example: '$' })),
  employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
  effective_date: t.Optional(t.String({ example: '2021-01-01' })),
})

export const PublicHistoricalReportItemsAttributesSchema = t.Object({
  id: t.Optional(t.String({ example: 'eb7482f3-2323-43e2-87ed-99d2399e8e22' })),
  name: t.Optional(t.String({ example: 'Department changes in the past year' })),
  description: t.Optional(
    t.String({ example: 'Shows department changes of all employees over the past year' }),
  ),
  author_first_name: t.Optional(t.String({ example: 'Robert', description: 'Report author' })),
  author_last_name: t.Optional(t.String({ example: 'Sirano', description: 'Report author' })),
  type: t.Optional(t.Literal('historical_data', { example: 'historical_data' })),
  status: t.Optional(
    t.UnionEnum(['up_to_date', 'updating', 'update_failed'], {
      example: 'created',
      default: undefined,
    }),
  ),
  start_date: t.Optional(t.Date({ example: '2022-01-01' })),
  end_date: t.Optional(t.Date({ example: '2022-09-30' })),
  created_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  updated_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  data_refreshed_at: t.Optional(t.Date({ example: '2022-04-10T17:32:28Z' })),
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        column: t.Optional(t.String({ example: 'office_id' })),
        comparison: t.Optional(t.String({ example: 'eq' })),
        value: t.Optional(t.String({ example: 1 })),
      }),
    ),
  ),
  period_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'fixed', default: undefined },
    ),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        employee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17 })),
        historical_attributes: t.Optional(
          t.Array(
            t.Union([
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

export const PublicReportItemsDataSchema = t.Object({
  type: t.Optional(t.String({ example: 'Report' })),
  attributes: t.Optional(
    t.Union([
      PublicReportItemsAttributesSchema,
      PublicTimeframeReportItemsAttributesSchema,
      PublicHistoricalReportItemsAttributesSchema,
    ]),
  ),
})

export const PublicReportResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  metadata: t.Optional(PublicReportMetaDataSchema),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data: t.Optional(t.Array(PublicReportItemsDataSchema)),
})

export const PublicColumnAttributesSchema = t.Object({
  attribute_id: t.Optional(t.String({ example: 'first_name' })),
  human_readable: t.Optional(t.String({ example: 'First Name' })),
  data_type: t.Optional(t.String({ example: 'TEXT' })),
})

export const PublicColumnDataSchema = t.Object({
  type: t.Optional(t.String({ example: 'Column' })),
  attributes: t.Optional(t.Array(PublicColumnAttributesSchema)),
})

export const PublicListColumnsResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  metadata: t.Optional(PublicReportMetaDataSchema),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data: t.Optional(PublicColumnDataSchema),
})

export const PerformanceKpiSchema = t.Object({
  performance_kpi_id: t.Optional(t.String({ example: 'kpi_123' })),
  performance_kpi_value: t.Optional(t.String({ example: 14 })),
})

export const PerformanceTargetKpiSchema = t.Object({
  performance_target_id: t.Optional(t.String({ example: 'id_123' })),
  performance_kpis: t.Optional(t.Array(PerformanceKpiSchema)),
})

export const ErrorMetaSchema = t.Object({
  field: t.Optional(t.String({ example: 'ID' })),
  description: t.Optional(t.String({ example: 'Report ID not found' })),
})

export const ErrorDetailsSchema = t.Object({
  title: t.Optional(t.String({ example: 'Not Found' })),
  details: t.Optional(t.String({ example: 'Report not found' })),
  type: t.Optional(t.String({ example: 'search' })),
  _meta: t.Optional(t.Array(ErrorMetaSchema)),
})

export const CustomReportsErrorResponseSchema = t.Object({
  status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 500 })),
  trace_id: t.Optional(t.String({ example: 'ABCXXX' })),
  timestamp: t.Optional(t.Date({ example: '2020-01-01T00:00:00Z' })),
  errors: t.Optional(t.Array(ErrorDetailsSchema)),
})

export const PublicAPIExceptionSchema = t.Array(CustomReportsErrorResponseSchema)
