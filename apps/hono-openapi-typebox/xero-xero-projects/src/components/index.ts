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

export const PaginationSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Set to 1 by default. The requested number of the page in paged response - Must be a number greater than 0.',
        examples: [1],
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional, it is set to 50 by default. The number of items to return per page in a paged response - Must be a number between 1 and 500.',
        examples: [10],
      }),
    ),
    pageCount: Type.Optional(
      Type.Integer({ description: 'Number of pages available', examples: [1] }),
    ),
    itemCount: Type.Optional(
      Type.Integer({ description: 'Number of items returned', examples: [2] }),
    ),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const CurrencyCodeSchema = Type.Union(
  [
    Type.Literal('AED'),
    Type.Literal('AFN'),
    Type.Literal('ALL'),
    Type.Literal('AMD'),
    Type.Literal('ANG'),
    Type.Literal('AOA'),
    Type.Literal('ARS'),
    Type.Literal('AUD'),
    Type.Literal('AWG'),
    Type.Literal('AZN'),
    Type.Literal('BAM'),
    Type.Literal('BBD'),
    Type.Literal('BDT'),
    Type.Literal('BGN'),
    Type.Literal('BHD'),
    Type.Literal('BIF'),
    Type.Literal('BMD'),
    Type.Literal('BND'),
    Type.Literal('BOB'),
    Type.Literal('BRL'),
    Type.Literal('BSD'),
    Type.Literal('BTN'),
    Type.Literal('BWP'),
    Type.Literal('BYN'),
    Type.Literal('BZD'),
    Type.Literal('CAD'),
    Type.Literal('CDF'),
    Type.Literal('CHF'),
    Type.Literal('CLP'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CRC'),
    Type.Literal('CUC'),
    Type.Literal('CUP'),
    Type.Literal('CVE'),
    Type.Literal('CZK'),
    Type.Literal('DJF'),
    Type.Literal('DKK'),
    Type.Literal('DOP'),
    Type.Literal('DZD'),
    Type.Literal('EGP'),
    Type.Literal('ERN'),
    Type.Literal('ETB'),
    Type.Literal('EUR'),
    Type.Literal('FJD'),
    Type.Literal('FKP'),
    Type.Literal('GBP'),
    Type.Literal('GEL'),
    Type.Literal('GGP'),
    Type.Literal('GHS'),
    Type.Literal('GIP'),
    Type.Literal('GMD'),
    Type.Literal('GNF'),
    Type.Literal('GTQ'),
    Type.Literal('GYD'),
    Type.Literal('HKD'),
    Type.Literal('HNL'),
    Type.Literal('HRK'),
    Type.Literal('HTG'),
    Type.Literal('HUF'),
    Type.Literal('IDR'),
    Type.Literal('ILS'),
    Type.Literal('IMP'),
    Type.Literal('INR'),
    Type.Literal('IQD'),
    Type.Literal('IRR'),
    Type.Literal('ISK'),
    Type.Literal('JEP'),
    Type.Literal('JMD'),
    Type.Literal('JOD'),
    Type.Literal('JPY'),
    Type.Literal('KES'),
    Type.Literal('KGS'),
    Type.Literal('KHR'),
    Type.Literal('KMF'),
    Type.Literal('KPW'),
    Type.Literal('KRW'),
    Type.Literal('KWD'),
    Type.Literal('KYD'),
    Type.Literal('KZT'),
    Type.Literal('LAK'),
    Type.Literal('LBP'),
    Type.Literal('LKR'),
    Type.Literal('LRD'),
    Type.Literal('LSL'),
    Type.Literal('LYD'),
    Type.Literal('MAD'),
    Type.Literal('MDL'),
    Type.Literal('MGA'),
    Type.Literal('MKD'),
    Type.Literal('MMK'),
    Type.Literal('MNT'),
    Type.Literal('MOP'),
    Type.Literal('MRU'),
    Type.Literal('MUR'),
    Type.Literal('MVR'),
    Type.Literal('MWK'),
    Type.Literal('MXN'),
    Type.Literal('MYR'),
    Type.Literal('MZN'),
    Type.Literal('NAD'),
    Type.Literal('NGN'),
    Type.Literal('NIO'),
    Type.Literal('NOK'),
    Type.Literal('NPR'),
    Type.Literal('NZD'),
    Type.Literal('OMR'),
    Type.Literal('PAB'),
    Type.Literal('PEN'),
    Type.Literal('PGK'),
    Type.Literal('PHP'),
    Type.Literal('PKR'),
    Type.Literal('PLN'),
    Type.Literal('PYG'),
    Type.Literal('QAR'),
    Type.Literal('RON'),
    Type.Literal('RSD'),
    Type.Literal('RUB'),
    Type.Literal('RWF'),
    Type.Literal('SAR'),
    Type.Literal('SBD'),
    Type.Literal('SCR'),
    Type.Literal('SDG'),
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('SHP'),
    Type.Literal('SLL'),
    Type.Literal('SOS'),
    Type.Literal('SPL'),
    Type.Literal('SRD'),
    Type.Literal('STN'),
    Type.Literal('SVC'),
    Type.Literal('SYP'),
    Type.Literal('SZL'),
    Type.Literal('THB'),
    Type.Literal('TJS'),
    Type.Literal('TMT'),
    Type.Literal('TND'),
    Type.Literal('TOP'),
    Type.Literal('TRY'),
    Type.Literal('TTD'),
    Type.Literal('TVD'),
    Type.Literal('TWD'),
    Type.Literal('TZS'),
    Type.Literal('UAH'),
    Type.Literal('UGX'),
    Type.Literal('USD'),
    Type.Literal('UYU'),
    Type.Literal('UZS'),
    Type.Literal('VEF'),
    Type.Literal('VND'),
    Type.Literal('VUV'),
    Type.Literal('WST'),
    Type.Literal('XAF'),
    Type.Literal('XCD'),
    Type.Literal('XDR'),
    Type.Literal('XOF'),
    Type.Literal('XPF'),
    Type.Literal('YER'),
    Type.Literal('ZAR'),
    Type.Literal('ZMW'),
    Type.Literal('ZMK'),
    Type.Literal('ZWD'),
  ],
  {
    ref: 'CurrencyCode',
    description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
    examples: ['AUD'],
  },
)

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.Optional(CurrencyCodeSchema),
    value: Type.Optional(Type.Number({ examples: [1] })),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const ProjectStatusSchema = Type.Union(
  [Type.Literal('INPROGRESS'), Type.Literal('CLOSED')],
  { ref: 'ProjectStatus', description: 'Status for project', examples: ['INPROGRESS'] },
)

export type ProjectStatus = Static<typeof ProjectStatusSchema>

export const ProjectSchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the project.',
        examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
      }),
    ),
    contactId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the contact this project was created for.',
        examples: ['01234567-89ab-cdef-0123-456789abcdef'],
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
      }),
    ),
    name: Type.String({ description: 'Name of the project.', examples: ['New Kitchen'] }),
    currencyCode: Type.Optional(CurrencyCodeSchema),
    minutesLogged: Type.Optional(
      Type.Integer({
        description: 'A total of minutes logged against all tasks on the Project.',
        examples: [0],
      }),
    ),
    totalTaskAmount: Type.Optional(AmountSchema),
    totalExpenseAmount: Type.Optional(AmountSchema),
    estimateAmount: Type.Optional(AmountSchema),
    minutesToBeInvoiced: Type.Optional(
      Type.Integer({
        description:
          'Minutes which have not been invoiced across all chargeable tasks in the project.',
        examples: [0],
      }),
    ),
    taskAmountToBeInvoiced: Type.Optional(AmountSchema),
    taskAmountInvoiced: Type.Optional(AmountSchema),
    expenseAmountToBeInvoiced: Type.Optional(AmountSchema),
    expenseAmountInvoiced: Type.Optional(AmountSchema),
    projectAmountInvoiced: Type.Optional(AmountSchema),
    deposit: Type.Optional(AmountSchema),
    depositApplied: Type.Optional(AmountSchema),
    creditNoteAmount: Type.Optional(AmountSchema),
    deadlineUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
        examples: ['2019-12-10T12:59:59Z'],
      }),
    ),
    totalInvoiced: Type.Optional(AmountSchema),
    totalToBeInvoiced: Type.Optional(AmountSchema),
    estimate: Type.Optional(AmountSchema),
    status: Type.Optional(ProjectStatusSchema),
  },
  {
    ref: 'Project',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectsSchema = Type.Object(
  { pagination: Type.Optional(PaginationSchema), items: Type.Optional(Type.Array(ProjectSchema)) },
  {
    ref: 'Projects',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type Projects = Static<typeof ProjectsSchema>

export const ProjectCreateOrUpdateSchema = Type.Object(
  {
    contactId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the contact this project was created for.',
        examples: ['01234567-89ab-cdef-0123-456789abcdef'],
        externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
      }),
    ),
    name: Type.String({ description: 'Name of the project.', examples: ['New Kitchen'] }),
    estimateAmount: Type.Optional(Type.Number({ examples: [1] })),
    deadlineUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
        examples: ['2019-12-10T12:59:59Z'],
      }),
    ),
  },
  {
    ref: 'ProjectCreateOrUpdate',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type ProjectCreateOrUpdate = Static<typeof ProjectCreateOrUpdateSchema>

export const ProjectPatchSchema = Type.Object(
  { status: ProjectStatusSchema },
  {
    ref: 'ProjectPatch',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type ProjectPatch = Static<typeof ProjectPatchSchema>

export const ProjectUserSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the user of the project.',
        examples: ['254553fa-2be8-4991-bd5e-70a97ea12ef8'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Full name of the user.', examples: ['Sidney Allen'] }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email address of the user.',
        examples: ['sidneyallen@xero.com'],
      }),
    ),
  },
  {
    ref: 'ProjectUser',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' },
  },
)

