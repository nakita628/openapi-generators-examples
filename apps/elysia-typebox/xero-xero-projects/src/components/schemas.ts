import { t } from 'elysia'

export const PaginationSchema = t.Object({
  page: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
    }),
  ),
  pageSize: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
    }),
  ),
  pageCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Number of pages available' }),
  ),
  itemCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Number of items returned' }),
  ),
})

export const CurrencyCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'AUD',
    description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
    default: undefined,
  },
)

export const AmountSchema = t.Object({
  currency: t.Optional(CurrencyCodeSchema),
  value: t.Optional(t.Number({ format: 'double', example: 1 })),
})

export const ProjectStatusSchema = t.UnionEnum(['INPROGRESS', 'CLOSED'], {
  example: 'INPROGRESS',
  description: 'Status for project',
  default: undefined,
})

export const ProjectSchema = t.Object(
  {
    projectId: t.Optional(
      t.String({
        format: 'uuid',
        example: '254553fa-2be8-4991-bd5e-70a97ea12ef8',
        description: 'Identifier of the project.',
      }),
    ),
    contactId: t.Optional(
      t.String({
        format: 'uuid',
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
        example: '01234567-89ab-cdef-0123-456789abcdef',
        description: 'Identifier of the contact this project was created for.',
      }),
    ),
    name: t.String({ example: 'New Kitchen', description: 'Name of the project.' }),
    currencyCode: t.Optional(CurrencyCodeSchema),
    minutesLogged: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'A total of minutes logged against all tasks on the Project.',
      }),
    ),
    totalTaskAmount: t.Optional(AmountSchema),
    totalExpenseAmount: t.Optional(AmountSchema),
    estimateAmount: t.Optional(AmountSchema),
    minutesToBeInvoiced: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Minutes which have not been invoiced across all chargeable tasks in the project.',
      }),
    ),
    taskAmountToBeInvoiced: t.Optional(AmountSchema),
    taskAmountInvoiced: t.Optional(AmountSchema),
    expenseAmountToBeInvoiced: t.Optional(AmountSchema),
    expenseAmountInvoiced: t.Optional(AmountSchema),
    projectAmountInvoiced: t.Optional(AmountSchema),
    deposit: t.Optional(AmountSchema),
    depositApplied: t.Optional(AmountSchema),
    creditNoteAmount: t.Optional(AmountSchema),
    deadlineUtc: t.Optional(
      t.Date({
        example: '2019-12-10T12:59:59Z',
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
      }),
    ),
    totalInvoiced: t.Optional(AmountSchema),
    totalToBeInvoiced: t.Optional(AmountSchema),
    estimate: t.Optional(AmountSchema),
    status: t.Optional(ProjectStatusSchema),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const ProjectsSchema = t.Object(
  { pagination: t.Optional(PaginationSchema), items: t.Optional(t.Array(ProjectSchema)) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const ProjectCreateOrUpdateSchema = t.Object(
  {
    contactId: t.Optional(
      t.String({
        format: 'uuid',
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
        example: '01234567-89ab-cdef-0123-456789abcdef',
        description: 'Identifier of the contact this project was created for.',
      }),
    ),
    name: t.String({ example: 'New Kitchen', description: 'Name of the project.' }),
    estimateAmount: t.Optional(t.Number({ format: 'double', example: 1 })),
    deadlineUtc: t.Optional(
      t.Date({
        example: '2019-12-10T12:59:59Z',
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const ProjectPatchSchema = t.Object(
  { status: ProjectStatusSchema },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const ProjectUserSchema = t.Object(
  {
    userId: t.Optional(
      t.String({
        format: 'uuid',
        example: '254553fa-2be8-4991-bd5e-70a97ea12ef8',
        description: 'Identifier of the user of the project.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Sidney Allen', description: 'Full name of the user.' })),
    email: t.Optional(
      t.String({ example: 'sidneyallen@xero.com', description: 'Email address of the user.' }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } },
)

export const ProjectUsersSchema = t.Object(
  { pagination: t.Optional(PaginationSchema), items: t.Optional(t.Array(ProjectUserSchema)) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' } },
)

export const ErrorSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Exception message' })),
    modelState: t.Optional(t.Object({}, { description: 'Array of Elements of validation Errors' })),
  },
  {
    externalDocs: {
      url: 'https://developer.xero.com/documentation/projects/projects-response-codes',
    },
  },
)

export const ChargeTypeSchema = t.UnionEnum(['TIME', 'FIXED', 'NON_CHARGEABLE'], {
  description:
    'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
  default: undefined,
})

export const TaskSchema = t.Object(
  {
    taskId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description: 'Identifier of the task.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the task.' })),
    rate: t.Optional(AmountSchema),
    chargeType: t.Optional(ChargeTypeSchema),
    estimateMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'An estimated time to perform the task',
      }),
    ),
    projectId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description: 'Identifier of the project task belongs to.',
      }),
    ),
    totalMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
      }),
    ),
    totalAmount: t.Optional(AmountSchema),
    minutesInvoiced: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minutes on this task which have been invoiced.',
      }),
    ),
    minutesToBeInvoiced: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minutes on this task which have not been invoiced.',
      }),
    ),
    fixedMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minutes logged against this task if its charge type is `FIXED`.',
      }),
    ),
    nonChargeableMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minutes logged against this task if its charge type is `NON_CHARGEABLE`.',
      }),
    ),
    amountToBeInvoiced: t.Optional(AmountSchema),
    amountInvoiced: t.Optional(AmountSchema),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INVOICED', 'LOCKED'], {
        description:
          "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
        default: undefined,
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const TasksSchema = t.Object(
  { pagination: t.Optional(PaginationSchema), items: t.Optional(t.Array(TaskSchema)) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const TaskCreateOrUpdateSchema = t.Object(
  {
    name: t.String({ description: 'Name of the task. Max length 100 characters.' }),
    rate: AmountSchema,
    chargeType: ChargeTypeSchema,
    estimateMinutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'An estimated time to perform the task',
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' } },
)

export const TimeEntrySchema = t.Object(
  {
    timeEntryId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description: 'Identifier of the time entry.',
      }),
    ),
    userId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description: 'The xero user identifier of the person who logged time.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description:
          'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
      }),
    ),
    taskId: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-000-000000000000',
        description: 'Identifier of the task that time entry is logged against.',
      }),
    ),
    dateUtc: t.Optional(
      t.Date({
        description:
          'The date time that time entry is logged on. UTC Date Time in ISO-8601 format.',
      }),
    ),
    dateEnteredUtc: t.Optional(
      t.Date({
        description:
          'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The duration of logged minutes.' }),
    ),
    description: t.Optional(t.String({ description: 'A description of the time entry.' })),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'LOCKED', 'INVOICED'], {
        description:
          'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
        default: undefined,
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } },
)

export const TimeEntriesSchema = t.Object(
  { pagination: t.Optional(PaginationSchema), items: t.Optional(t.Array(TimeEntrySchema)) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } },
)

export const TimeEntryCreateOrUpdateSchema = t.Object(
  {
    userId: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-000-000000000000',
      description: 'The xero user identifier of the person logging the time.',
    }),
    taskId: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-000-000000000000',
      description: 'Identifier of the task that time entry is logged against.',
    }),
    dateUtc: t.Date({
      description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.',
    }),
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
    }),
    description: t.Optional(
      t.String({
        description:
          'An optional description of the time entry, will be set to null if not provided during update.',
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' } },
)
