import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationSchema = type({
  'page?': type('number.integer').describe(
    'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
  ),
  'pageSize?': type('number.integer').describe(
    'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
  ),
  'pageCount?': type('number.integer').describe('Number of pages available'),
  'itemCount?': type('number.integer').describe('Number of items returned'),
})

export type Pagination = typeof PaginationSchema.infer

export const CurrencyCodeSchema = type
  .enumerated(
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
  )
  .describe('3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const AmountSchema = type({ 'currency?': CurrencyCodeSchema, 'value?': 'number' })

export type Amount = typeof AmountSchema.infer

export const ProjectStatusSchema = type("'INPROGRESS' | 'CLOSED'").describe('Status for project')

export type ProjectStatus = typeof ProjectStatusSchema.infer

export const ProjectSchema = type({
  'projectId?': type('string.uuid').describe('Identifier of the project.'),
  'contactId?': type('string.uuid').describe(
    'Identifier of the contact this project was created for.',
  ),
  name: type('string').describe('Name of the project.'),
  'currencyCode?': CurrencyCodeSchema,
  'minutesLogged?': type('number.integer').describe(
    'A total of minutes logged against all tasks on the Project.',
  ),
  'totalTaskAmount?': AmountSchema,
  'totalExpenseAmount?': AmountSchema,
  'estimateAmount?': AmountSchema,
  'minutesToBeInvoiced?': type('number.integer').describe(
    'Minutes which have not been invoiced across all chargeable tasks in the project.',
  ),
  'taskAmountToBeInvoiced?': AmountSchema,
  'taskAmountInvoiced?': AmountSchema,
  'expenseAmountToBeInvoiced?': AmountSchema,
  'expenseAmountInvoiced?': AmountSchema,
  'projectAmountInvoiced?': AmountSchema,
  'deposit?': AmountSchema,
  'depositApplied?': AmountSchema,
  'creditNoteAmount?': AmountSchema,
  'deadlineUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deadline for the project. UTC Date Time in ISO-8601 format.'),
  'totalInvoiced?': AmountSchema,
  'totalToBeInvoiced?': AmountSchema,
  'estimate?': AmountSchema,
  'status?': ProjectStatusSchema,
})

export type Project = typeof ProjectSchema.infer

export const ProjectsSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(ProjectSchema).array(),
})

export type Projects = typeof ProjectsSchema.infer

export const ProjectCreateOrUpdateSchema = type({
  'contactId?': type('string.uuid').describe(
    'Identifier of the contact this project was created for.',
  ),
  name: type('string').describe('Name of the project.'),
  'estimateAmount?': 'number',
  'deadlineUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deadline for the project. UTC Date Time in ISO-8601 format.'),
})

export type ProjectCreateOrUpdate = typeof ProjectCreateOrUpdateSchema.infer

export const ProjectPatchSchema = type({ status: ProjectStatusSchema })

export type ProjectPatch = typeof ProjectPatchSchema.infer

export const ProjectUserSchema = type({
  'userId?': type('string.uuid').describe('Identifier of the user of the project.'),
  'name?': type('string').describe('Full name of the user.'),
  'email?': type('string').describe('Email address of the user.'),
})

export type ProjectUser = typeof ProjectUserSchema.infer

export const ProjectUsersSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(ProjectUserSchema).array(),
})

export type ProjectUsers = typeof ProjectUsersSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe('Exception message'),
  'modelState?': type({}).describe('Array of Elements of validation Errors'),
})

export type Error = typeof ErrorSchema.infer

export const ChargeTypeSchema = type("'TIME' | 'FIXED' | 'NON_CHARGEABLE'").describe(
  'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
)

export type ChargeType = typeof ChargeTypeSchema.infer

