import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationSchema = v.partial(
  v.object({
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
      ),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
      ),
      v.metadata({ examples: [10] }),
    ),
    pageCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of pages available'),
      v.metadata({ examples: [1] }),
    ),
    itemCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of items returned'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const CurrencyCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.'),
  v.metadata({ examples: ['AUD'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const AmountSchema = v.partial(
  v.object({
    currency: CurrencyCodeSchema,
    value: v.pipe(v.number(), v.metadata({ examples: [1] })),
  }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const ProjectStatusSchema = v.pipe(
  v.picklist(['INPROGRESS', 'CLOSED']),
  v.description('Status for project'),
  v.metadata({ examples: ['INPROGRESS'] }),
)

export type ProjectStatus = v.InferOutput<typeof ProjectStatusSchema>

export const ProjectSchema = v.pipe(
  v.object({
    projectId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the project.'),
        v.metadata({ examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'] }),
      ),
    ),
    contactId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the contact this project was created for.'),
        v.metadata({
          examples: ['01234567-89ab-cdef-0123-456789abcdef'],
          externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
        }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the project.'),
      v.metadata({ examples: ['New Kitchen'] }),
    ),
    currencyCode: v.optional(CurrencyCodeSchema),
    minutesLogged: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A total of minutes logged against all tasks on the Project.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    totalTaskAmount: v.optional(AmountSchema),
    totalExpenseAmount: v.optional(AmountSchema),
    estimateAmount: v.optional(AmountSchema),
    minutesToBeInvoiced: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minutes which have not been invoiced across all chargeable tasks in the project.',
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    taskAmountToBeInvoiced: v.optional(AmountSchema),
    taskAmountInvoiced: v.optional(AmountSchema),
    expenseAmountToBeInvoiced: v.optional(AmountSchema),
    expenseAmountInvoiced: v.optional(AmountSchema),
    projectAmountInvoiced: v.optional(AmountSchema),
    deposit: v.optional(AmountSchema),
    depositApplied: v.optional(AmountSchema),
    creditNoteAmount: v.optional(AmountSchema),
    deadlineUtc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Deadline for the project. UTC Date Time in ISO-8601 format.'),
        v.metadata({ examples: ['2019-12-10T12:59:59Z'] }),
      ),
    ),
    totalInvoiced: v.optional(AmountSchema),
    totalToBeInvoiced: v.optional(AmountSchema),
    estimate: v.optional(AmountSchema),
    status: v.optional(ProjectStatusSchema),
  }),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectsSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(ProjectSchema) })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const ProjectCreateOrUpdateSchema = v.pipe(
  v.object({
    contactId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the contact this project was created for.'),
        v.metadata({
          examples: ['01234567-89ab-cdef-0123-456789abcdef'],
          externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
        }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the project.'),
      v.metadata({ examples: ['New Kitchen'] }),
    ),
    estimateAmount: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
    deadlineUtc: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Deadline for the project. UTC Date Time in ISO-8601 format.'),
        v.metadata({ examples: ['2019-12-10T12:59:59Z'] }),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type ProjectCreateOrUpdate = v.InferOutput<typeof ProjectCreateOrUpdateSchema>

export const ProjectPatchSchema = v.pipe(
  v.object({ status: ProjectStatusSchema }),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type ProjectPatch = v.InferOutput<typeof ProjectPatchSchema>

export const ProjectUserSchema = v.pipe(
  v.partial(
    v.object({
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the user of the project.'),
        v.metadata({ examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the user.'),
        v.metadata({ examples: ['Sidney Allen'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address of the user.'),
        v.metadata({ examples: ['sidneyallen@xero.com'] }),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } }),
)

export type ProjectUser = v.InferOutput<typeof ProjectUserSchema>

export const ProjectUsersSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(ProjectUserSchema) })),
  v.metadata({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } }),
)

export type ProjectUsers = v.InferOutput<typeof ProjectUsersSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Exception message')),
      modelState: v.pipe(v.object({}), v.description('Array of Elements of validation Errors')),
    }),
  ),
  v.metadata({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/projects/projects-response-codes',
    },
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ChargeTypeSchema = v.pipe(
  v.picklist(['TIME', 'FIXED', 'NON_CHARGEABLE']),
  v.description(
    'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
  ),
)

export type ChargeType = v.InferOutput<typeof ChargeTypeSchema>

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the task.'),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      name: v.pipe(v.string(), v.description('Name of the task.')),
      rate: AmountSchema,
      chargeType: ChargeTypeSchema,
      estimateMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('An estimated time to perform the task'),
      ),
      projectId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the project task belongs to.'),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      totalMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
        ),
      ),
      totalAmount: AmountSchema,
      minutesInvoiced: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Minutes on this task which have been invoiced.'),
      ),
      minutesToBeInvoiced: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Minutes on this task which have not been invoiced.'),
      ),
      fixedMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Minutes logged against this task if its charge type is `FIXED`.'),
      ),
      nonChargeableMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Minutes logged against this task if its charge type is `NON_CHARGEABLE`.'),
      ),
      amountToBeInvoiced: AmountSchema,
      amountInvoiced: AmountSchema,
      status: v.pipe(
        v.picklist(['ACTIVE', 'INVOICED', 'LOCKED']),
        v.description(
          "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
        ),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const TasksSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(TaskSchema) })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type Tasks = v.InferOutput<typeof TasksSchema>

