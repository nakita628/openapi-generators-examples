import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PaginationSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
      jsonSchemaExamples: [1],
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
      jsonSchemaExamples: [10],
    }),
  ),
  pageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of pages available',
      jsonSchemaExamples: [1],
    }),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const CurrencyCodeSchema = Schema.Literals([
  'AED',
  'AFN',
  'ALL',
  'AMD',
  'ANG',
  'AOA',
  'ARS',
  'AUD',
  'AWG',
  'AZN',
  'BAM',
  'BBD',
  'BDT',
  'BGN',
  'BHD',
  'BIF',
  'BMD',
  'BND',
  'BOB',
  'BRL',
  'BSD',
  'BTN',
  'BWP',
  'BYN',
  'BZD',
  'CAD',
  'CDF',
  'CHF',
  'CLP',
  'CNY',
  'COP',
  'CRC',
  'CUC',
  'CUP',
  'CVE',
  'CZK',
  'DJF',
  'DKK',
  'DOP',
  'DZD',
  'EGP',
  'ERN',
  'ETB',
  'EUR',
  'FJD',
  'FKP',
  'GBP',
  'GEL',
  'GGP',
  'GHS',
  'GIP',
  'GMD',
  'GNF',
  'GTQ',
  'GYD',
  'HKD',
  'HNL',
  'HRK',
  'HTG',
  'HUF',
  'IDR',
  'ILS',
  'IMP',
  'INR',
  'IQD',
  'IRR',
  'ISK',
  'JEP',
  'JMD',
  'JOD',
  'JPY',
  'KES',
  'KGS',
  'KHR',
  'KMF',
  'KPW',
  'KRW',
  'KWD',
  'KYD',
  'KZT',
  'LAK',
  'LBP',
  'LKR',
  'LRD',
  'LSL',
  'LYD',
  'MAD',
  'MDL',
  'MGA',
  'MKD',
  'MMK',
  'MNT',
  'MOP',
  'MRU',
  'MUR',
  'MVR',
  'MWK',
  'MXN',
  'MYR',
  'MZN',
  'NAD',
  'NGN',
  'NIO',
  'NOK',
  'NPR',
  'NZD',
  'OMR',
  'PAB',
  'PEN',
  'PGK',
  'PHP',
  'PKR',
  'PLN',
  'PYG',
  'QAR',
  'RON',
  'RSD',
  'RUB',
  'RWF',
  'SAR',
  'SBD',
  'SCR',
  'SDG',
  'SEK',
  'SGD',
  'SHP',
  'SLL',
  'SOS',
  'SPL',
  'SRD',
  'STN',
  'SVC',
  'SYP',
  'SZL',
  'THB',
  'TJS',
  'TMT',
  'TND',
  'TOP',
  'TRY',
  'TTD',
  'TVD',
  'TWD',
  'TZS',
  'UAH',
  'UGX',
  'USD',
  'UYU',
  'UZS',
  'VEF',
  'VND',
  'VUV',
  'WST',
  'XAF',
  'XCD',
  'XDR',
  'XOF',
  'XPF',
  'YER',
  'ZAR',
  'ZMW',
  'ZMK',
  'ZWD',
]).annotate({
  description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
  jsonSchemaExamples: ['AUD'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const AmountSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencyCodeSchema),
  value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const ProjectStatusSchema = Schema.Literals(['INPROGRESS', 'CLOSED']).annotate({
  description: 'Status for project',
  jsonSchemaExamples: ['INPROGRESS'],
})

export type ProjectStatus = Schema.Schema.Type<typeof ProjectStatusSchema>

export const ProjectSchema = Schema.Struct({
  projectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the project.',
      jsonSchemaExamples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
    }),
  ),
  contactId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the contact this project was created for.',
      jsonSchemaExamples: ['01234567-89ab-cdef-0123-456789abcdef'],
      jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
    }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the project.',
    jsonSchemaExamples: ['New Kitchen'],
  }),
  currencyCode: Schema.optionalKey(CurrencyCodeSchema),
  minutesLogged: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'A total of minutes logged against all tasks on the Project.',
      jsonSchemaExamples: [0],
    }),
  ),
  totalTaskAmount: Schema.optionalKey(AmountSchema),
  totalExpenseAmount: Schema.optionalKey(AmountSchema),
  estimateAmount: Schema.optionalKey(AmountSchema),
  minutesToBeInvoiced: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minutes which have not been invoiced across all chargeable tasks in the project.',
      jsonSchemaExamples: [0],
    }),
  ),
  taskAmountToBeInvoiced: Schema.optionalKey(AmountSchema),
  taskAmountInvoiced: Schema.optionalKey(AmountSchema),
  expenseAmountToBeInvoiced: Schema.optionalKey(AmountSchema),
  expenseAmountInvoiced: Schema.optionalKey(AmountSchema),
  projectAmountInvoiced: Schema.optionalKey(AmountSchema),
  deposit: Schema.optionalKey(AmountSchema),
  depositApplied: Schema.optionalKey(AmountSchema),
  creditNoteAmount: Schema.optionalKey(AmountSchema),
  deadlineUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
      jsonSchemaExamples: ['2019-12-10T12:59:59Z'],
    }),
  ),
  totalInvoiced: Schema.optionalKey(AmountSchema),
  totalToBeInvoiced: Schema.optionalKey(AmountSchema),
  estimate: Schema.optionalKey(AmountSchema),
  status: Schema.optionalKey(ProjectStatusSchema),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(ProjectSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type Projects = Schema.Schema.Type<typeof ProjectsSchema>

export const ProjectCreateOrUpdateSchema = Schema.Struct({
  contactId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the contact this project was created for.',
      jsonSchemaExamples: ['01234567-89ab-cdef-0123-456789abcdef'],
      jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
    }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the project.',
    jsonSchemaExamples: ['New Kitchen'],
  }),
  estimateAmount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  deadlineUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
      jsonSchemaExamples: ['2019-12-10T12:59:59Z'],
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type ProjectCreateOrUpdate = Schema.Schema.Type<typeof ProjectCreateOrUpdateSchema>