export type ProjectUser = Static<typeof ProjectUserSchema>

export const ProjectUsersSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    items: Type.Optional(Type.Array(ProjectUserSchema)),
  },
  {
    ref: 'ProjectUsers',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/users' },
  },
)

export type ProjectUsers = Static<typeof ProjectUsersSchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Exception message' })),
    modelState: Type.Optional(
      Type.Object({}, { description: 'Array of Elements of validation Errors' }),
    ),
  },
  {
    ref: 'Error',
    externalDocs: {
      url: 'https://developer.xero.com/documentation/projects/projects-response-codes',
    },
  },
)

export type Error = Static<typeof ErrorSchema>

export const ChargeTypeSchema = Type.Union(
  [Type.Literal('TIME'), Type.Literal('FIXED'), Type.Literal('NON_CHARGEABLE')],
  {
    ref: 'ChargeType',
    description:
      'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
  },
)

export type ChargeType = Static<typeof ChargeTypeSchema>

export const TaskSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the task.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the task.' })),
    rate: Type.Optional(AmountSchema),
    chargeType: Type.Optional(ChargeTypeSchema),
    estimateMinutes: Type.Optional(
      Type.Integer({ description: 'An estimated time to perform the task' }),
    ),
    projectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the project task belongs to.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    totalMinutes: Type.Optional(
      Type.Integer({
        description:
          'Total minutes which have been logged against the task. Logged by assigning a time entry to a task',
      }),
    ),
    totalAmount: Type.Optional(AmountSchema),
    minutesInvoiced: Type.Optional(
      Type.Integer({ description: 'Minutes on this task which have been invoiced.' }),
    ),
    minutesToBeInvoiced: Type.Optional(
      Type.Integer({ description: 'Minutes on this task which have not been invoiced.' }),
    ),
    fixedMinutes: Type.Optional(
      Type.Integer({
        description: 'Minutes logged against this task if its charge type is `FIXED`.',
      }),
    ),
    nonChargeableMinutes: Type.Optional(
      Type.Integer({
        description: 'Minutes logged against this task if its charge type is `NON_CHARGEABLE`.',
      }),
    ),
    amountToBeInvoiced: Type.Optional(AmountSchema),
    amountInvoiced: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INVOICED'), Type.Literal('LOCKED')], {
        description:
          "Status of the task. When a task of ChargeType is `FIXED` and the rate amount is invoiced the status will be set to `INVOICED` and can't be modified. A task with ChargeType of `TIME` or `NON_CHARGEABLE` cannot have a status of `INVOICED`. A `LOCKED` state indicates that the task is currently changing state (for example being invoiced) and can't be modified.",
      }),
    ),
  },
  {
    ref: 'Task',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type Task = Static<typeof TaskSchema>

export const TasksSchema = Type.Object(
  { pagination: Type.Optional(PaginationSchema), items: Type.Optional(Type.Array(TaskSchema)) },
  {
    ref: 'Tasks',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type Tasks = Static<typeof TasksSchema>

export const TaskCreateOrUpdateSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the task. Max length 100 characters.' }),
    rate: AmountSchema,
    chargeType: ChargeTypeSchema,
    estimateMinutes: Type.Optional(
      Type.Integer({ description: 'An estimated time to perform the task' }),
    ),
  },
  {
    ref: 'TaskCreateOrUpdate',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/projects' },
  },
)

export type TaskCreateOrUpdate = Static<typeof TaskCreateOrUpdateSchema>

export const TimeEntrySchema = Type.Object(
  {
    timeEntryId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the time entry.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    userId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The xero user identifier of the person who logged time.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Identifier of the project, that the task (which the time entry is logged against) belongs to.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    taskId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Identifier of the task that time entry is logged against.',
        examples: ['00000000-0000-0000-000-000000000000'],
      }),
    ),
    dateUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date time that time entry is logged on. UTC Date Time in ISO-8601 format.',
      }),
    ),
    dateEnteredUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date time that time entry is created. UTC Date Time in ISO-8601 format. By default it is set to server time.',
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'The duration of logged minutes.' })),
    description: Type.Optional(Type.String({ description: 'A description of the time entry.' })),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('LOCKED'), Type.Literal('INVOICED')], {
        description:
          'Status of the time entry. By default a time entry is created with status of `ACTIVE`. A `LOCKED` state indicates that the time entry is currently changing state (for example being invoiced). Updates are not allowed when in this state. It will have a status of INVOICED once it is invoiced.',
      }),
    ),
  },
  {
    ref: 'TimeEntry',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
  },
)