export const TaskCreateOrUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the task. Max length 100 characters.')),
    rate: AmountSchema,
    chargeType: ChargeTypeSchema,
    estimateMinutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('An estimated time to perform the task'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  }),
)

export type TaskCreateOrUpdate = v.InferOutput<typeof TaskCreateOrUpdateSchema>

export const TimeEntrySchema = v.pipe(
  v.partial(
    v.object({
      timeEntryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the time entry.'),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The xero user identifier of the person who logged time.'),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      projectId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
        ),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      taskId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier of the task that time entry is logged against.'),
        v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
      ),
      dateUtc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date time that time entry is logged on. UTC Date Time in ISO-8601 format.',
        ),
      ),
      dateEnteredUtc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
        ),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The duration of logged minutes.'),
      ),
      description: v.pipe(v.string(), v.description('A description of the time entry.')),
      status: v.pipe(
        v.picklist(['ACTIVE', 'LOCKED', 'INVOICED']),
        v.description(
          'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
        ),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } }),
)

export type TimeEntry = v.InferOutput<typeof TimeEntrySchema>

export const TimeEntriesSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(TimeEntrySchema) })),
  v.metadata({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } }),
)

export type TimeEntries = v.InferOutput<typeof TimeEntriesSchema>

export const TimeEntryCreateOrUpdateSchema = v.pipe(
  v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The xero user identifier of the person logging the time.'),
      v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
    ),
    taskId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Identifier of the task that time entry is logged against.'),
      v.metadata({ examples: ['00000000-0000-0000-000-000000000000'] }),
    ),
    dateUtc: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of minutes to be logged. Duration is between 1 and 59940 inclusively.'),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional description of the time entry, will be set to null if not provided during update.',
        ),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } }),
)

export type TimeEntryCreateOrUpdate = v.InferOutput<typeof TimeEntryCreateOrUpdateSchema>

export const RequiredHeaderParamsSchema = v.string()
export const ChargeTypeParamsSchema = ChargeTypeSchema
export const IdempotencyKeyParamsSchema = v.string()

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
  query: v.object({
    projectIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    contactID: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    states: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '50',
      ),
      v.metadata({ examples: [100], default: 50 }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ProjectsSchema,
})

export const postProjectsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ProjectCreateOrUpdateSchema,
  response: ProjectSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ProjectSchema,
})

export const putProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ProjectCreateOrUpdateSchema,
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ProjectPatchSchema,
})

export const getProjectsProjectIdTasksHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [10] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
      taskIds: v.string(),
      chargeType: ChargeTypeSchema,
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TasksSchema,
})

export const postProjectsProjectIdTasksHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TaskCreateOrUpdateSchema,
  response: TaskSchema,
})

export const getProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    taskId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TaskSchema,
})

export const putProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    taskId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TaskCreateOrUpdateSchema,
})

export const deleteProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    taskId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getProjectsProjectIdTimeHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      taskId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      invoiceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contactId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [10] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
      states: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      isChargeable: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      dateAfterUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dateBeforeUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimeEntriesSchema,
})

export const postProjectsProjectIdTimeHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TimeEntryCreateOrUpdateSchema,
  response: TimeEntrySchema,
})

export const getProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    timeEntryId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimeEntrySchema,
})

export const putProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    timeEntryId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TimeEntryCreateOrUpdateSchema,
})

export const deleteProjectsProjectIdTimeTimeEntryIdHandler = defineHandler({
  param: v.object({
    projectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    timeEntryId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getProjectsUsersHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '50',
      ),
      v.metadata({ examples: [100], default: 50 }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ProjectUsersSchema,
})
