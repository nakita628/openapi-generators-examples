import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PaginationSchema = z.object({
  page: z
    .int()
    .meta({
      description:
        'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
      examples: [1],
    })
    .exactOptional(),
  pageSize: z
    .int()
    .meta({
      description:
        'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
      examples: [10],
    })
    .exactOptional(),
  pageCount: z
    .int()
    .meta({ description: 'Number of pages available', examples: [1] })
    .exactOptional(),
  itemCount: z
    .int()
    .meta({ description: 'Number of items returned', examples: [2] })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const CurrencyCodeSchema = z
  .enum([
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
  ])
  .meta({
    description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
    examples: ['AUD'],
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const AmountSchema = z.object({
  currency: CurrencyCodeSchema.exactOptional(),
  value: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type Amount = z.infer<typeof AmountSchema>

export const ProjectStatusSchema = z
  .enum(['INPROGRESS', 'CLOSED'])
  .meta({ description: 'Status for project', examples: ['INPROGRESS'] })

export type ProjectStatus = z.infer<typeof ProjectStatusSchema>

export const ProjectSchema = z
  .object({
    projectId: z
      .uuid()
      .meta({
        description: 'Identifier of the project.',
        examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
      })
      .exactOptional(),
    contactId: z
      .uuid()
      .meta({
        description: 'Identifier of the contact this project was created for.',
        examples: ['01234567-89ab-cdef-0123-456789abcdef'],
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the project.', examples: ['New Kitchen'] }),
    currencyCode: CurrencyCodeSchema.exactOptional(),
    minutesLogged: z
      .int()
      .meta({
        description: 'A total of minutes logged against all tasks on the Project.',
        examples: [0],
      })
      .exactOptional(),
    totalTaskAmount: AmountSchema.exactOptional(),
    totalExpenseAmount: AmountSchema.exactOptional(),
    estimateAmount: AmountSchema.exactOptional(),
    minutesToBeInvoiced: z
      .int()
      .meta({
        description:
          'Minutes which have not been invoiced across all chargeable tasks in the project.',
        examples: [0],
      })
      .exactOptional(),
    taskAmountToBeInvoiced: AmountSchema.exactOptional(),
    taskAmountInvoiced: AmountSchema.exactOptional(),
    expenseAmountToBeInvoiced: AmountSchema.exactOptional(),
    expenseAmountInvoiced: AmountSchema.exactOptional(),
    projectAmountInvoiced: AmountSchema.exactOptional(),
    deposit: AmountSchema.exactOptional(),
    depositApplied: AmountSchema.exactOptional(),
    creditNoteAmount: AmountSchema.exactOptional(),
    deadlineUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
        examples: ['2019-12-10T12:59:59Z'],
      })
      .exactOptional(),
    totalInvoiced: AmountSchema.exactOptional(),
    totalToBeInvoiced: AmountSchema.exactOptional(),
    estimate: AmountSchema.exactOptional(),
    status: ProjectStatusSchema.exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(ProjectSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type Projects = z.infer<typeof ProjectsSchema>

export const ProjectCreateOrUpdateSchema = z
  .object({
    contactId: z
      .uuid()
      .meta({
        description: 'Identifier of the contact this project was created for.',
        examples: ['01234567-89ab-cdef-0123-456789abcdef'],
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the project.', examples: ['New Kitchen'] }),
    estimateAmount: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    deadlineUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
        examples: ['2019-12-10T12:59:59Z'],
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type ProjectCreateOrUpdate = z.infer<typeof ProjectCreateOrUpdateSchema>

export const ProjectPatchSchema = z
  .object({ status: ProjectStatusSchema })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type ProjectPatch = z.infer<typeof ProjectPatchSchema>

export const ProjectUserSchema = z
  .object({
    userId: z
      .uuid()
      .meta({
        description: 'Identifier of the user of the project.',
        examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name of the user.', examples: ['Sidney Allen'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email address of the user.', examples: ['sidneyallen@xero.com'] })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } })

export type ProjectUser = z.infer<typeof ProjectUserSchema>

export const ProjectUsersSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(ProjectUserSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } })

export type ProjectUsers = z.infer<typeof ProjectUsersSchema>

export const ErrorSchema = z
  .object({
    message: z.string().meta({ description: 'Exception message' }).exactOptional(),
    modelState: z
      .object({})
      .meta({ description: 'Array of Elements of validation Errors' })
      .exactOptional(),
  })
  .meta({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/projects/projects-response-codes',
    },
  })

export type Error = z.infer<typeof ErrorSchema>

export const ChargeTypeSchema = z
  .enum(['TIME', 'FIXED', 'NON_CHARGEABLE'])
  .meta({
    description:
      'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
  })

export type ChargeType = z.infer<typeof ChargeTypeSchema>

export const TaskSchema = z
  .object({
    taskId: z
      .uuid()
      .meta({
        description: 'Identifier of the task.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the task.' }).exactOptional(),
    rate: AmountSchema.exactOptional(),
    chargeType: ChargeTypeSchema.exactOptional(),
    estimateMinutes: z
      .int()
      .meta({ description: 'An estimated time to perform the task' })
      .exactOptional(),
    projectId: z
      .uuid()
      .meta({
        description: 'Identifier of the project task belongs to.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    totalMinutes: z
      .int()
      .meta({
        description:
          'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
      })
      .exactOptional(),
    totalAmount: AmountSchema.exactOptional(),
    minutesInvoiced: z
      .int()
      .meta({ description: 'Minutes on this task which have been invoiced.' })
      .exactOptional(),
    minutesToBeInvoiced: z
      .int()
      .meta({ description: 'Minutes on this task which have not been invoiced.' })
      .exactOptional(),
    fixedMinutes: z
      .int()
      .meta({ description: 'Minutes logged against this task if its charge type is `FIXED`.' })
      .exactOptional(),
    nonChargeableMinutes: z
      .int()
      .meta({
        description: 'Minutes logged against this task if its charge type is `NON_CHARGEABLE`.',
      })
      .exactOptional(),
    amountToBeInvoiced: AmountSchema.exactOptional(),
    amountInvoiced: AmountSchema.exactOptional(),
    status: z
      .enum(['ACTIVE', 'INVOICED', 'LOCKED'])
      .meta({
        description:
          "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type Task = z.infer<typeof TaskSchema>

export const TasksSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(TaskSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type Tasks = z.infer<typeof TasksSchema>

export const TaskCreateOrUpdateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the task. Max length 100 characters.' }),
    rate: AmountSchema,
    chargeType: ChargeTypeSchema,
    estimateMinutes: z
      .int()
      .meta({ description: 'An estimated time to perform the task' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } })

export type TaskCreateOrUpdate = z.infer<typeof TaskCreateOrUpdateSchema>

export const TimeEntrySchema = z
  .object({
    timeEntryId: z
      .uuid()
      .meta({
        description: 'Identifier of the time entry.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    userId: z
      .uuid()
      .meta({
        description: 'The xero user identifier of the person who logged time.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    projectId: z
      .uuid()
      .meta({
        description:
          'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    taskId: z
      .uuid()
      .meta({
        description: 'Identifier of the task that time entry is logged against.',
        examples: ['00000000-0000-0000-000-000000000000'],
      })
      .exactOptional(),
    dateUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date time that time entry is logged on. UTC Date Time in ISO-8601 format.',
      })
      .exactOptional(),
    dateEnteredUtc: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
      })
      .exactOptional(),
    duration: z.int().meta({ description: 'The duration of logged minutes.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the time entry.' })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'LOCKED', 'INVOICED'])
      .meta({
        description:
          'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } })

export type TimeEntry = z.infer<typeof TimeEntrySchema>

export const TimeEntriesSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(TimeEntrySchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } })

export type TimeEntries = z.infer<typeof TimeEntriesSchema>

export const TimeEntryCreateOrUpdateSchema = z
  .object({
    userId: z
      .uuid()
      .meta({
        description: 'The xero user identifier of the person logging the time.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    taskId: z
      .uuid()
      .meta({
        description: 'Identifier of the task that time entry is logged against.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    dateUtc: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.' }),
    duration: z
      .int()
      .meta({
        description: 'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
      }),
    description: z
      .string()
      .meta({
        description:
          'An optional description of the time entry, will be set to null if not provided during update.',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } })

export type TimeEntryCreateOrUpdate = z.infer<typeof TimeEntryCreateOrUpdateSchema>

export const RequiredHeaderParamsSchema = z.string()
export const ChargeTypeParamsSchema = ChargeTypeSchema
export const IdempotencyKeyParamsSchema = z.string()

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
  query: z.object({
    projectIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    contactID: z.uuid().exactOptional(),
    states: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(50)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ProjectsSchema,
})

export const postProjectsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ProjectCreateOrUpdateSchema,
  response: ProjectSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ProjectSchema,
})

export const putProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ProjectCreateOrUpdateSchema,
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ProjectPatchSchema,
})

export const getProjectsProjectIdTasksHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    taskIds: z.string().exactOptional(),
    chargeType: ChargeTypeSchema.exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TasksSchema,
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TaskCreateOrUpdateSchema,
  response: TaskSchema,
})

export const getProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), taskId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TaskSchema,
})

export const putProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), taskId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TaskCreateOrUpdateSchema,
})

export const deleteProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), taskId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getProjectsProjectIdTimeHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  query: z.object({
    userId: z.uuid().exactOptional(),
    taskId: z.uuid().exactOptional(),
    invoiceId: z.uuid().exactOptional(),
    contactId: z.uuid().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    isChargeable: z.stringbool().exactOptional(),
    dateAfterUtc: z.iso.datetime({ offset: true }).exactOptional(),
    dateBeforeUtc: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimeEntriesSchema,
})

export const postProjectsProjectIdTimeHandler = defineHandler({
  param: z.object({ projectId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TimeEntryCreateOrUpdateSchema,
  response: TimeEntrySchema,
})

export const getProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimeEntrySchema,
})

export const putProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TimeEntryCreateOrUpdateSchema,
})

export const deleteProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getProjectsUsersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(50)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ProjectUsersSchema,
})