export const ProjectPatchSchema = Schema.Struct({ status: ProjectStatusSchema }).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type ProjectPatch = Schema.Schema.Type<typeof ProjectPatchSchema>

export const ProjectUserSchema = Schema.Struct({
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the user of the project.',
      jsonSchemaExamples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of the user.',
      jsonSchemaExamples: ['Sidney Allen'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the user.',
      jsonSchemaExamples: ['sidneyallen@xero.com'],
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/users' },
})

export type ProjectUser = Schema.Schema.Type<typeof ProjectUserSchema>

export const ProjectUsersSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(ProjectUserSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/users' },
})

export type ProjectUsers = Schema.Schema.Type<typeof ProjectUsersSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Exception message' })),
  modelState: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Array of Elements of validation Errors' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/projects/projects-response-codes',
  },
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ChargeTypeSchema = Schema.Literals(['TIME', 'FIXED', 'NON_CHARGEABLE']).annotate({
  description:
    'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
})

export type ChargeType = Schema.Schema.Type<typeof ChargeTypeSchema>

export const TaskSchema = Schema.Struct({
  taskId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the task.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task.' })),
  rate: Schema.optionalKey(AmountSchema),
  chargeType: Schema.optionalKey(ChargeTypeSchema),
  estimateMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An estimated time to perform the task',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the project task belongs to.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  totalMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
    }),
  ),
  totalAmount: Schema.optionalKey(AmountSchema),
  minutesInvoiced: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minutes on this task which have been invoiced.',
    }),
  ),
  minutesToBeInvoiced: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minutes on this task which have not been invoiced.',
    }),
  ),
  fixedMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minutes logged against this task if its charge type is `FIXED`.',
    }),
  ),
  nonChargeableMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minutes logged against this task if its charge type is `NON_CHARGEABLE`.',
    }),
  ),
  amountToBeInvoiced: Schema.optionalKey(AmountSchema),
  amountInvoiced: Schema.optionalKey(AmountSchema),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INVOICED', 'LOCKED']).annotate({
      description:
        "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const TasksSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(TaskSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type Tasks = Schema.Schema.Type<typeof TasksSchema>

export const TaskCreateOrUpdateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the task. Max length 100 characters.' }),
  rate: AmountSchema,
  chargeType: ChargeTypeSchema,
  estimateMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An estimated time to perform the task',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
})

export type TaskCreateOrUpdate = Schema.Schema.Type<typeof TaskCreateOrUpdateSchema>

export const TimeEntrySchema = Schema.Struct({
  timeEntryId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the time entry.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The xero user identifier of the person who logged time.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  taskId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Identifier of the task that time entry is logged against.',
      jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
    }),
  ),
  dateUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date time that time entry is logged on. UTC Date Time in ISO-8601 format.',
    }),
  ),
  dateEnteredUtc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The duration of logged minutes.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the time entry.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'LOCKED', 'INVOICED']).annotate({
      description:
        'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
})

export type TimeEntry = Schema.Schema.Type<typeof TimeEntrySchema>

export const TimeEntriesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(TimeEntrySchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
})

export type TimeEntries = Schema.Schema.Type<typeof TimeEntriesSchema>

export const TimeEntryCreateOrUpdateSchema = Schema.Struct({
  userId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The xero user identifier of the person logging the time.',
    jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
  }),
  taskId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the task that time entry is logged against.',
    jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
  }),
  dateUtc: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.' }),
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional description of the time entry, will be set to null if not provided during update.',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
})

export type TimeEntryCreateOrUpdate = Schema.Schema.Type<typeof TimeEntryCreateOrUpdateSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const ChargeTypeParamsSchema = ChargeTypeSchema
export const IdempotencyKeyParamsSchema = Schema.String

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
        projects: 'Grant read-write access to projects',
        'projects.read': 'Grant read-only access to projects',
      },
    },
  },
}

export const _400ErrorResponse = {
  description: 'A failed request due to validation error',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
      contactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      states: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectsSchema),
})

export const postProjectsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectCreateOrUpdateSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const putProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectCreateOrUpdateSchema),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectPatchSchema),
})

export const getProjectsProjectIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      taskIds: Schema.optionalKey(Schema.String),
      chargeType: Schema.optionalKey(ChargeTypeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TasksSchema),
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskCreateOrUpdateSchema),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      taskId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const putProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      taskId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskCreateOrUpdateSchema),
})

export const deleteProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      taskId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getProjectsProjectIdTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      taskId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      invoiceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      contactId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      states: Schema.optionalKey(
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
      isChargeable: Schema.optionalKey(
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
      dateAfterUtc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateBeforeUtc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimeEntriesSchema),
})

export const postProjectsProjectIdTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimeEntryCreateOrUpdateSchema),
  response: Schema.toStandardSchemaV1(TimeEntrySchema),
})

export const getProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      timeEntryId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimeEntrySchema),
})

export const putProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      timeEntryId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimeEntryCreateOrUpdateSchema),
})

export const deleteProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isUUID()),
      timeEntryId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getProjectsUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectUsersSchema),
})