export type TimeEntry = Static<typeof TimeEntrySchema>

export const TimeEntriesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    items: Type.Optional(Type.Array(TimeEntrySchema)),
  },
  {
    ref: 'TimeEntries',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
  },
)

export type TimeEntries = Static<typeof TimeEntriesSchema>

export const TimeEntryCreateOrUpdateSchema = Type.Object(
  {
    userId: Type.String({
      format: 'uuid',
      description: 'The xero user identifier of the person logging the time.',
      examples: ['00000000-0000-0000-000-000000000000'],
    }),
    taskId: Type.String({
      format: 'uuid',
      description: 'Identifier of the task that time entry is logged against.',
      examples: ['00000000-0000-0000-000-000000000000'],
    }),
    dateUtc: Type.String({
      format: 'date-time',
      description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.',
    }),
    duration: Type.Integer({
      description: 'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
    }),
    description: Type.Optional(
      Type.String({
        description:
          'An optional description of the time entry, will be set to null if not provided during update.',
      }),
    ),
  },
  {
    ref: 'TimeEntryCreateOrUpdate',
    externalDocs: { url: 'https://developer.xero.com/documentation/projects/time' },
  },
)

export type TimeEntryCreateOrUpdate = Static<typeof TimeEntryCreateOrUpdateSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChargeTypeParamsSchema = resolver(toStandardSchemaV1(ChargeTypeSchema))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