export const TaskSchema = type({
  'taskId?': type('string.uuid').describe('Identifier of the task.'),
  'name?': type('string').describe('Name of the task.'),
  'rate?': AmountSchema,
  'chargeType?': ChargeTypeSchema,
  'estimateMinutes?': type('number.integer').describe('An estimated time to perform the task'),
  'projectId?': type('string.uuid').describe('Identifier of the project task belongs to.'),
  'totalMinutes?': type('number.integer').describe(
    'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
  ),
  'totalAmount?': AmountSchema,
  'minutesInvoiced?': type('number.integer').describe(
    'Minutes on this task which have been invoiced.',
  ),
  'minutesToBeInvoiced?': type('number.integer').describe(
    'Minutes on this task which have not been invoiced.',
  ),
  'fixedMinutes?': type('number.integer').describe(
    'Minutes logged against this task if its charge type is `FIXED`.',
  ),
  'nonChargeableMinutes?': type('number.integer').describe(
    'Minutes logged against this task if its charge type is `NON_CHARGEABLE`.',
  ),
  'amountToBeInvoiced?': AmountSchema,
  'amountInvoiced?': AmountSchema,
  'status?': type("'ACTIVE' | 'INVOICED' | 'LOCKED'").describe(
    "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
  ),
})

export type Task = typeof TaskSchema.infer

export const TasksSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(TaskSchema).array(),
})

export type Tasks = typeof TasksSchema.infer

export const TaskCreateOrUpdateSchema = type({
  name: type('string').describe('Name of the task. Max length 100 characters.'),
  rate: AmountSchema,
  chargeType: ChargeTypeSchema,
  'estimateMinutes?': type('number.integer').describe('An estimated time to perform the task'),
})

export type TaskCreateOrUpdate = typeof TaskCreateOrUpdateSchema.infer

export const TimeEntrySchema = type({
  'timeEntryId?': type('string.uuid').describe('Identifier of the time entry.'),
  'userId?': type('string.uuid').describe(
    'The xero user identifier of the person who logged time.',
  ),
  'projectId?': type('string.uuid').describe(
    'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
  ),
  'taskId?': type('string.uuid').describe(
    'Identifier of the task that time entry is logged against.',
  ),
  'dateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date time that time entry is logged on. UTC Date Time in ISO-8601 format.'),
  'dateEnteredUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
  ),
  'duration?': type('number.integer').describe('The duration of logged minutes.'),
  'description?': type('string').describe('A description of the time entry.'),
  'status?': type("'ACTIVE' | 'LOCKED' | 'INVOICED'").describe(
    'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
  ),
})

export type TimeEntry = typeof TimeEntrySchema.infer

export const TimeEntriesSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(TimeEntrySchema).array(),
})

export type TimeEntries = typeof TimeEntriesSchema.infer

export const TimeEntryCreateOrUpdateSchema = type({
  userId: type('string.uuid').describe('The xero user identifier of the person logging the time.'),
  taskId: type('string.uuid').describe('Identifier of the task that time entry is logged against.'),
  dateUtc: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
  duration: type('number.integer').describe(
    'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
  ),
  'description?': type('string').describe(
    'An optional description of the time entry, will be set to null if not provided during update.',
  ),
})

export type TimeEntryCreateOrUpdate = typeof TimeEntryCreateOrUpdateSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const ChargeTypeParamsSchema = ChargeTypeSchema
export const IdempotencyKeyParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'projectIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'contactID?': 'string.uuid',
      'states?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ProjectsSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ProjectCreateOrUpdateSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ProjectCreateOrUpdateSchema['~standard'] },
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ProjectPatchSchema['~standard'] },
})

export const getProjectsProjectIdTasksHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'taskIds?': 'string',
      'chargeType?': ChargeTypeSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TasksSchema['~standard'] },
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TaskCreateOrUpdateSchema['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const getProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', taskId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TaskSchema['~standard'] },
})

export const putProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', taskId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TaskCreateOrUpdateSchema['~standard'] },
})

export const deleteProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid', taskId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getProjectsProjectIdTimeHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'userId?': 'string.uuid',
      'taskId?': 'string.uuid',
      'invoiceId?': 'string.uuid',
      'contactId?': 'string.uuid',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'states?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'isChargeable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dateAfterUtc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'dateBeforeUtc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimeEntriesSchema['~standard'] },
})

export const postProjectsProjectIdTimeHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimeEntryCreateOrUpdateSchema['~standard'] },
  response: { '~standard': TimeEntrySchema['~standard'] },
})

export const getProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string.uuid', timeEntryId: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimeEntrySchema['~standard'] },
})

export const putProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string.uuid', timeEntryId: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimeEntryCreateOrUpdateSchema['~standard'] },
})

export const deleteProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string.uuid', timeEntryId: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getProjectsUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ProjectUsersSchema['~standard'] },
})
